/* ch04_faraday.js — Vòng dây trong từ trường: Φ = B A cosθ, ε = −N dΦ/dt. Ba cách làm đổi từ thông: B, A hoặc góc θ.
   Từ trường chính ra khỏi trang (+z) khi B > 0; θ là góc giữa pháp tuyến vòng dây và B. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var RAD = Math.PI / 180, TMAX = 3;
  GeoWidget.register('ch04_faraday', function (ui, el) {
    var D0 = { mode: 'B', B0: 50, dB: 40, A0: 100, dA: 0, th0: 0, w: 0, N: 50, R: 5, t: 0 };
    var st = { mode: D0.mode, B0: D0.B0, dB: D0.dB, A0: D0.A0, dA: D0.dA, th0: D0.th0, w: D0.w, N: D0.N, R: D0.R, t: D0.t, playing: false, last: 0 };
    function dB() { return st.mode === 'B' ? st.dB : 0; }
    function dA() { return st.mode === 'A' ? st.dA : 0; }
    function dth() { return st.mode === 'th' ? st.w : 0; }
    function Bm(t) { return st.B0 + dB() * t; }                        // mT
    function Acm(t) { return Math.max(st.A0 + dA() * t, 0); }          // cm²
    function th(t) { return st.th0 + dth() * t; }                      // độ
    function phi(t) { return Bm(t) * 1e-3 * Acm(t) * 1e-4 * Math.cos(th(t) * RAD); }   // Wb
    function dphi(t) {
      var B = Bm(t) * 1e-3, A = Acm(t) * 1e-4, c = Math.cos(th(t) * RAD), s = Math.sin(th(t) * RAD);
      return dB() * 1e-3 * A * c + B * dA() * 1e-4 * c - B * A * s * dth() * RAD;
    }
    function eps(t) { return -st.N * dphi(t); }
    var sel = ui.select({ label: 'Cách làm đổi từ thông', value: st.mode, options: [['B', 'Đổi độ lớn B'], ['A', 'Đổi diện tích A'], ['th', 'Quay vòng dây (đổi góc θ)']], onChange: function (v) { st.mode = v; st.playing = false; refresh(); } });
    var s1 = ui.slider({ label: 'B ban đầu', min: -100, max: 100, step: 5, value: st.B0, decimals: 0, unit: 'mT', onInput: function (v) { st.B0 = v; refresh(); } });
    var s2 = ui.slider({ label: 'Tốc độ đổi dB/dt (chế độ B)', min: -60, max: 60, step: 5, value: st.dB, decimals: 0, unit: 'mT/s', onInput: function (v) { st.dB = v; refresh(); } });
    var s3 = ui.slider({ label: 'Diện tích A ban đầu', min: 20, max: 200, step: 10, value: st.A0, decimals: 0, unit: 'cm²', onInput: function (v) { st.A0 = v; refresh(); } });
    var s4 = ui.slider({ label: 'Tốc độ đổi dA/dt (chế độ A)', min: -40, max: 40, step: 5, value: st.dA, decimals: 0, unit: 'cm²/s', onInput: function (v) { st.dA = v; refresh(); } });
    var s5 = ui.slider({ label: 'Góc θ ban đầu', min: 0, max: 90, step: 5, value: st.th0, decimals: 0, unit: '°', onInput: function (v) { st.th0 = v; refresh(); } });
    var s6 = ui.slider({ label: 'Tốc độ quay (chế độ θ)', min: -90, max: 90, step: 10, value: st.w, decimals: 0, unit: '°/s', onInput: function (v) { st.w = v; refresh(); } });
    var s7 = ui.slider({ label: 'Số vòng N', min: 1, max: 200, step: 1, value: st.N, decimals: 0, onInput: function (v) { st.N = v; refresh(); } });
    var s8 = ui.slider({ label: 'Điện trở mạch R', min: 1, max: 20, step: 1, value: st.R, decimals: 0, unit: 'Ω', onInput: function (v) { st.R = v; refresh(); } });
    var s9 = ui.slider({ label: 'Thời điểm t', min: 0, max: TMAX, step: 0.05, value: st.t, decimals: 2, unit: 's', onInput: function (v) { st.t = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Phát', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.mode = D0.mode; sel.value = D0.mode; st.B0 = D0.B0; st.dB = D0.dB; st.A0 = D0.A0; st.dA = D0.dA; st.th0 = D0.th0; st.w = D0.w; st.N = D0.N; st.R = D0.R; st.t = D0.t; s1.set(D0.B0); s2.set(D0.dB); s3.set(D0.A0); s4.set(D0.dA); s5.set(D0.th0); s6.set(D0.w); s7.set(D0.N); s8.set(D0.R); s9.set(D0.t); refresh(); }, 'btn secondary');
    var out = ui.readout([['B', 'B(t)'], ['A', 'A(t)'], ['th', 'Góc θ(t)'], ['phi', 'Từ thông Φ'], ['dphi', 'Tốc độ đổi dΦ/dt'], ['eps', 'Suất điện động ε = −N·dΦ/dt'], ['I', 'Cường độ dòng |I| = |ε|/R'], ['dir', 'Chiều dòng cảm ứng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-14, 11, 14, -11], axis: false, grid: false, aria: 'Vòng dây trong từ trường biến thiên, chiều dòng điện cảm ứng', hint: 'B ra khỏi trang (dấu chấm khi B > 0). Chọn cách đổi từ thông rồi bấm ▶ Phát' });
    function fitBox(cx, cy, hw, hh) {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;   // khớp tỉ lệ khung để không bị cắt
      if (hw / hh > A) hh = hw / A; else hw = hh * A;
      B.board.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], true);
    }
    function side() { return Math.sqrt(Acm(st.t)); }
    function viewSign() { var c = Math.cos(th(st.t) * RAD); return c >= 0 ? 1 : -1; }
    function refresh() {
      var t = st.t, e = eps(t);
      out('B', f(Bm(t), 1) + ' mT'); out('A', f(Acm(t), 1) + ' cm²'); out('th', f(th(t), 1) + '°');
      out('phi', f(phi(t) * 1e3, 3) + ' mWb'); out('dphi', f(dphi(t) * 1e3, 3) + ' mWb/s');
      out('eps', f(e * 1e3, 2) + ' mV'); out('I', f(Math.abs(e) / st.R * 1e3, 2) + ' mA');
      out('dir', Math.abs(e) < 1e-9 ? 'không có dòng cảm ứng' : (e * viewSign() > 0 ? 'ngược chiều kim đồng hồ (nhìn từ phía B ra)' : 'cùng chiều kim đồng hồ (nhìn từ phía B ra)'));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var cols = 9, rows = 7;
      for (var i = 0; i < cols; i++) for (var j = 0; j < rows; j++) (function (idx, x, y) {
        board.create('text', [x, y, function () {
          var m = Math.min(1, Math.abs(Bm(st.t)) / 100), n = Math.round(cols * rows * m);
          return idx < n ? (Bm(st.t) > 0 ? '•' : '×') : '';
        }], { color: C.muted, fontSize: 20, fixed: true, highlight: false });
      })((i * rows + j) * 37 % (cols * rows), -12.5 + i * 3.1, -9 + j * 3);
      var hh = function () { return side() / 2; }, hw = function () { return side() / 2 * Math.abs(Math.cos(th(st.t) * RAD)); };
      board.create('polygon', [[function () { return -hh(); }, function () { return -hh(); }], [function () { return hh(); }, function () { return -hh(); }], [function () { return hh(); }, function () { return hh(); }], [function () { return -hh(); }, function () { return hh(); }]], { borders: { strokeColor: C.muted, dash: 2, strokeWidth: 1.5 }, vertices: { visible: false }, fillColor: 'none', fixed: true, highlight: false });
      board.create('polygon', [[function () { return -hw(); }, function () { return -hh(); }], [function () { return hw(); }, function () { return -hh(); }], [function () { return hw(); }, function () { return hh(); }], [function () { return -hw(); }, function () { return hh(); }]], { fillColor: C.fillBlue, borders: { strokeColor: C.blue, strokeWidth: 4 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('text', [-1.2, -0.9, function () {
        var e = eps(st.t); if (Math.abs(e) < 1e-9) return '';
        return e * viewSign() > 0 ? '↺' : '↻';
      }], { color: C.red, fontSize: 48, fixed: true });
      board.create('text', [-13.6, 10, 'vòng dây: viền đứt = diện tích A, tô xanh = phần chiếu A·cosθ vuông góc B'], { color: C.text, fontSize: 12, fixed: true });
      fitBox(0, 0, 14, 11); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t = Math.min(TMAX, st.t + (now - st.last) / 1000); st.last = now;
        s9.set(st.t); if (st.t >= TMAX) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { var t = st.t; return { mode: st.mode, t: t, B: Bm(t), A: Acm(t), th: th(t), phi: phi(t), dphi: dphi(t), eps: eps(t), I: Math.abs(eps(t)) / st.R }; };
  });
})();
