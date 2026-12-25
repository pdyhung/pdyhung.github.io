/* ch02_ba_cap.js — Vật treo tại A (gốc) bằng ba cáp tới B, C, D trên trần; z lên. Đơn vị m, N. */
(function () {
  'use strict';
  var XANH = 0x3b82f6, CAM = 0xe8703a, DO = 0xe04545, XAM = 0x8899aa;
  GeoWidget.register('ch02_ba_cap', function (ui, el) {
    var dau = { W: 520, h: 6, bx: 2, by: 3, cx: 2, cy: -3, dx: -4.5, dy: 0 }, st = Object.assign({}, dau), sl = {};
    function truot(k, label, a, b, step, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: step, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('W', 'Trọng lượng W', 50, 1500, 10, 'N'); truot('h', 'Độ cao trần', 2, 9, 0.5, 'm');
    [['b', 'B'], ['c', 'C'], ['d', 'D']].forEach(function (d) { truot(d[0] + 'x', 'Neo ' + d[1] + ': x', -6, 6, 0.5, 'm'); truot(d[0] + 'y', 'Neo ' + d[1] + ': y', -6, 6, 0.5, 'm'); });
    ui.button(ui.row(), '↺ Đặt lại', function () { Object.assign(st, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); ve(); }, 'btn secondary');
    var out = ui.readout([['b', 'Lực căng AB'], ['c', 'Lực căng AC'], ['d', 'Lực căng AD'], ['k', 'Kết luận']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Vật treo bằng ba cáp' }), P = CO.panel(ui);
    function tinh() {
      var N = [[st.bx, st.by, st.h], [st.cx, st.cy, st.h], [st.dx, st.dy, st.h]], e = N.map(CO.unit);
      var T = CO.solve([0, 1, 2].map(function (i) { return e.map(function (v) { return v[i]; }); }), [0, 0, st.W]);
      if (T && T.some(function (t) { return !isFinite(t) || Math.abs(t) > 1e6; })) T = null;
      return { N: N, e: e, T: T };
    }
    var lai = CO.group3(S, function (g) {
      var q = tinh(), O = [0, 0, 0];
      [[7.5, 0, 0], [0, 7.5, 0], [0, 0, st.h + 1.5]].forEach(function (v, i) { g.add(S.line(CO.p3(O), CO.p3(v), { color: XAM })); g.add(S.label('xyz'[i], CO.p3(CO.mul(1.06, v)), 0.17)); });
      CO.plate3(S, q.N, XAM, g, 0.12);
      var mx = q.T ? Math.max.apply(null, q.T.map(Math.abs).concat(st.W)) : st.W, k = 6.5 / mx;
      q.N.forEach(function (p, i) {
        var am = q.T && q.T[i] < -1e-6;
        CO.rod3(S, O, p, am ? DO : XAM, g, 0.012); CO.dot3(S, p, CAM, g, 0.06, 'BCD'[i]);
        if (q.T) CO.arrow3(S, O, CO.mul(k * q.T[i], q.e[i]), am ? DO : CAM, g, { r: 0.03 });
      });
      CO.arrow3(S, O, [0, 0, -k * st.W], XANH, g, { r: 0.03, label: 'W' });
      CO.dot3(S, O, XANH, g, 0.07); g.add(S.label('A', CO.p3([0, -0.6, 0]), 0.19));
    });
    function ve() {
      var q = tinh(), T = q.T;
      ['b', 'c', 'd'].forEach(function (k, i) { out(k, T ? CO.s(T[i], 1) + ' N' : '—'); });
      out('k', !T ? '✘ Ba dây đồng phẳng, không giữ được' : (T.some(function (t) { return t < -1e-6; }) ? '✘ Có dây chùng (lực âm)' : '✔ Cả ba dây căng'));
      var f = function (p) { return '\\frac{1}{' + CO.n(CO.len(p), 2) + '}(' + CO.vec(p, 1) + ')'; };
      P('$$\\vec e_{AB} = ' + f(q.N[0]) + '$$$$\\vec e_{AC} = ' + f(q.N[1]) + '$$$$\\vec e_{AD} = ' + f(q.N[2]) + '$$' + (T ? '$$\\sum \\vec F = \\vec 0:\\; T_{AB} = ' + CO.n(T[0], 1) + ',\\; T_{AC} = ' + CO.n(T[1], 1) + '$$$$T_{AD} = ' + CO.n(T[2], 1) + '\\text{ N}$$' : ''));
      lai();
    }
    if (S) S.setView(7, -6, { reset: true, cell: 2, targetY: 1.5 });
    ve();
    el.__debug = function () { return st; };
  });
})();
