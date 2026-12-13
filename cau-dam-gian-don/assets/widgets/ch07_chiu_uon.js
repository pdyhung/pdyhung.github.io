/* ch07_chiu_uon.js */
(function () {
  'use strict';
  var f = function (x, d) { var s = (+x).toFixed(d === undefined ? 2 : d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return s.join(','); };

  /* svgKit: vẽ SVG trong ui.stage, tự vẽ lại khi đổi giao diện sáng/tối */
  function svgKit(ui, W, H, redraw) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('role', 'img');
    svg.style.cssText = 'width:100%;height:auto;display:block;max-height:520px';
    ui.stage.appendChild(svg);
    ui.stage.style.height = 'auto'; ui.stage.style.minHeight = '0'; ui.stage.style.padding = '6px';
    function cv(n, d) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d; }
    function C() {
      var dk = document.documentElement.getAttribute('data-theme') === 'dark';
      return { dark: dk, text: cv('--text', '#1f2328'), muted: cv('--muted', '#5d6670'),
        blue: dk ? '#5b9dff' : '#1f6feb', orange: dk ? '#ff9b4a' : '#e8590c', green: dk ? '#3fb950' : '#1a7f37',
        red: dk ? '#ff6b6b' : '#cf222e', purple: dk ? '#b392f0' : '#8250df', yellow: dk ? '#e3b341' : '#bf8700',
        concrete: dk ? '#59606b' : '#d6d1c4', concrete2: dk ? '#6e7683' : '#bdb6a6', soil: dk ? '#5a4a33' : '#e9dcc0',
        asphalt: dk ? '#2b2f36' : '#555b63', water: dk ? 'rgba(91,157,255,.25)' : 'rgba(31,111,235,.15)' };
    }
    function el(tag, a, txt) {
      var e = document.createElementNS(NS, tag);
      for (var k in a) if (a[k] !== undefined) e.setAttribute(k, a[k]);
      if (txt !== undefined) e.textContent = txt;
      svg.appendChild(e); return e;
    }
    function poly(pts, a) { a = a || {}; a.points = pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); return el('polygon', a); }
    function line(x1, y1, x2, y2, a) { a = a || {}; a.x1 = x1; a.y1 = y1; a.x2 = x2; a.y2 = y2; return el('line', a); }
    function text(x, y, s, a) { a = a || {}; a.x = x; a.y = y; if (!a['font-size']) a['font-size'] = 22; return el('text', a, s); }
    function dim(x1, x2, y, s, col) { line(x1, y, x2, y, { stroke: col, 'stroke-width': 1 }); line(x1, y - 5, x1, y + 5, { stroke: col }); line(x2, y - 5, x2, y + 5, { stroke: col }); text((x1 + x2) / 2, y - 6, s, { fill: col, 'text-anchor': 'middle', 'font-size': 20 }); }
    new MutationObserver(function () { redraw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return { svg: svg, el: el, poly: poly, line: line, text: text, dim: dim, C: C, clear: function () { while (svg.firstChild) svg.removeChild(svg.firstChild); } };
  }



  /* ===== Động cơ tính: tương thích biến dạng (TCVN 11823 / AASHTO LRFD, Phần 5) ===== */
  function beta1(fc) { return fc <= 28 ? 0.85 : Math.max(0.65, 0.85 - 0.05 * (fc - 28) / 7); }
  function phiOf(et) { return et >= 0.005 ? 0.9 : (et <= 0.002 ? 0.75 : 0.75 + 0.15 * (et - 0.002) / 0.003); }
  function bars2D(S) {
    var out = [], i, j;
    if (S.shape === 'circ') { var R = S.h / 2, Rs = R - S.dc; for (i = 0; i < S.n; i++) { var t = 2 * Math.PI * i / S.n; out.push({ x: R + Rs * Math.sin(t), y: R - Rs * Math.cos(t) }); } return out; }
    var nx = Math.max(2, Math.round(S.nx)), ny = Math.max(2, Math.round(S.ny)), dx = (S.b - 2 * S.dc) / (nx - 1), dy = (S.h - 2 * S.dc) / (ny - 1);
    for (i = 0; i < nx; i++) { out.push({ x: S.dc + i * dx, y: S.dc }); out.push({ x: S.dc + i * dx, y: S.h - S.dc }); }
    for (j = 1; j < ny - 1; j++) { out.push({ x: S.dc, y: S.dc + j * dy }); out.push({ x: S.b - S.dc, y: S.dc + j * dy }); }
    return out;
  }
  function axisSec(S, about) {
    var bs = bars2D(S), circ = S.shape === 'circ';
    if (circ || about !== 'y') return { shape: circ ? 'circ' : 'rect', b: circ ? S.h : S.b, h: S.h, fc: S.fc, fy: S.fy, Es: 200000, bars: bs.map(function (p) { return { y: p.y, A: S.A1 }; }) };
    return { shape: 'rect', b: S.h, h: S.b, fc: S.fc, fy: S.fy, Es: 200000, bars: bs.map(function (p) { return { y: p.x, A: S.A1 }; }) };
  }
  function sec(S, c) {
    var a = Math.min(beta1(S.fc) * c, S.h), Ac, yc, i, bar;
    if (S.shape === 'circ') {
      var R = S.h / 2;
      if (a <= 0) { Ac = 0; yc = 0; } else if (a >= 2 * R) { Ac = Math.PI * R * R; yc = R; }
      else { var ch = 2 * Math.sqrt(2 * R * a - a * a); Ac = R * R * Math.acos((R - a) / R) - (R - a) * ch / 2; yc = R - ch * ch * ch / (12 * Ac); }
    } else { Ac = S.b * a; yc = a / 2; }
    var Cc = 0.85 * S.fc * Ac / 1000, P = Cc, M = Cc * (S.h / 2 - yc) / 1000, dt = 0;
    for (i = 0; i < S.bars.length; i++) {
      bar = S.bars[i]; dt = Math.max(dt, bar.y);
      var eps = 0.003 * (c - bar.y) / c, fs = Math.max(-S.fy, Math.min(S.fy, S.Es * eps));
      if (eps > 0 && bar.y < a) fs -= 0.85 * S.fc;
      var F = bar.A * fs / 1000; P += F; M += F * (S.h / 2 - bar.y) / 1000;
    }
    var et = 0.003 * (dt - c) / c, phi = phiOf(et);
    return { c: c, a: a, Pn: P, Mn: M, et: et, phi: phi, Pr: phi * P, Mr: phi * M, dt: dt };
  }
  function pmCurve(S) {
    var Ast = 0, i; for (i = 0; i < S.bars.length; i++) Ast += S.bars[i].A;
    var Ag = S.shape === 'circ' ? Math.PI * S.h * S.h / 4 : S.b * S.h;
    var Po = (0.85 * S.fc * (Ag - Ast) + S.fy * Ast) / 1000, kmax = S.shape === 'circ' ? 0.85 : 0.80, Prmax = 0.75 * kmax * Po;
    var dt = 0; for (i = 0; i < S.bars.length; i++) dt = Math.max(dt, S.bars[i].y);
    var N = 260, cmax = S.h * 40, cmin = dt * 0.004, poly = [{ M: 0, P: Prmax }], npoly = [{ M: 0, P: kmax * Po }], pts = [];
    for (i = 0; i <= N; i++) {
      var c = cmax * Math.pow(cmin / cmax, i / N), q = sec(S, c); pts.push(q);
      poly.push({ M: Math.max(q.Mr, 0), P: Math.min(q.Pr, Prmax) });
      npoly.push({ M: Math.max(q.Mn, 0), P: Math.min(q.Pn, kmax * Po) });
    }
    poly.push({ M: 0, P: -0.9 * S.fy * Ast / 1000 }); npoly.push({ M: 0, P: -S.fy * Ast / 1000 });
    return { poly: poly, npoly: npoly, pts: pts, Po: Po, Prmax: Prmax, Ast: Ast, Ag: Ag, kmax: kmax };
  }
  function rayCap(poly, dx, dy) {
    var best = 0, i;
    for (i = 0; i < poly.length - 1; i++) {
      var p = poly[i], q = poly[i + 1], ex = q.M - p.M, ey = q.P - p.P, den = dx * ey - dy * ex;
      if (Math.abs(den) < 1e-12) continue;
      var lam = (p.M * ey - p.P * ex) / den, t = (p.M * dy - p.P * dx) / den;
      if (t >= -1e-9 && t <= 1 + 1e-9 && lam > 0 && lam > best) best = lam;
    }
    return best;
  }
  /* Pr (kN) tại độ lệch tâm e (mm) và Mr = Pr·e */
  function prAtE(cv, e) { var lam = rayCap(cv.poly, Math.abs(e) / 1000, 1); return { Pr: lam, Mr: lam * Math.abs(e) / 1000 }; }
  /* hệ số sử dụng: 1/λ, λ là tỉ lệ kéo dài tia (Mu; Pu) tới mép biểu đồ */
  function utilPM(cv, Mu, Pu) { if (Math.abs(Mu) < 1e-9 && Math.abs(Pu) < 1e-9) return 0; var lam = rayCap(cv.poly, Math.abs(Mu), Pu); return lam > 0 ? 1 / lam : Infinity; }

  function mrAtP(poly, P) {
    var best = 0, i;
    for (i = 0; i < poly.length - 1; i++) {
      var p = poly[i], q = poly[i + 1];
      if ((p.P - P) * (q.P - P) <= 0 && p.P !== q.P) { var t = (P - p.P) / (q.P - p.P), M = p.M + t * (q.M - p.M); if (M > best) best = M; }
    }
    return best;
  }

  function niceTicks(lo, hi, n) {
    var raw = (hi - lo) / n, p = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), m = raw / p, st = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p, out = [], v = Math.ceil(lo / st) * st;
    for (; v <= hi + 1e-9; v += st) out.push(Math.round(v / st) * st);
    return out;
  }
  /* biểu đồ tương tác P-M: trục ngang M (kN·m), trục đứng P (kN) */
  function pmPlot(K, C, cv, X0, Y0, W, H, pts, nominal) {
    var Mmax = 0, Pmax = -1e18, Pmin = 1e18;
    cv.poly.forEach(function (p) { Mmax = Math.max(Mmax, p.M); Pmax = Math.max(Pmax, p.P); Pmin = Math.min(Pmin, p.P); });
    pts.forEach(function (p) { Mmax = Math.max(Mmax, Math.abs(p.M) * 1.05); Pmax = Math.max(Pmax, p.P); Pmin = Math.min(Pmin, p.P); });
    Mmax *= 1.08; var rg = Pmax - Pmin; Pmax += rg * 0.06; Pmin -= rg * 0.04;
    var sx = W / Mmax, sy = H / (Pmax - Pmin);
    var px = function (M) { return X0 + M * sx; }, py = function (P) { return Y0 + H - (P - Pmin) * sy; };
    K.el('rect', { x: X0, y: Y0, width: W, height: H, fill: 'none', stroke: C.muted });
    niceTicks(Pmin, Pmax, 5).forEach(function (v) { K.line(X0, py(v), X0 + W, py(v), { stroke: C.muted, 'stroke-width': 0.5, opacity: 0.4 }); K.text(X0 - 6, py(v) + 6, f(v, 0), { fill: C.muted, 'text-anchor': 'end', 'font-size': 18 }); });
    niceTicks(0, Mmax, W < 300 ? 3 : 5).forEach(function (v) { K.line(px(v), Y0, px(v), Y0 + H, { stroke: C.muted, 'stroke-width': 0.5, opacity: 0.4 }); K.text(px(v), Y0 + H + 22, f(v, 0), { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 }); });
    if (Pmin < 0 && Pmax > 0) K.line(X0, py(0), X0 + W, py(0), { stroke: C.text, 'stroke-width': 1.2 });
    K.text(X0 + W, Y0 + H + 44, 'M (kN·m)', { fill: C.text, 'text-anchor': 'end', 'font-size': 20 });
    K.text(X0 + 4, Y0 - 8, 'P (kN)', { fill: C.text, 'font-size': 20 });
    if (nominal) K.poly(nominal.map(function (p) { return [Math.min(X0 + W, px(p.M)), Math.max(Y0, Math.min(Y0 + H, py(p.P)))]; }), { fill: 'none', stroke: C.muted, 'stroke-width': 1.5, 'stroke-dasharray': '6 4' });
    K.poly(cv.poly.map(function (p) { return [px(p.M), py(p.P)]; }), { fill: C.blue, 'fill-opacity': 0.14, stroke: C.blue, 'stroke-width': 2.5 });
    pts.forEach(function (p) {
      K.el('circle', { cx: px(Math.abs(p.M)), cy: py(p.P), r: 7, fill: p.ok ? C.green : C.red, stroke: C.text });
      if (p.label) K.text(px(Math.abs(p.M)) + 10, py(p.P) - 8, p.label, { fill: p.ok ? C.green : C.red, 'font-size': 18 });
    });
  }
  /* vẽ mặt cắt ngang cốt thép: S{shape,b,h,dc,nx,ny,n,A1} */
  function drawSec(K, C, S, x0, y0, w, h, extra) {
    var bb = S.shape === 'circ' ? S.h : S.b, sc = Math.min(w / bb, h / S.h), pw = bb * sc, ph = S.h * sc, ox = x0 + (w - pw) / 2, oy = y0 + (h - ph) / 2;
    if (S.shape === 'circ') K.el('circle', { cx: ox + pw / 2, cy: oy + ph / 2, r: pw / 2, fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
    else K.el('rect', { x: ox, y: oy, width: pw, height: ph, fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
    var rb = Math.max(3.5, Math.sqrt(4 * S.A1 / Math.PI) / 2 * sc);
    bars2D(S).forEach(function (p) { K.el('circle', { cx: ox + p.x * sc, cy: oy + p.y * sc, r: rb, fill: C.dark || C.text, stroke: C.text }); });
    K.text(ox + pw / 2, oy - 8, (S.shape === 'circ' ? 'D = ' : 'b = ') + f(bb, 0) + ' mm', { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
    if (S.shape !== 'circ') K.text(ox + pw / 2, oy + ph / 2 - 8, 'h = ' + f(S.h, 0), { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
    return { ox: ox, oy: oy, sc: sc, pw: pw, ph: ph };
  }

  GeoWidget.register('ch07_chiu_uon', function (ui, el) {
    var st = { b: 1200, h: 1400, ds: 80, n: 10, dia: 28, fc: 30, fy: 400, Mu: 2600 };
    var g = ui.group('Mặt cắt chữ nhật, cốt thép đơn (mm, MPa, kN·m)');
    ui.number({ label: 'Bề rộng b', value: st.b, min: 100, max: 5000, step: 50, onChange: function (v) { st.b = v; draw(); } }, g);
    ui.number({ label: 'Chiều cao h', value: st.h, min: 100, max: 4000, step: 50, onChange: function (v) { st.h = v; draw(); } }, g);
    ui.number({ label: 'Khoảng cách từ mép kéo tới trọng tâm thép ds', value: st.ds, min: 20, max: 400, step: 5, onChange: function (v) { st.ds = v; draw(); } }, g);
    ui.number({ label: 'Số thanh thép chịu kéo n', value: st.n, min: 1, max: 60, step: 0.01, onChange: function (v) { st.n = v; draw(); } }, g);
    ui.number({ label: 'Đường kính thanh (mm)', value: st.dia, min: 10, max: 40, step: 2, onChange: function (v) { st.dia = v; draw(); } }, g);
    var g2 = ui.group('Vật liệu và tải');
    ui.number({ label: "f'c (MPa)", value: st.fc, min: 20, max: 70, step: 1, onChange: function (v) { st.fc = v; draw(); } }, g2);
    ui.number({ label: 'fy (MPa)', value: st.fy, min: 300, max: 500, step: 10, onChange: function (v) { st.fy = v; draw(); } }, g2);
    ui.number({ label: 'Mô men tính toán Mu (kN·m)', value: st.Mu, min: 0, max: 20000, step: 50, onChange: function (v) { st.Mu = v; draw(); } }, g2);
    var out = ui.readout([['As', 'As = n·π·d²/4 (mm²)'], ['d', 'Chiều cao hữu hiệu d = h − ds (mm)'], ['b1', 'β1'], ['a', 'a = As·fy / (0,85·f\'c·b) (mm)'], ['c', 'c = a / β1 (mm)'], ['et', 'εt = 0,003·(d − c)/c'], ['phi', 'φ'], ['Mn', 'Mn = As·fy·(d − a/2) (kN·m)'], ['pMn', 'φMn (kN·m)'], ['Mcr', 'Mcr = fr·b·h²/6 (kN·m)'], ['Mmin', 'min(1,2·Mcr ; 1,33·Mu) (kN·m)'], ['kt', 'Kết luận']]);
    var K = svgKit(ui, 820, 400, draw);
    function draw() {
      var C = K.C(); K.clear();
      var A1 = Math.PI * st.dia * st.dia / 4, As = st.n * A1, d = st.h - st.ds, b1 = beta1(st.fc);
      var a = As * st.fy / (0.85 * st.fc * st.b), c = a / b1, et = 0.003 * (d - c) / c, phi = phiOf(et);
      var Mn = As * st.fy * (d - a / 2) / 1e6, pMn = phi * Mn, fr = 0.63 * Math.sqrt(st.fc), Mcr = fr * st.b * st.h * st.h / 6 / 1e6;
      var Mmin = Math.min(1.2 * Mcr, 1.33 * st.Mu), okM = pMn >= st.Mu, okMin = pMn >= Mmin, okY = et >= st.fy / 200000, okS = a <= st.h;
      var kt = !okS ? 'a > h: dữ liệu không hợp lý' : !okY ? 'Thép chưa chảy (εt < εy): giảm As' : (okM && okMin ? 'ĐẠT (φMn ≥ Mu và ≥ Mmin)' : (!okM ? 'KHÔNG ĐẠT: φMn < Mu' : 'KHÔNG ĐẠT: φMn < Mmin'));
      /* hình */
      var y0 = 50, hp = 290, sy = hp / st.h, wp = Math.max(90, Math.min(200, st.b / st.h * hp)), xs = 40;
      K.el('rect', { x: xs, y: y0, width: wp, height: hp, fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      var ybar = y0 + (st.h - st.ds) * sy, nb = Math.max(1, Math.min(12, Math.round(st.n)));
      for (var i = 0; i < nb; i++) K.el('circle', { cx: xs + 14 + (wp - 28) * (nb === 1 ? 0.5 : i / (nb - 1)), cy: ybar, r: 5, fill: C.dark || C.text });
      K.text(xs + wp / 2, y0 - 12, 'b = ' + f(st.b, 0), { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(xs + wp + 8, y0 + hp / 2, 'h = ' + f(st.h, 0), { fill: C.text, 'font-size': 20 });
      K.text(xs + wp / 2, y0 + hp + 28, 'As = ' + f(As, 0) + ' mm²', { fill: C.orange, 'text-anchor': 'middle', 'font-size': 20 });
      K.line(xs - 10, y0, xs - 10, y0 + (st.h - st.ds) * sy, { stroke: C.blue }); K.text(xs - 14, y0 + hp / 2, 'd', { fill: C.blue, 'text-anchor': 'end', 'font-size': 20 });
      /* biến dạng */
      var xb = 380, yc = y0 + Math.min(c, st.h) * sy, yd = y0 + d * sy, L = Math.max(-150, Math.min(150, 70 * et / 0.003));
      K.text(xb, y0 - 12, 'Biến dạng', { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
      K.line(xb, y0, xb, y0 + hp, { stroke: C.muted });
      K.poly([[xb, y0], [xb + 70, y0], [xb - L, yd], [xb, yd]], { fill: C.orange, 'fill-opacity': 0.18, stroke: C.orange, 'stroke-width': 2 });
      K.text(xb + 74, y0 + 6, 'εcu = 0,003', { fill: C.orange, 'font-size': 18 });
      K.text(xb + 10, yd + 24, 'εt = ' + f(et, 4), { fill: C.orange, 'font-size': 18 });
      K.line(xb - 140, yc, xb + 100, yc, { stroke: C.purple, 'stroke-dasharray': '5 4' }); K.text(xb + 104, yc + 6, 'c = ' + f(c, 0), { fill: C.purple, 'font-size': 18 });
      /* ứng suất */
      var xr = 600, ay = y0 + Math.min(a, st.h) * sy;
      K.text(xr + 60, y0 - 12, 'Ứng suất', { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
      K.el('rect', { x: xr, y: y0, width: 100, height: Math.max(2, ay - y0), fill: C.blue, 'fill-opacity': 0.3, stroke: C.blue, 'stroke-width': 2 });
      K.text(xr + 108, y0 + 6, '0,85f\'c', { fill: C.blue, 'font-size': 18 });
      K.line(xr + 50, ay, xr + 50, ay, {});
      K.line(xr + 20, y0 + (ay - y0) / 2, xr + 100, y0 + (ay - y0) / 2, { stroke: C.blue, 'stroke-width': 3, 'marker-end': '' });
      K.text(xr + 108, y0 + (ay - y0) / 2 + 24, 'C = ' + f(0.85 * st.fc * st.b * a / 1000, 0) + ' kN', { fill: C.blue, 'font-size': 18 });
      K.line(xr, yd, xr + 100, yd, { stroke: C.red, 'stroke-width': 3 });
      K.text(xr + 108, yd + 6, 'T = ' + f(As * st.fy / 1000, 0) + ' kN', { fill: C.red, 'font-size': 18 });
      K.line(xr - 12, y0 + (ay - y0) / 2, xr - 12, yd, { stroke: C.green }); K.text(xr - 16, (y0 + (ay - y0) / 2 + yd) / 2, 'd − a/2', { fill: C.green, 'text-anchor': 'end', 'font-size': 18 });
      K.text(410, 392, kt, { fill: (okM && okMin && okY && okS) ? C.green : C.red, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 'bold' });
      out('As', f(As, 0)); out('d', f(d, 0)); out('b1', f(b1, 3)); out('a', f(a, 1)); out('c', f(c, 1)); out('et', f(et, 4)); out('phi', f(phi, 3));
      out('Mn', f(Mn, 1)); out('pMn', f(pMn, 1)); out('Mcr', f(Mcr, 1)); out('Mmin', f(Mmin, 1)); out('kt', kt);
      st.As = As; st.d = d; st.a = a; st.c = c; st.et = et; st.phi = phi; st.Mn = Mn; st.pMn = pMn; st.Mcr = Mcr; st.kt = kt;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
