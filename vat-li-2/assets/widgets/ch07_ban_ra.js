(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var H = 6.63e-34, CL = 3.00e8, QE = 1.60e-19, HC = 1240;
  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var b = B.board, A = b.canvasWidth / b.canvasHeight, w = Math.abs(x1 - x0), h = Math.abs(y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (w / h > A) h = w / A; else w = h * A;
    b.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function spec(l) {
    var r = 0, g = 0, b = 0, k = 1;
    if (l < 380) return '#8a5cf6';
    if (l > 780) return '#b0413e';
    if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; }
    else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else { r = 1; }
    if (l < 420) k = 0.4 + 0.6 * (l - 380) / 40; else if (l > 700) k = 0.4 + 0.6 * (780 - l) / 80;
    var c = function (v) { return Math.round(255 * Math.pow(v * k, 0.8)); };
    return 'rgb(' + c(r) + ',' + c(g) + ',' + c(b) + ')';
  }

  GeoWidget.register('ch07_ban_ra', function (ui, el) {
    var D0 = { T: 5, N0: 200, t: 10 };
    var st = { T: D0.T, N0: D0.N0, t: D0.t, seed: 7, play: false, last: 0, times: [], dots: [] };
    var COLS = 20;
    function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function gen() { var r = rng(st.seed), lam = Math.LN2 / D0.T; st.u = []; for (var i = 0; i < 400; i++) st.u.push(Math.max(1e-9, r())); }
    function tdec(i) { return -Math.log(st.u[i]) * st.T / Math.LN2; }
    function remain(t) { var c = 0; for (var i = 0; i < st.N0; i++) if (tdec(i) > t) c++; return c; }
    function Nth(t) { return st.N0 * Math.pow(0.5, t / st.T); }
    gen();
    var s1, s2, s3;
    s1 = ui.slider({ label: 'Chu kì bán rã T½', min: 1, max: 20, step: 0.5, value: st.T, decimals: 1, unit: 's', onInput: function (v) { st.T = v; refresh(); } });
    s2 = ui.slider({ label: 'Số hạt nhân ban đầu N₀', min: 40, max: 400, step: 20, value: st.N0, decimals: 0, onInput: function (v) { st.N0 = Math.round(v); build(); } });
    s3 = ui.slider({ label: 'Thời gian t', min: 0, max: 100, step: 0.5, value: st.t, decimals: 1, unit: 's', onInput: function (v) { st.t = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Chạy / dừng', function () { if (st.t >= 6 * st.T - 0.01) { st.t = 0; s3.set(0); } st.play = !st.play; st.last = 0; });
    ui.button(row, '⟳ Mẫu ngẫu nhiên mới', function () { st.seed = Math.floor(Math.random() * 1e6); gen(); refresh(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.play = false; st.T = D0.T; st.N0 = D0.N0; st.t = D0.t; st.seed = 7; gen(); s1.set(D0.T); s2.set(D0.N0); s3.set(D0.t); build(); }, 'btn secondary');
    var out = ui.readout([['lam', 'Hằng số phóng xạ λ = ln2/T'], ['n', 't / T½'], ['Nth', 'N lý thuyết = N₀(1/2)^(t/T)'], ['Nsim', 'N mô phỏng (đếm hạt còn lại)'], ['H', 'Độ phóng xạ H = λN (lý thuyết)'], ['frac', 'Tỉ lệ còn lại (lý thuyết)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 11.5, 24, -2], axis: false, grid: false, aria: 'Mẫu hạt nhân phân rã ngẫu nhiên và đồ thị số hạt nhân còn lại theo thời gian', hint: 'Chấm xanh: chưa phân rã · chấm xám: đã phân rã · đường cam: lý thuyết · chấm lục: mô phỏng' });
    function tmax() { return 6 * st.T; }
    function GX(t) { return 12.5 + 10 * t / tmax(); }
    function GY(n) { return 10 * n / st.N0; }
    function pt(i) { var r = Math.floor(i / COLS), c = i % COLS; return [0.25 + c * 0.5, 9.75 - r * 0.5]; }
    function refresh() {
      var rem = remain(st.t), lam = Math.LN2 / st.T;
      st.t = Math.min(st.t, tmax());
      out('lam', f(lam, 4) + ' s⁻¹');
      out('n', f(st.t / st.T, 2));
      out('Nth', f(Nth(st.t), 1));
      out('Nsim', rem + ' (' + f(rem / st.N0 * 100, 1) + ' %)');
      out('H', f(lam * Nth(st.t), 2) + ' Bq');
      out('frac', f(Math.pow(0.5, st.t / st.T) * 100, 2) + ' %');
      if (st.dots) st.dots.forEach(function (p, i) { var on = tdec(i) > st.t; if (p._on !== on) { p._on = on; p.setAttribute({ fillColor: on ? st.cOn : st.cOff, strokeColor: on ? st.cOn : st.cOff, size: on ? 3 : 2 }); } });
      if (B && B.board) B.board.update();
    }
    function build() { if (B) B.build(draw); refresh(); }
    function draw(board, C) {
      st.cOn = C.blue; st.cOff = C.border || C.muted; st.dots = [];
      for (var i = 0; i < st.N0; i++) { var q = pt(i); var p = board.create('point', q, { name: '', size: 3, fillColor: C.blue, strokeColor: C.blue, fixed: true, highlight: false, label: { visible: false } }); p._on = true; st.dots.push(p); }
      board.create('segment', [[12.5, 0], [22.8, 0]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      board.create('segment', [[12.5, 0], [12.5, 10.4]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      for (var k = 0; k <= 6; k++) (function (k) { board.create('text', [function () { return GX(k * st.T) - 0.3; }, -0.7, function () { return f(k * st.T, k * st.T % 1 ? 1 : 0); }], { color: C.muted, fontSize: 11, fixed: true }); })(k);
      board.create('text', [17.5, -1.5, 't (s)'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('text', [12.6, 10.9, function () { return 'N (0 … ' + st.N0 + ')'; }], { color: C.muted, fontSize: 12, fixed: true });
      board.create('curve', [function (t) { return GX(t); }, function (t) { return GY(Nth(t)); }, 0, function () { return tmax(); }], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      board.create('curve', [function (t) { return GX(t); }, function (t) { return GY(remain(t)); }, 0, function () { return tmax(); }], { strokeColor: C.green, strokeWidth: 1.5, highlight: false, numberPointsHigh: 140 });
      board.create('segment', [[function () { return GX(st.t); }, 0], [function () { return GX(st.t); }, 10.4]], { strokeColor: C.purple, strokeWidth: 1.5, dash: 3, fixed: true, highlight: false });
      board.create('point', [function () { return GX(st.t); }, function () { return GY(Nth(st.t)); }], { name: '', size: 6, color: C.red, fillColor: C.red, strokeColor: C.text, fixed: true, label: { visible: false } });
      board.create('text', [0, 10.4 + 0.5, 'Mẫu hạt nhân (mỗi chấm một hạt nhân)'], { color: C.text, fontSize: 12, fixed: true });
      fitTo(B, -1, 11.5, 24, -2); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.play) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = (now - st.last) / 1000; st.last = now;
        st.t += dt * st.T / 3;
        if (st.t >= tmax()) { st.t = tmax(); st.play = false; }
        s3.set(Math.min(100, st.t)); refresh();
      });
    }
    refresh();
    el.__debug = function () { return { T: st.T, N0: st.N0, t: st.t, Nth: Nth(st.t), Nsim: remain(st.t), lam: Math.LN2 / st.T, H: Math.LN2 / st.T * Nth(st.t) }; };
  });
})();
