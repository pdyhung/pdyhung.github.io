/* ch07_luc_hoi_phuc.js — Lực hồi phục của lò xo: F = −kx; ω = √(k/m), T = 2π√(m/k). */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };

  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var bd = B.board, A = bd.canvasWidth / bd.canvasHeight, w = x1 - x0, h = y1 - y0;
    if (w / h > A) h = w / A; else w = h * A;
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    bd.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }
  function zig(x0, y0, x1, y1, n, amp) {   // đường lò xo từ (x0,y0) tới (x1,y1)
    return [function (s) { var dx = x1() - x0(), dy = y1() - y0(), L = Math.hypot(dx, dy) || 1, p = (s * n) % 1, z = (s < 0.08 || s > 0.92) ? 0 : (p < 0.25 ? 4 * p : p < 0.75 ? 2 - 4 * p : 4 * p - 4);
      return x0() + dx * s - dy / L * amp * z; },
    function (s) { var dx = x1() - x0(), dy = y1() - y0(), L = Math.hypot(dx, dy) || 1, p = (s * n) % 1, z = (s < 0.08 || s > 0.92) ? 0 : (p < 0.25 ? 4 * p : p < 0.75 ? 2 - 4 * p : 4 * p - 4);
      return y0() + dy * s + dx / L * amp * z; }, 0, 1];
  }

  GeoWidget.register('ch07_luc_hoi_phuc', function (ui, el) {
    var D0 = { k: 50, m: 0.5, x: 0.1 };
    var st = { k: D0.k, m: D0.m, x: D0.x, xs: D0.x, tt: 0, playing: false, last: 0 };
    function w() { return Math.sqrt(st.k / st.m); }
    var sk = ui.slider({ label: 'Độ cứng lò xo k', min: 10, max: 100, step: 1, value: st.k, decimals: 0, unit: 'N/m', onInput: function (v) { st.k = v; refresh(); } });
    var sm = ui.slider({ label: 'Khối lượng vật m', min: 0.1, max: 2, step: 0.1, value: st.m, decimals: 1, unit: 'kg', onInput: function (v) { st.m = v; refresh(); } });
    var sx = ui.slider({ label: 'Li độ x', min: -0.15, max: 0.15, step: 0.01, value: st.x, decimals: 2, unit: 'm', onInput: function (v) { st.x = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Thả cho dao động', function () { st.xs = st.x; st.tt = 0; st.playing = true; st.last = 0; });
    ui.button(row, '⏸ Dừng', function () { st.playing = false; }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.k = D0.k; st.m = D0.m; st.x = D0.x; sk.set(D0.k); sm.set(D0.m); sx.set(D0.x); refresh(); }, 'btn secondary');
    var out = ui.readout([['x', 'Li độ x'], ['F', 'Lực hồi phục F = −kx'], ['dir', 'Hướng của lực'], ['a', 'Gia tốc a = F/m'], ['r', 'Tỉ số F/x'], ['w', 'Tần số góc ω = √(k/m)'], ['T', 'Chu kì T = 2π/ω']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.32, 0.18, 0.24, -0.07], axis: false, grid: false, ratio: 0.5, maxH: 380, aria: 'Vật gắn lò xo nằm ngang, mũi tên lực hồi phục luôn hướng về vị trí cân bằng', hint: 'Kéo thanh trượt x hoặc bấm ▶ · Mũi tên cam là lực hồi phục' });
    function refresh() {
      var F = -st.k * st.x;
      out('x', f(st.x) + ' m'); out('F', f(F) + ' N');
      out('dir', st.x > 1e-9 ? 'ngược chiều dương, hướng về VTCB' : st.x < -1e-9 ? 'cùng chiều dương, hướng về VTCB' : 'F = 0 (đang ở VTCB)');
      out('a', f(F / st.m) + ' m/s²'); out('r', f(-st.k, 1) + ' N/m (= −k)');
      out('w', f(w()) + ' rad/s'); out('T', f(2 * Math.PI / w(), 3) + ' s');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var bx = function () { return st.x; };
      board.create('segment', [[-0.3, 0], [0.22, 0]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      board.create('polygon', [[-0.31, 0], [-0.28, 0], [-0.28, 0.07], [-0.31, 0.07]], { fillColor: C.muted, fillOpacity: 0.6, borders: { strokeColor: C.muted }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('curve', zig(function () { return -0.28; }, function () { return 0.03; }, function () { return bx() - 0.03; }, function () { return 0.03; }, 10, 0.012), { strokeColor: C.text, strokeWidth: 2, highlight: false });
      board.create('polygon', [[function () { return bx() - 0.03; }, 0], [function () { return bx() + 0.03; }, 0], [function () { return bx() + 0.03; }, 0.06], [function () { return bx() - 0.03; }, 0.06]], { fillColor: C.blue, fillOpacity: 0.85, borders: { strokeColor: C.blue }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('segment', [[0, -0.01], [0, 0.16]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
      board.create('text', [0.005, 0.165, 'VTCB (x = 0)'], { color: C.muted, fontSize: 12, fixed: true });
      [-0.15, -0.1, -0.05, 0, 0.05, 0.1, 0.15].forEach(function (v) {
        board.create('segment', [[v, 0], [v, -0.008]], { strokeColor: C.muted, strokeWidth: 1, fixed: true, highlight: false });
        board.create('text', [v - 0.012, -0.02, String(v).replace('.', ',')], { color: C.muted, fontSize: 11, fixed: true });
      });
      var sc = 0.2 / 15;
      board.create('arrow', [[bx, 0.095], [function () { return bx() - st.k * st.x * sc; }, 0.095]], { strokeColor: C.orange, strokeWidth: 4, fixed: true, highlight: false });
      board.create('text', [function () { return bx() - st.k * st.x * sc * 0.5 - 0.004; }, 0.108, 'F'], { color: C.orange, fontSize: 15, fixed: true });
      board.create('arrow', [[0, 0.135], [bx, 0.135]], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false, visible: function () { return Math.abs(st.x) > 0.004; } });
      board.create('text', [function () { return bx() / 2 - 0.004; }, 0.147, 'x'], { color: C.green, fontSize: 15, fixed: true });
      fitTo(B, -0.33, -0.05, 0.25, 0.18); refresh();
    }
    if (B) {
      B.build(draw);
      new ResizeObserver(function () { fitTo(B, -0.33, -0.05, 0.25, 0.18); }).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.tt += (now - st.last) / 1000; st.last = now;
        st.x = st.xs * Math.cos(w() * st.tt); sx.set(st.x); refresh();
      });
    }
    refresh();
    el.__debug = function () { return { k: st.k, m: st.m, x: st.x, F: -st.k * st.x, a: -st.k * st.x / st.m, w: w(), T: 2 * Math.PI / w() }; };
  });
})();
