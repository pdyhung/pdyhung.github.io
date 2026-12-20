/* ch11_gio.js — Hệ liên kết dọc chịu gió: dàn phẳng nằm ngang giải bằng MK.fem (Bài 2). Cần mk.js. */
(function () {
  'use strict';
  var CH11 = window.CH11 = window.CH11 || {};
  /* Dàn gió: hai cánh cách nhau B, n khoang d = L/n, thanh xiên đơn xen kẽ, thanh ngang tại mọi nút.
     Tải gió w (kN/m) quy về nút cánh gió đón; gối (chống chuyển vị ngang) tại hai đầu cánh còn lại. Trả về nội lực. */
  CH11.windTruss = function (L, B, n, w) {
    var d = L / n, nodes = [], mem = [], k;
    for (k = 0; k <= n; k++) nodes.push([k * d, 0]);          /* cánh khuất gió (z = 0), nút 0…n */
    for (k = 0; k <= n; k++) nodes.push([k * d, B]);          /* cánh đón gió (z = B), nút n+1…2n+1 */
    function add(a, b, kind, id) { mem.push({ i: a, j: b, kind: kind, id: id }); }
    for (k = 1; k <= n; k++) add(k - 1, k, 'c', 'C' + k);
    for (k = 1; k <= n; k++) add(n + k, n + k + 1, 'c', 'G' + k);
    for (k = 0; k <= n; k++) add(k, n + 1 + k, 's', 'N' + k);
    for (k = 1; k <= n; k++) { if (k % 2) add(k - 1, n + 1 + k, 'x', 'X' + k); else add(k, n + k, 'x', 'X' + k); }
    var model = { nodes: nodes, elems: mem.map(function (m) { return { n: [m.i, m.j], E: 2e8, A: 0.01, I: 1e-5, type: 'truss', loads: [] }; }),
      sup: [{ node: 0, ux: 1, uz: 1 }, { node: n, uz: 1 }], nodal: [] };
    for (k = 0; k <= n; k++) model.nodal.push({ node: n + 1 + k, Fz: -w * d * (k === 0 || k === n ? 0.5 : 1) });
    var s = window.MK.fem.solve(model);
    return { d: d, n: n, nodes: nodes, mem: mem, N: mem.map(function (m, e) { return s.at(e, 0).N; }), R: -s.R[0][1], sinT: B / Math.sqrt(B * B + d * d) };
  };
  if (typeof GeoWidget === 'undefined') return;
  GeoWidget.register('ch11_gio', function (ui, el) {
    var st = { L: 48, B: 9, n: 8, p: 2.4, hw: 4, share: 0.5 };
    var g = ui.group('Gió ngang và hệ liên kết dọc');
    [['L', 'Nhịp L (m)', 12, 120, 1], ['B', 'Tim hai dàn B (m)', 4, 16, 0.5], ['n', 'Số khoang n', 4, 12, 2], ['p', 'Áp lực gió p (kN/m²)', 0, 6, 0.1], ['hw', 'Chiều cao hứng gió hw (m)', 1, 12, 0.5], ['share', 'Tỉ lệ vào hệ liên kết này', 0, 1, 0.1]].forEach(function (q) {
      ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (v) { st[q[0]] = q[0] === 'n' ? Math.max(4, Math.min(12, 2 * Math.round(v / 2))) : v; draw(); } }, g);
    });
    var out = ui.readout([['w', 'Tải gió w = p·hw·tỉ lệ'], ['R', 'Phản lực đầu (wL/2)'], ['Mw', 'M gió giữa nhịp wL²/8'], ['Nc', 'N cánh giữa nhịp (MK.fem)'], ['hand', 'Tính tay M/B (nút giữa)'], ['Nx', 'N xiên đầu khoang 1'], ['hx', 'Tính tay V/sinθ']]);
    var K = MK.svg(ui, 620, 300, draw);
    function draw() {
      var C = K.C(); K.clear();
      var w = st.p * st.hw * st.share, r = CH11.windTruss(st.L, st.B, st.n, w), n = st.n, d = r.d;
      var x0 = 40, sx = 540 / st.L, yA = 215, yB = 105;
      function X(i) { return x0 + r.nodes[i][0] * sx; }
      function Y(i) { return r.nodes[i][1] === 0 ? yA : yB; }
      var Nm = 0; r.N.forEach(function (v) { Nm = Math.max(Nm, Math.abs(v)); });
      r.mem.forEach(function (m, e) {
        var wd = 2 + 6 * Math.abs(r.N[e]) / Math.max(Nm, 1e-9);
        K.line(X(m.i), Y(m.i), X(m.j), Y(m.j), { stroke: CH11.colN(C, r.N[e], Nm), 'stroke-width': m.kind === 'c' ? wd + 1 : wd, 'stroke-linecap': 'round' });
      });
      r.nodes.forEach(function (p, i) { K.circle(X(i), Y(i), 4, { fill: C.text }); });
      for (var k = 0; k <= n; k++) K.arrow(X(n + 1 + k), yB - 42, X(n + 1 + k), yB - 8, C.orange, 1.5);
      K.text(x0 + 270, yB - 52, 'gió ngang  w = ' + MK.f(w, 2) + ' kN/m', { 'font-size': 18, fill: C.orange, 'text-anchor': 'middle' });
      K.poly([[X(0), yA + 4], [X(0) - 12, yA + 26], [X(0) + 12, yA + 26]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      K.poly([[X(n), yA + 4], [X(n) - 12, yA + 26], [X(n) + 12, yA + 26]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      K.dim(X(0), X(n), yA + 60, 'L = ' + MK.f(st.L, 1) + ' m', C.muted);
      K.text(x0, 28, 'Hệ liên kết dọc (nhìn từ trên xuống), xanh: kéo, đỏ: nén', { 'font-size': 18, fill: C.muted });
      var mid = n / 2, Mw = w * st.L * st.L / 8, Rr = w * st.L / 2;
      var cIdx = r.mem.findIndex(function (m) { return m.id === 'C' + mid; });
      var xc = (mid % 2 === 1 ? mid : mid - 1) * d; /* nút ngang có xiên: tính mô men tại nút chéo giữa cánh C(mid) */
      var xi = r.mem[r.mem.findIndex(function (m) { return m.id === 'X' + mid; })]; var xn = r.nodes[xi.i][0]; if (r.nodes[xi.i][1] === 0 && r.nodes[xi.j][1] !== 0) xn = r.nodes[xi.j][0]; /* nút cánh đón gió của xiên */
      var Mx = Rr * xn - w * d / 2 * xn; for (var j = 1; j * d < xn - 1e-9; j++) Mx -= w * d * (xn - j * d);
      var V1 = Rr - w * d / 2;
      out('w', MK.f(w, 2) + ' kN/m');
      out('R', MK.f(Rr, 1) + ' kN');
      out('Mw', MK.f(Mw, 1) + ' kN·m');
      out('Nc', MK.f(r.N[cIdx], 1) + ' kN');
      out('hand', MK.f(Mx / st.B, 1) + ' kN');
      out('Nx', MK.f(r.N[r.mem.findIndex(function (m) { return m.id === 'X1'; })], 1) + ' kN');
      out('hx', MK.f(V1 / r.sinT, 1) + ' kN (|N|)');
      st.res = { w: w, Mw: Mw, Nc: r.N[cIdx], hand: Mx / st.B, X1: r.N[r.mem.findIndex(function (m) { return m.id === 'X1'; })], hx: V1 / r.sinT };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
