/* ch07_goc_nho.js — Con lắc đơn: lực hồi phục F = −mg sinθ ≈ −mgθ khi góc nhỏ. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var G = 9.8, RAD = Math.PI / 180;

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

  GeoWidget.register('ch07_goc_nho', function (ui, el) {
    var D0 = { m: 0.2, L: 1, th: 5 };
    var st = { m: D0.m, L: D0.L, th: D0.th * RAD, om: 0, playing: false, last: 0 };
    var sm = ui.slider({ label: 'Khối lượng m', min: 0.1, max: 1, step: 0.1, value: st.m, decimals: 1, unit: 'kg', onInput: function (v) { st.m = v; refresh(); } });
    var sL = ui.slider({ label: 'Chiều dài dây L', min: 0.5, max: 2, step: 0.1, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; fit(); refresh(); } });
    var sa = ui.slider({ label: 'Góc lệch θ', min: -60, max: 60, step: 1, value: D0.th, decimals: 0, unit: '°', onInput: function (v) { st.th = v * RAD; st.om = 0; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Thả cho dao động', function () { st.om = 0; st.playing = true; st.last = 0; });
    ui.button(row, '⏸ Dừng', function () { st.playing = false; }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.m = D0.m; st.L = D0.L; st.th = D0.th * RAD; st.om = 0; sm.set(D0.m); sL.set(D0.L); sa.set(D0.th); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['s', 'Li độ cung s = Lθ'], ['Ft', 'Lực hồi phục chính xác −mg sinθ'], ['Fa', 'Xấp xỉ góc nhỏ −mgθ'], ['err', 'Sai lệch tương đối'], ['k', 'Hệ số tỉ lệ mg/L'], ['T', 'Chu kì (góc nhỏ) 2π√(L/g)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.6, 0.4, 1.6, -2.3], axis: false, grid: false, ratio: 0.62, maxH: 440, aria: 'Con lắc đơn với trọng lực và thành phần tiếp tuyến', hint: 'Đổi góc θ rồi bấm ▶ · Cam: thành phần −mg sinθ dọc cung' });
    function bob() { return [st.L * Math.sin(st.th), -st.L * Math.cos(st.th)]; }
    function fit() { fitTo(B, -st.L * 0.85 - 0.4, -st.L - 0.9, st.L * 0.85 + 0.4, 0.35); }
    function refresh() {
      var Ft = -st.m * G * Math.sin(st.th), Fa = -st.m * G * st.th;
      out('s', f(st.L * st.th, 3) + ' m'); out('Ft', f(Ft, 4) + ' N'); out('Fa', f(Fa, 4) + ' N');
      out('err', Math.abs(Ft) < 1e-12 ? '0 %' : f(Math.abs((Fa - Ft) / Ft) * 100, 2) + ' %');
      out('k', f(st.m * G / st.L, 3) + ' N/m'); out('T', f(2 * Math.PI * Math.sqrt(st.L / G), 3) + ' s');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var bx = function () { return bob()[0]; }, by = function () { return bob()[1]; };
      board.create('segment', [[-0.5, 0], [0.5, 0]], { strokeColor: C.text, strokeWidth: 4, fixed: true, highlight: false });
      board.create('segment', [[0, 0], [0, function () { return -st.L * 1.08; }]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
      board.create('segment', [[0, 0], [bx, by]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      board.create('point', [bx, by], { name: '', size: 9, color: C.blue, fixed: true });
      var sc = 0.5 / (9.8 * 1);   // 1 N ứng với 0,05 đơn vị chiều dài
      var u = function () { return st.m * G * sc * 4; };
      board.create('arrow', [[bx, by], [bx, function () { return by() - u(); }]], { strokeColor: C.purple, strokeWidth: 3, fixed: true, highlight: false });
      board.create('text', [function () { return bx() + 0.05; }, function () { return by() - u(); }, 'mg'], { color: C.purple, fontSize: 14, fixed: true });
      board.create('arrow', [[bx, by], [function () { return bx() + 4 * u() * Math.sin(st.th) * -Math.cos(st.th); }, function () { return by() - 4 * u() * Math.sin(st.th) * Math.sin(st.th); }]], { strokeColor: C.orange, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return Math.abs(st.th) > 0.01; } });
      board.create('text', [function () { return bx() - 4 * u() * Math.sin(st.th) * Math.cos(st.th) + (st.th > 0 ? -0.55 : 0.04); }, function () { return by() - 4 * u() * Math.sin(st.th) * Math.sin(st.th) - 0.04; }, 'F (phóng ×4)'], { color: C.orange, fontSize: 12, fixed: true, visible: function () { return Math.abs(st.th) > 0.01; } });
      board.create('text', [function () { return -0.15; }, 0.2, function () { return 'θ = ' + f(st.th / RAD, 1) + '°'; }], { fontSize: 13, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      new ResizeObserver(fit).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = Math.min(0.05, (now - st.last) / 1000); st.last = now;
        var n = Math.ceil(dt / 0.002), h = dt / n;
        for (var i = 0; i < n; i++) { st.om += -(G / st.L) * Math.sin(st.th) * h; st.th += st.om * h; }
        sa.set(st.th / RAD); refresh();
      });
    }
    refresh();
    el.__debug = function () { return { m: st.m, L: st.L, th: st.th / RAD, Ft: -st.m * G * Math.sin(st.th), Fa: -st.m * G * st.th }; };
  });
})();
