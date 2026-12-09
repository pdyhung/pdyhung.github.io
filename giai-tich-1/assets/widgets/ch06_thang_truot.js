/* ch06_thang_truot — tốc độ liên quan: thang trượt x² + y² = L² */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  GeoWidget.register('ch06_thang_truot', function (ui, el) {
    var D = { L: 10, x: 6, v: 1 };
    var st = { L: D.L, x: D.x, v: D.v, play: false, last: null };
    var sL = ui.slider({ label: 'Chiều dài thang L (m)', min: 5, max: 12, step: 0.5, value: st.L, decimals: 1, onInput: function (w) { st.L = w; st.x = clamp(st.x, 0.5, st.L - 0.3); sx.set(st.x); place(); refresh(); } });
    var sx = ui.slider({ label: 'Chân thang x (m)', min: 0.5, max: 11.7, step: 0.01, value: st.x, decimals: 2, onInput: function (w) { st.x = clamp(w, 0.5, st.L - 0.3); place(); refresh(); } });
    var sv = ui.slider({ label: "Tốc độ chân thang x' (m/s)", min: 0.1, max: 4, step: 0.1, value: st.v, decimals: 1, onInput: function (w) { st.v = w; refresh(); } });
    var row = ui.row();
    var bp = ui.button(row, '▶ Kéo chân thang', function () { st.play = !st.play; st.last = null; bp.textContent = st.play ? '⏸ Dừng' : '▶ Kéo chân thang'; }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.L = D.L; st.x = D.x; st.v = D.v; st.play = false; bp.textContent = '▶ Kéo chân thang'; sL.set(st.L); sx.set(st.x); sv.set(st.v); place(); refresh(); }, 'btn secondary');
    var out = ui.readout([['y', 'Độ cao đỉnh thang y = √(L² − x²)'], ['chk', 'Kiểm tra x² + y²'], ['dy', "Tốc độ đỉnh y' = −x·x'/y"], ['sp', "Tốc độ trượt xuống |y'|"], ['th', 'Góc thang với mặt đất']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 14, 16, -2], axis: true, grid: false, aria: 'Thang trượt dọc tường' });
    var Q;
    function y() { return Math.sqrt(Math.max(0, st.L * st.L - st.x * st.x)); }
    function place() { if (Q) Q.moveTo([st.x, 0]); if (B && B.board) B.board.update(); }
    function refresh() {
      var yy = y(), dy = -st.x * st.v / yy;
      out('y', F(yy, 3) + ' m'); out('chk', F(st.x * st.x + yy * yy, 2) + ' = L² = ' + F(st.L * st.L, 2));
      out('dy', F(dy, 3) + ' m/s'); out('sp', F(Math.abs(dy), 3) + ' m/s'); out('th', F(Math.atan2(yy, st.x) * 180 / Math.PI, 1) + '°');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('segment', [[0, 0], [0, 13.5]], { strokeColor: C.muted, strokeWidth: 5, highlight: false, fixed: true });
      board.create('segment', [[0, 0], [15.5, 0]], { strokeColor: C.muted, strokeWidth: 5, highlight: false, fixed: true });
      var top = board.create('point', [0, function () { return y(); }], { name: 'y', size: 5, color: C.green, fixed: true, label: { offset: [-16, 0] } });
      var foot = board.create('point', [function () { return st.x; }, 0], { name: '', size: 1, fixed: true, withLabel: false, visible: false });
      board.create('segment', [top, foot], { strokeColor: C.yellow, strokeWidth: 5, highlight: false });
      board.create('segment', [[0, 0], top], { strokeColor: C.green, dash: 2, strokeWidth: 2, highlight: false });
      board.create('segment', [[0, 0], foot], { strokeColor: C.orange, dash: 2, strokeWidth: 2, highlight: false });
      Q = board.create('glider', [st.x, 0, board.defaultAxes.x], { name: 'x', size: 6, color: C.orange, label: { offset: [0, -20] } });
      Q.on('drag', function () { st.x = clamp(Math.round(Q.X() * 100) / 100, 0.5, st.L - 0.3); sx.set(st.x); refresh(); });
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (ts) {
        if (!st.play) { st.last = null; return; }
        if (st.last == null) st.last = ts;
        var dt = (ts - st.last) / 1000; st.last = ts;
        st.x = Math.min(st.L - 0.3, st.x + st.v * dt);
        if (st.x >= st.L - 0.3) { st.play = false; bp.textContent = '▶ Kéo chân thang'; }
        sx.set(st.x); place(); refresh();
      });
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
