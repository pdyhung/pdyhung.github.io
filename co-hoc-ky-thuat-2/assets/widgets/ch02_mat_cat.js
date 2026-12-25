/* ch02_mat_cat.js — Cầu Pratt 6 khoang: dời mặt cắt, chọn nửa. kN, m. */
(function () {
  'use strict';
  var XY = { A: [0, 0], B: [3, 0], C: [6, 0], D: [9, 0], E: [12, 0], F: [15, 0], G: [18, 0], H: [3, 4], I: [6, 4], J: [9, 4], K: [12, 4], L: [15, 4] };
  var MEM = ['AB', 'BC', 'CD', 'DE', 'EF', 'FG', 'HI', 'IJ', 'JK', 'KL', 'AH', 'LG', 'BH', 'CI', 'DJ', 'EK', 'FL', 'HC', 'ID', 'KD', 'LE'];
  var CAT = { 2: ['HI', 'HC', 'BC'], 3: ['IJ', 'ID', 'CD'], 4: ['JK', 'KD', 'DE'], 5: ['KL', 'LE', 'EF'] };
  GeoWidget.register('ch02_mat_cat', function (ui, el) {
    var dau = { k: 3, ben: 'trai', P: 10, W: 0, nut: 'C' }, st = Object.assign({}, dau), sl = {}, B, P;
    ui.select({ label: 'Cắt qua khoang', value: '3', options: [['2', 'Khoang 2 (B–C)'], ['3', 'Khoang 3 (C–D)'], ['4', 'Khoang 4 (D–E)'], ['5', 'Khoang 5 (E–F)']], onChange: function (v) { st.k = +v; ve(); } });
    ui.select({ label: 'Giữ lại', value: st.ben, options: [['trai', 'Phần trái'], ['phai', 'Phần phải']], onChange: function (v) { st.ben = v; ve(); } });
    sl.P = ui.slider({ label: 'Tải đều tại mỗi nút dưới', min: 0, max: 20, step: 1, value: st.P, decimals: 0, unit: 'kN', onInput: function (v) { st.P = v; ve(); } });
    sl.W = ui.slider({ label: 'Tải thêm W', min: 0, max: 60, step: 2, value: st.W, decimals: 0, unit: 'kN', onInput: function (v) { st.W = v; ve(); } });
    ui.select({ label: 'W đặt tại nút', value: st.nut, options: [['B', 'B'], ['C', 'C'], ['D', 'D'], ['E', 'E'], ['F', 'F']], onChange: function (v) { st.nut = v; ve(); } });
    function T() { var L = {}; ['B', 'C', 'D', 'E', 'F'].forEach(function (k) { L[k] = [0, -st.P - (k === st.nut ? st.W : 0)]; }); return { nodes: XY, members: MEM, supports: { A: ['x', 'y'], G: ['y'] }, loads: L }; }
    var kq = function () { return KC.truss(T()); };
    var xc = function () { return 3 * (st.k - 1) + 1.5; };
    var giu = function (x) { return st.ben === 'trai' ? x < xc() : x > xc(); };
    var out = ui.readout([['R', 'Phản lực'], ['t', 'Cánh trên'], ['c', 'Thanh chéo'], ['d', 'Cánh dưới']]);
    B = CH02.board(ui, { bbox: [-2.2, 7, 20.2, -4], aria: 'Cầu giàn 6 khoang và mặt cắt' }); P = CO.panel(ui);
    function chu(k, v) { return k + ': ' + (Math.abs(v) < 1e-6 ? '0' : CO.s(Math.abs(v), 2) + ' kN ' + (v > 0 ? '(kéo)' : '(nén)')); }
    function ve() {
      var r = kq(), c = CAT[st.k];
      out('R', 'gối A: ' + CO.s(r.R.A[1], 2) + ' kN; gối G: ' + CO.s(r.R.G[1], 2) + ' kN');
      out('t', chu(c[0], r.N[c[0]])); out('c', chu(c[1], r.N[c[1]])); out('d', chu(c[2], r.N[c[2]]));
      var tai = 0, t = T(); Object.keys(t.loads).forEach(function (k) { if (giu(XY[k][0])) tai -= t.loads[k][1]; });
      var Ry = st.ben === 'trai' ? r.R.A[1] : r.R.G[1], u = CO.unit(CO.sub(XY[c[1][1]], XY[c[1][0]]));
      if (!giu(XY[c[1][0]][0])) u = CO.mul(-1, u);
      P('<div>Tổng lực đứng của phần giữ lại:</div>$$' + CO.n(Ry, 2) + ' - ' + CO.n(tai, 2) + (u[1] < 0 ? ' - ' : ' + ') + CO.n(Math.abs(u[1]), 2) + '\\,N_{' + c[1] + '} = 0$$$$N_{' + c[1] + '} = ' + CO.n(r.N[c[1]], 2) + '\\text{ kN}$$');
      B && B.board.update();
    }
    function draw(board, C) {
      CH02.ve(board, C, function () {
        var t = T(), c = CAT[st.k];
        return { T: t, N: kq().N, vang: c, mo: MEM.filter(function (m) { return c.indexOf(m) < 0 && !(giu(XY[m[0]][0]) && giu(XY[m[1]][0])); }) };
      }, { goi: 0.65 });
      CO.draw(board, function () { var x = xc(); return [[[x - 0.4, 5.2], [x + 0.35, 3.2], [x - 0.35, 1.4], [x + 0.4, -0.9]]]; }, { color: '#e0b020', width: 2.5, dash: 2 });
      [0, 1, 2].forEach(function (i) {
        var info = function () {
          var m = CAT[st.k][i], a = XY[m[0]], b = XY[m[1]]; if (!giu(a[0])) { var t = a; a = b; b = t; }
          var w = (xc() - a[0]) / (b[0] - a[0]), p = [a[0] + w * (b[0] - a[0]), a[1] + w * (b[1] - a[1])];
          return { m: m, p: p, u: CO.unit(CO.sub(b, a)), v: kq().N[m] };
        };
        CO.force(board, function () { var d = info(); return d.v >= 0 ? d.p : CO.add(d.p, CO.mul(1.8, d.u)); }, function () { var d = info(); return Math.abs(d.v) < 1e-6 ? [0, 0] : CO.mul(d.v > 0 ? 1.8 : -1.8, d.u); }, C.purple, { scale: 1, width: 5 });
      });
      CO.text(board, [9, 6.2], function () { var v = kq().N; return CAT[st.k].map(function (m) { return m + ' = ' + CO.s(v[m], 1); }).join(';   ') + ' (kN)'; }, C.purple, { fontSize: 14, cssStyle: 'font-weight:700' });
      ['B', 'C', 'D', 'E', 'F'].forEach(function (k) {
        var v = function () { return st.P + (k === st.nut ? st.W : 0); };
        CO.force(board, [XY[k][0], 0], function () { return [0, -Math.min(v(), 26)]; }, C.blue, { scale: 0.09, width: 3 });
        CO.text(board, function () { return [XY[k][0], -Math.min(v(), 26) * 0.09 - 0.45]; }, function () { return v() ? CO.s(v(), 0) : ''; }, C.blue);
      });
      [['A', 0], ['G', 18]].forEach(function (d) {
        CO.force(board, [d[1], -1.05], function () { return [0, Math.min(kq().R[d[0]][1], 40)]; }, C.orange, { scale: 0.045, into: true });
        CO.text(board, [d[1], -3.4], function () { return d[0] + '_y = ' + CO.s(kq().R[d[0]][1], 1); }, C.orange);
      });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
