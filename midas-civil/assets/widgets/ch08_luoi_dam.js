/* ch08_luoi_dam.js — Phân bố ngang: dầm ngang trên các gối đàn hồi (độ cứng dầm chủ), so với Courbon */
(function () {
  'use strict';
  GeoWidget.register('ch08_luoi_dam', function (ui, el) {
    var st = { n: 5, S: 2.3, L: 32.4, Ib: 0.344, Ic: 0.0432, e: 4.6, kind: 'one' };
    var g = ui.group('Dầm ngang và tải');
    [['n', 'Số dầm chủ', 3, 8, 1], ['S', 'Khoảng cách dầm S (m)', 1, 4, 0.05], ['L', 'Nhịp Ltt (m)', 8, 60, 0.5], ['Ib', 'I dầm chủ (m⁴)', 0.05, 2, 0.01], ['Ic', 'I dầm ngang (m⁴)', 0.0005, 0.6, 0.001], ['e', 'Vị trí tải so với tim cầu (m)', -8, 8, 0.1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = p[0] === 'n' ? Math.max(3, Math.round(v)) : v; draw(); } }, g);
    });
    ui.select({ label: 'Dạng tải', value: st.kind, options: [['one', 'Một lực tập trung'], ['axle', 'Trục xe: hai bánh cách nhau 1,8 m']], onChange: function (v) { st.kind = v; draw(); } });
    var keys = []; for (var q = 1; q <= 8; q++) keys.push(['r' + q, 'Dầm ' + q]);
    keys.push(['sum', 'Tổng phản lực'], ['cb', 'Courbon: dầm biên']);
    var out = ui.readout(keys);
    var K = MK.svg(ui, 600, 330, draw);
    function xbeams() { var a = []; for (var i = 0; i < st.n; i++) a.push((i - (st.n - 1) / 2) * st.S); return a; }
    function solve(loads, rigid) {
      var xb = xbeams(), xs = xb.slice();
      loads.forEach(function (l) { if (xs.every(function (v) { return Math.abs(v - l[0]) > 1e-9; })) xs.push(l[0]); });
      xs.sort(function (a, b) { return a - b; });
      var k = 48 * 39944000 * st.Ib / Math.pow(st.L, 3), Ec = rigid ? 1e12 : 26752000, md = { nodes: xs.map(function (x) { return [x, 0]; }), elems: [], sup: [], nodal: [] };
      for (var i = 0; i + 1 < xs.length; i++) md.elems.push({ n: [i, i + 1], E: Ec, A: 1, I: st.Ic, loads: [] });
      xb.forEach(function (x, i) { var nd = xs.findIndex(function (v) { return Math.abs(v - x) < 1e-9; }); md.sup.push(i === 0 ? { node: nd, kx: 1e9, kz: k } : { node: nd, kz: k }); });
      loads.forEach(function (l) { md.nodal.push({ node: xs.findIndex(function (v) { return Math.abs(v - l[0]) < 1e-9; }), Fz: -l[1] }); });
      var sol = MK.fem.solve(md);
      return xb.map(function (x) { var nd = xs.findIndex(function (v) { return Math.abs(v - x) < 1e-9; }); return sol.R[nd][1]; });
    }
    function draw() {
      var C = K.C(); K.clear();
      var loads = st.kind === 'one' ? [[st.e, 1]] : [[st.e - 0.9, 0.5], [st.e + 0.9, 0.5]];
      var R = solve(loads), xb = xbeams(), tot = R.reduce(function (s, v) { return s + v; }, 0);
      var e0 = loads.reduce(function (s, l) { return s + l[0] * l[1]; }, 0), sx2 = xb.reduce(function (s, x) { return s + x * x; }, 0);
      var cb = xb.map(function (x) { return 1 / st.n + e0 * x / sx2; });
      var x0 = 40, wd = 520, half = (st.n - 1) * st.S / 2 + 1.6, sc = wd / (2 * half), X = function (x) { return x0 + (x + half) * sc; };
      var yb0 = 230, hs = 120, mn = Math.min.apply(null, R.concat(cb, [0])), mxv = Math.max.apply(null, R.concat(cb, [0.01]));
      var rng = Math.max(0.3, mxv - mn), Y = function (v) { return yb0 - (v - mn) / rng * hs; };
      K.line(x0, Y(0), x0 + wd, Y(0), { stroke: C.muted });
      R.forEach(function (v, i) {
        K.poly([[X(xb[i]) - 16, Y(0)], [X(xb[i]) + 16, Y(0)], [X(xb[i]) + 16, Y(v)], [X(xb[i]) - 16, Y(v)]], { fill: v >= 0 ? C.fillBlue : C.fillRed, stroke: v >= 0 ? C.blue : C.red, 'stroke-width': 2 });
        K.line(X(xb[i]) - 22, Y(cb[i]), X(xb[i]) + 22, Y(cb[i]), { stroke: C.orange, 'stroke-width': 3, 'stroke-dasharray': '6 3' });
        K.text(X(xb[i]), yb0 + 52, MK.f(v * 100, 1) + '%', { 'text-anchor': 'middle', 'font-size': 18, fill: C.text });
        K.text(X(xb[i]), yb0 + 80, 'D' + (i + 1), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      });
      loads.forEach(function (l) { K.arrow(X(l[0]), 36, X(l[0]), 80, C.red, 3); });
      K.text(x0, 24, 'Đỏ: tải. Cột: đàn hồi. Vạch cam: Courbon (cứng vô hạn)', { 'font-size': 18, fill: C.muted });
      for (var i = 1; i <= 8; i++) out('r' + i, i <= st.n ? MK.f(R[i - 1] * 100, 1) + ' %' : '—');
      out('sum', MK.f(tot * 100, 1) + ' %'); out('cb', MK.f(cb[st.n - 1] * 100, 1) + ' %  (dầm ' + st.n + ')');
      st.R = R; st.cb = cb;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
