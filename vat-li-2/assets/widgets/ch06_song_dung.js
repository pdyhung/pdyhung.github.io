/* ch06_song_dung.js — Sóng dừng trên dây hai đầu cố định, trong ống hai đầu hở và ống một đầu kín (đầu kín bên trái).
   Dây / ống hở: λ = 2L/n, f = nv/(2L). Ống kín một đầu: λ = 4L/n, f = nv/(4L), n lẻ. Nút = điểm li độ luôn bằng 0. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var TP = 2 * Math.PI, X0 = 1, XL = 19;
  GeoWidget.register('ch06_song_dung', function (ui, el) {
    var D0 = { mode: 'day', L: 0.85, v: 340, k: 3 };
    var st = { mode: D0.mode, L: D0.L, v: D0.v, k: D0.k, ph: 0, playing: true, last: 0 };
    function n() { return st.mode === 'kin' ? 2 * st.k - 1 : st.k; }
    function lam() { return st.mode === 'kin' ? 4 * st.L / n() : 2 * st.L / n(); }
    function fr() { return st.v / lam(); }
    function f1() { return st.mode === 'kin' ? st.v / (4 * st.L) : st.v / (2 * st.L); }
    function shape(u) {                      // u = x/L in [0,1]
      if (st.mode === 'day') return Math.sin(n() * Math.PI * u);
      if (st.mode === 'ho') return Math.cos(n() * Math.PI * u);
      return Math.sin(n() * Math.PI * u / 2);
    }
    function nodes() {
      var a = [], i, h = lam() / 2;
      if (st.mode === 'day') for (i = 0; i <= n(); i++) a.push(i * h);
      else if (st.mode === 'ho') for (i = 0; i < n(); i++) a.push(h / 2 + i * h);
      else for (i = 0; i * h <= st.L + 1e-9; i++) a.push(i * h);
      return a;
    }
    function antis() {
      var a = [], i, h = lam() / 2;
      if (st.mode === 'day') for (i = 0; i < n(); i++) a.push(h / 2 + i * h);
      else if (st.mode === 'ho') for (i = 0; i <= n(); i++) a.push(i * h);
      else for (i = 0; lam() / 4 + i * h <= st.L + 1e-9; i++) a.push(lam() / 4 + i * h);
      return a;
    }
    var sel = ui.select({ label: 'Hệ dao động', value: st.mode, options: [['day', 'Dây hai đầu cố định'], ['ho', 'Ống hai đầu hở'], ['kin', 'Ống một đầu kín (đầu kín bên trái)']], onChange: function (x) { st.mode = x; B.build(draw); refresh(); } });
    var s1 = ui.slider({ label: 'Chiều dài L', min: 0.2, max: 2, step: 0.01, value: st.L, decimals: 2, unit: 'm', onInput: function (x) { st.L = x; B.build(draw); refresh(); } });
    var s2 = ui.slider({ label: 'Tốc độ sóng v', min: 100, max: 400, step: 5, value: st.v, decimals: 0, unit: 'm/s', onInput: function (x) { st.v = x; refresh(); } });
    var s3 = ui.slider({ label: 'Thứ tự họa âm k (ống kín: n = 2k − 1)', min: 1, max: 6, step: 1, value: st.k, decimals: 0, onInput: function (x) { st.k = x; B.build(draw); refresh(); } });
    var row = ui.row();
    ui.button(row, '⏯ Chạy / dừng', function () { st.playing = !st.playing; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.mode = D0.mode; sel.value = D0.mode; st.L = D0.L; st.v = D0.v; st.k = D0.k; s1.set(D0.L); s2.set(D0.v); s3.set(D0.k); B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['n', 'Bậc n'], ['lam', 'Bước sóng λ'], ['f', 'Tần số f'], ['f1', 'Tần số cơ bản f₁'], ['ratio', 'f / f₁'], ['nut', 'Số nút (kể cả đầu)'], ['bung', 'Số bụng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 6.0, 20.5, -6.5], axis: false, grid: false, keepAspect: false, ratio: 0.5, aria: 'Sóng dừng với các nút và bụng', hint: 'Chấm đỏ: nút. Chấm xanh lục: bụng. Đường nét đứt là biên độ cực đại' });
    function refresh() {
      out('n', String(n()));
      out('lam', f(lam(), 4) + ' m');
      out('f', f(fr(), 1) + ' Hz');
      out('f1', f(f1(), 1) + ' Hz');
      out('ratio', f(fr() / f1(), 0));
      out('nut', String(nodes().length));
      out('bung', String(antis().length));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var at = function (c, w, d) { return { strokeColor: c, strokeWidth: w, dash: d || 0, fixed: true, highlight: false }; };
      var sx = function (xm) { return X0 + xm / st.L * (XL - X0); }, A = 3.2;
      if (st.mode !== 'day') {
        board.create('polygon', [[X0, -3.9], [XL, -3.9], [XL, 3.9], [X0, 3.9]], { fillColor: C.fillBlue, borders: { strokeColor: C.muted, strokeWidth: 1.5 }, vertices: { visible: false }, fixed: true, highlight: false });
        board.create('segment', [[X0, -3.9], [X0, 3.9]], at(C.red, st.mode === 'kin' ? 6 : 1.5));
        board.create('segment', [[XL, -3.9], [XL, 3.9]], at(C.red, 1.5));
        board.create('text', [X0 - 0.4, 4.3, st.mode === 'kin' ? 'đầu kín' : 'đầu hở'], { color: C.text, fontSize: 12, fixed: true });
        board.create('text', [XL - 1.4, 4.4, 'đầu hở'], { color: C.text, fontSize: 12, fixed: true });
      } else {
        board.create('segment', [[X0, -3.5], [X0, 3.5]], at(C.red, 6));
        board.create('segment', [[XL, -3.5], [XL, 3.5]], at(C.red, 6));
      }
      board.create('segment', [[X0, 0], [XL, 0]], at(C.muted, 1, 2));
      board.create('curve', [function (x) { return x; }, function (x) { return A * shape((x - X0) / (XL - X0)); }, X0, XL], { strokeColor: C.blue, strokeWidth: 2, dash: 2, fixed: true, highlight: false, numberPoints: 400 });
      board.create('curve', [function (x) { return x; }, function (x) { return -A * shape((x - X0) / (XL - X0)); }, X0, XL], { strokeColor: C.blue, strokeWidth: 2, dash: 2, fixed: true, highlight: false, numberPoints: 400 });
      board.create('curve', [function (x) { return x; }, function (x) { return A * shape((x - X0) / (XL - X0)) * Math.cos(st.ph); }, X0, XL], { strokeColor: C.orange, strokeWidth: 4, fixed: true, highlight: false, numberPoints: 400 });
      nodes().forEach(function (xm) { board.create('point', [sx(xm), 0], { size: 5, color: C.red, name: '', fixed: true, highlight: false }); });
      antis().forEach(function (xm) { board.create('point', [sx(xm), 0], { size: 4, color: C.green, face: '<>', name: '', fixed: true, highlight: false }); });
      board.create('text', [X0, 5.2, function () { return 'L = ' + f(st.L, 2) + ' m;  khoảng cách hai nút liền kề = λ/2 = ' + f(lam() / 2, 3) + ' m'; }], { color: C.text, fontSize: 12, fixed: true });
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.ph = (st.ph + (now - st.last) / 1000 * 4) % TP; st.last = now;
        if (B.board) B.board.update();
      });
    }
    refresh();
    el.__debug = function () { return { mode: st.mode, n: n(), lam: lam(), f: fr(), f1: f1(), nodes: nodes().length, antis: antis().length }; };
  });
})();
