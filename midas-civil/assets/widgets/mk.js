/* mk.js — Thư viện dùng chung cho các widget sách MIDAS (KHÔNG phải widget). Nạp TRƯỚC widget của chương:
     widgets: ['mk', 'chNN_ten']   (libs không bắt buộc; mk vẽ SVG thuần)
   MK.f(x, d)            định dạng số kiểu Việt Nam (dấu phẩy thập phân, dấu − thật).
   MK.svg(ui, W, H, redraw) → K: K.el(tag, attrs, text), K.line, K.poly, K.text, K.arrow(x1,y1,x2,y2,col,w), K.circle(x,y,r,a),
                          K.dim(x1,x2,y,s,col), K.clear(), K.C() (bảng màu theo sáng/tối), K.svg. Tự vẽ lại khi đổi giao diện.
   MK.fem.solve(model) → giải khung phẳng / dàn phẳng bằng phương pháp ma trận độ cứng (mặt phẳng X–Z của MIDAS: x ngang, z lên).
     model = {
       nodes: [[x, z], …],                                   // chỉ số 0, 1, 2…
       elems: [{ n: [i, j], E, A, I, type: 'beam'|'truss', rel: [false, true] (khớp đầu i, j), loads: [ … ] }],
       sup:   [{ node, ux: 1, uz: 1, ry: 1 }]  hoặc lò xo { node, kx, kz, kr }   (1 = giữ chặt),
       nodal: [{ node, Fx, Fz, My }]                          // Fz âm = hướng xuống; My dương = ngược chiều kim đồng hồ
     }
     loads của phần tử (a, b: khoảng cách từ đầu i, mặc định cả thanh):
       { t: 'dist', dir: 'gz' | 'lz' | 'lx', w1, w2, a, b }  // gz: theo phương Z tổng thể (âm = xuống), lz: vuông góc thanh, lx: dọc thanh
       { t: 'point', dir: 'gz'|'lz'|'lx', P, a }
       { t: 'moment', M, a }
     → { d: [[ux, uz, ry] mỗi nút], R: [[Rx, Rz, My] mỗi nút có gối], end: [[N_i,V_i,M_i,N_j,V_j,M_j] hệ cục bộ, lực tác dụng lên thanh],
         at(e, x) → {N, V, M} tại khoảng cách x từ đầu i (N dương = kéo, M dương = căng thớ dưới với thanh nằm ngang i→j hướng +x),
         diag(e, n) → mảng n+1 điểm {x, N, V, M}, L[e], ang[e] }
   MK.fem.beam(spans, opt) → model dầm liên tục nằm ngang: spans [L1, L2…] (m), opt {E, A, I, seg (số phần tử mỗi nhịp), left:'pin'|'fix', right:'roller'|'fix'|'free'}
     trả về model + model.supNodes, model.xOf(nút).
   MK.mct.build(o) / MK.mct.beam(o) → nội dung tệp MCT (xem chú thích tại hàm build). Dùng được cả trong Node: require('./_midas').MK.
   MK.fem.influence(model, fnResult, xs) → đường ảnh hưởng: đặt lực đơn vị Fz = −1 lần lượt tại các nút trong xs (chỉ số nút), trả mảng giá trị fnResult(sol). */
