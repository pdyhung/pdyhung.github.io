/* ch08_b1.js — Thanh treo: đổi tải, đường kính, vật liệu → ứng suất, ứng suất cho phép, hệ số an toàn. */
(function () {
  'use strict';
  var VAT = { cb240: ['Thép CB240-T (dẻo)', 240, 'σ_ch'], cb400: ['Thép CB400-V (dẻo)', 400, 'σ_ch'], nhom: ['Nhôm 6061-T6 (dẻo)', 276, 'σ_ch'], gang: ['Gang xám (giòn)', 170, 'σ_b'] };
  GeoWidget.register('ch08_b1', function (ui, el) {
    var dau = { P: 36, d: 20, v: 'cb240', ny: 2 }, st = Object.assign({}, dau), sl = {}, B, tP, td;
    sl.P = ui.slider({ label: 'Tải P', min: 0, max: 100, step: 1, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; dong(); ve(); } });
    sl.d = ui.slider({ label: 'Đường kính d', min: 8, max: 40, step: 1, value: st.d, unit: 'mm', onInput: function (v) { st.d = v; dong(); ve(); } });
    sl.ny = ui.slider({ label: 'Hệ số yêu cầu [n]', min: 1, max: 5, step: 0.1, value: st.ny, decimals: 1, onInput: function (v) { st.ny = v; ve(); } });
    var sv = ui.select({ label: 'Vật liệu', value: st.v, options: Object.keys(VAT).map(function (k) { return [k, VAT[k][0]]; }), onChange: function (v) { st.v = v; ve(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); ['P', 'd', 'ny'].forEach(function (k) { sl[k].set(st[k]); }); if (sv && sv.tagName === 'SELECT') sv.value = st.v; var s = el.querySelector('select'); if (s) s.value = st.v; B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['A', 'Diện tích A'], ['s', 'Ứng suất σ'], ['gh', 'Ứng suất giới hạn'], ['cp', 'Ứng suất cho phép [σ]'], ['n', 'Hệ số an toàn n'], ['P', 'Tải cho phép [P]'], ['dm', 'Đường kính tối thiểu']]);
    B = GeoWidget.board2d(ui, { bbox: [-5.5, 6.6, 6.5, -3.4], ratio: 10 / 12, aria: 'Thanh treo và cột so sánh ứng suất', hint: 'Kéo chấm cam (tải) hoặc chấm đỏ (đường kính)' });
    var P = CO.panel(ui);
    function tinh() {
      var A = Math.PI * st.d * st.d / 4, s = st.P * 1000 / A, gh = VAT[st.v][1], cp = gh / st.ny;
      return { A: A, s: s, gh: gh, cp: cp, n: s > 0 ? gh / s : null, Pc: cp * A / 1000, dm: Math.sqrt(4 * st.P * 1000 / cp / Math.PI) };
    }
    var rong = function () { return st.d / 24; }, muiP = function () { return 0.5 + st.P / 50; };
    function dong() { if (tP) tP.moveTo([-2.2, -0.4 - muiP()]); if (td) td.moveTo([-2.2 + rong() / 2, 3]); }
    function ve() {
      var r = tinh(), dat = r.s <= r.cp + 1e-9;
      out('A', CO.s(r.A, 1) + ' mm²'); out('s', CO.s(r.s, 1) + ' MPa'); out('gh', VAT[st.v][2] + ' = ' + r.gh + ' MPa'); out('cp', CO.s(r.cp, 1) + ' MPa');
      out('n', r.n == null ? 'chưa có tải' : CO.s(r.n, 2) + (dat ? ' — đạt' : r.n < 1 ? ' — đã hỏng' : ' — chưa đạt')); out('P', CO.s(r.Pc, 1) + ' kN'); out('dm', CO.s(r.dm, 1) + ' mm');
      P('$$\\sigma = \\dfrac{P}{A} = ' + CO.n(r.s, 1) + '\\ \\text{MPa}, \\quad [\\sigma] = \\dfrac{' + r.gh + '}{' + CO.n(st.ny, 1) + '} = ' + CO.n(r.cp, 1) + '\\ \\text{MPa}$$' + (r.n == null ? '' : '$$n = ' + CO.n(r.n, 2) + (dat ? '\\ge ' : '< ') + CO.n(st.ny, 1) + '$$'));
      B && B.board && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, CO.shape.fixed([-2.2, 5.4], 1.3, 270), { color: C.muted, width: 1.5 });
      CO.draw(board, function () { var w = rong() / 2; return [[[-2.2 - w, 5.4], [-2.2 + w, 5.4], [-2.2 + w, 0], [-2.2 - w, 0], [-2.2 - w, 5.4]]]; }, { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.draw(board, CO.shape.rect([-2.2, -0.2], 1.6, 0.4), { color: C.blue, fill: C.fillBlue, opacity: 0.5 });
      CO.force(board, [-2.2, -0.4], function () { return [0, -muiP()]; }, C.blue, {});
      CO.text(board, function () { return [-1.2, -0.3 - muiP()]; }, function () { return 'P = ' + CO.s(st.P, 0) + ' kN'; }, C.blue, { anchorX: 'left' });
      CO.text(board, function () { return [-2.2 - rong() / 2 - 0.2, 3]; }, function () { return 'd = ' + CO.s(st.d, 0) + ' mm'; }, C.text, { anchorX: 'right' });
      /* cột ứng suất */
      var H = 5.4, h = function (v) { return Math.min(1.08, v / VAT[st.v][1]) * H * 0.9; };
      CO.draw(board, [[[2, 0], [3.4, 0]], [[2, 0], [2, 5.8]]], { color: C.muted, width: 1.5 });
      CO.draw(board, function () { var y = h(tinh().s); return [[[2.2, 0], [3.2, 0], [3.2, y], [2.2, y], [2.2, 0]]]; }, { color: C.blue, fill: C.fillBlue, opacity: 0.6 });
      CO.draw(board, function () { var y = h(VAT[st.v][1]); return [[[1.8, y], [3.6, y]]]; }, { color: C.red, width: 2.5 });
      CO.draw(board, function () { var y = h(tinh().cp); return [[[1.8, y], [3.6, y]]]; }, { color: C.orange, width: 2.5, dash: 2 });
      CO.text(board, function () { return [3.75, h(VAT[st.v][1])]; }, function () { return 'giới hạn ' + VAT[st.v][1]; }, C.red, { anchorX: 'left', fontSize: 13 });
      CO.text(board, function () { var y = h(tinh().cp); return [3.75, Math.min(y, h(VAT[st.v][1]) - 0.5)]; }, function () { return '[σ] = ' + CO.s(tinh().cp, 0); }, C.orange, { anchorX: 'left', fontSize: 13 });
      CO.text(board, [2.7, -0.45], 'σ (MPa)', C.blue, {});
      CO.text(board, function () { return [2.7, -1.2]; }, function () { return 'σ = ' + CO.s(tinh().s, 0); }, C.blue, { fontSize: 14 });
      CO.text(board, [2.7, -2.3], function () { var r = tinh(); return r.n == null ? 'n: chưa có tải' : 'n = ' + CO.s(r.n, 2); }, C.text, { fontSize: 20 });
      tP = board.create('point', [-2.2, -0.4 - muiP()], { name: '', size: 6, color: C.orange });
      tP.on('drag', function () { st.P = Math.max(0, Math.min(100, Math.round((-0.4 - tP.Y() - 0.5) * 50))); sl.P.set(st.P); dong(); ve(); });
      td = board.create('point', [-2.2 + rong() / 2, 3], { name: '', size: 6, color: C.red });
      td.on('drag', function () { st.d = Math.max(8, Math.min(40, Math.round((td.X() + 2.2) * 48))); sl.d.set(st.d); dong(); ve(); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
