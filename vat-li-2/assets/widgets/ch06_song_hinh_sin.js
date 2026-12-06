/* ch06_song_hinh_sin.js — Sóng hình sin y = A sin(2π(t/T − x/λ)): đồ thị y–x (ảnh chụp tại thời điểm t) và y–t (tại vị trí x0);
   cộng thêm cường độ âm I = P/(4πr²) và mức cường độ L = 10 lg(I/I0). */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function sci(x, d) { var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e), S = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' }; return f(m, d) + '·10' + String(e).split('').map(function (c) { return S[c]; }).join(''); }
  var TP = 2 * Math.PI, XW = 120, I0 = 1e-12, AREF = 3, YT = 5.5, YB = -5.5, LOOP = 3;
  GeoWidget.register('ch06_song_hinh_sin', function (ui, el) {
    var D0 = { A: 3, lam: 40, fr: 25, x0: 10, tp: 0, P: 0.5, r: 5 };
    var st = { A: D0.A, lam: D0.lam, fr: D0.fr, x0: D0.x0, tp: D0.tp, P: D0.P, r: D0.r, playing: false, last: 0 };
    function T() { return 1000 / st.fr; }                       // ms
    function vv() { return st.lam / 100 * st.fr; }               // m/s
    function yy(x, tp) { return st.A * Math.sin(TP * (tp - x / st.lam)); }
    function Iw() { return st.P / (4 * Math.PI * st.r * st.r); }
    function Ld() { return 10 * Math.log10(Iw() / I0); }
    var s1 = ui.slider({ label: 'Biên độ A', min: 1, max: 5, step: 0.5, value: st.A, decimals: 1, unit: 'cm', onInput: function (x) { st.A = x; refresh(); } });
    var s2 = ui.slider({ label: 'Bước sóng λ', min: 10, max: 60, step: 1, value: st.lam, decimals: 0, unit: 'cm', onInput: function (x) { st.lam = x; refresh(); } });
    var s3 = ui.slider({ label: 'Tần số f', min: 5, max: 100, step: 1, value: st.fr, decimals: 0, unit: 'Hz', onInput: function (x) { st.fr = x; refresh(); } });
    var s4 = ui.slider({ label: 'Vị trí x₀ của phần tử theo dõi', min: 0, max: 120, step: 1, value: st.x0, decimals: 0, unit: 'cm', onInput: function (x) { st.x0 = x; refresh(); } });
    var s5 = ui.slider({ label: 'Thời gian t (tính theo chu kì)', min: 0, max: LOOP, step: 0.05, value: st.tp, decimals: 2, unit: 'T', onInput: function (x) { st.tp = x; st.playing = false; refresh(); } });
    var s6 = ui.slider({ label: 'Công suất nguồn âm P', min: 0.05, max: 5, step: 0.05, value: st.P, decimals: 2, unit: 'W', onInput: function (x) { st.P = x; refresh(); } });
    var s7 = ui.slider({ label: 'Khoảng cách r tới nguồn âm', min: 1, max: 50, step: 0.5, value: st.r, decimals: 1, unit: 'm', onInput: function (x) { st.r = x; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Phát', function () { st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.A = D0.A; st.lam = D0.lam; st.fr = D0.fr; st.x0 = D0.x0; st.tp = D0.tp; st.P = D0.P; st.r = D0.r; s1.set(D0.A); s2.set(D0.lam); s3.set(D0.fr); s4.set(D0.x0); s5.set(D0.tp); s6.set(D0.P); s7.set(D0.r); refresh(); }, 'btn secondary');
    var out = ui.readout([['T', 'Chu kì T = 1/f'], ['v', 'Tốc độ sóng v = λf'], ['w', 'Tần số góc ω và số sóng k'], ['y', 'Li độ y(x₀, t)'], ['E', 'Năng lượng ∝ A² (so với A = 3 cm)'], ['I', 'Cường độ âm I = P/(4πr²)'], ['L', 'Mức cường độ âm L']]);
    var B = GeoWidget.board2d(ui, { bbox: [-14, 12.5, 126, -14.5], axis: false, grid: false, keepAspect: false, ratio: 0.62, aria: 'Đồ thị li độ theo vị trí (trên) và theo thời gian (dưới) của sóng hình sin', hint: 'Trên: hình dạng sóng tại thời điểm t. Dưới: dao động của một phần tử tại x₀. Bấm ▶ Phát' });
    function lvl(L) { return L < 20 ? 'rất khẽ' : L < 50 ? 'khẽ' : L < 70 ? 'trò chuyện' : L < 100 ? 'to' : L < 120 ? 'rất to' : 'gây đau tai'; }
    function refresh() {
      out('T', f(T(), 1) + ' ms');
      out('v', f(vv(), 2) + ' m/s');
      out('w', f(TP * st.fr, 1) + ' rad/s; ' + f(TP / (st.lam / 100), 2) + ' rad/m');
      out('y', f(yy(st.x0, st.tp), 2) + ' cm');
      out('E', f(st.A * st.A / (AREF * AREF), 2) + ' lần');
      out('I', sci(Iw(), 2) + ' W/m²');
      out('L', f(Ld(), 1) + ' dB (' + lvl(Ld()) + ')');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var attr = function (c, w) { return { strokeColor: c, strokeWidth: w, fixed: true, highlight: false }; };
      board.create('segment', [[0, YT], [XW, YT]], attr(C.muted, 1.5));
      board.create('segment', [[0, YT - 5.5], [0, YT + 5.5]], attr(C.muted, 1.5));
      board.create('segment', [[0, YB], [XW, YB]], attr(C.muted, 1.5));
      board.create('segment', [[0, YB - 5.5], [0, YB + 5.5]], attr(C.muted, 1.5));
      board.create('text', [-12, YT + 5.2, 'y (cm)'], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [XW - 18, YT - 1.2, 'x (cm)'], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [-12, YB + 5.2, 'y (cm)'], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [XW - 28, YB - 1.2, 't (0 → 3T)'], { color: C.text, fontSize: 12, fixed: true });
      board.create('functiongraph', [function (x) { return YT + yy(x, st.tp); }, 0, XW], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      board.create('functiongraph', [function (u) { return YB + yy(st.x0, u / XW * LOOP); }, 0, XW], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [[function () { return st.x0; }, YT - 5.2], [function () { return st.x0; }, YT + 5.2]], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('point', [function () { return st.x0; }, function () { return YT + yy(st.x0, st.tp); }], { size: 5, color: C.orange, name: '', fixed: true, highlight: false });
      board.create('point', [function () { return st.tp / LOOP * XW; }, function () { return YB + yy(st.x0, st.tp); }], { size: 5, color: C.orange, name: '', fixed: true, highlight: false });
      var xc = function () { var q = (st.tp - 0.25) % 1; if (q < 0) q += 1; return st.lam * q; };
      board.create('segment', [[xc, function () { return YT + st.A + 0.9; }], [function () { return xc() + st.lam; }, function () { return YT + st.A + 0.9; }]], { strokeColor: C.red, strokeWidth: 2, firstArrow: true, lastArrow: true, fixed: true, highlight: false });
      board.create('text', [function () { return xc() + st.lam / 2 - 3; }, function () { return YT + st.A + 1.5; }, 'λ'], { color: C.red, fontSize: 14, fixed: true });
      board.create('segment', [[0, function () { return YB + st.A + 0.9; }], [function () { return XW / LOOP; }, function () { return YB + st.A + 0.9; }]], { strokeColor: C.red, strokeWidth: 2, firstArrow: true, lastArrow: true, fixed: true, highlight: false });
      board.create('text', [function () { return XW / LOOP / 2 - 2; }, function () { return YB + st.A + 1.5; }, 'T'], { color: C.red, fontSize: 14, fixed: true });
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.tp += (now - st.last) / 3000; st.last = now;
        if (st.tp > LOOP) st.tp -= LOOP;
        s5.set(st.tp); refresh();
      });
    }
    refresh();
    el.__debug = function () { return { A: st.A, lam: st.lam, fr: st.fr, T: T(), v: vv(), y: yy(st.x0, st.tp), I: Iw(), L: Ld() }; };
  });
})();
