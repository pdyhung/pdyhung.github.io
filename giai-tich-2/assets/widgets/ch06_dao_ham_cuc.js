/* ch06_dao_ham_cuc — tiếp tuyến của đường cong cực: dy/dx = (r' sinθ + r cosθ)/(r' cosθ − r sinθ). */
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

  var CV = {
    tim: { t: 'Cardioid r = a(1 + cosθ)', r: function (t, a) { return a * (1 + Math.cos(t)); }, d: function (t, a) { return -a * Math.sin(t); }, T: 360 },
    tron: { t: 'Đường tròn r = a·sinθ', r: function (t, a) { return a * Math.sin(t); }, d: function (t, a) { return a * Math.cos(t); }, T: 360 },
    hoa: { t: 'Hoa hồng r = a·cos(kθ)', r: function (t, a, k) { return a * Math.cos(k * t); }, d: function (t, a, k) { return -a * k * Math.sin(k * t); }, T: 360 },
    xoan: { t: 'Xoắn ốc r = a·θ', r: function (t, a) { return a * t; }, d: function (t, a) { return a; }, T: 720 }
  };
  GeoWidget.register('ch06_dao_ham_cuc', function (ui, el) {
    var k0 = el.getAttribute('data-fam') || 'tim';
    var DEF = { tim: [2, 3, 90], tron: [3, 3, 30], hoa: [4, 2, 22.5], xoan: [0.3, 3, 180] };
    var st = { fam: k0, a: DEF[k0][0], k: DEF[k0][1], th: DEF[k0][2] };
    var fr = function (t) { return CV[st.fam].r(t, st.a, st.k); }, fd = function (t) { return CV[st.fam].d(t, st.a, st.k); };
    function dxy(t) { var r = fr(t), d = fd(t); return [d * Math.cos(t) - r * Math.sin(t), d * Math.sin(t) + r * Math.cos(t)]; }
    var sel = ui.select({ label: 'Đường cong', value: st.fam, options: Object.keys(CV).map(function (k) { return [k, CV[k].t]; }), onChange: function (x) { st.fam = x; st.a = DEF[x][0]; st.k = DEF[x][1]; st.th = DEF[x][2]; sync(); upd(true); } });
    var grp = ui.group('Tham số và vị trí (nhập số)');
    var na = ui.number({ label: 'a', value: st.a, min: -4, max: 4, step: 0.1, onChange: function (v) { st.a = v; upd(true); } }, grp);
    var nk = ui.number({ label: 'k (hoa hồng)', value: st.k, min: 1, max: 9, step: 1, onChange: function (v) { st.k = Math.max(1, Math.round(v)); upd(true); } }, grp);
    var nt = ui.number({ label: 'θ₀ (độ)', value: st.th, min: 0, max: 720, step: 5, onChange: function (v) { st.th = v; upd(true); } }, grp);
    var sl = ui.slider({ label: 'Góc θ₀ (độ)', min: 0, max: 720, step: 0.5, value: st.th, decimals: 1, onInput: function (v) { st.th = v; upd(true); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.fam = k0; sel.value = k0; st.a = DEF[k0][0]; st.k = DEF[k0][1]; st.th = DEF[k0][2]; sync(); upd(true); }, 'btn secondary');
    var out = ui.readout([['r', 'r(θ₀)'], ['rp', "r'(θ₀) = dr/dθ"], ['xy', 'Điểm (x; y)'], ['dx', 'dx/dθ = r′cosθ − r·sinθ'], ['dy', 'dy/dθ = r′sinθ + r·cosθ'], ['m', 'Hệ số góc dy/dx'], ['psi', 'Góc giữa bán kính và tiếp tuyến: tanψ = r/r′']]);
    var B = GeoWidget.board2d(ui, { bbox: BB, axis: true, grid: false, aria: 'Tiếp tuyến của đường cong cực tại một điểm' });
    var pt = null;
    function sync() { na.value = st.a; nk.value = st.k; nt.value = +st.th.toFixed(2); sl.set(Math.min(720, +st.th.toFixed(1))); }
    function refresh() {
      var t = rad(st.th), r = fr(t), d = fd(t), g = dxy(t), tiny = Math.abs(g[0]) < 1e-9 && Math.abs(g[1]) < 1e-9;
      out('r', F(r, 4)); out('rp', F(d, 4));
      out('xy', '(' + F(r * Math.cos(t), 4) + '; ' + F(r * Math.sin(t), 4) + ')');
      out('dx', F(g[0], 4)); out('dy', F(g[1], 4));
      out('m', tiny ? 'tại cực: tiếp tuyến là tia θ = ' + F(st.th % 360, 1) + '°' : Math.abs(g[0]) < 1e-9 ? 'tiếp tuyến thẳng đứng (dx/dθ = 0)' : (Math.abs(g[1]) < 1e-9 ? '0 (tiếp tuyến nằm ngang)' : F(g[1] / g[0], 4)));
      out('psi', Math.abs(r) < 1e-9 ? 'r = 0' : (Math.abs(d) < 1e-9 ? 'ψ = 90° (r′ = 0)' : F(deg(Math.atan(r / d)), 2) + '°'));
    }
    function upd(move) { if (move && pt) { var t = rad(st.th); pt.moveTo([fr(t) * Math.cos(t), fr(t) * Math.sin(t)]); } sync(); if (B && B.board) B.board.update(); refresh(); }
    function draw(board, C) {
      polarGrid(board, C);
      board.create('curve', [function (t) { return fr(t) * Math.cos(t); }, function (t) { return fr(t) * Math.sin(t); }, 0, function () { return rad(CV[st.fam].T); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false, fixed: true, numberPoints: 800 });
      var t0 = rad(st.th);
      pt = board.create('point', [fr(t0) * Math.cos(t0), fr(t0) * Math.sin(t0)], { name: 'P', size: 6, color: C.red, fillColor: C.red, strokeColor: C.red, label: { offset: [8, 8] } });
      board.create('segment', [[0, 0], pt], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, highlight: false, fixed: true });
      var dir = function () { var t = rad(st.th), g = dxy(t), n = Math.sqrt(g[0] * g[0] + g[1] * g[1]); return n < 1e-9 ? [Math.cos(t), Math.sin(t)] : [g[0] / n, g[1] / n]; };
      var e1 = board.create('point', [function () { return pt.X() - 4 * dir()[0]; }, function () { return pt.Y() - 4 * dir()[1]; }], { visible: false, fixed: true });
      var e2 = board.create('point', [function () { return pt.X() + 4 * dir()[0]; }, function () { return pt.Y() + 4 * dir()[1]; }], { visible: false, fixed: true });
      board.create('segment', [e1, e2], { strokeColor: C.orange, strokeWidth: 3, highlight: false, fixed: true });
      pt.on('drag', function () { var w = CV[st.fam].T / 2; st.th = near(fr, pt.X(), pt.Y(), w, w); sync(); board.update(); refresh(); });
      pt.on('up', function () { upd(true); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, g: dxy(rad(st.th)) }; };
  });
})();
