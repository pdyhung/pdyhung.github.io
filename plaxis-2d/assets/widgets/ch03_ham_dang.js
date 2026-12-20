/* ch03_ham_dang.js — Hàm dạng trên một đoạn: phần tử 2 nút (tuyến tính) và 3 nút (bậc hai) nội suy một chuyển vị cho trước; sai số chuyển vị và biến dạng */
(function () {
  'use strict';
  var FN = {
    sin: { ten: 'A·sin(πx/L)', u: function (x, A, L) { return A * Math.sin(Math.PI * x / L); }, d: function (x, A, L) { return A * Math.PI / L * Math.cos(Math.PI * x / L); } },
    par: { ten: '4A·(x/L)(1 − x/L)', u: function (x, A, L) { return 4 * A * (x / L) * (1 - x / L); }, d: function (x, A, L) { return 4 * A / L * (1 - 2 * x / L); } },
    cub: { ten: 'A·(x/L)³', u: function (x, A, L) { return A * Math.pow(x / L, 3); }, d: function (x, A, L) { return 3 * A * x * x / (L * L * L); } }
  };
  /* nội suy trong một phần tử [xa, xb] bằng hàm dạng; trả {u, d} tại x */
  function elem(f, A, L, xa, xb, x, order) {
    var h = xb - xa, s = (x - xa) / h, u1 = f.u(xa, A, L), u2 = f.u(xb, A, L);
    if (order === 1) return { u: (1 - s) * u1 + s * u2, d: (u2 - u1) / h };
    var um = f.u((xa + xb) / 2, A, L);
    return { u: (1 - s) * (1 - 2 * s) * u1 + 4 * s * (1 - s) * um + s * (2 * s - 1) * u2, d: ((4 * s - 3) * u1 + (4 - 8 * s) * um + (4 * s - 1) * u2) / h };
  }
  GeoWidget.register('ch03_ham_dang', function (ui, el) {
    var st = { fn: 'sin', A: 3, L: 6, n: 3, order: 1 };
    var g = ui.group('Chuyển vị cho trước và phần tử');
    ui.select({ label: 'Chuyển vị thật u(x)', value: st.fn, options: [['sin', 'A·sin(πx/L)'], ['par', 'Parabol 4A·(x/L)(1 − x/L)'], ['cub', 'Bậc ba A·(x/L)³']], onChange: function (v) { st.fn = v; draw(); } });
    ui.select({ label: 'Loại phần tử trên đoạn', value: String(st.order), options: [['1', '2 nút (hàm dạng bậc nhất)'], ['2', '3 nút (hàm dạng bậc hai)']], onChange: function (v) { st.order = +v; draw(); } });
    ui.number({ label: 'Biên độ A (mm)', value: st.A, min: 0.5, max: 50, step: 0.5, onChange: function (v) { st.A = v; draw(); } }, g);
    ui.number({ label: 'Chiều dài L (m)', value: st.L, min: 1, max: 40, step: 0.5, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Số phần tử n (nguyên 1–8)', value: st.n, min: 1, max: 8, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, g);
    var out = ui.readout([['n', 'Số phần tử / số nút'], ['eu', 'Sai số chuyển vị lớn nhất'], ['ee', 'Sai số biến dạng lớn nhất'], ['emax', 'Biến dạng thật lớn nhất']]);
    var K = MK.svg(ui, 600, 440, draw);
    function calc() {
      var f = FN[st.fn], i, j, M = 40, U = [], E = [], X = [], eu = 0, ee = 0, umax = 0, emax = 0, h = st.L / st.n;
      for (i = 0; i < st.n; i++) for (j = 0; j <= M; j++) {
        var x = i * h + h * j / M, t = elem(f, st.A, st.L, i * h, (i + 1) * h, x, st.order), ue = f.u(x, st.A, st.L), de = f.d(x, st.A, st.L);
        if (j === M && i < st.n - 1) { /* ngắt đoạn tại nút để thấy bước nhảy biến dạng */ }
        X.push(x); U.push([ue, t.u]); E.push([de, t.d, j === 0 ? i : -1]);
        eu = Math.max(eu, Math.abs(ue - t.u)); ee = Math.max(ee, Math.abs(de - t.d)); umax = Math.max(umax, Math.abs(ue)); emax = Math.max(emax, Math.abs(de));
      }
      return { X: X, U: U, E: E, eu: eu, ee: ee, umax: umax, emax: emax, h: h };
    }
    function draw() {
      var C = K.C(); K.clear(); var c = calc(), L = st.L, n = st.n, o = st.order, x0 = 80, w = 490, i, j;
      function px(x) { return x0 + w * x / L; }
      /* panel 1: chuyển vị */
      var y1 = 50, h1 = 150, lo = -0.2 * st.A, hi = 1.3 * st.A;
      function py(v) { return y1 + h1 * (hi - v) / (hi - lo); }
      K.text(x0, 28, 'Chuyển vị u (mm)', { 'font-size': 18, fill: C.muted });
      K.line(x0, py(0), x0 + w, py(0), { stroke: C.border }); K.line(x0, y1, x0, y1 + h1, { stroke: C.muted });
      K.text(x0 - 8, py(0) + 6, '0', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 - 8, py(st.A) + 6, MK.f(st.A, 1), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      var pe = [], pi = []; for (i = 0; i < c.X.length; i++) { pe.push([px(c.X[i]), py(c.U[i][0])]); }
      K.poly(pe, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      for (i = 0; i < n; i++) { var seg = []; for (j = 0; j <= 40; j++) { var k = i * 41 + j; seg.push([px(c.X[k]), py(c.U[k][1])]); } K.poly(seg, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3 }); }
      for (i = 0; i <= n * o; i++) { var xn = L * i / (n * o), f = FN[st.fn]; K.circle(px(xn), py(f.u(xn, st.A, L)), 6, { fill: i % o === 0 ? C.red : C.bg, stroke: C.red, 'stroke-width': 2.5 }); }
      K.text(x0 + w, 28, 'thật', { 'text-anchor': 'end', 'font-size': 18, fill: C.blue }); K.text(x0 + w - 60, 28, '· nội suy', { 'text-anchor': 'end', 'font-size': 18, fill: C.orange });
      /* panel 2: biến dạng */
      var y2 = 270, h2 = 120, emin = 1e9, emx = -1e9;
      for (i = 0; i < c.E.length; i++) { emin = Math.min(emin, c.E[i][0], c.E[i][1]); emx = Math.max(emx, c.E[i][0], c.E[i][1]); }
      var pad = 0.1 * (emx - emin || 1); emin -= pad; emx += pad;
      function pv(v) { return y2 + h2 * (emx - v) / (emx - emin); }
      K.text(x0, 240, 'Biến dạng ε = du/dx (mm/m)', { 'font-size': 18, fill: C.muted });
      K.line(x0, pv(0), x0 + w, pv(0), { stroke: C.border }); K.line(x0, y2, x0, y2 + h2, { stroke: C.muted });
      K.text(x0 - 8, pv(0) + 6, '0', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      var q = []; for (i = 0; i < c.E.length; i++) q.push([px(c.X[i]), pv(c.E[i][0])]);
      K.poly(q, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      for (i = 0; i < n; i++) { var s2 = []; for (j = 0; j <= 40; j++) { var k2 = i * 41 + j; s2.push([px(c.X[k2]), pv(c.E[k2][1])]); } K.poly(s2, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3 }); }
      for (i = 0; i <= n; i++) K.line(px(L * i / n), y2 + h2, px(L * i / n), y2 + h2 + 10, { stroke: C.muted });
      K.text(x0, 428, '0', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); K.text(x0 + w, 428, MK.f(L, 1) + ' m', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      K.text(x0 + w / 2, 428, 'x (vòng đặc = nút đầu/cuối phần tử, vòng rỗng = nút giữa)', { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted });
      out('n', n + ' phần tử, ' + (n * o + 1) + ' nút'); out('eu', MK.f(c.eu, 3) + ' mm (' + MK.f(100 * c.eu / c.umax, 1) + ' % của đỉnh)');
      out('ee', MK.f(c.ee, 3) + ' mm/m (' + MK.f(100 * c.ee / c.emax, 1) + ' %)'); out('emax', MK.f(c.emax, 3) + ' mm/m');
    }
    draw(); el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
