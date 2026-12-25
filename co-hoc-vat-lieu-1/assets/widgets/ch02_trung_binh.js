/* Chương 2 bài 1: ứng suất tại một điểm là giới hạn của ΔF/ΔA. Tấm rộng 100 mm, dày 10 mm, σ phân bố không đều. */
(function () {
  'use strict';
  var f = function (x) { return 40 + 80 * Math.exp(-Math.pow((x - 35) / 14, 2)); };
  var TB = function (x0, d) { var a = Math.max(0, x0 - d / 2), b = Math.min(100, x0 + d / 2), n = 400, s = 0, i; for (i = 0; i < n; i++) s += f(a + (b - a) * (i + 0.5) / n); return { a: a, b: b, tb: s / n }; };
  GeoWidget.register('ch02_trung_binh', function (ui, el) {
    var dau = { x: 35, d: 60 }, st = Object.assign({}, dau), B, H = null;
    var sx = ui.slider({ label: 'Vị trí điểm M: x', min: 0, max: 100, step: 1, value: st.x, decimals: 0, unit: 'mm', onInput: function (v) { st.x = v; if (H) H.moveTo([v, -12]); ve(); } });
    var sd = ui.slider({ label: 'Bề rộng miếng Δx', min: 1, max: 100, step: 1, value: st.d, decimals: 0, unit: 'mm', onInput: function (v) { st.d = Math.max(1, v); ve(); } });
    var row = ui.row();
    ui.button(row, 'Thu nhỏ Δx một nửa', function () { st.d = Math.max(1, Math.round(st.d / 2)); sd.set(st.d); ve(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, dau); sx.set(st.x); sd.set(st.d); if (H) H.moveTo([st.x, -12]); ve(); }, 'btn secondary');
    var out = ui.readout([['A', 'Diện tích ΔA'], ['F', 'Lực ΔF'], ['tb', 'Trung bình ΔF/ΔA'], ['m', 'σ đúng tại M'], ['l', 'Chênh lệch']]);
    B = GeoWidget.board2d(ui, { bbox: [-14, 150, 122, -46], keepAspect: false, ratio: 0.66, aria: 'Đồ thị ứng suất pháp dọc bề rộng tiết diện' });
    function ve() {
      var r = TB(st.x, st.d), A = (r.b - r.a) * 10, m = f(st.x);
      out('A', CO.s(A, 0) + ' mm²'); out('F', CO.s(r.tb * A / 1000, 2) + ' kN'); out('tb', CO.s(r.tb, 1) + ' MPa'); out('m', CO.s(m, 1) + ' MPa'); out('l', CO.s(r.tb - m, 1) + ' MPa');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, [[[-4, 0], [108, 0]], [[0, -2], [0, 140]]], { color: C.muted, width: 1.5 });
      CO.text(board, [115, 0], 'x (mm)', C.muted); CO.text(board, [8, 141], 'σ (MPa)', C.muted);
      [40, 80, 120].forEach(function (v) { CO.draw(board, [[[0, v], [100, v]]], { color: C.border, width: 1 }); CO.text(board, [-7, v], String(v), C.muted, { fontSize: 12 }); });
      CO.draw(board, function () { var r = TB(st.x, st.d), l = [[r.a, 0]], i; for (i = 0; i <= 60; i++) { var x = r.a + (r.b - r.a) * i / 60; l.push([x, f(x)]); } l.push([r.b, 0], [r.a, 0]); return [l]; }, { color: C.blue, fill: C.blue, opacity: 0.22, width: 1 });
      CO.draw(board, function () { var l = [], i; for (i = 0; i <= 200; i++) l.push([i / 2, f(i / 2)]); return [l]; }, { color: C.blue, width: 3 });
      CO.draw(board, function () { var r = TB(st.x, st.d); return [[[r.a, r.tb], [r.b, r.tb]]]; }, { color: C.green, width: 4 });
      CO.draw(board, function () { return [[[st.x, -12], [st.x, f(st.x)]]]; }, { color: C.muted, width: 1.2, dash: 2 });
      CO.draw(board, function () { return [[[st.x - 1, f(st.x)], [st.x, f(st.x) + 2], [st.x + 1, f(st.x)], [st.x, f(st.x) - 2], [st.x - 1, f(st.x)]]]; }, { color: C.red, fill: C.red, opacity: 1, width: 3 });
      CO.text(board, function () { var r = TB(st.x, st.d); return [Math.min(88, r.b + 9), r.tb + 6]; }, 'trung bình', C.green);
      H = board.create('point', [st.x, -12], { name: 'M', size: 6, color: C.orange, label: { offset: [10, -4] } });
      H.on('drag', function () { st.x = Math.round(Math.max(0, Math.min(100, H.X()))); H.moveTo([st.x, -12]); sx.set(st.x); ve(); });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
