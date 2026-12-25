/* Chương 2 bài 4: đòn cứng AB khớp tại A, treo bằng hai thanh tại C và D. Kéo đầu B xuống/lên. */
(function () {
  'use strict';
  var LB = 4, K = 0.06; /* đòn dài 4 m; 1 mm chuyển vị vẽ thành 0,06 m */
  GeoWidget.register('ch02_don_cung', function (ui, el) {
    var dau = { d: 8, a: 1.5, b: 3, L1: 2, L2: 2 }, st = Object.assign({}, dau), sl = {}, B, H = null;
    function truot(k, label, mn, mx, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: mn, max: mx, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; if (H) H.moveTo([LB, -K * st.d]); ve(); } }); }
    truot('d', 'Đầu B đi xuống δB', -20, 20, 0.5, 'mm', 1); truot('a', 'Thanh 1 cách A', 0.5, 4, 0.1, 'm', 1); truot('b', 'Thanh 2 cách A', 0.5, 4, 0.1, 'm', 1); truot('L1', 'Chiều dài thanh 1', 0.5, 3, 0.1, 'm', 1); truot('L2', 'Chiều dài thanh 2', 0.5, 3, 0.1, 'm', 1);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); if (H) H.moveTo([LB, -K * st.d]); ve(); }, 'btn secondary');
    var out = ui.readout([['g', 'Góc quay của đòn'], ['d1', 'Độ giãn thanh 1: δ₁'], ['e1', 'Biến dạng ε₁'], ['d2', 'Độ giãn thanh 2: δ₂'], ['e2', 'Biến dạng ε₂']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-0.8, 3.9, 5.2, -3], 0.8), ratio: 0.8, aria: 'Đòn cứng treo bằng hai thanh' });
    function tinh() { var d1 = st.d * st.a / LB, d2 = st.d * st.b / LB; return { d1: d1, d2: d2, e1: d1 / st.L1 * 1000, e2: d2 / st.L2 * 1000 }; }
    function ve() {
      var r = tinh();
      out('g', CO.s(st.d / LB, 2) + ' × 10⁻³ rad');
      out('d1', CO.s(r.d1, 2) + ' mm'); out('e1', CO.s(r.e1, 0) + ' × 10⁻⁶'); out('d2', CO.s(r.d2, 2) + ' mm'); out('e2', CO.s(r.e2, 0) + ' × 10⁻⁶');
      if (B && B.board) B.board.update();
    }
    var y = function (x) { return -K * st.d * x / LB; };
    function draw(board, C) {
      CO.draw(board, function () { return CO.shape.pin([0, 0], 0.4); }, { color: C.muted });
      CO.draw(board, [[[0, 0], [LB, 0]]], { color: C.muted, width: 2, dash: 2 });
      CO.draw(board, function () { return [[[0, 0], [LB, y(LB)]]]; }, { color: C.text, width: 8 });
      [['a', 'L1', C.blue, '1'], ['b', 'L2', C.green, '2']].forEach(function (q) {
        CO.draw(board, function () { var x = st[q[0]], t = st[q[1]]; return [[[x - 0.25, t], [x + 0.25, t]]].concat([-0.2, -0.05, 0.1].map(function (u) { return [[x + u, t], [x + u + 0.12, t + 0.14]]; })); }, { color: C.muted });
        CO.draw(board, function () { return [[[st[q[0]], st[q[1]]], [st[q[0]], y(st[q[0]])]]]; }, { color: q[2], width: 3 });
        CO.text(board, function () { return [st[q[0]] + (q[3] === '1' ? -0.22 : 0.22), st[q[1]] * 0.55]; }, q[3], q[2], { fontSize: 16 });
      });
      CO.text(board, [-0.25, 0.3], 'A', C.text); CO.text(board, function () { return [LB + 0.3, y(LB)]; }, 'B', C.text);
      CO.text(board, [2, -1.3], 'Chuyển vị được vẽ phóng đại', C.muted, { fontSize: 13 });
      H = board.create('point', [LB, y(LB)], { name: '', size: 6, color: C.orange });
      H.on('drag', function () { st.d = Math.max(-20, Math.min(20, Math.round(-H.Y() / K * 2) / 2)); H.moveTo([LB, -K * st.d]); sl.d.set(st.d); ve(); });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return Object.assign({ kq: tinh() }, st); };
  });
})();
