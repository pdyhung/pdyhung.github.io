/* ch06_toa_do_cuc — điểm (r; θ) trên lưới cực, đổi qua (x; y). */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  var deg = function (t) { return t * 180 / PI; }, rad = function (d) { return d * PI / 180; };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  /* góc (độ) trong [c-w, c+w] mà điểm đường cong r(θ) gần (x; y) nhất */
  function near(fr, x, y, c, w) { var best = c, bd = 1e18; for (var d = c - w; d <= c + w; d += 0.5) { var t = rad(d), r = fr(t), dx = r * Math.cos(t) - x, dy = r * Math.sin(t) - y, q = dx * dx + dy * dy; if (q < bd) { bd = q; best = d; } } return best; }
  /* lưới cực: các đường tròn r = 1..5 và các tia cách nhau 30° */
  function polarGrid(board, C) {
    var i, a;
    for (i = 1; i <= 5; i++) (function (R) { board.create('curve', [function (t) { return R * Math.cos(t); }, function (t) { return R * Math.sin(t); }, 0, 2 * PI], { strokeColor: C.muted, strokeWidth: 0.8, strokeOpacity: 0.4, highlight: false, fixed: true }); })(i);
    for (i = 0; i < 12; i++) { a = i * PI / 6; board.create('segment', [[0, 0], [5 * Math.cos(a), 5 * Math.sin(a)]], { strokeColor: C.muted, strokeWidth: 0.7, strokeOpacity: 0.4, highlight: false, fixed: true }); board.create('text', [5.45 * Math.cos(a) - 0.25, 5.45 * Math.sin(a) - 0.1, (i * 30) + '°'], { fontSize: 11, strokeColor: C.muted, fixed: true, highlight: false }); }
  }
  var BB = [-7.8, 5.9, 7.8, -5.9];

  GeoWidget.register('ch06_toa_do_cuc', function (ui, el) {
    var st = { r: 3, th: 60 };
    var X = function () { return st.r * Math.cos(rad(st.th)); }, Y = function () { return st.r * Math.sin(rad(st.th)); };
    var grp = ui.group('Nhập số (đồng bộ với điểm kéo)');
    var nr = ui.number({ label: 'r', value: st.r, min: -5, max: 5, step: 0.1, onChange: function (v) { st.r = Math.max(-5, Math.min(5, v)); upd(true); } }, grp);
    var nth = ui.number({ label: 'θ (độ)', value: st.th, min: -720, max: 720, step: 5, onChange: function (v) { st.th = v; upd(true); } }, grp);
    var nx = ui.number({ label: 'x', value: +X().toFixed(3), min: -5, max: 5, step: 0.1, onChange: function (v) { fromRect(v, Y()); upd(true); } }, grp);
    var ny = ui.number({ label: 'y', value: +Y().toFixed(3), min: -5, max: 5, step: 0.1, onChange: function (v) { fromRect(X(), v); upd(true); } }, grp);
    var sl = ui.slider({ label: 'Góc θ (độ)', min: -360, max: 360, step: 1, value: st.th, decimals: 0, onInput: function (v) { st.th = v; upd(true); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.r = 3; st.th = 60; upd(true); }, 'btn secondary');
    ui.button(row, 'r → −r', function () { st.r = -st.r; upd(true); }, 'chip');
    ui.button(row, 'θ + 360°', function () { st.th += 360; upd(true); }, 'chip');
    var out = ui.readout([['xy', 'Vuông góc (x; y)'], ['pol', 'Cực đang nhập (r; θ)'], ['std', 'Dạng chuẩn r > 0, 0° ≤ θ < 360°'], ['alt', 'Dạng khác với r âm'], ['rad', 'θ (radian)'], ['chk', 'Kiểm tra r² = x² + y²'], ['q', 'Vị trí']]);
    var B = GeoWidget.board2d(ui, { bbox: BB, axis: true, grid: false, aria: 'Lưới tọa độ cực với một điểm P kéo được' });
    var pt = null;
    function fromRect(x, y) { var r = Math.sqrt(x * x + y * y); if (r < 1e-9) { st.r = 0; return; } st.r = r; var d = deg(Math.atan2(y, x)); st.th = d + 360 * Math.round((st.th - d) / 360); }
    function sync() { nr.value = +st.r.toFixed(3); nth.value = +st.th.toFixed(2); nx.value = +X().toFixed(3); ny.value = +Y().toFixed(3); sl.set(Math.max(-360, Math.min(360, +st.th.toFixed(1)))); }
    function refresh() {
      var x = X(), y = Y(), r = Math.abs(st.r), d = deg(Math.atan2(st.r < 0 ? -y : y, st.r < 0 ? -x : x));
      if (r < 1e-9) d = 0; if (d < 0) d += 360; if (d >= 359.9999) d = 0;
      out('xy', '(' + F(x, 3) + '; ' + F(y, 3) + ')');
      out('pol', '(' + F(st.r, 3) + '; ' + F(st.th, 1) + '° = ' + F(rad(st.th), 3) + ' rad)');
      out('std', r < 1e-9 ? 'cực O: r = 0, θ bất kỳ' : '(' + F(r, 3) + '; ' + F(d, 1) + '°)');
      out('alt', r < 1e-9 ? '—' : '(' + F(-r, 3) + '; ' + F((d + 180) % 360, 1) + '°)');
      out('rad', F(rad(d), 4) + ' (dạng chuẩn)');
      out('chk', F(st.r * st.r, 3) + ' = ' + F(x * x + y * y, 3));
      out('q', r < 1e-9 ? 'gốc O' : (Math.abs(y) < 1e-9 ? 'trên trục Ox' : Math.abs(x) < 1e-9 ? 'trên trục Oy' : 'góc phần tư ' + (x > 0 ? (y > 0 ? 'I' : 'IV') : (y > 0 ? 'II' : 'III'))));
    }
    function upd(move) { if (move && pt) pt.moveTo([X(), Y()]); sync(); if (B && B.board) B.board.update(); refresh(); }
    function draw(board, C) {
      polarGrid(board, C);
      pt = board.create('point', [X(), Y()], { name: 'P', size: 6, color: C.red, fillColor: C.red, strokeColor: C.red, label: { offset: [8, 8] } });
      board.create('segment', [[0, 0], pt], { strokeColor: C.red, strokeWidth: 3, highlight: false, fixed: true });
      var px = board.create('point', [function () { return pt.X(); }, 0], { visible: false, fixed: true });
      var py = board.create('point', [0, function () { return pt.Y(); }], { visible: false, fixed: true });
      board.create('segment', [px, pt], { strokeColor: C.green, strokeWidth: 2, dash: 2, highlight: false, fixed: true });
      board.create('segment', [py, pt], { strokeColor: C.purple, strokeWidth: 2, dash: 2, highlight: false, fixed: true });
      board.create('curve', [function (t) { return 0.9 * Math.cos(t * rad(st.th)); }, function (t) { return 0.9 * Math.sin(t * rad(st.th)); }, 0, 1], { strokeColor: C.orange, strokeWidth: 3, highlight: false, fixed: true, numberPoints: 80 });
      board.create('text', [function () { return 1.15 * Math.cos(rad(st.th) / 2) - 0.2; }, function () { return 1.15 * Math.sin(rad(st.th) / 2); }, 'θ'], { strokeColor: C.orange, fixed: true, fontSize: 16 });
      board.create('text', [function () { return pt.X() / 2 + 0.1; }, function () { return pt.Y() / 2 + 0.25; }, 'r'], { strokeColor: C.red, fixed: true, fontSize: 16 });
      pt.on('drag', function () { fromRect(pt.X(), pt.Y()); sync(); board.update(); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, x: X(), y: Y() }; };
  });
})();
