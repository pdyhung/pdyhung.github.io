/* ch02_palang.js — Palăng n nhánh đỡ khối động: lực kéo, đoạn dây kéo, lực lên trần. Đơn vị N, m. */
(function () {
  'use strict';
  GeoWidget.register('ch02_palang', function (ui, el) {
    var dau = { n: '4', W: 600, w: 0, h: 0 }, st = Object.assign({}, dau), B, P, sl = {};
    var sel = ui.select({ label: 'Số nhánh đỡ n', value: st.n, options: [1, 2, 3, 4, 5, 6].map(function (i) { return [String(i), String(i)]; }), onChange: function (v) { st.n = v; lai(); } });
    var g = ui.group('Số liệu');
    var wI = ui.number({ label: 'Trọng lượng vật W (N)', value: st.W, min: 10, max: 5000, step: 10, onChange: function (x) { st.W = x; lai(); } }, g);
    var pI = ui.number({ label: 'Khối động nặng w (N)', value: st.w, min: 0, max: 500, step: 5, onChange: function (x) { st.w = x; lai(); } }, g);
    sl.h = ui.slider({ label: 'Nâng vật h', min: 0, max: 1.5, step: 0.05, value: st.h, decimals: 2, unit: 'm', onInput: function (v) { st.h = v; lai(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { Object.assign(st, dau); sl.h.set(0); wI.value = st.W; pI.value = st.w; var s = el.querySelector('select'); if (s) s.value = st.n; lai(); }, 'btn secondary');
    var out = ui.readout([['F', 'Lực kéo F'], ['A', 'Lợi cơ học W/F'], ['L', 'Dây phải kéo'], ['T', 'Lực lên trần']]);
    B = GeoWidget.board2d(ui, { bbox: [-4, 4.4, 4, -4.4], grid: false, axis: false, aria: 'Palăng nâng vật' }); P = CO.panel(ui);
    function so() {
      var n = +st.n, F = (st.W + st.w) / n;
      out('F', CO.s(F, 1) + ' N'); out('A', CO.s(st.W / F, 2)); out('L', CO.s(n * st.h, 2) + ' m (nâng ' + CO.s(st.h, 2) + ' m)'); out('T', CO.s(st.W + st.w + F, 1) + ' N');
      P('$$' + n + 'F = W + w \\Rightarrow F = \\frac{' + CO.n(st.W) + ' + ' + CO.n(st.w) + '}{' + n + '} = ' + CO.n(F, 1) + '\\text{ N}$$');
    }
    function lai() { if (B) B.build(draw); so(); }
    function draw(board, C) {
      var n = +st.n, H = 3.2, h = -0.6 + st.h * 1.2, len0 = -1.2, q = CH02_PALANG(n, H, h, Math.max(-2.9, len0 - n * st.h * 0.35)), x = q.load[0];
      CO.draw(board, CO.shape.ground(q.pull[0] - 0.4, q.barX[1] + 0.4, q.tran, 0.22).map(function (l) { return l.map(function (p) { return [p[0], 2 * q.tran - p[1]]; }); }), { color: C.muted, width: 2 });
      CO.draw(board, q.frame, { color: C.muted, width: 3 }); CO.draw(board, q.wheels, { color: C.text, width: 1.6 }); CO.draw(board, q.rope, { color: C.orange, width: 2.6 });
      CO.draw(board, [[[x, q.bar], [x, q.bar - 0.35]]].concat(CO.shape.rect([x, q.bar - 0.85], 1.6, 1)), { color: C.text, width: 2 });
      CO.text(board, [x, q.bar - 0.85], 'W', C.text, { fontSize: 16 });
      CO.force(board, q.pull, [0, -1], C.blue, { label: 'F', off: 0.4 });
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
