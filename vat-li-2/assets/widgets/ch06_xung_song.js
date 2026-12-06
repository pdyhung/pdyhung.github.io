/* ch06_xung_song.js — Xung sóng trên dây (sóng ngang) và trên lò xo (sóng dọc). v = √(T/μ) cho dây, v = √(kL/m) cho lò xo.
   Hình được làm chậm: xung đi hết đoạn 9 m trong 4 s thực; thời gian thật của xung hiện ở bảng số đo. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var X0 = 1, XE = 10, WD = 0.45, XT = 5, LS = 10, SHOW = 4000;
  GeoWidget.register('ch06_xung_song', function (ui, el) {
    var D0 = { mode: 'day', T: 9, mu: 25, k: 2, m: 0.5, A: 3, p: 0 };
    var st = { mode: D0.mode, T: D0.T, mu: D0.mu, k: D0.k, m: D0.m, A: D0.A, p: D0.p, playing: false, last: 0 };
    function v() { return st.mode === 'day' ? Math.sqrt(st.T / (st.mu * 1e-3)) : Math.sqrt(st.k * LS / st.m); }
    function xp() { return X0 + (XE - X0) * st.p / 100; }
    function g(u) { return Math.exp(-(u / WD) * (u / WD)); }
    function amp() { return st.A / 5; }
    var sel = ui.select({ label: 'Loại sóng', value: st.mode, options: [['day', 'Sóng ngang trên dây'], ['lo', 'Sóng dọc trên lò xo']], onChange: function (x) { st.mode = x; st.playing = false; B.build(draw); refresh(); } });
    var s1 = ui.slider({ label: 'Lực căng dây T', min: 1, max: 40, step: 0.5, value: st.T, decimals: 1, unit: 'N', onInput: function (x) { st.T = x; refresh(); } });
    var s2 = ui.slider({ label: 'Khối lượng trên mét μ', min: 5, max: 100, step: 1, value: st.mu, decimals: 0, unit: 'g/m', onInput: function (x) { st.mu = x; refresh(); } });
    var s3 = ui.slider({ label: 'Độ cứng lò xo k (dài 10 m)', min: 0.5, max: 10, step: 0.1, value: st.k, decimals: 1, unit: 'N/m', onInput: function (x) { st.k = x; refresh(); } });
    var s4 = ui.slider({ label: 'Khối lượng lò xo m', min: 0.1, max: 2, step: 0.05, value: st.m, decimals: 2, unit: 'kg', onInput: function (x) { st.m = x; refresh(); } });
    var s5 = ui.slider({ label: 'Biên độ xung A', min: 1, max: 5, step: 0.5, value: st.A, decimals: 1, unit: 'cm', onInput: function (x) { st.A = x; refresh(); } });
    var s6 = ui.slider({ label: 'Vị trí xung (tiến trình)', min: 0, max: 100, step: 1, value: st.p, decimals: 0, unit: '%', onInput: function (x) { st.p = x; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Phát', function () { if (st.p >= 100) { st.p = 0; } st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.mode = D0.mode; sel.value = D0.mode; st.T = D0.T; st.mu = D0.mu; st.k = D0.k; st.m = D0.m; st.A = D0.A; st.p = D0.p; s1.set(D0.T); s2.set(D0.mu); s3.set(D0.k); s4.set(D0.m); s5.set(D0.A); s6.set(D0.p); B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['v', 'Tốc độ truyền sóng v'], ['form', 'Công thức'], ['tend', 'Thời gian xung đi hết 9 m'], ['t', 'Thời gian đã trôi'], ['xp', 'Vị trí đỉnh xung'], ['part', 'Li độ phần tử tại x = 5 m']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 2.2, 11, -2.2], axis: false, grid: false, keepAspect: false, ratio: 0.5, aria: 'Xung truyền trên dây hoặc lò xo', hint: 'Bấm ▶ Phát hoặc kéo thanh "Vị trí xung". Chấm cam là một phần tử môi trường: nó chỉ dao động quanh chỗ cũ' });
    function yS(x) { return amp() * g(x - xp()); }
    function sD(x) { return amp() * g(x - xp()) * 0.9; }
    function refresh() {
      var vv = v(), tend = (XE - X0) / vv;
      out('v', f(vv, 2) + ' m/s');
      out('form', st.mode === 'day' ? 'v = √(T/μ) = √(' + f(st.T, 1) + '/' + f(st.mu / 1000, 3) + ')' : 'v = √(kL/m) = √(' + f(st.k, 1) + '·10/' + f(st.m, 2) + ')');
      out('tend', f(tend * 1000, 0) + ' ms');
      out('t', f((xp() - X0) / vv * 1000, 0) + ' ms');
      out('xp', f(xp(), 2) + ' m');
      var d = st.mode === 'day' ? yS(XT) * 5 : sD(XT) * 5 / 0.9 * 0.9;
      out('part', f(d, 2) + ' cm' + (st.mode === 'day' ? ' (vuông góc dây)' : ' (dọc theo lò xo)'));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('segment', [[0, 0], [11, 0]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
      if (st.mode === 'day') {
        board.create('curve', [function (x) { return x; }, function (x) { return yS(x); }, 0, 11], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false, numberPoints: 400 });
        board.create('point', [XT, function () { return yS(XT); }], { name: '', size: 5, color: C.orange, fixed: true, withLabel: false, highlight: false });
        board.create('text', [0, 1.9, 'Sóng ngang: phần tử dao động vuông góc phương truyền'], { color: C.text, fontSize: 13, fixed: true });
      } else {
        for (var i = 0; i <= 88; i++) (function (xi) {
          var xx = function () { return xi + sD(xi) * 1.0; };
          board.create('segment', [[xx, -0.9], [xx, 0.9]], { strokeColor: Math.abs(xi - XT) < 0.07 ? C.orange : C.blue, strokeWidth: Math.abs(xi - XT) < 0.07 ? 5 : 2, fixed: true, highlight: false });
        })(i * 0.125);
        board.create('text', [0, 1.9, 'Sóng dọc: phần tử dao động cùng phương truyền (vạch dày = chỗ nén)'], { color: C.text, fontSize: 13, fixed: true });
      }
      board.create('text', [function () { return xp() - 0.3; }, -0.55, '▲ xung'], { color: C.red, fontSize: 13, fixed: true });
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.p = Math.min(100, st.p + (now - st.last) / SHOW * 100); st.last = now;
        s6.set(st.p); if (st.p >= 100) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { mode: st.mode, v: v(), p: st.p, xp: xp(), T: st.T, mu: st.mu }; };
  });
})();
