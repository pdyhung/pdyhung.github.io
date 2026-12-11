/* ch06_dien_tich_cuc — diện tích miền cực A = ½∫ r² dθ, xấp xỉ bằng n hình quạt. */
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

  var SET = {
    tron: { t: 'Hình tròn r = a', r: function (t, a) { return a; }, a: 3, al: 0, be: 360 },
    tim: { t: 'Cardioid r = a(1 + cosθ)', r: function (t, a) { return a * (1 + Math.cos(t)); }, a: 1.5, al: 0, be: 360 },
    hoa: { t: 'Một cánh hoa r = a·cos2θ', r: function (t, a) { return a * Math.cos(2 * t); }, a: 4, al: -45, be: 45 },
    xoan: { t: 'Xoắn ốc r = a·θ', r: function (t, a) { return a * t; }, a: 0.6, al: 0, be: 180 },
    vong: { t: 'Vòng trong của r = a(1 + 2cosθ)', r: function (t, a) { return a * (1 + 2 * Math.cos(t)); }, a: 1.2, al: 120, be: 240 }
  };
  GeoWidget.register('ch06_dien_tich_cuc', function (ui, el) {
    var k0 = el.getAttribute('data-set') || 'tim';
    var st = { k: k0, a: SET[k0].a, al: SET[k0].al, be: SET[k0].be, n: 6 };
    var fr = function (t) { return SET[st.k].r(t, st.a); };
    function exact() { return 0.5 * simpson(function (t) { var r = fr(t); return r * r; }, rad(st.al), rad(st.be), 2000); }
    function sectors() { var h = (rad(st.be) - rad(st.al)) / st.n, s = 0; for (var i = 0; i < st.n; i++) { var r = fr(rad(st.al) + (i + 0.5) * h); s += 0.5 * r * r * h; } return s; }
    var sel = ui.select({ label: 'Đường cong', value: st.k, options: Object.keys(SET).map(function (k) { return [k, SET[k].t]; }), onChange: function (x) { st.k = x; st.a = SET[x].a; st.al = SET[x].al; st.be = SET[x].be; sync(); upd(true); } });
    var grp = ui.group('Hệ số và góc (nhập số)');
    var na = ui.number({ label: 'a', value: st.a, min: 0.1, max: 4, step: 0.1, onChange: function (v) { st.a = Math.max(0.1, v); upd(true); } }, grp);
    var nal = ui.number({ label: 'α (độ)', value: st.al, min: -720, max: 720, step: 5, onChange: function (v) { st.al = Math.min(v, st.be - 1); upd(true); } }, grp);
    var nbe = ui.number({ label: 'β (độ)', value: st.be, min: -720, max: 720, step: 5, onChange: function (v) { st.be = Math.max(v, st.al + 1); upd(true); } }, grp);
    var sN = ui.slider({ label: 'Số hình quạt n', min: 1, max: 60, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); upd(false); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.k = k0; sel.value = k0; st.a = SET[k0].a; st.al = SET[k0].al; st.be = SET[k0].be; st.n = 6; sN.set(6); sync(); upd(true); }, 'btn secondary');
    var out = ui.readout([['rab', 'r(α) và r(β)'], ['dth', 'Góc quét β − α'], ['A', 'Diện tích A = ½∫r²dθ'], ['S', 'Tổng n hình quạt Σ ½r²Δθ'], ['err', 'Sai lệch']]);
    var B = GeoWidget.board2d(ui, { bbox: BB, axis: true, grid: false, aria: 'Miền cực được chia thành các hình quạt' });
    var pa = null, pb = null;
    function sync() { na.value = st.a; nal.value = +st.al.toFixed(2); nbe.value = +st.be.toFixed(2); }
    function refresh() {
      var A = exact(), S = sectors();
      out('rab', F(fr(rad(st.al)), 3) + ' ; ' + F(fr(rad(st.be)), 3));
      out('dth', F(st.be - st.al, 1) + '° = ' + F(rad(st.be - st.al), 4) + ' rad');
      out('A', F(A, 4));
      out('S', F(S, 4) + ' (n = ' + st.n + ')');
      out('err', F(Math.abs(A - S), 4) + ' (' + (A > 1e-9 ? F(100 * Math.abs(A - S) / A, 2) : '0') + '%)');
    }
    function place(p, d) { var t = rad(d), r = fr(t); p.moveTo([r * Math.cos(t), r * Math.sin(t)]); }
    function upd(move) { if (move && pa) { place(pa, st.al); place(pb, st.be); } sync(); if (B && B.board) B.board.update(); refresh(); }
    function draw(board, C) {
      polarGrid(board, C);
      var reg = board.create('curve', [[], []], { strokeWidth: 0, fillColor: C.green, fillOpacity: 0.3, highlight: false, fixed: true });
      reg.updateDataArray = function () { var X = [0], Y = [0], i, n = 240, t; for (i = 0; i <= n; i++) { t = rad(st.al) + (rad(st.be) - rad(st.al)) * i / n; X.push(fr(t) * Math.cos(t)); Y.push(fr(t) * Math.sin(t)); } X.push(0); Y.push(0); this.dataX = X; this.dataY = Y; };
      var sec = board.create('curve', [[], []], { strokeColor: C.orange, strokeWidth: 1.5, fillColor: C.orange, fillOpacity: 0.18, highlight: false, fixed: true });
      sec.updateDataArray = function () { var X = [], Y = [], h = (rad(st.be) - rad(st.al)) / st.n, i, j, m = 14; for (i = 0; i < st.n; i++) { var t0 = rad(st.al) + i * h, r = fr(t0 + h / 2); X.push(0); Y.push(0); for (j = 0; j <= m; j++) { var t = t0 + h * j / m; X.push(r * Math.cos(t)); Y.push(r * Math.sin(t)); } X.push(0); Y.push(0); X.push(NaN); Y.push(NaN); } this.dataX = X; this.dataY = Y; };
      board.create('curve', [function (t) { return fr(t) * Math.cos(t); }, function (t) { return fr(t) * Math.sin(t); }, function () { return rad(Math.min(st.al, 0)); }, function () { return rad(Math.max(st.be, 360)); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false, fixed: true, numberPoints: 900 });
      pa = board.create('point', [0, 0], { name: 'α', size: 6, color: C.purple, fillColor: C.purple, strokeColor: C.purple, label: { offset: [8, 8] } });
      pb = board.create('point', [0, 0], { name: 'β', size: 6, color: C.red, fillColor: C.red, strokeColor: C.red, label: { offset: [8, 8] } });
      place(pa, st.al); place(pb, st.be);
      board.create('segment', [[0, 0], pa], { strokeColor: C.purple, strokeWidth: 2, highlight: false, fixed: true });
      board.create('segment', [[0, 0], pb], { strokeColor: C.red, strokeWidth: 2, highlight: false, fixed: true });
      pa.on('drag', function () { st.al = Math.min(near(fr, pa.X(), pa.Y(), st.al, 120), st.be - 1); sync(); board.update(); refresh(); });
      pb.on('drag', function () { st.be = Math.max(near(fr, pb.X(), pb.Y(), st.be, 120), st.al + 1); sync(); board.update(); refresh(); });
      pa.on('up', function () { upd(true); }); pb.on('up', function () { upd(true); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, A: exact(), S: sectors() }; };
  });
})();
