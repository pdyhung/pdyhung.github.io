/* ch06_song_dien_tu.js — Sóng điện từ: E và B vuông góc nhau và vuông góc phương truyền, c = λf, v = c/n; thang phổ điện từ (thang log).
   Hình sóng luôn vẽ khoảng 2,5 bước sóng; bước sóng thật ghi trong bảng số đo. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var CC = 3.00e8, EPS0 = 8.85e-12, HH = 6.63e-34, EE = 1.60e-19, TP = 2 * Math.PI;
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function sci(x, d) {
    if (x === 0) return '0';
    var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
    if (+m.toFixed(d) >= 10) { m /= 10; e++; }
    return f(m, d) + '·10' + String(e).split('').map(function (c) { return SUP[c]; }).join('');
  }
  var BANDS = [['Tia gamma', -13, -11], ['Tia X', -11, -8], ['Tử ngoại', -8, Math.log10(400e-9)], ['Ánh sáng nhìn thấy', Math.log10(400e-9), Math.log10(700e-9)], ['Hồng ngoại', Math.log10(700e-9), -3], ['Vi sóng', -3, -1], ['Sóng vô tuyến', -1, 4]];
  var QUICK = [['-12', 'Tia gamma (1 pm)'], ['-9.5', 'Tia X (0,3 nm)'], ['-7.5', 'Tử ngoại (30 nm)'], ['-6.26', 'Ánh sáng lục (550 nm)'], ['-5', 'Hồng ngoại (10 μm)'], ['-2', 'Vi sóng (1 cm)'], ['2', 'Sóng vô tuyến (100 m)']];
  function rgb(w) {
    var r = 0, g = 0, b = 0;
    if (w < 440) { r = -(w - 440) / 60; b = 1; } else if (w < 490) { g = (w - 440) / 50; b = 1; } else if (w < 510) { g = 1; b = -(w - 510) / 20; } else if (w < 580) { r = (w - 510) / 70; g = 1; } else if (w < 645) { r = 1; g = -(w - 645) / 65; } else { r = 1; }
    return 'rgb(' + Math.round(255 * r) + ',' + Math.round(255 * g) + ',' + Math.round(255 * b) + ')';
  }
  function bandOf(x) { for (var i = 0; i < BANDS.length; i++) if (x < BANDS[i][2]) return BANDS[i][0]; return BANDS[BANDS.length - 1][0]; }
  GeoWidget.register('ch06_song_dien_tu', function (ui, el) {
    var D0 = { lg: Math.log10(550e-9), n: 1, E0: 300, ph: 0 };
    var st = { lg: D0.lg, n: D0.n, E0: D0.E0, ph: D0.ph, playing: false, last: 0 };
    function lam() { return Math.pow(10, st.lg); }
    var q = ui.select({ label: 'Chọn nhanh vùng phổ', value: '-6.26', options: QUICK, onChange: function (x) { st.lg = Math.log10(550e-9) * (x === '-6.26') + parseFloat(x) * (x !== '-6.26'); s1.set(st.lg); refresh(); } });
    var s1 = ui.slider({ label: 'lg(λ/1 m) trong chân không', min: -13, max: 4, step: 0.01, value: st.lg, decimals: 2, onInput: function (x) { st.lg = x; refresh(); } });
    var s2 = ui.slider({ label: 'Chiết suất môi trường n', min: 1, max: 2.5, step: 0.01, value: st.n, decimals: 2, onInput: function (x) { st.n = x; refresh(); } });
    var s3 = ui.slider({ label: 'Biên độ điện trường E₀', min: 10, max: 1000, step: 10, value: st.E0, decimals: 0, unit: 'V/m', onInput: function (x) { st.E0 = x; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Phát', function () { st.playing = !st.playing; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.lg = D0.lg; st.n = D0.n; st.E0 = D0.E0; s1.set(D0.lg); s2.set(D0.n); s3.set(D0.E0); q.value = '-6.26'; refresh(); }, 'btn secondary');
    var out = ui.readout([['band', 'Vùng phổ'], ['lam', 'Bước sóng λ (chân không)'], ['f', 'Tần số f = c/λ'], ['v', 'Tốc độ trong môi trường v = c/n'], ['lamn', 'Bước sóng trong môi trường λ/n'], ['B0', 'B₀ = E₀/c'], ['I', 'Cường độ I = ½ε₀cE₀²'], ['ph', 'Năng lượng mỗi photon hf']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 9.5, 21, -12], axis: false, grid: false, keepAspect: false, ratio: 0.66, aria: 'Sóng điện từ và thang phổ điện từ', hint: 'Xanh: điện trường E (thẳng đứng). Cam: từ trường B (vuông góc E, chỉ vào/ra mặt phẳng, vẽ xiên). Bấm ▶ Phát; mũi tên đỏ dưới thang là λ đang chọn' });
    function refresh() {
      var l = lam(), fr = CC / l;
      out('band', bandOf(st.lg));
      out('lam', sci(l, 2) + ' m' + (l < 1e-6 ? '  (' + f(l * 1e9, l < 1e-9 ? 4 : 1) + ' nm)' : ''));
      out('f', sci(fr, 2) + ' Hz');
      out('v', sci(CC / st.n, 2) + ' m/s');
      out('lamn', sci(l / st.n, 2) + ' m (f không đổi)');
      out('B0', sci(st.E0 / CC, 2) + ' T');
      out('I', f(0.5 * EPS0 * CC * st.E0 * st.E0, 1) + ' W/m²');
      out('ph', sci(HH * fr, 2) + ' J = ' + (HH * fr / EE >= 0.01 ? f(HH * fr / EE, 2) : sci(HH * fr / EE, 2)) + ' eV');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var YC = 5.2, AM = 2.7, KX = TP / 6.4, N = 48, XL = 17;
      function wave(x) { return Math.sin(KX * x - st.ph); }
      board.create('segment', [[0, YC], [XL + 1, YC]], { strokeColor: C.muted, strokeWidth: 1.5, lastArrow: true, fixed: true, highlight: false });
      board.create('text', [XL - 1, YC - 0.9, 'phương truyền'], { color: C.muted, fontSize: 12, fixed: true });
      for (var i = 0; i <= N; i++) (function (x) {
        board.create('segment', [[x, YC], [x, function () { return YC + AM * wave(x); }]], { strokeColor: C.blue, strokeWidth: 2, fixed: true, highlight: false });
        board.create('segment', [[x, YC], [function () { return x - 0.55 * AM * wave(x) * 0.9; }, function () { return YC - 0.55 * AM * wave(x) * 0.8; }]], { strokeColor: C.orange, strokeWidth: 2, fixed: true, highlight: false });
      })(i * XL / N);
      board.create('text', [0.1, 8.7, 'E (xanh): vuông góc phương truyền'], { color: C.blue, fontSize: 13, fixed: true });
      board.create('text', [9, 8.7, 'B (cam): vuông góc cả E và phương truyền'], { color: C.orange, fontSize: 13, fixed: true });
      board.create('segment', [[0, YC - 3.6], [6.4, YC - 3.6]], { strokeColor: C.red, strokeWidth: 2, firstArrow: true, lastArrow: true, fixed: true, highlight: false });
      board.create('text', [1.8, YC - 4.4, 'một bước sóng λ'], { color: C.red, fontSize: 12, fixed: true });
      var X = function (lg) { return 1 + (lg + 13) / 17 * 18; };
      BANDS.forEach(function (b, k) {
        if (k === 3) {
          for (var w = 400; w < 700; w += 10) (function (w0) {
            var a = X(Math.log10(w0 * 1e-9)), c = X(Math.log10((w0 + 10) * 1e-9));
            board.create('polygon', [[a, -3.2], [c, -3.2], [c, -5], [a, -5]], { fillColor: rgb(w0 + 5), fillOpacity: 1, borders: { strokeWidth: 0, strokeColor: rgb(w0 + 5) }, vertices: { visible: false }, fixed: true, highlight: false });
          })(w);
        } else {
          var a = X(b[1]), c = X(b[2]);
          board.create('polygon', [[a, -3.2], [c, -3.2], [c, -5], [a, -5]], { fillColor: [C.fillPurple, C.fillBlue, C.fillGreen, C.fillOrange, C.fillOrange, C.fillGreen, C.fillBlue][k], borders: { strokeColor: C.muted, strokeWidth: 1 }, vertices: { visible: false }, fixed: true, highlight: false });
        }
      });
      ['γ', 'X', 'tử ngoại', 'thấy', 'hồng ngoại', 'vi sóng', 'vô tuyến'].forEach(function (nm, k) {
        var b = BANDS[k], xm = (X(b[1]) + X(b[2])) / 2;
        board.create('text', [xm - (nm.length > 2 ? 0.9 : 0.2), -5.6 - (k % 3) * 0.9, nm], { color: C.text, fontSize: 11, fixed: true });
      });
      board.create('segment', [[function () { return X(st.lg); }, -2.0], [function () { return X(st.lg); }, -3.1]], { strokeColor: C.red, strokeWidth: 4, lastArrow: true, fixed: true, highlight: false });
      board.create('text', [0.6, -3.1, '10⁻¹³ m'], { color: C.muted, fontSize: 11, fixed: true });
      board.create('text', [17.4, -3.1, '10⁴ m'], { color: C.muted, fontSize: 11, fixed: true });
      board.create('text', [6.5, -1.6, 'thang bước sóng (logarit); mũi tên đỏ là λ đang chọn'], { color: C.muted, fontSize: 12, fixed: true });
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.ph = (st.ph + (now - st.last) / 1000 * 2.5) % TP; st.last = now;
        if (B.board) B.board.update();
      });
    }
    refresh();
    el.__debug = function () { return { lam: lam(), f: CC / lam(), n: st.n, E0: st.E0, B0: st.E0 / CC, I: 0.5 * EPS0 * CC * st.E0 * st.E0, band: bandOf(st.lg) }; };
  });
})();
