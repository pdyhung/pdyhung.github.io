/* ch04_doi_luc.js — Dời lực F từ A sang B: lực giữ nguyên, thêm ngẫu lực M = r_BA × F. Tỉ lệ: 1,7 đơn vị hình cho 500 N. */
(function () {
  'use strict';
  GeoWidget.register('ch04_doi_luc', function (ui, el) {
    var dau = { F: 500, a: CO.dir([4, 3]), A: [3, 2], B: [1, 0] }, st = JSON.parse(JSON.stringify(dau)), B, P, inp = {}, k = 1.7 / 500;
    var F = function () { return CO.polar(st.F, st.a); }, M = function () { return CO.M2(CO.sub(st.A, st.B), F()); };
    var g = ui.group('Lực F');
    inp.F = ui.number({ label: 'Độ lớn (N)', value: st.F, min: 50, max: 600, step: 10, onChange: function (v) { st.F = v; ve(); } }, g);
    inp.a = ui.number({ label: 'Góc (độ)', value: +st.a.toFixed(2), min: 0, max: 360, step: 1, onChange: function (v) { st.a = v; ve(); } }, g);
    ['A', 'B'].forEach(function (t) {
      var gr = ui.group('Điểm ' + t + (t === 'A' ? ' (điểm đặt ban đầu)' : ' (nơi dời tới)'));
      [0, 1].forEach(function (i) { inp[t + i] = ui.number({ label: (i ? 'y' : 'x') + ' (m)', value: st[t][i], min: -2, max: 5, step: 0.5, onChange: function (v) { st[t][i] = v; ve(); } }, gr); });
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(dau)); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['F', 'Lực (N)'], ['r', 'Vectơ BA (m)'], ['d', 'Cánh tay đòn'], ['M', 'Ngẫu lực tại B']]);
    B = GeoWidget.board2d(ui, { bbox: [-3, 5.5, 7, -3], grid: true, axis: true, aria: 'Dời lực từ A sang B' }); P = CO.panel(ui);
    function so() {
      var v = { F: st.F, a: st.a, A0: st.A[0], A1: st.A[1], B0: st.B[0], B1: st.B[1] };
      Object.keys(inp).forEach(function (q) { if (document.activeElement !== inp[q]) inp[q].value = +v[q].toFixed(2); });
      var f = F(), r = CO.sub(st.A, st.B), m = M();
      out('F', '(' + CO.s(f[0], 1) + '; ' + CO.s(f[1], 1) + ')'); out('r', '(' + CO.s(r[0]) + '; ' + CO.s(r[1]) + ')'); out('d', CO.s(Math.abs(m) / st.F, 2) + ' m');
      out('M', CO.s(Math.abs(m), 1) + ' N·m' + (Math.abs(m) < 0.5 ? '' : m > 0 ? ' (ngược KĐH)' : ' (thuận KĐH)'));
      P('$$M = x F_y - y F_x = ' + CO.p(r[0]) + '\\cdot ' + CO.p(f[1], 1) + ' - ' + CO.p(r[1]) + '\\cdot ' + CO.p(f[0], 1) + ' = ' + CO.n(m, 1) + '\\ \\text{N}\\cdot\\text{m}$$');
    }
    function ve() { if (B) B.build(draw); so(); }
    function draw(board, C) {
      CO.draw(board, function () { var u = CO.unit(F()); return [[CO.add(st.A, CO.mul(-9, u)), CO.add(st.A, CO.mul(9, u))]]; }, { color: C.muted, width: 1.2, dash: 3, layer: 2 });
      CO.draw(board, function () { var u = CO.unit(F()), t = CO.dot(CO.sub(st.B, st.A), u), H = CO.add(st.A, CO.mul(t, u)); return [[st.B, H]]; }, { color: C.purple, width: 1.5, dash: 2 });
      CO.force(board, function () { return st.A; }, F, C.blue, { scale: k, label: 'F tại A', off: 0.55 });
      CO.force(board, function () { return st.B; }, F, C.green, { scale: k, label: 'F tại B', off: 0.55 });
      CO.couple(board, function () { return st.B; }, 0.55, function () { return Math.abs(M()) < 0.5 ? 0 : M(); }, C.purple);
      ['A', 'B'].forEach(function (t) {
        var p = board.create('point', st[t].slice(), { name: t, size: 6, color: t === 'A' ? C.blue : C.purple, snapToGrid: false, label: { color: C.text, fontSize: 16, offset: t === 'A' ? [8, -14] : [-20, -14] } });
        p.on('drag', function () { st[t] = [Math.max(-2, Math.min(5, Math.round(p.X() * 4) / 4)), Math.max(-2, Math.min(5, Math.round(p.Y() * 4) / 4))]; p.setPosition(JXG.COORDS_BY_USER, st[t]); board.update(); so(); });
      });
    }
    ve();
    el.__debug = function () { return st; };
  });
})();
