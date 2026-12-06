/* ch04_thanh_truot.js — Thanh dẫn trượt trên hai ray nối với điện trở. ε = B L v ; I = ε/R ; F = B I L ; P = ε I = F v.
   Quy ước hiển thị: 1 cm trên hình = 1 cm thực; thời gian chạy chậm 10 lần. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var SLOW = 10, XMAX = 125;
  GeoWidget.register('ch04_thanh_truot', function (ui, el) {
    var D0 = { B: 0.5, L: 40, v: 3, R: 2, x: 30 };
    var st = { B: D0.B, L: D0.L, v: D0.v, R: D0.R, x: D0.x, into: true, playing: false, last: 0 };
    function Lm() { return st.L / 100; }
    function eps() { return st.B * Lm() * st.v; }
    function cur() { return eps() / st.R; }
    function Fm() { return st.B * cur() * Lm(); }
    var s1 = ui.slider({ label: 'Cảm ứng từ B', min: 0.1, max: 1, step: 0.05, value: st.B, decimals: 2, unit: 'T', onInput: function (v) { st.B = v; fit(); refresh(); } });
    var s2 = ui.slider({ label: 'Chiều dài thanh L (khoảng cách hai ray)', min: 10, max: 60, step: 5, value: st.L, decimals: 0, unit: 'cm', onInput: function (v) { st.L = v; fit(); refresh(); } });
    var s3 = ui.slider({ label: 'Tốc độ thanh v', min: 0.5, max: 5, step: 0.5, value: st.v, decimals: 1, unit: 'm/s', onInput: function (v) { st.v = v; refresh(); } });
    var s4 = ui.slider({ label: 'Điện trở mạch R', min: 0.5, max: 10, step: 0.5, value: st.R, decimals: 1, unit: 'Ω', onInput: function (v) { st.R = v; refresh(); } });
    var s5 = ui.slider({ label: 'Vị trí thanh x (từ điện trở)', min: 10, max: XMAX, step: 1, value: st.x, decimals: 0, unit: 'cm', onInput: function (v) { st.x = v; st.playing = false; refresh(); } });
    var sel = ui.select({ label: 'Hướng của B', value: 'in', options: [['in', 'Vào trang (×)'], ['out', 'Ra khỏi trang (●)']], onChange: function (v) { st.into = v === 'in'; if (B) B.build(draw); } });
    var row = ui.row();
    ui.button(row, '▶ Kéo thanh', function () { st.x = 10; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.B = D0.B; st.L = D0.L; st.v = D0.v; st.R = D0.R; st.x = D0.x; st.into = true; sel.value = 'in'; s1.set(D0.B); s2.set(D0.L); s3.set(D0.v); s4.set(D0.R); s5.set(D0.x); fit(); if (B) B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['eps', 'Suất điện động ε = BLv'], ['I', 'Dòng điện I = ε/R'], ['dir', 'Chiều dòng trong thanh'], ['F', 'Lực từ hãm F = BIL'], ['Pe', 'Công suất điện P = εI'], ['Pm', 'Công suất cơ F·v'], ['phi', 'Từ thông qua mạch Φ = BLx']]);
    var B = GeoWidget.board2d(ui, { bbox: [-14, 50, 140, -50], axis: false, grid: false, aria: 'Thanh dẫn trượt trên hai ray trong từ trường đều, dòng cảm ứng và lực hãm', hint: 'Thời gian chạy chậm 10 lần · bấm ▶ Kéo thanh' });
    function fitBox(cx, cy, hw, hh) {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;   // khớp tỉ lệ khung để không bị cắt
      if (hw / hh > A) hh = hw / A; else hw = hh * A;
      B.board.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], true);
    }
    function fit() { fitBox(62, 0, 80, Math.max(st.L / 2 + 14, 28)); }
    function refresh() {
      out('eps', f(eps(), 3) + ' V'); out('I', f(cur(), 3) + ' A');
      out('dir', st.into ? 'lên trên (dòng ngược chiều kim đồng hồ)' : 'xuống dưới (dòng cùng chiều kim đồng hồ)');
      out('F', f(Fm(), 4) + ' N (ngược chiều v)'); out('Pe', f(eps() * cur(), 4) + ' W'); out('Pm', f(Fm() * st.v, 4) + ' W');
      out('phi', f(st.B * Lm() * (st.x / 100) * 1e3, 2) + ' mWb');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var hl = function () { return st.L / 2; };
      for (var i = 0; i < 9; i++) for (var j = 0; j < 5; j++) (function (x, y) {
        board.create('text', [x, function () { return y * Math.max(hl(), 20) / 2 * 0.9; }, st.into ? '×' : '●'], { color: C.muted, fontSize: 15, fixed: true, highlight: false });
      })(12 + i * 14, j - 2);
      board.create('segment', [[0, function () { return hl(); }], [XMAX + 8, function () { return hl(); }]], { strokeColor: C.text, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [[0, function () { return -hl(); }], [XMAX + 8, function () { return -hl(); }]], { strokeColor: C.text, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [[0, function () { return -hl(); }], [0, function () { return hl(); }]], { strokeColor: C.muted, strokeWidth: 3, fixed: true, highlight: false });
      board.create('polygon', [[-3, function () { return -hl() * 0.35; }], [3, function () { return -hl() * 0.35; }], [3, function () { return hl() * 0.35; }], [-3, function () { return hl() * 0.35; }]], { fillColor: C.fillPurple, borders: { strokeColor: C.purple, strokeWidth: 3 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('text', [-12, 3, 'R'], { color: C.purple, fontSize: 16, fixed: true });
      var X = function () { return st.x; };
      board.create('segment', [[X, function () { return -hl(); }], [X, hl]], { strokeColor: C.orange, strokeWidth: 7, fixed: true, highlight: false });
      var up = function () { return st.into ? 1 : -1; };
      board.create('arrow', [[function () { return X() + 4; }, function () { return -up() * hl() * 0.5; }], [function () { return X() + 4; }, function () { return up() * hl() * 0.5; }]], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      board.create('arrow', [[X, 0], [function () { return X() + 18; }, 0]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false });
      board.create('arrow', [[X, function () { return hl() * 0.25; }], [function () { return X() - 18; }, function () { return hl() * 0.25; }]], { strokeColor: C.red, strokeWidth: 4, fixed: true, highlight: false });
      board.create('text', [function () { return X() + 8; }, function () { return -hl() * 0.2; }, 'v'], { color: C.green, fontSize: 16, fixed: true });
      board.create('text', [function () { return X() - 18; }, function () { return hl() * 0.55; }, 'F từ'], { color: C.red, fontSize: 14, fixed: true });
      board.create('text', [function () { return X() + 6; }, function () { return hl() * 0.6; }, 'I'], { color: C.blue, fontSize: 16, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.x += st.v * 100 * (now - st.last) / 1000 / SLOW; st.last = now;
        if (st.x >= XMAX) { st.x = XMAX; st.playing = false; }
        s5.set(st.x); refresh();
      });
    }
    refresh();
    el.__debug = function () { return { B: st.B, L: st.L, v: st.v, R: st.R, x: st.x, eps: eps(), I: cur(), F: Fm(), Pe: eps() * cur(), Pm: Fm() * st.v }; };
  });
})();