(function () {
  'use strict';
  var MK = window.MK = {};
  MK.f = function (x, d) {
    if (x === null || x === undefined || isNaN(x)) return '—';
    var v = +(+x).toFixed(d === undefined ? 2 : d); if (v === 0) v = 0;
    var s = Math.abs(v).toFixed(d === undefined ? 2 : d).split('.');
    s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\xa0');
    return (v < 0 ? '−' : '') + s.join(',');
  };

  MK.svg = function (ui, W, H, redraw) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('role', 'img');
    svg.style.cssText = 'width:100%;height:auto;display:block;max-height:540px;font-family:inherit';
    ui.stage.appendChild(svg);
    ui.stage.style.height = 'auto'; ui.stage.style.minHeight = '0'; ui.stage.style.padding = '6px';
    function cv(n, d) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d; }
    function C() {
      var dk = document.documentElement.getAttribute('data-theme') === 'dark';
      return { dark: dk, text: cv('--text', '#1f2328'), muted: cv('--muted', '#5d6670'), border: cv('--border', '#d0d7de'), bg: cv('--surface', dk ? '#161b22' : '#ffffff'),
        blue: dk ? '#5b9dff' : '#1f6feb', orange: dk ? '#ff9b4a' : '#e8590c', green: dk ? '#3fb950' : '#1a7f37',
        red: dk ? '#ff6b6b' : '#cf222e', purple: dk ? '#b392f0' : '#8250df', yellow: dk ? '#e3b341' : '#bf8700', teal: dk ? '#39c5cf' : '#0c8599',
        fillBlue: dk ? 'rgba(91,157,255,.22)' : 'rgba(31,111,235,.13)', fillRed: dk ? 'rgba(255,107,107,.22)' : 'rgba(207,34,46,.12)',
        fillGreen: dk ? 'rgba(63,185,80,.22)' : 'rgba(26,127,55,.12)', fillOrange: dk ? 'rgba(255,155,74,.22)' : 'rgba(232,89,12,.12)',
        concrete: dk ? '#59606b' : '#d6d1c4', steel: dk ? '#7d8fa8' : '#8aa0bd', soil: dk ? '#5a4a33' : '#e9dcc0', panel: dk ? '#21262d' : '#f6f8fa' };
    }
    function el(tag, a, txt) {
      var e = document.createElementNS(NS, tag);
      for (var k in a) if (a[k] !== undefined && a[k] !== null) e.setAttribute(k, a[k]);
      if (txt !== undefined) e.textContent = txt;
      svg.appendChild(e); return e;
    }
    function line(x1, y1, x2, y2, a) { a = a || {}; a.x1 = x1; a.y1 = y1; a.x2 = x2; a.y2 = y2; if (!a.stroke) a.stroke = C().text; return el('line', a); }
    function poly(pts, a) { a = a || {}; a.points = pts.map(function (p) { return (+p[0]).toFixed(1) + ',' + (+p[1]).toFixed(1); }).join(' '); return el(a.open ? 'polyline' : 'polygon', a); }
    function text(x, y, s, a) { a = a || {}; a.x = x; a.y = y; if (!a['font-size']) a['font-size'] = 20; if (!a.fill) a.fill = C().text; return el('text', a, s); }
    function circle(x, y, r, a) { a = a || {}; a.cx = x; a.cy = y; a.r = r; return el('circle', a); }
    function arrow(x1, y1, x2, y2, col, w) {
      w = w || 2; line(x1, y1, x2, y2, { stroke: col, 'stroke-width': w });
      var ang = Math.atan2(y2 - y1, x2 - x1), h = 7 + 2 * w;
      poly([[x2, y2], [x2 - h * Math.cos(ang - 0.4), y2 - h * Math.sin(ang - 0.4)], [x2 - h * Math.cos(ang + 0.4), y2 - h * Math.sin(ang + 0.4)]], { fill: col });
    }
    function dim(x1, x2, y, s, col) { col = col || C().muted; line(x1, y, x2, y, { stroke: col }); line(x1, y - 5, x1, y + 5, { stroke: col }); line(x2, y - 5, x2, y + 5, { stroke: col }); text((x1 + x2) / 2, y - 6, s, { fill: col, 'text-anchor': 'middle', 'font-size': 18 }); }
    new MutationObserver(function () { redraw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return { svg: svg, el: el, line: line, poly: poly, text: text, circle: circle, arrow: arrow, dim: dim, C: C,
      clear: function () { while (svg.firstChild) svg.removeChild(svg.firstChild); } };
  };

  /* ================= FEM khung phẳng ================= */
  var GP = [[-0.906179845938664, 0.236926885056189], [-0.538469310105683, 0.478628670499366], [0, 0.568888888888889], [0.538469310105683, 0.478628670499366], [0.906179845938664, 0.236926885056189]];
  function hermite(x, L) { var s = x / L; return [1 - 3 * s * s + 2 * s * s * s, L * (s - 2 * s * s + s * s * s), 3 * s * s - 2 * s * s * s, L * (-s * s + s * s * s)]; }
  function dHermite(x, L) { var s = x / L; return [(-6 * s + 6 * s * s) / L, 1 - 4 * s + 3 * s * s, (6 * s - 6 * s * s) / L, -2 * s + 3 * s * s]; }
  function geo(m, e) { var a = m.nodes[e.n[0]], b = m.nodes[e.n[1]], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); return { L: L, c: dx / L, s: dz / L }; }
  /* tải phân bố/tập trung đổi sang thành phần cục bộ (px dọc thanh, pz vuông góc, chiều dương theo trục cục bộ y' = (−s, c)) */
  function comp(ld, g, v) { if (ld.dir === 'lx') return [v, 0]; if (ld.dir === 'lz') return [0, v]; return [v * g.s, v * g.c]; }
  function wAt(ld, x, L) { var a = ld.a || 0, b = ld.b === undefined ? L : ld.b; if (x < a - 1e-12 || x > b + 1e-12) return 0; var w2 = ld.w2 === undefined ? ld.w1 : ld.w2; return b > a ? ld.w1 + (w2 - ld.w1) * (x - a) / (b - a) : 0; }
  function fixedEnd(e, g) {
    var L = g.L, f = [0, 0, 0, 0, 0, 0];
    (e.loads || []).forEach(function (ld) {
      if (ld.t === 'dist') {
        var a = ld.a || 0, b = ld.b === undefined ? L : ld.b, h = (b - a) / 2, m = (a + b) / 2;
        GP.forEach(function (p) { var x = m + h * p[0], wt = h * p[1], c = comp(ld, g, wAt(ld, x, L)), N = hermite(x, L);
          f[0] -= c[0] * (1 - x / L) * wt; f[3] -= c[0] * (x / L) * wt;
          f[1] -= c[1] * N[0] * wt; f[2] -= c[1] * N[1] * wt; f[4] -= c[1] * N[2] * wt; f[5] -= c[1] * N[3] * wt; });
      } else if (ld.t === 'point') {
        var x = ld.a, c = comp(ld, g, ld.P), N = hermite(x, L);
        f[0] -= c[0] * (1 - x / L); f[3] -= c[0] * x / L;
        f[1] -= c[1] * N[0]; f[2] -= c[1] * N[1]; f[4] -= c[1] * N[2]; f[5] -= c[1] * N[3];
      } else if (ld.t === 'moment') {
        var dN = dHermite(ld.a, L);
        f[1] -= ld.M * dN[0]; f[2] -= ld.M * dN[1]; f[4] -= ld.M * dN[2]; f[5] -= ld.M * dN[3];
      }
    });
    return f; /* lực ngàm (tác dụng lên thanh từ ngàm) tương đương: K d + f = lực đầu thanh */
  }
  function kLocal(e, L) {
    var EA = e.E * e.A / L, k = [];
    for (var i = 0; i < 6; i++) k.push([0, 0, 0, 0, 0, 0]);
    k[0][0] = k[3][3] = EA; k[0][3] = k[3][0] = -EA;
    if (e.type !== 'truss') {
      var EI = e.E * e.I, a = 12 * EI / (L * L * L), b = 6 * EI / (L * L), c = 4 * EI / L, d = 2 * EI / L;
      var B = [[a, b, -a, b], [b, c, -b, d], [-a, -b, a, -b], [b, d, -b, c]], ix = [1, 2, 4, 5];
      for (var p = 0; p < 4; p++) for (var q = 0; q < 4; q++) k[ix[p]][ix[q]] = B[p][q];
    }
    return k;
  }
  function condense(k, f, rel) {
    rel.forEach(function (r) {
      var krr = k[r][r]; if (Math.abs(krr) < 1e-14) return;
      var kr = k[r].slice(), fr = f[r];
      for (var i = 0; i < 6; i++) { for (var j = 0; j < 6; j++) k[i][j] -= kr[i] * kr[j] / krr; f[i] -= kr[i] * fr / krr; }
      for (var t = 0; t < 6; t++) { k[r][t] = 0; k[t][r] = 0; } f[r] = 0;
    });
  }
  function T(g) { var c = g.c, s = g.s; return [[c, s, 0, 0, 0, 0], [-s, c, 0, 0, 0, 0], [0, 0, 1, 0, 0, 0], [0, 0, 0, c, s, 0], [0, 0, 0, -s, c, 0], [0, 0, 0, 0, 0, 1]]; }
  function elemData(m, e) {
    var g = geo(m, e), k = kLocal(e, g.L), f = fixedEnd(e, g), rel = [];
    if (e.type === 'truss') rel = [2, 5];
    else if (e.rel) { if (e.rel[0]) rel.push(2); if (e.rel[1]) rel.push(5); }
    condense(k, f, rel);
    return { g: g, k: k, f: f, T: T(g), rel: rel };
  }
  function solveLin(A, b) {
    var n = b.length, i, j, r;
    for (i = 0; i < n; i++) {
      var p = i, mx = Math.abs(A[i][i]);
      for (r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > mx) { mx = Math.abs(A[r][i]); p = r; }
      if (mx < 1e-12) throw new Error('Kết cấu biến hình (ma trận suy biến)');
      var t = A[i]; A[i] = A[p]; A[p] = t; var tb = b[i]; b[i] = b[p]; b[p] = tb;
      for (r = i + 1; r < n; r++) { var fac = A[r][i] / A[i][i]; if (!fac) continue; for (j = i; j < n; j++) A[r][j] -= fac * A[i][j]; b[r] -= fac * b[i]; }
    }
    var x = new Array(n);
    for (i = n - 1; i >= 0; i--) { var s = b[i]; for (j = i + 1; j < n; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i]; }
    return x;
  }
  function solve(m) {
    var nn = m.nodes.length, nd = 3 * nn, Kg = [], F = new Array(nd).fill(0), Ff = new Array(nd).fill(0), i, j;
    for (i = 0; i < nd; i++) Kg.push(new Array(nd).fill(0));
    var ED = m.elems.map(function (e) { return elemData(m, e); });
    m.elems.forEach(function (e, ei) {
      var D = ED[ei], Tm = D.T, kg = [], fg = [], a, b, c;
      for (a = 0; a < 6; a++) { kg.push(new Array(6).fill(0)); fg.push(0); }
      for (a = 0; a < 6; a++) { for (b = 0; b < 6; b++) { var s = 0; for (c = 0; c < 6; c++) { var tk = 0; for (var q = 0; q < 6; q++) tk += D.k[c][q] * Tm[q][b]; s += Tm[c][a] * tk; } kg[a][b] = s; } var sf = 0; for (c = 0; c < 6; c++) sf += Tm[c][a] * D.f[c]; fg[a] = sf; }
      var dof = [3 * e.n[0], 3 * e.n[0] + 1, 3 * e.n[0] + 2, 3 * e.n[1], 3 * e.n[1] + 1, 3 * e.n[1] + 2];
      for (a = 0; a < 6; a++) { Ff[dof[a]] += fg[a]; for (b = 0; b < 6; b++) Kg[dof[a]][dof[b]] += kg[a][b]; }
    });
    (m.nodal || []).forEach(function (p) { F[3 * p.node] += p.Fx || 0; F[3 * p.node + 1] += p.Fz || 0; F[3 * p.node + 2] += p.My || 0; });
    var fixed = new Array(nd).fill(false), Ks = Kg.map(function (r) { return r.slice(); });
    (m.sup || []).forEach(function (s) {
      if (s.ux) fixed[3 * s.node] = true; if (s.uz) fixed[3 * s.node + 1] = true; if (s.ry) fixed[3 * s.node + 2] = true;
      if (s.kx) Ks[3 * s.node][3 * s.node] += s.kx; if (s.kz) Ks[3 * s.node + 1][3 * s.node + 1] += s.kz; if (s.kr) Ks[3 * s.node + 2][3 * s.node + 2] += s.kr;
    });
    var auto = [];
    for (i = 0; i < nd; i++) if (!fixed[i] && Math.abs(Ks[i][i]) < 1e-12) { fixed[i] = true; auto.push(i); }
    var free = []; for (i = 0; i < nd; i++) if (!fixed[i]) free.push(i);
    var A = free.map(function (r) { return free.map(function (c) { return Ks[r][c]; }); }), bb = free.map(function (r) { return F[r] - Ff[r]; });
    var x = solveLin(A, bb), dv = new Array(nd).fill(0);
    free.forEach(function (r, k) { dv[r] = x[k]; });
    var Rv = new Array(nd).fill(0);
    for (i = 0; i < nd; i++) { var s = Ff[i] - F[i]; for (j = 0; j < nd; j++) s += Kg[i][j] * dv[j]; Rv[i] = s; }
    var d = [], R = [];
    for (i = 0; i < nn; i++) { d.push([dv[3 * i], dv[3 * i + 1], dv[3 * i + 2]]); R.push([Rv[3 * i], Rv[3 * i + 1], Rv[3 * i + 2]]); }
    auto.forEach(function (q) { R[Math.floor(q / 3)][q % 3] = 0; });
    (m.sup || []).forEach(function (s) { if (!s.ux) R[s.node][0] = s.kx ? -s.kx * d[s.node][0] : R[s.node][0]; if (!s.uz) R[s.node][1] = s.kz ? -s.kz * d[s.node][1] : R[s.node][1]; if (!s.ry) R[s.node][2] = s.kr ? -s.kr * d[s.node][2] : R[s.node][2]; });
    var end = m.elems.map(function (e, ei) {
      var D = ED[ei], dg = [].concat(d[e.n[0]], d[e.n[1]]), dl = [], a, b;
      for (a = 0; a < 6; a++) { var s = 0; for (b = 0; b < 6; b++) s += D.T[a][b] * dg[b]; dl.push(s); }
      var fe = []; for (a = 0; a < 6; a++) { var t = D.f[a]; for (b = 0; b < 6; b++) t += D.k[a][b] * dl[b]; fe.push(t); }
      return fe;
    });
    function at(ei, x) {
      var e = m.elems[ei], g = ED[ei].g, fe = end[ei], N = -fe[0], V = fe[1], M = -fe[2] + fe[1] * x;
      (e.loads || []).forEach(function (ld) {
        if (ld.t === 'dist') {
          var a = ld.a || 0, b = Math.min(ld.b === undefined ? g.L : ld.b, x); if (b <= a) return;
          var h = (b - a) / 2, mm = (a + b) / 2;
          GP.forEach(function (p) { var xi = mm + h * p[0], wt = h * p[1], c = comp(ld, g, wAt(ld, xi, g.L)); N -= c[0] * wt; V += c[1] * wt; M += c[1] * (x - xi) * wt; });
        } else if (ld.t === 'point' && ld.a < x) { var c = comp(ld, g, ld.P); N -= c[0]; V += c[1]; M += c[1] * (x - ld.a); }
        else if (ld.t === 'moment' && ld.a < x) M -= ld.M;
      });
      return { N: N, V: V, M: M };
    }
    function diag(ei, n) { n = n || 40; var L = ED[ei].g.L, out = []; for (var k = 0; k <= n; k++) { var x = L * k / n, r = at(ei, x); r.x = x; out.push(r); } return out; }
    return { d: d, R: R, end: end, at: at, diag: diag, L: ED.map(function (D) { return D.g.L; }), ang: ED.map(function (D) { return Math.atan2(D.g.s, D.g.c); }) };
  }
  function beam(spans, o) {
    o = o || {}; var seg = o.seg || 10, E = o.E || 3e7, A = o.A || 1, I = o.I || 0.1, nodes = [[0, 0]], elems = [], sup = [], supNodes = [0], x = 0;
    spans.forEach(function (L) { for (var k = 1; k <= seg; k++) { nodes.push([x + L * k / seg, 0]); elems.push({ n: [nodes.length - 2, nodes.length - 1], E: E, A: A, I: I, loads: [] }); } x += L; supNodes.push(nodes.length - 1); });
    supNodes.forEach(function (nd, k) {
      if (k === 0) sup.push(o.left === 'fix' ? { node: nd, ux: 1, uz: 1, ry: 1 } : { node: nd, ux: 1, uz: 1 });
      else if (k === supNodes.length - 1) { if (o.right === 'fix') sup.push({ node: nd, ux: 1, uz: 1, ry: 1 }); else if (o.right !== 'free') sup.push({ node: nd, uz: 1 }); }
      else sup.push({ node: nd, uz: 1 });
    });
    return { nodes: nodes, elems: elems, sup: sup, nodal: [], supNodes: supNodes, xOf: function (n) { return nodes[n][0]; } };
  }
  function influence(m, fn, list) {
    var keep = m.nodal; var out = list.map(function (nd) { m.nodal = [{ node: nd, Fz: -1 }]; return fn(solve(m)); }); m.nodal = keep; return out;
  }
  MK.fem = { solve: solve, beam: beam, influence: influence };

  /* ================= MCT (tệp lệnh văn bản của MIDAS) =================
     MK.mct.build(o) → chuỗi MCT. o = {
       plane: 'XZ' | '3D'  (mặc định 'XZ'),
       mats:  [{ id, name, E, nu, a, g, type: 'CONC'|'STEEL' }]                     (vật liệu bê tông/người dùng nhập E (kN/m²), ν, hệ số giãn nở, trọng lượng riêng kN/m³),
       secs:  [{ id, name, b, h }]                            (chữ nhật đặc SB, m),
       nodes: [[id, X, Y, Z]], elems: [[id, 'BEAM'|'TRUSS', mat, sec, i, j, beta]],
       cons:  [[danh sách nút, '111100']],
       cases: [[tên, 'D'|'L'|…, mô tả không dấu]],
       loads: { 'tên trường hợp': { self: true, nodal: [[nút, Fx, Fy, Fz, Mx, My, Mz]], beam: [[phần tử, q1, q2, x1, x2]] (tải phân bố theo GZ, x tương đối 0..1) } } }
     Đơn vị luôn KN, M. */
  function num(v) { if (typeof v === 'string') return v; if (Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-3 && v !== 0)) return v.toExponential(4).replace('e+', 'e+00').replace(/e\+0*(\d{3})/, 'e+$1').replace(/e-(\d)$/, 'e-00$1').replace(/e-(\d\d)$/, 'e-0$1'); return String(+v.toFixed(6)); }
  function build(o) {
    var L = [], p = function (s) { L.push(s); };
    p('; MIDAS/Civil MCT - sach "MIDAS/Civil cho ky su cau"'); p('*UNIT'); p('; FORCE, LENGTH, HEAT, TEMPER'); p('   KN, M, KJ, C');
    p('*STRUCTYPE'); p('; iSTYP, iMASS, iSMAS, bMASSOFFSET, bSELFWEIGHT, GRAV, TEMP, bALIGNBEAM, bALIGNSLAB, bROTRIGID');
    p('   ' + (o.plane === '3D' ? 0 : 1) + ', 1, 1, NO, YES, 9.806, 0, NO, NO, NO');
    p('*MATERIAL'); p('; iMAT, TYPE, MNAME, SPHEAT, HEATCO, PLAST, TUNIT, bMASS, DAMPRATIO, 2, ELAST, POISN, THERMAL, DEN, MASS');
    (o.mats || []).forEach(function (m) { var ty = m.type === 'STEEL' ? 'STEEL' : 'CONC '; p('   ' + m.id + ', ' + ty + ', ' + m.name + ', 0, 0, , C, NO, ' + (m.type === 'STEEL' ? '0.02' : '0.05') + ', 2, ' + num(m.E) + ', ' + num(m.nu) + ', ' + num(m.a || 1e-5) + ', ' + num(m.g) + ', 0'); });
    p('*SECTION'); p('; iSEC, TYPE, SNAME, [OFFSET], bSD, bWE, SHAPE, 2, H, B, ...');
    (o.secs || []).forEach(function (s) { p('   ' + s.id + ', DBUSER, ' + s.name + ', CC, 0, 0, 0, 0, 0, 0, YES, NO, SB , 2, ' + num(s.h) + ', ' + num(s.b) + ', 0, 0, 0, 0, 0, 0, 0, 0'); });
    p('*NODE'); p('; iNO, X, Y, Z');
    o.nodes.forEach(function (n) { p('   ' + n[0] + ', ' + num(n[1]) + ', ' + num(n[2]) + ', ' + num(n[3])); });
    p('*ELEMENT'); p('; iEL, TYPE, iMAT, iPRO, iN1, iN2, ANGLE, iSUB');
    o.elems.forEach(function (e) { p('   ' + e[0] + ', ' + e[1] + ', ' + e[2] + ', ' + e[3] + ', ' + e[4] + ', ' + e[5] + ', ' + (e[6] || 0) + ', 0'); });
    p('*CONSTRAINT'); p('; NODE_LIST, CONST(Dx,Dy,Dz,Rx,Ry,Rz), GROUP');
    (o.cons || []).forEach(function (c) { p('   ' + c[0] + ', ' + c[1] + ', '); });
    p('*STLDCASE'); p('; LCNAME, LCTYPE, DESC');
    (o.cases || []).forEach(function (c) { p('   ' + c[0] + ', ' + c[1] + ', ' + (c[2] || '')); });
    (o.cases || []).forEach(function (c) {
      var ld = (o.loads || {})[c[0]]; if (!ld) return;
      p('*USE-STLD, ' + c[0]);
      if (ld.self) { p('*SELFWEIGHT'); p('; X, Y, Z, GROUP'); p('   0, 0, -1, '); }
      if (ld.nodal && ld.nodal.length) { p('*CONLOAD'); p('; NODE_LIST, FX, FY, FZ, MX, MY, MZ, GROUP'); ld.nodal.forEach(function (n) { p('   ' + n.map(num).join(', ') + ', '); }); }
      if (ld.beam && ld.beam.length) {
        p('*BEAMLOAD'); p('; ELEM_LIST, CMD, TYPE, DIR, bPROJ, [ECCEN], [VALUE], GROUP');
        ld.beam.forEach(function (b) { var x1 = b[3] === undefined ? 0 : b[3], x2 = b[4] === undefined ? 1 : b[4];
          p('   ' + b[0] + ', BEAM, UNILOAD, GZ, NO, NO, aDir[1], , , , ' + num(x1) + ', ' + num(b[1]) + ', ' + num(x2) + ', ' + num(b[2] === undefined ? b[1] : b[2]) + ', 0, 0, 0, 0, , NO, 0, 0, NO, '); });
      }
    });
    p('*ENDDATA');
    return L.join('\n') + '\n';
  }
  /* Dầm giản đơn nằm theo X: L (m), n phần tử, q (kN/m, dương = hướng xuống), E, b, h, g */
  function beamModel(o) {
    var nodes = [], elems = [], n = o.n, i;
    for (i = 0; i <= n; i++) nodes.push([i + 1, o.L * i / n, 0, 0]);
    for (i = 1; i <= n; i++) elems.push([i, 'BEAM', 1, 1, i, i + 1, 0]);
    var beam = [[n > 1 ? '1to' + n : '1', -o.q]];
    return { plane: 'XZ', mats: [{ id: 1, name: o.matName || 'BT', E: o.E, nu: 0.2, a: 1e-5, g: o.g }], secs: [{ id: 1, name: 'R' + Math.round(o.b * 100) + 'x' + Math.round(o.h * 100), b: o.b, h: o.h }],
      nodes: nodes, elems: elems, cons: [['1', '111100'], [String(n + 1), '011100']],
      cases: [['BT', 'D', 'Trong luong ban than'], ['Q', 'D', 'Tai rai deu q']], loads: { BT: { self: true }, Q: { beam: beam } } };
  }
  MK.mct = { build: build, beam: beamModel, num: num };
})();
