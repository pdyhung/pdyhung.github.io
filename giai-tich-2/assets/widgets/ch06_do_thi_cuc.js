/* ch06_do_thi_cuc — vẽ r = f(θ): limaçon/cardioid, hoa hồng, xoắn ốc, đường tròn. */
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

  var FAM = {
    tim: { t: 'Limaçon r = a + b·cosθ (a = b: cardioid)', r: function (t, a, b) { return a + b * Math.cos(t); }, d: 360, sym: 'đối xứng qua trục Ox (r(−θ) = r(θ))' },
    hoa: { t: 'Hoa hồng r = a·cos(kθ)', r: function (t, a, b, k) { return a * Math.cos(k * t); }, d: 360, sym: 'đối xứng qua trục Ox' },
    tron: { t: 'Đường tròn r = a·cosθ + b·sinθ', r: function (t, a, b) { return a * Math.cos(t) + b * Math.sin(t); }, d: 180, sym: 'đường tròn đi qua cực' },
    xoan: { t: 'Xoắn ốc Archimedes r = a·θ', r: function (t, a) { return a * t; }, d: 720, sym: 'không đối xứng; r tăng đều theo θ' }
  };
  GeoWidget.register('ch06_do_thi_cuc', function (ui, el) {
    var k0 = el.getAttribute('data-fam') || 'tim';
    var DEF = { tim: [2, 2, 3], hoa: [4, 0, 3], tron: [3, 2, 3], xoan: [0.3, 0, 3] };
    var st = { fam: k0, a: DEF[k0][0], b: DEF[k0][1], k: DEF[k0][2], deg: FAM[k0].d };
    var fr = function (t) { return FAM[st.fam].r(t, st.a, st.b, st.k); };
    var sel = ui.select({ label: 'Họ đường cong', value: st.fam, options: Object.keys(FAM).map(function (k) { return [k, FAM[k].t]; }), onChange: function (x) { st.fam = x; var d = DEF[x]; st.a = d[0]; st.b = d[1]; st.k = d[2]; st.deg = FAM[x].d; sync(); upd(true); } });
    var grp = ui.group('Tham số (nhập số)');
    var na = ui.number({ label: 'a', value: st.a, min: -4, max: 4, step: 0.1, onChange: function (v) { st.a = v; upd(true); } }, grp);
    var nb = ui.number({ label: 'b', value: st.b, min: -4, max: 4, step: 0.1, onChange: function (v) { st.b = v; upd(true); } }, grp);
    var nk = ui.number({ label: 'k (số nguyên)', value: st.k, min: 1, max: 9, step: 1, onChange: function (v) { st.k = Math.max(1, Math.round(v)); upd(true); } }, grp);
    var nd = ui.number({ label: 'θ (độ)', value: st.deg, min: 0, max: 720, step: 5, onChange: function (v) { st.deg = Math.max(0, Math.min(720, v)); upd(true); } }, grp);
    var sl = ui.slider({ label: 'Vẽ đến góc θ (độ)', min: 0, max: 720, step: 1, value: st.deg, decimals: 0, onInput: function (v) { st.deg = v; upd(true); } });
    var row = ui.row();
    var anim = false;
    ui.button(row, '▶ Vẽ dần', function () { st.deg = 0; anim = true; }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.fam = k0; sel.value = k0; var d = DEF[k0]; st.a = d[0]; st.b = d[1]; st.k = d[2]; st.deg = FAM[k0].d; anim = false; sync(); upd(true); }, 'btn secondary');
    var out = ui.readout([['rt', 'r(θ) tại góc đang vẽ'], ['xy', 'Điểm (x; y)'], ['mx', 'Giá trị |r| lớn nhất đã vẽ'], ['pt', 'Số cánh / vòng'], ['sym', 'Đối xứng']]);
    var B = GeoWidget.board2d(ui, { bbox: BB, axis: true, grid: false, aria: 'Đường cong cực r = f(θ) vẽ dần theo θ' });
    var pt = null;
    function sync() { na.value = st.a; nb.value = st.b; nk.value = st.k; nd.value = +st.deg.toFixed(1); sl.set(Math.min(720, +st.deg.toFixed(1))); }
    function refresh() {
      var t = rad(st.deg), r = fr(t), mx = 0, i;
      for (i = 0; i <= 720; i++) mx = Math.max(mx, Math.abs(fr(rad(st.deg) * i / 720)));
      out('rt', 'r(' + F(st.deg, 1) + '°) = ' + F(r, 3));
      out('xy', '(' + F(r * Math.cos(t), 3) + '; ' + F(r * Math.sin(t), 3) + ')');
      out('mx', F(mx, 3));
      out('pt', st.fam === 'hoa' ? (st.k % 2 ? st.k : 2 * st.k) + ' cánh' : st.fam === 'xoan' ? F(st.deg / 360, 2) + ' vòng' : st.fam === 'tron' ? 'đường tròn đường kính ' + F(Math.sqrt(st.a * st.a + st.b * st.b), 3) : (Math.abs(st.a) < Math.abs(st.b) ? 'có vòng nhỏ bên trong' : Math.abs(Math.abs(st.a) - Math.abs(st.b)) < 1e-9 ? 'cardioid (có điểm nhọn tại cực)' : 'không có vòng trong'));
      out('sym', FAM[st.fam].sym);
    }
    function upd(move) { if (move && pt) pt.moveTo([fr(rad(st.deg)) * Math.cos(rad(st.deg)), fr(rad(st.deg)) * Math.sin(rad(st.deg))]); sync(); if (B && B.board) B.board.update(); refresh(); }
    function draw(board, C) {
      polarGrid(board, C);
      board.create('curve', [function (t) { return fr(t) * Math.cos(t); }, function (t) { return fr(t) * Math.sin(t); }, 0, function () { return Math.max(1e-6, rad(st.deg)); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false, fixed: true, numberPoints: 700 });
      var t0 = rad(st.deg);
      pt = board.create('point', [fr(t0) * Math.cos(t0), fr(t0) * Math.sin(t0)], { name: 'P', size: 6, color: C.red, fillColor: C.red, strokeColor: C.red, label: { offset: [8, 8] } });
      board.create('segment', [[0, 0], pt], { strokeColor: C.red, strokeWidth: 2, highlight: false, fixed: true });
      pt.on('drag', function () { var w = FAM[st.fam].d <= 360 ? 360 : 720; st.deg = near(fr, pt.X(), pt.Y(), w / 2, w / 2); sync(); board.update(); refresh(); });
      pt.on('up', function () { upd(true); });
      refresh();
    }
    var last = 0;
    ui.loop(function (t) { var dt = last ? Math.min(0.1, (t - last) / 1000) : 0.016; last = t; if (anim) { st.deg += 60 * dt; if (st.deg >= (FAM[st.fam].d <= 360 ? 360 : 720)) { st.deg = FAM[st.fam].d <= 360 ? 360 : 720; anim = false; } upd(true); } });
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, r: fr(rad(st.deg)) }; };
  });
})();
