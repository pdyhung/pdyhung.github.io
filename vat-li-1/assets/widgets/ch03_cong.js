/* ch03_cong.js — Công của lực không đổi W = F d cosθ, thêm ma sát, định lí công–động năng. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var RAD = Math.PI / 180;
  GeoWidget.register('ch03_cong', function (ui, el) {
    var D0 = { F: 20, th: 30, d: 5, m: 4, fr: 0, p: 1 };
    var st = { F: D0.F, th: D0.th, d: D0.d, m: D0.m, fr: D0.fr, p: D0.p, playing: false, last: 0 };
    var sF = ui.slider({ label: 'Độ lớn lực kéo F', min: 0, max: 50, step: 0.5, value: st.F, decimals: 1, unit: 'N', onInput: function (v) { st.F = v; refresh(); } });
    var sT = ui.slider({ label: 'Góc θ giữa F và độ dời', min: 0, max: 180, step: 1, value: st.th, decimals: 0, unit: '°', onInput: function (v) { st.th = v; refresh(); } });
    var sD = ui.slider({ label: 'Độ dời d', min: 0.5, max: 20, step: 0.1, value: st.d, decimals: 1, unit: 'm', onInput: function (v) { st.d = v; fit(); refresh(); } });
    var sM = ui.slider({ label: 'Khối lượng m', min: 0.5, max: 20, step: 0.5, value: st.m, decimals: 1, unit: 'kg', onInput: function (v) { st.m = v; refresh(); } });
    var sR = ui.slider({ label: 'Lực ma sát trượt f (ngược chiều dời)', min: 0, max: 30, step: 0.5, value: st.fr, decimals: 1, unit: 'N', onInput: function (v) { st.fr = v; refresh(); } });
    var sP = ui.slider({ label: 'Đã dời được (so với cả độ dời)', min: 0, max: 1, step: 0.01, value: st.p, scale: 100, decimals: 0, unit: '%', onInput: function (v) { st.p = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Kéo', function () { st.p = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.F = D0.F; st.th = D0.th; st.d = D0.d; st.m = D0.m; st.fr = D0.fr; st.p = D0.p; sF.set(D0.F); sT.set(D0.th); sD.set(D0.d); sM.set(D0.m); sR.set(D0.fr); sP.set(D0.p); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['Fx', 'Thành phần dọc độ dời F cosθ'], ['Fy', 'Thành phần vuông góc F sinθ (không sinh công)'], ['W', 'Công của F trên cả độ dời W = F d cosθ'], ['sign', 'Dấu của công'], ['Wp', 'Công của F đến lúc này'], ['Wf', 'Công của ma sát −f d'], ['Wo', 'Công của trọng lực và pháp tuyến'], ['Wn', 'Tổng công W_net'], ['v', 'Tốc độ cuối (xuất phát từ nghỉ)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 6, 12, -3], axis: false, grid: false, aria: 'Hộp trượt trên sàn, lực kéo hợp góc θ với độ dời', hint: 'Đổi F, θ, d rồi bấm ▶ Kéo · Cuộn để phóng to' });
    function fit() {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;
      var w = st.d + 6.5, h = 7.6;
      if (w / h > A) h = w / A; else w = h * A;
      B.board.setBoundingBox([-1.5, -3.0 + h, -1.5 + w, -3.0], true);
    }
    function Wc() { return st.F * st.d * Math.cos(st.th * RAD); }
    function refresh() {
      var Fx = st.F * Math.cos(st.th * RAD), W = Wc(), Wf = -st.fr * st.d, Wn = W + Wf;
      out('Fx', f(Fx) + ' N'); out('Fy', f(st.F * Math.sin(st.th * RAD)) + ' N');
      out('W', f(W) + ' J');
      out('sign', Math.abs(W) < 1e-9 ? 'bằng 0 (F vuông góc độ dời hoặc F = 0)' : (W > 0 ? 'dương (F có thành phần cùng chiều dời)' : 'âm (F có thành phần ngược chiều dời)'));
      out('Wp', f(W * st.p) + ' J'); out('Wf', f(Wf) + ' J'); out('Wo', '0 J');
      out('Wn', f(Wn) + ' J');
      out('v', Wn >= 0 ? f(Math.sqrt(2 * Wn / st.m)) + ' m/s (ΔK = W_net)' : 'vật dừng trước khi hết độ dời (W_net < 0)');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var x0 = 1, bw = 0.8, L = 0.055;
      var xb = function () { return x0 + st.p * st.d; };
      board.create('segment', [[-5, 0], [function () { return st.d + 12; }, 0]], { strokeColor: C.muted, strokeWidth: 3, fixed: true, highlight: false });
      board.create('polygon', [[x0 - bw, 0], [x0 + bw, 0], [x0 + bw, 1], [x0 - bw, 1]], { fillColor: C.muted, fillOpacity: 0.12, borders: { strokeColor: C.muted, dash: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('polygon', [[function () { return xb() - bw; }, 0], [function () { return xb() + bw; }, 0], [function () { return xb() + bw; }, 1], [function () { return xb() - bw; }, 1]], { fillColor: C.blue, fillOpacity: 0.3, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('arrow', [[x0, -0.9], [function () { return x0 + st.d; }, -0.9]], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false });
      board.create('text', [function () { return x0 + st.d / 2 - 0.3; }, -0.4, 'd'], { color: C.green, fontSize: 15, fixed: true });
      var cx = xb, cy = 0.5;
      var ex = function () { return cx() + st.F * L * Math.cos(st.th * RAD); }, ey = function () { return cy + st.F * L * Math.sin(st.th * RAD); };
      board.create('segment', [[cx, cy], [ex, cy]], { strokeColor: C.purple, dash: 2, strokeWidth: 2, fixed: true, highlight: false });
      board.create('segment', [[ex, cy], [ex, ey]], { strokeColor: C.orange, dash: 2, strokeWidth: 2, fixed: true, highlight: false });
      board.create('arrow', [[cx, cy], [ex, ey]], { strokeColor: C.blue, strokeWidth: 4, fixed: true, highlight: false });
      board.create('text', [function () { return ex() + 0.15; }, function () { return ey() + 0.15; }, 'F'], { color: C.blue, fontSize: 15, fixed: true });
      board.create('arrow', [[function () { return xb() - bw; }, 0.2], [function () { return xb() - bw - st.fr * L; }, 0.2]], { strokeColor: C.red, strokeWidth: 3, fixed: true, highlight: false, visible: function () { return st.fr > 0; } });
      board.create('text', [function () { return xb() - bw - st.fr * L - 0.5; }, 0.45, 'f'], { color: C.red, fontSize: 15, fixed: true, visible: function () { return st.fr > 0; } });
      board.create('text', [function () { return xb() + 0.05; }, 1.4, function () { return 'θ = ' + f(st.th, 0) + '°'; }], { color: C.muted, fontSize: 13, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      if (B && window.ResizeObserver) new ResizeObserver(function () { fit(); if (B.board) B.board.update(); }).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.p = Math.min(1, st.p + (now - st.last) / 3000); st.last = now;
        sP.set(st.p);
        if (st.p >= 1) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { F: st.F, th: st.th, d: st.d, m: st.m, fr: st.fr, p: st.p, W: Wc(), Wnet: Wc() - st.fr * st.d }; };
  });
})();
