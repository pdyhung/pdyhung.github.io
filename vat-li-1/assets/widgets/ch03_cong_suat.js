/* ch03_cong_suat.js — Công suất: P = W/Δt (cần cẩu nâng thùng), hiệu suất, P = F v cosθ, đổi sang hp và kW·h. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var G = 9.8, RAD = Math.PI / 180;
  GeoWidget.register('ch03_cong_suat', function (ui, el) {
    var D0 = { m: 200, h: 15, dt: 10, eta: 0.8, p: 1, F: 400, v: 12, th: 25 };
    var st = { m: D0.m, h: D0.h, dt: D0.dt, eta: D0.eta, p: D0.p, F: D0.F, v: D0.v, th: D0.th, playing: false, last: 0 };
    var sM = ui.slider({ label: 'Khối lượng thùng m', min: 1, max: 1000, step: 1, value: st.m, decimals: 0, unit: 'kg', onInput: function (v) { st.m = v; refresh(); } });
    var sH = ui.slider({ label: 'Độ cao nâng h', min: 1, max: 30, step: 0.5, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; refresh(); } });
    var sD = ui.slider({ label: 'Thời gian nâng Δt', min: 1, max: 60, step: 0.5, value: st.dt, decimals: 1, unit: 's', onInput: function (v) { st.dt = v; refresh(); } });
    var sE = ui.slider({ label: 'Hiệu suất động cơ η', min: 0.1, max: 1, step: 0.01, value: st.eta, scale: 100, decimals: 0, unit: '%', onInput: function (v) { st.eta = v; refresh(); } });
    var sP = ui.slider({ label: 'Tiến trình nâng', min: 0, max: 1, step: 0.01, value: st.p, scale: 100, decimals: 0, unit: '%', onInput: function (v) { st.p = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Nâng', function () { st.p = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.m = D0.m; st.h = D0.h; st.dt = D0.dt; st.eta = D0.eta; st.p = D0.p; st.F = D0.F; st.v = D0.v; st.th = D0.th; sM.set(D0.m); sH.set(D0.h); sD.set(D0.dt); sE.set(D0.eta); sP.set(D0.p); nF.value = D0.F; nV.value = D0.v; nT.value = D0.th; refresh(); }, 'btn secondary');
    var gp = ui.group('Công suất tức thời P = F v cosθ');
    var nF = ui.number({ label: 'Lực F (N)', min: 0, max: 100000, step: 'any', value: st.F, onChange: function (v) { st.F = v; refresh(); } }, gp);
    var nV = ui.number({ label: 'Tốc độ v (m/s)', min: 0, max: 1000, step: 'any', value: st.v, onChange: function (v) { st.v = v; refresh(); } }, gp);
    var nT = ui.number({ label: 'Góc θ giữa F và v (°)', min: 0, max: 180, step: 'any', value: st.th, onChange: function (v) { st.th = v; refresh(); } }, gp);
    var out = ui.readout([['Wi', 'Công có ích W = mgh'], ['Po', 'Công suất ra P = W/Δt'], ['hp', 'P_ra tính bằng mã lực (1 hp = 746 W)'], ['Pi', 'Công suất vào P_vào = P_ra/η'], ['Ei', 'Năng lượng tiêu thụ P_vào·Δt'], ['kwh', 'Năng lượng tiêu thụ (kW·h)'], ['Ph', 'Công suất hao phí (nhiệt)'], ['Pf', 'P tức thời của lực nâng đều F·v'], ['P2', 'Công suất tức thời P = F v cosθ'], ['P2k', 'P tính bằng kW và hp']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 12, 24, -2], axis: false, grid: false, ratio: 0.5, maxH: 420, aria: 'Cần cẩu nâng thùng và đồ thị công suất theo thời gian', hint: 'Đổi m, h, Δt, η rồi bấm ▶ Nâng · Cuộn để phóng to' });
    function Wi() { return st.m * G * st.h; }
    function Po() { return Wi() / st.dt; }
    function Pi() { return Po() / st.eta; }
    function fit() {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight, w = 25.5, h = 13.2;
      if (w / h > A) h = w / A; else w = h * A;
      B.board.setBoundingBox([-1.5, -3.2 + h, -1.5 + w, -3.2], true);
    }
    function refresh() {
      var P2 = st.F * st.v * Math.cos(st.th * RAD);
      out('Wi', f(Wi(), 0) + ' J'); out('Po', f(Po(), 0) + ' W (' + f(Po() / 1000, 3) + ' kW)'); out('hp', f(Po() / 746, 2) + ' hp');
      out('Pi', f(Pi(), 0) + ' W (' + f(Pi() / 1000, 3) + ' kW)'); out('Ei', f(Pi() * st.dt, 0) + ' J'); out('kwh', f(Pi() * st.dt / 3.6e6, 4) + ' kW·h');
      out('Ph', f(Pi() - Po(), 0) + ' W'); out('Pf', f(st.m * G * (st.h / st.dt), 0) + ' W (F = mg, v = h/Δt)');
      out('P2', f(P2, 1) + ' W'); out('P2k', f(P2 / 1000, 3) + ' kW = ' + f(P2 / 746, 2) + ' hp');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var HS = 10, GX = 9, GW = 13, GH = 9;
      var cy = function () { return 0.5 + st.p * (HS - 1.5); };
      board.create('segment', [[-1, 0], [7, 0]], { strokeColor: C.muted, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [[2.5, 0], [2.5, HS + 0.8]], { strokeColor: C.muted, strokeWidth: 4, fixed: true, highlight: false });
      board.create('segment', [[2.5, HS + 0.8], [4.5, HS + 0.8]], { strokeColor: C.muted, strokeWidth: 4, fixed: true, highlight: false });
      board.create('segment', [[4.5, HS + 0.8], [4.5, function () { return cy() + 1; }]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      board.create('polygon', [[3.8, function () { return cy(); }], [5.2, function () { return cy(); }], [5.2, function () { return cy() + 1; }], [3.8, function () { return cy() + 1; }]], { fillColor: C.blue, fillOpacity: 0.5, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('segment', [[6, 0.5], [6, HS - 1 + 0.5]], { strokeColor: C.green, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      board.create('text', [6.2, HS / 2 - 0.5, function () { return 'h = ' + f(st.h, 1) + ' m'; }], { fontSize: 13, color: C.green, fixed: true });
      board.create('text', [1.5, -1.3, function () { return 'đã nâng ' + f(st.p * st.h, 2) + ' m sau ' + f(st.p * st.dt, 2) + ' s'; }], { fontSize: 12, color: C.muted, fixed: true });
      /* đồ thị P–t: cột P_ra (xanh) và P_vào (cam) */
      var pm = function () { return Pi() * 1.15; };
      var py = function (P) { return GH * P / pm(); };
      board.create('segment', [[GX, 0], [GX + GW, 0]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
      board.create('segment', [[GX, 0], [GX, GH + 0.6]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
      board.create('text', [GX + GW - 4, -1.3, 'thời gian t'], { fontSize: 12, color: C.muted, fixed: true });
      board.create('text', [GX + 0.2, GH + 1, 'công suất P'], { fontSize: 12, color: C.muted, fixed: true });
      var tx = function (p) { return GX + p * (GW - 1); };
      board.create('polygon', [[GX, 0], [function () { return tx(1); }, 0], [function () { return tx(1); }, function () { return py(Pi()); }], [GX, function () { return py(Pi()); }]], { fillColor: C.orange, fillOpacity: 0.12, borders: { strokeColor: C.orange, dash: 2, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('polygon', [[GX, 0], [function () { return tx(st.p); }, 0], [function () { return tx(st.p); }, function () { return py(Po()); }], [GX, function () { return py(Po()); }]], { fillColor: C.blue, fillOpacity: 0.35, borders: { strokeColor: C.blue, strokeWidth: 3 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('text', [GX + 0.3, function () { return py(Po()) / 2 - 0.2; }, 'diện tích = công'], { fontSize: 12, color: C.text, fixed: true });
      board.create('text', [function () { return GX + 0.3; }, function () { return py(Pi()) + 0.3; }, function () { return 'P_vào = ' + f(Pi() / 1000, 2) + ' kW'; }], { fontSize: 12, color: C.orange, fixed: true });
      board.create('text', [function () { return tx(1) - 4.6; }, function () { return py(Po()) - 1.3; }, function () { return 'P_ra = ' + f(Po() / 1000, 2) + ' kW'; }], { fontSize: 12, color: C.blue, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      if (B && window.ResizeObserver) new ResizeObserver(function () { fit(); if (B.board) B.board.update(); }).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.p = Math.min(1, st.p + (now - st.last) / 4000); st.last = now;
        sP.set(st.p);
        if (st.p >= 1) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { m: st.m, h: st.h, dt: st.dt, eta: st.eta, W: Wi(), Po: Po(), Pi: Pi(), P2: st.F * st.v * Math.cos(st.th * RAD) }; };
  });
})();
