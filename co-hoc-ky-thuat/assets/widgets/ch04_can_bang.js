/* ch04_can_bang.js — Tấm 4 × 3 m: hai lực cho trước, lực F3 chỉnh được; kéo điểm P để thấy ΣM_P. Tỉ lệ 1,4 đơn vị hình cho 100 N. */
(function () {
  'use strict';
  GeoWidget.register('ch04_can_bang', function (ui, el) {
    var A3 = CO.dir([-80, -60]), dau = { F: 100, a: A3, x: 2, P: [1, 2.3] }, st = JSON.parse(JSON.stringify(dau)), B, P, inF, inA, inX, inPx, inPy, kP = 0.014;
    var F3 = function () { return CO.polar(st.F, st.a); };
    var luc = function () { return [{ p: [0, 1.5], F: [80, 0] }, { p: [4, 0], F: [0, 60] }, { p: [st.x, 0], F: F3() }]; };
    var g = ui.group('Lực thứ ba F₃ (đặt trên cạnh đáy)');
    inF = ui.number({ label: 'Độ lớn (N)', value: st.F, min: 0, max: 150, step: 1, onChange: function (v) { st.F = v; ve(); } }, g);
    inA = ui.number({ label: 'Góc (độ)', value: +st.a.toFixed(2), min: 0, max: 360, step: 1, onChange: function (v) { st.a = v; ve(); } }, g);
    inX = ui.number({ label: 'Hoành độ x (m)', value: st.x, min: 0, max: 4, step: 0.1, onChange: function (v) { st.x = v; ve(); } }, g);
    var g2 = ui.group('Điểm lấy mômen P (kéo được)');
    inPx = ui.number({ label: 'x (m)', value: st.P[0], min: -2, max: 6, step: 0.1, onChange: function (v) { st.P[0] = v; ve(); } }, g2);
    inPy = ui.number({ label: 'y (m)', value: st.P[1], min: -1.5, max: 4, step: 0.1, onChange: function (v) { st.P[1] = v; ve(); } }, g2);
    var row = ui.row();
    ui.button(row, 'Cân bằng', function () { st.F = 100; st.a = A3; st.x = 2; ve(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(dau)); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['x', 'ΣFx'], ['y', 'ΣFy'], ['m', 'ΣM tại P'], ['k', 'Kết luận']]);
    B = GeoWidget.board2d(ui, { bbox: [-3, 5, 7, -2.6], grid: true, aria: 'Tấm chịu ba lực và điểm lấy mômen P' }); P = CO.panel(ui);
    function so() {
      [[inF, st.F, 1], [inA, st.a, 2], [inX, st.x, 2], [inPx, st.P[0], 2], [inPy, st.P[1], 2]].forEach(function (q) { if (document.activeElement !== q[0]) q[0].value = +q[1].toFixed(q[2]); });
      var R = CO.reduce(luc(), [], st.P), cb = CO.len(R.F) < 0.5 && Math.abs(CO.reduce(luc(), [], [0, 0]).M) < 1;
      out('x', CO.s(R.F[0], 1) + ' N'); out('y', CO.s(R.F[1], 1) + ' N'); out('m', CO.s(R.M, 1) + ' N·m');
      out('k', cb ? '✔ cân bằng' : (CO.len(R.F) < 0.5 ? '✘ tổng lực 0 nhưng còn quay' : '✘ không cân bằng'));
      var M = luc().map(function (f) { return CO.p(CO.M2(CO.sub(f.p, st.P), f.F), 1); });
      P('$$\\sum M_P = ' + M.join(' + ') + ' = ' + CO.n(R.M, 1) + '\\ \\text{N}\\cdot\\text{m}$$');
    }
    function ve() { if (B) B.build(draw); so(); }
    function draw(board, C) {
      CO.draw(board, [[[0, 0], [4, 0], [4, 3], [0, 3], [0, 0]]], { color: C.text, fill: C.muted, opacity: 0.15, width: 2, layer: 2 });
      CO.text(board, [3.6, 2.7], '4 × 3 m', C.muted);
      CO.force(board, [0, 1.5], [80, 0], C.blue, { scale: kP, label: '80 N', off: 0.45 });
      CO.force(board, [4, 0], [0, 60], C.blue, { scale: kP, label: '60 N', off: 0.3 });
      CO.force(board, function () { return [st.x, 0]; }, F3, C.blue, { scale: kP, label: 'F₃', off: 0.35 });
      var p = board.create('point', st.P.slice(), { name: 'P', size: 7, color: C.purple, label: { color: C.purple, fontSize: 16 } });
      p.on('drag', function () { st.P = [Math.max(-2, Math.min(6, +p.X().toFixed(2))), Math.max(-1.5, Math.min(4, +p.Y().toFixed(2)))]; p.setPosition(JXG.COORDS_BY_USER, st.P); so(); });
    }
    ve();
    el.__debug = function () { return st; };
  });
})();
