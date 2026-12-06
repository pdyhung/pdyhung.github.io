/* ch04_may_phat.js — Máy phát điện xoay chiều: khung N vòng, diện tích A quay đều với tần số f trong B.
   θ = ωt (θ = 0 khi pháp tuyến song song B).  Φ = N·B·A·cosθ (từ thông qua cả cuộn);  ε = N B A ω sin ωt. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var RAD = Math.PI / 180;
  GeoWidget.register('ch04_may_phat', function (ui, el) {
    var D0 = { N: 100, B: 200, A: 50, fr: 50, ph: 30 };
    var st = { N: D0.N, B: D0.B, A: D0.A, fr: D0.fr, ph: D0.ph, playing: false, last: 0 };
    function w() { return 2 * Math.PI * st.fr; }
    function Em() { return st.N * st.B * 1e-3 * st.A * 1e-4 * w(); }
    function T() { return 1 / st.fr; }
    var s1 = ui.slider({ label: 'Số vòng N', min: 10, max: 300, step: 10, value: st.N, decimals: 0, onInput: function (v) { st.N = v; fit(); refresh(); } });
    var s2 = ui.slider({ label: 'Cảm ứng từ B', min: 50, max: 500, step: 10, value: st.B, decimals: 0, unit: 'mT', onInput: function (v) { st.B = v; fit(); refresh(); } });
    var s3 = ui.slider({ label: 'Diện tích khung A', min: 10, max: 200, step: 5, value: st.A, decimals: 0, unit: 'cm²', onInput: function (v) { st.A = v; fit(); refresh(); } });
    var s4 = ui.slider({ label: 'Tần số quay f', min: 10, max: 100, step: 5, value: st.fr, decimals: 0, unit: 'Hz', onInput: function (v) { st.fr = v; fit(); refresh(); } });
    var s5 = ui.slider({ label: 'Góc quay ωt', min: 0, max: 720, step: 5, value: st.ph, decimals: 0, unit: '°', onInput: function (v) { st.ph = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Quay', function () { st.playing = true; st.last = 0; });
    ui.button(row, '⏸ Dừng', function () { st.playing = false; }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.N = D0.N; st.B = D0.B; st.A = D0.A; st.fr = D0.fr; st.ph = D0.ph; s1.set(D0.N); s2.set(D0.B); s3.set(D0.A); s4.set(D0.fr); s5.set(D0.ph); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['w', 'Tốc độ góc ω = 2πf'], ['T', 'Chu kì T'], ['Em', 'ε cực đại = NBAω'], ['rms', 'ε hiệu dụng = ε₀/√2'], ['t', 'Thời điểm t'], ['phi', 'Từ thông qua cuộn NΦ'], ['e', 'ε tức thời']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 40, 50, -40], axis: true, grid: false, aria: 'Đồ thị suất điện động xoay chiều theo thời gian và khung dây đang quay', hint: 'Trục ngang: thời gian (ms). Xanh: ε(t). Cam đứt: từ thông (thang tùy ý)' });
    function fitBox(cx, cy, hw, hh) {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;   // khớp tỉ lệ khung để không bị cắt
      if (hw / hh > A) hh = hw / A; else hw = hh * A;
      B.board.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], true);
    }
    function fit() { var E = Em(), t2 = 2 * T() * 1000; fitBox(t2 / 2 - 0.02 * t2, 0, t2 * 0.62, E * 1.5); }
    function tms() { return st.ph * RAD / w() * 1000; }
    function refresh() {
      var e = Em() * Math.sin(st.ph * RAD);
      out('w', f(w(), 1) + ' rad/s'); out('T', f(T() * 1000, 1) + ' ms'); out('Em', f(Em(), 2) + ' V'); out('rms', f(Em() / Math.SQRT2, 2) + ' V');
      out('t', f(tms(), 2) + ' ms (ωt = ' + f(st.ph, 0) + '°)');
      out('phi', f(st.N * st.B * 1e-3 * st.A * 1e-4 * Math.cos(st.ph * RAD) * 1e3, 2) + ' mWb');
      out('e', f(e, 2) + ' V');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var E = Em, tmax = function () { return 2 * T() * 1000; };
      board.create('curve', [function (t) { return t; }, function (t) { return E() * Math.sin(w() * t / 1000); }, 0, tmax], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('curve', [function (t) { return t; }, function (t) { return E() * Math.cos(w() * t / 1000); }, 0, tmax], { strokeColor: C.orange, strokeWidth: 2, dash: 2, highlight: false });
      board.create('segment', [[function () { return tms() % (tmax() + 1e-9); }, 0], [function () { return tms() % (tmax() + 1e-9); }, function () { return E() * Math.sin(st.ph * RAD); }]], { strokeColor: C.red, strokeWidth: 2, dash: 3, fixed: true, highlight: false });
      board.create('point', [function () { return tms() % (tmax() + 1e-9); }, function () { return E() * Math.sin(st.ph * RAD); }], { name: '', size: 6, color: C.red, fixed: true, label: { visible: false } });
      // hình khung đang quay (góc trên bên trái): pháp tuyến hợp với B góc ωt
      var gb = function (k) { return function () { var b = board.getBoundingBox(); return k(b); }; };
      var cx = gb(function (b) { return b[0] + (b[2] - b[0]) * 0.1; }), cy = gb(function (b) { return b[1] - (b[1] - b[3]) * 0.2; }), R = gb(function (b) { return (b[2] - b[0]) * 0.055; });
      board.create('circle', [[cx, cy], R], { strokeColor: C.border, fillColor: 'none', fixed: true, highlight: false });
      board.create('arrow', [[function () { return cx() - 1.4 * R(); }, function () { return cy() - 1.5 * R(); }], [function () { return cx() + 1.4 * R(); }, function () { return cy() - 1.5 * R(); }]], { strokeColor: C.purple, strokeWidth: 2, fixed: true, highlight: false });
      board.create('text', [function () { return cx() + 1.5 * R(); }, function () { return cy() - 1.7 * R(); }, 'B'], { color: C.purple, fontSize: 14, fixed: true });
      board.create('segment', [[function () { return cx() + R() * Math.sin(st.ph * RAD); }, function () { return cy() - R() * Math.cos(st.ph * RAD); }], [function () { return cx() - R() * Math.sin(st.ph * RAD); }, function () { return cy() + R() * Math.cos(st.ph * RAD); }]], { strokeColor: C.blue, strokeWidth: 5, fixed: true, highlight: false });
      board.create('arrow', [[cx, cy], [function () { return cx() + 1.3 * R() * Math.cos(st.ph * RAD); }, function () { return cy() + 1.3 * R() * Math.sin(st.ph * RAD); }]], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false });
      board.create('text', [function () { var b = board.getBoundingBox(); return b[0] + (b[2] - b[0]) * 0.2; }, function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * 0.04; }, 'ε (V) theo t (ms); khung: mặt cắt, pháp tuyến n (xanh lá)'], { color: C.text, fontSize: 12, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.ph = (st.ph + 180 * (now - st.last) / 1000) % 720; st.last = now;
        s5.set(st.ph); refresh();
      });
    }
    refresh();
    el.__debug = function () { return { N: st.N, B: st.B, A: st.A, f: st.fr, ph: st.ph, Em: Em(), e: Em() * Math.sin(st.ph * RAD), t_ms: tms() }; };
  });
})();
