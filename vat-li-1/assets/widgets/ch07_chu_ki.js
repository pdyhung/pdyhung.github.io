/* ch07_chu_ki.js — Chu kì: con lắc lò xo T = 2π√(m/k) (treo thẳng đứng, ghép lò xo) và con lắc đơn T = 2π√(L/g). */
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

  GeoWidget.register('ch07_chu_ki', function (ui, el) {
    var D0 = { m: 0.5, k1: 50, k2: 50, mode: 'one', L: 1, g: 9.8, N: 20, tN: 40.2 };
    var st = { m: D0.m, k1: D0.k1, k2: D0.k2, mode: D0.mode, L: D0.L, g: D0.g, N: D0.N, tN: D0.tN, t: 0, playing: false, last: 0, slow: false };
    function keq() { return st.mode === 'par' ? st.k1 + st.k2 : st.mode === 'ser' ? st.k1 * st.k2 / (st.k1 + st.k2) : st.k1; }
    function Ts() { return 2 * Math.PI * Math.sqrt(st.m / keq()); }
    function Tp() { return 2 * Math.PI * Math.sqrt(st.L / st.g); }
    var g1 = ui.group('Con lắc lò xo (treo thẳng đứng)');
    var sm = ui.slider({ label: 'Khối lượng m', min: 0.1, max: 2, step: 0.1, value: st.m, decimals: 1, unit: 'kg', onInput: function (v) { st.m = v; refresh(); } });
    var sk1 = ui.slider({ label: 'Độ cứng k₁', min: 10, max: 200, step: 5, value: st.k1, decimals: 0, unit: 'N/m', onInput: function (v) { st.k1 = v; refresh(); } });
    var sk2 = ui.slider({ label: 'Độ cứng k₂ (lò xo thứ hai)', min: 10, max: 200, step: 5, value: st.k2, decimals: 0, unit: 'N/m', onInput: function (v) { st.k2 = v; refresh(); } });
    ui.select({ label: 'Cách dùng lò xo', value: st.mode, options: [['one', 'Một lò xo k₁'], ['par', 'Hai lò xo song song: k = k₁ + k₂'], ['ser', 'Hai lò xo nối tiếp: k = k₁k₂/(k₁+k₂)']], onChange: function (v) { st.mode = v; refresh(); } });
    var sL = ui.slider({ label: 'Con lắc đơn: chiều dài L', min: 0.2, max: 3, step: 0.1, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; refresh(); } });
    var sg = ui.slider({ label: 'Gia tốc rơi tự do g', min: 1.6, max: 25, step: 0.1, value: st.g, decimals: 1, unit: 'm/s²', onInput: function (v) { st.g = v; refresh(); } });
    var g2 = ui.group('Đo g bằng con lắc đơn');
    ui.number({ label: 'Số dao động N', value: st.N, min: 1, max: 100, step: 1, onChange: function (v) { st.N = v; refresh(); } }, g2);
    ui.number({ label: 'Thời gian đo N dao động (s)', value: st.tN, min: 1, max: 400, step: 0.1, onChange: function (v) { st.tN = v; refresh(); } }, g2);
    var row = ui.row();
    ui.button(row, '▶ Chạy', function () { st.playing = true; st.last = 0; });
    ui.button(row, '⏸ Dừng', function () { st.playing = false; }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.t = 0; st.m = D0.m; st.k1 = D0.k1; st.k2 = D0.k2; st.mode = D0.mode; st.L = D0.L; st.g = D0.g; sm.set(D0.m); sk1.set(D0.k1); sk2.set(D0.k2); sL.set(D0.L); sg.set(D0.g); refresh(); }, 'btn secondary');
    ui.checkbox('Chạy chậm ×0,25', false, function (v) { st.slow = v; }, row);
    var out = ui.readout([['keq', 'Độ cứng tương đương k'], ['Ts', 'Lò xo: chu kì T = 2π√(m/k)'], ['fs', 'Lò xo: tần số f = 1/T'], ['ws', 'Lò xo: tần số góc ω = 2πf'], ['dl', 'Lò xo treo: độ giãn ở VTCB Δℓ = mg/k'], ['Tp', 'Con lắc đơn: chu kì T = 2π√(L/g)'], ['fp', 'Con lắc đơn: tần số f'], ['gm', 'g đo được = 4π²L/(t/N)²'], ['t', 'Thời gian đã chạy'], ['n', 'Số dao động đã thực hiện (lò xo | đơn)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 16, 23, 4], axis: false, grid: false, ratio: 0.55, maxH: 400, aria: 'Con lắc lò xo treo thẳng đứng và con lắc đơn dao động song song', hint: 'Đổi m, k, L, g rồi bấm ▶ · So sánh chu kì hai con lắc' });
    function pend() { var Ld = 2 + 1.8 * st.L, th = 0.25 * Math.cos(2 * Math.PI * st.t / Tp()); return { Ld: Ld, x: 16 + Ld * Math.sin(th), y: 14 - Ld * Math.cos(th) }; }
    function blockY() { return 14 - 5 - 1.3 * Math.cos(2 * Math.PI * st.t / Ts()); }
    function box() { return [-0.5, 4.2, 22.5, 16.4]; }
    function fit() { var b = box(); fitTo(B, b[0], b[1], b[2], b[3]); }
    function refresh() {
      out('keq', f(keq(), 1) + ' N/m'); out('Ts', f(Ts(), 3) + ' s'); out('fs', f(1 / Ts(), 3) + ' Hz'); out('ws', f(2 * Math.PI / Ts(), 2) + ' rad/s');
      out('dl', f(st.m * st.g / keq() * 100, 2) + ' cm'); out('Tp', f(Tp(), 3) + ' s'); out('fp', f(1 / Tp(), 3) + ' Hz');
      out('gm', f(4 * Math.PI * Math.PI * st.L / Math.pow(st.tN / st.N, 2), 2) + ' m/s²');
      out('t', f(st.t, 2) + ' s'); out('n', f(st.t / Ts(), 1) + ' | ' + f(st.t / Tp(), 1));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('segment', [[1, 14], [9, 14]], { strokeColor: C.text, strokeWidth: 4, fixed: true, highlight: false });
      board.create('segment', [[13, 14], [19, 14]], { strokeColor: C.text, strokeWidth: 4, fixed: true, highlight: false });
      board.create('curve', zig(function () { return 5; }, function () { return 14; }, function () { return 5; }, function () { return blockY() + 0.8; }, 9, 0.5), { strokeColor: C.text, strokeWidth: 2, highlight: false });
      board.create('polygon', [[3.8, function () { return blockY() + 0.8; }], [6.2, function () { return blockY() + 0.8; }], [6.2, function () { return blockY() - 0.8; }], [3.8, function () { return blockY() - 0.8; }]], { fillColor: C.blue, fillOpacity: 0.85, borders: { strokeColor: C.blue }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('segment', [[3, 9], [7, 9]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
      board.create('text', [7.1, 8.8, 'VTCB'], { color: C.muted, fontSize: 11, fixed: true });
      board.create('segment', [[16, 14], [16, function () { return 14 - pend().Ld * 1.05; }]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
      board.create('segment', [[16, 14], [function () { return pend().x; }, function () { return pend().y; }]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      board.create('point', [function () { return pend().x; }, function () { return pend().y; }], { name: '', size: 9, color: C.orange, fixed: true });
      board.create('text', [1.2, 15.4, function () { return 'Lò xo: T = ' + f(Ts(), 3) + ' s'; }], { color: C.blue, fontSize: 13, fixed: true });
      board.create('text', [12.5, 15.4, function () { return 'Con lắc đơn: T = ' + f(Tp(), 3) + ' s'; }], { color: C.orange, fontSize: 13, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      new ResizeObserver(fit).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t += (now - st.last) / 1000 * (st.slow ? 0.25 : 1); st.last = now; refresh();
      });
    }
    refresh();
    el.__debug = function () { return { m: st.m, keq: keq(), Ts: Ts(), fs: 1 / Ts(), Tp: Tp(), fp: 1 / Tp(), dl: st.m * st.g / keq(), gm: 4 * Math.PI * Math.PI * st.L / Math.pow(st.tN / st.N, 2) }; };
  });
})();
