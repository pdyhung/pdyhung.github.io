/* ch11_dan.js — Thư viện dàn (window.CH11) + widget "ch11_dan": dàn Warren/Pratt chịu tải nút, tô màu kéo/nén.
   Nạp cùng mã trong trình duyệt và trong Node (tools/src/ch11.js). Giải bằng MK.fem.solve (phần tử truss, mặt phẳng X–Z). */
(function () {
  'use strict';
  var MKx = (typeof window !== 'undefined' && window.MK) || null;
  var CH11 = window.CH11 = window.CH11 || {};
  var KIND = { D: 'Cánh dưới', T: 'Cánh trên', X: 'Xiên', V: 'Đứng' };
  CH11.AR = { D: 0.04, T: 0.04, X: 0.0256, V: 0.0144 };   /* diện tích mỗi nhóm (m²), số liệu do sách đặt */
  /* Dựng dàn: o = {type:'warren'|'pratt', L, h, n (chẵn), E (kN/m²), AR} */
  CH11.truss = function (o) {
    var n = Math.max(4, 2 * Math.round(o.n / 2)), L = o.L, h = o.h, d = L / n, AR = o.AR || CH11.AR, E = o.E || 2e8, i, p;
    var nodes = [], mem = [], pratt = o.type === 'pratt';
    for (i = 0; i <= n; i++) nodes.push([i * d, 0]);
    for (i = 1; i <= n - 1; i++) nodes.push([i * d, h]);
    var top = function (k) { return n + k; };
    function add(a, b, k, idx) { mem.push({ i: a, j: b, k: k, id: k + idx, name: KIND[k] + ' ' + k + idx, A: AR[k] }); }
    for (i = 1; i <= n; i++) add(i - 1, i, 'D', i);
    for (i = 1; i <= n - 2; i++) add(top(i), top(i + 1), 'T', i);
    for (p = 1; p <= n; p++) {
      var a, b;
      if (pratt) {
        if (p === 1) { a = 0; b = top(1); } else if (p === n) { a = n; b = top(n - 1); }
        else if (p <= n / 2) { a = top(p - 1); b = p; } else { a = top(p); b = p - 1; }
      } else {
        if (p % 2 === 1) { a = p - 1; b = top(p); } else { a = top(p - 1); b = p; }
      }
      add(a, b, 'X', p);
    }
    for (i = 1; i <= n - 1; i++) add(i, top(i), 'V', i);
    var model = { nodes: nodes, elems: mem.map(function (m) { return { n: [m.i, m.j], E: E, A: m.A, I: 1e-4, type: 'truss', loads: [] }; }),
      sup: [{ node: 0, ux: 1, uz: 1 }, { node: n, uz: 1 }], nodal: [] };
    mem.forEach(function (m) { var dx = nodes[m.j][0] - nodes[m.i][0], dz = nodes[m.j][1] - nodes[m.i][1]; m.len = Math.sqrt(dx * dx + dz * dz); });
    return { n: n, L: L, h: h, d: d, nodes: nodes, mem: mem, model: model, top: top, E: E };
  };
  /* Tải nút: P[k] (kN, dương = hướng xuống) tại nút dưới k = 0…n */
  CH11.solve = function (T, P) {
    T.model.nodal = []; P.forEach(function (v, k) { if (v) T.model.nodal.push({ node: k, Fz: -v }); });
    var s = MKx.fem.solve(T.model), N = T.mem.map(function (m, e) { return s.at(e, 0).N; }), dz = 0;
    for (var k = 0; k <= T.n; k++) dz = Math.max(dz, -s.d[k][1]);
    return { N: N, Ra: s.R[0][1], Rb: s.R[T.n][1], dz: dz, sol: s };
  };
  /* Tải rải đều q (kN/m) quy về nút: nút giữa q·d, nút đầu q·d/2 */
  CH11.udl = function (T, q) { var P = []; for (var k = 0; k <= T.n; k++) P.push(q * T.d * (k === 0 || k === T.n ? 0.5 : 1)); return P; };
  /* Đường ảnh hưởng mọi thanh: IL[e][k] = N của thanh e khi lực đơn vị (xuống) đặt tại nút dưới k */
  CH11.il = function (T) {
    var IL = T.mem.map(function () { return []; }), k;
    for (k = 0; k <= T.n; k++) { var P = new Array(T.n + 1).fill(0); P[k] = 1; var r = CH11.solve(T, P); r.N.forEach(function (v, e) { IL[e].push(v); }); }
    return IL;
  };
  /* Giá trị ĐAH tại x (nội suy tuyến tính giữa các nút dưới) */
  CH11.yAt = function (y, d, x) {
    var n = y.length - 1; if (x < 0 || x > n * d) return 0;
    var k = Math.min(n - 1, Math.floor(x / d + 1e-12)), t = x / d - k; return y[k] * (1 - t) + y[k + 1] * t;
  };
  /* Diện tích phần dương/âm của ĐAH */
  CH11.areas = function (y, d) {
    var pos = 0, neg = 0;
    for (var k = 0; k < y.length - 1; k++) {
      var a = y[k], b = y[k + 1];
      if (a * b >= 0) { var A = (a + b) / 2 * d; if (A >= 0) pos += A; else neg += A; }
      else { var z = d * Math.abs(a) / (Math.abs(a) + Math.abs(b)); if (a > 0) { pos += a * z / 2; neg -= Math.abs(b) * (d - z) / 2; } else { neg -= Math.abs(a) * z / 2; pos += b * (d - z) / 2; } }
    }
    return { pos: pos, neg: neg };
  };
  /* Trục xe: 'truck' (35,145,145 cách 4,3 và v), 'tandem' (110, 110 cách 1,2). Trả về [{o, P}] với o = khoảng cách phía sau trục đầu */
  CH11.axles = function (type, v) {
    return type === 'tandem' ? [{ o: 0, P: 110 }, { o: 1.2, P: 110 }] : [{ o: 0, P: 35 }, { o: 4.3, P: 145 }, { o: 4.3 + (v || 4.3), P: 145 }];
  };
  /* Quét xe dọc dàn: trả về {max, min, x0max, dirmax, x0min, dirmin} (giá trị cho xe chưa nhân hệ số) */
  CH11.scan = function (y, d, ax, step) {
    var L = (y.length - 1) * d, ext = ax[ax.length - 1].o, best = { max: -1e18, min: 1e18 }; step = step || 0.1;
    for (var dir = 1; dir >= -1; dir -= 2) {
      for (var x0 = -ext - 1; x0 <= L + ext + 1; x0 += step) {
        var s = 0; ax.forEach(function (a) { s += a.P * CH11.yAt(y, d, x0 - dir * a.o); });
        if (s > best.max) { best.max = s; best.x0max = x0; best.dirmax = dir; }
        if (s < best.min) { best.min = s; best.x0min = x0; best.dirmin = dir; }
      }
    }
    return best;
  };
  /* Tổng hợp nội lực thanh e: par = {DC, DW (kN/m trên một mặt dàn), g, IM, qn, gn, v, gam: [γDC, γDW, γLL, γng]} */
  CH11.live = function (T, IL, e, par) {
    var y = IL[e], d = T.d, ar = CH11.areas(y, d), r = {};
    function sum(P) { var s = 0; P.forEach(function (p, k) { s += p * y[k]; }); return s; }
    r.dc = sum(CH11.udl(T, par.DC)); r.dw = sum(CH11.udl(T, par.DW));
    r.truck = CH11.scan(y, d, CH11.axles('truck', par.v), 0.1); r.tandem = CH11.scan(y, d, CH11.axles('tandem'), 0.1);
    r.lane = { max: 9.3 * ar.pos, min: 9.3 * ar.neg }; r.ng = { max: par.qn * par.gn * ar.pos, min: par.qn * par.gn * ar.neg };
    r.K = { max: par.g * (par.IM * r.truck.max + r.lane.max), min: par.g * (par.IM * r.truck.min + r.lane.min) };
    r.M = { max: par.g * (par.IM * r.tandem.max + r.lane.max), min: par.g * (par.IM * r.tandem.min + r.lane.min) };
    var gm = par.gam || [1.25, 1.5, 1.75, 1.75];
    r.th1 = { max: gm[0] * r.dc + gm[1] * r.dw + gm[2] * r.K.max + gm[3] * r.ng.max, min: gm[0] * r.dc + gm[1] * r.dw + gm[2] * r.K.min + gm[3] * r.ng.min };
    r.th2 = { max: gm[0] * r.dc + gm[1] * r.dw + gm[2] * r.M.max + gm[3] * r.ng.max, min: gm[0] * r.dc + gm[1] * r.dw + gm[2] * r.M.min + gm[3] * r.ng.min };
    r.ar = ar; return r;
  };
  /* Sức kháng danh định kiểu AASHTO LRFD (tính nhanh): A (m²), r (m), KL (m), Fy, E (kN/m²) */
  CH11.cap = function (A, r, KL, Fy, E) {
    var Po = Fy * A, lam = Math.pow(KL / (r * Math.PI), 2) * Fy / E, Pn = lam <= 2.25 ? Math.pow(0.66, lam) * Po : 0.88 * Po / lam;
    return { slender: KL / r, Pn: Pn, phiPn: 0.9 * Pn, Ty: 0.95 * Po, lam: lam };
  };
  CH11.fillSelect = function (sel, opts, keep) { sel.innerHTML = ''; opts.forEach(function (o) { var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; sel.appendChild(op); }); sel.value = keep; };
  CH11.f1 = function (x) { return MKx.f(x, 1); };
  /* Màu theo lực dọc: kéo xanh dương, nén đỏ */
  CH11.colN = function (C, N, Nmax) { if (Math.abs(N) < 1e-6 * Math.max(1, Nmax)) return C.muted; return N > 0 ? C.blue : C.red; };

  if (typeof GeoWidget === 'undefined') return;
  GeoWidget.register('ch11_dan', function (ui, el) {
    var st = { type: 'warren', L: 48, h: 8, n: 8, P: 100, sel: 'D4', res: null, T: null };
    var g = ui.group('Dàn và tải nút');
    ui.select({ label: 'Loại dàn', value: st.type, options: [['warren', 'Warren có thanh đứng'], ['pratt', 'Pratt']], onChange: function (v) { st.type = v; build(); } }, g);
    [['L', 'Nhịp L (m)', 12, 120, 1], ['h', 'Chiều cao h (m)', 3, 20, 0.5], ['n', 'Số khoang n (chẵn)', 4, 12, 2], ['P', 'Tải mỗi nút P (kN)', 0, 1000, 10]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = p[0] === 'n' ? Math.max(4, Math.min(12, 2 * Math.round(v / 2))) : v; build(); } }, g);
    });
    var selBox = ui.select({ label: 'Thanh cần xem', value: st.sel, options: [['D4', 'Cánh dưới D4']], onChange: function (v) { st.sel = v; draw(); } }, g);
    var out = ui.readout([['info', 'Số nút / thanh / m + r'], ['R', 'Phản lực mỗi gối'], ['tmax', 'Kéo lớn nhất'], ['cmax', 'Nén lớn nhất'], ['sel', 'Thanh đang chọn'], ['hand', 'Tính tay N cánh dưới giữa'], ['dz', 'Võng lớn nhất']]);
    var K = MK.svg(ui, 620, 306, draw);
    function build() {
      st.T = CH11.truss({ type: st.type, L: st.L, h: st.h, n: st.n });
      var P = new Array(st.T.n + 1).fill(st.P); P[0] = P[st.T.n] = st.P / 2;
      st.res = CH11.solve(st.T, P);
      var opts = st.T.mem.map(function (m) { return [m.id, m.name]; });
      var keep = opts.some(function (o) { return o[0] === st.sel; }) ? st.sel : 'D' + (st.T.n / 2);
      st.sel = keep;
      CH11.fillSelect(selBox, opts, keep);
      draw();
    }
    function draw() {
      var T = st.T, r = st.res; if (!T) return;
      var C = K.C(); K.clear();
      var x0 = 40, sx = 540 / T.L, y0 = 235, hh = 140;
      function X(i) { return x0 + T.nodes[i][0] * sx; }
      function Y(i) { return y0 - T.nodes[i][1] / T.h * hh; }
      var Nm = 0; r.N.forEach(function (v) { Nm = Math.max(Nm, Math.abs(v)); });
      T.mem.forEach(function (m, e) {
        var w = 2 + 7 * Math.abs(r.N[e]) / Math.max(Nm, 1e-9), isSel = m.id === st.sel;
        K.line(X(m.i), Y(m.i), X(m.j), Y(m.j), { stroke: CH11.colN(C, r.N[e], Nm), 'stroke-width': isSel ? w + 3 : w, 'stroke-linecap': 'round', opacity: isSel ? 1 : 0.85 });
        if (isSel) K.line(X(m.i), Y(m.i), X(m.j), Y(m.j), { stroke: C.yellow, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
      });
      T.nodes.forEach(function (p, i) { K.circle(X(i), Y(i), 4, { fill: C.text }); });
      K.poly([[X(0), y0 + 5], [X(0) - 13, y0 + 28], [X(0) + 13, y0 + 28]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      K.poly([[X(T.n), y0 + 5], [X(T.n) - 13, y0 + 28], [X(T.n) + 13, y0 + 28]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      K.circle(X(T.n), y0 + 33, 5, { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      for (var k = 0; k <= T.n; k++) K.arrow(X(k), y0 + 8, X(k), y0 + 44, C.orange, 1.5);
      K.dim(X(0), X(T.n), 24, 'L = ' + MK.f(T.L, 1) + ' m', C.muted);
      K.text(x0, 62, 'xanh: kéo   đỏ: nén   (độ dày ∝ |N|)', { 'font-size': 18, fill: C.muted });
      K.text(x0 + 540, 62, 'h = ' + MK.f(T.h, 1) + ' m (không đúng tỉ lệ)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      var si = -1; T.mem.forEach(function (m, e) { if (m.id === st.sel) si = e; });
      var tm = 0, cm = 0, tn = '', cn = ''; r.N.forEach(function (v, e) { if (v > tm) { tm = v; tn = T.mem[e].id; } if (v < cm) { cm = v; cn = T.mem[e].id; } });
      var hand = momentHand(T, st.P, T.n / 2);
      out('info', (T.nodes.length) + ' nút, ' + T.mem.length + ' thanh, ' + (T.mem.length + 3) + ' = 2×' + T.nodes.length);
      out('R', MK.f(r.Ra, 1) + ' kN (' + MK.f(r.Rb, 1) + ')');
      out('tmax', MK.f(tm, 1) + ' kN (' + tn + ')');
      out('cmax', MK.f(cm, 1) + ' kN (' + cn + ')');
      out('sel', si >= 0 ? MK.f(r.N[si], 1) + ' kN, dài ' + MK.f(T.mem[si].len, 2) + ' m' : '—');
      out('hand', MK.f(hand, 1) + ' kN');
      out('dz', MK.f(r.dz * 1000, 1) + ' mm');
      K.text(x0 + 270, 296, 'P = ' + MK.f(st.P, 0) + ' kN mỗi nút (đầu: P/2)', { 'font-size': 18, fill: C.orange, 'text-anchor': 'middle' });
    }
    /* tính tay N cánh dưới khoang giữa D(n/2): mô men tại nút trên gặp nhau của cánh trên và xiên, chia cho h */
    function momentHand(T, P, k) {
      var xc = 0; T.mem.forEach(function (m) { if (m.id === 'X' + k) { var t = m.i >= T.n + 1 ? m.i : m.j; xc = T.nodes[t][0]; } });
      var R = P * T.n / 2, Mx = R * xc;
      for (var j = 0; j * T.d < xc - 1e-9; j++) Mx -= (j === 0 ? P / 2 : P) * (xc - j * T.d);
      return Mx / T.h;
    }
    build();
    el.__debug = function () { return st; };
  });
})();
