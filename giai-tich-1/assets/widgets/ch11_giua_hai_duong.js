/* ch11_giua_hai_duong — diện tích giữa hai đường cong, dải dọc (theo x) hoặc dải ngang (theo y).
   data-mode="x" (mặc định) hoặc "y". */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  function simpson(f, a, b, n) { n = n || 400; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 600, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-12) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-12) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-6) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-12) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function region(board, top, bot, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 120, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } for (i = n; i >= 0; i--) { x = A + (Bb - A) * i / n; X.push(x); Y.push(bot(x)); } this.dataX = X; this.dataY = Y; }; return c; }

  var SETS = {
    x: {
      p1: { t: 'y = 4 − x² và y = x − 2', f: function (x) { return 4 - x * x; }, g: function (x) { return x - 2; }, a: -3, b: 2, bbox: [-4.5, 5.5, 3.5, -6.5] },
      p2: { t: 'y = x³ − 3x và y = x (cắt nhau 3 lần)', f: function (x) { return x * x * x - 3 * x; }, g: function (x) { return x; }, a: -2, b: 2, bbox: [-3, 4.5, 3, -4.5] },
      p3: { t: 'y = sin x và y = cos x', f: function (x) { return Math.sin(x); }, g: function (x) { return Math.cos(x); }, a: Math.PI / 4, b: 5 * Math.PI / 4, bbox: [-0.8, 1.8, 7, -1.8] },
      p4: { t: 'y = √x và y = x/2', f: function (x) { return x < 0 ? NaN : Math.sqrt(x); }, g: function (x) { return x / 2; }, a: 0, b: 4, bbox: [-0.8, 3, 6, -0.8] }
    },
    y: {
      q1: { t: 'x = y² và x = y + 2', f: function (y) { return y + 2; }, g: function (y) { return y * y; }, a: -1, b: 2, bbox: [-1.5, 3, 5.5, -2] },
      q2: { t: 'x = 4 − y² và x = 0 (trục tung)', f: function (y) { return 4 - y * y; }, g: function () { return 0; }, a: -2, b: 2, bbox: [-1.5, 3, 5.5, -3] },
      q3: { t: 'x = y³ − y và x = 0 (cắt nhau 3 lần)', f: function (y) { return y * y * y - y; }, g: function () { return 0; }, a: -1, b: 1, bbox: [-1.5, 1.6, 1.5, -1.6] },
      q4: { t: 'x = y² − 2y và x = 4 − y²', f: function (y) { return 4 - y * y; }, g: function (y) { return y * y - 2 * y; }, a: -1, b: 2, bbox: [-2, 3, 5.5, -2] }
    }
  };
  GeoWidget.register('ch11_giua_hai_duong', function (ui, el) {
    var mode = el.getAttribute('data-mode') === 'y' ? 'y' : 'x', L = SETS[mode], v = mode, w = mode === 'x' ? 'y' : 'x';
    var k0 = Object.keys(L)[0];
    var st = { k: k0, a: L[k0].a, b: L[k0].b, u: (L[k0].a + L[k0].b) / 2 + 0.3, n: 8 };
    var cur = function () { return L[st.k]; };
    var f = function (u) { return cur().f(u); }, g = function (u) { return cur().g(u); };
    var P = mode === 'x' ? function (u, z) { return [u, z]; } : function (u, z) { return [z, u]; };
    var sel = ui.select({ label: 'Hai đường cong', value: st.k, options: Object.keys(L).map(function (k) { return [k, L[k].t]; }), onChange: function (x) { st.k = x; st.a = L[x].a; st.b = L[x].b; st.u = (st.a + st.b) / 2 + 0.1; sync(); view(); } });
    var grp = ui.group('Cận tích phân theo ' + v + ' (nhập số hoặc kéo trên trục ' + (mode === 'x' ? 'hoành' : 'tung') + ')');
    var na = ui.number({ label: 'a', value: +st.a.toFixed(4), min: -10, max: 10, step: 0.1, onChange: function (x) { setAB(x, st.b); } }, grp);
    var nb = ui.number({ label: 'b', value: +st.b.toFixed(4), min: -10, max: 10, step: 0.1, onChange: function (x) { setAB(st.a, x); } }, grp);
    var sU = ui.slider({ label: 'Vị trí dải ' + (mode === 'x' ? 'dọc x' : 'ngang y'), min: -5, max: 7, step: 0.01, value: st.u, decimals: 2, onInput: function (x) { st.u = x; refresh(); } });
    var sN = ui.slider({ label: 'Số dải (tổng Riemann)', min: 0, max: 60, step: 1, value: st.n, decimals: 0, onInput: function (x) { st.n = x; refresh(); } });
    var row = ui.row();
    ui.button(row, 'a, b = giao điểm ngoài cùng', function () { var r = roots(function (u) { return f(u) - g(u); }, cur().bbox[mode === 'x' ? 0 : 3], cur().bbox[mode === 'x' ? 2 : 1]); if (r.length > 1) setAB(r[0], r[r.length - 1]); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.k = k0; sel.value = k0; st.a = L[k0].a; st.b = L[k0].b; st.u = (st.a + st.b) / 2 + 0.3; st.n = 8; sync(); view(); }, 'btn secondary');
    var out = ui.readout([['len', 'Độ dài dải tại ' + v + ': |f − g|'], ['which', 'Đường nằm ' + (mode === 'x' ? 'trên' : 'bên phải')], ['cut', 'Giao điểm trong [a; b]'], ['signed', '∫ (f − g) d' + v + ' (có dấu)'], ['S', 'Diện tích S = ∫ |f − g| d' + v], ['R', 'Tổng các dải (xấp xỉ)']]);
    var B = GeoWidget.board2d(ui, { bbox: L[k0].bbox, axis: true, grid: true, keepAspect: false, aria: 'Hình phẳng giữa hai đường cong với một dải ' + (mode === 'x' ? 'dọc' : 'ngang') });
    var GA, GB;
    function sync() { na.value = +st.a.toFixed(4); nb.value = +st.b.toFixed(4); sU.set(st.u); sN.set(st.n); }
    function setAB(a, b) { if (b <= a + 0.05) b = a + 0.05; st.a = a; st.b = b; na.value = +a.toFixed(4); nb.value = +b.toFixed(4); if (GA) { GA.moveTo(P(a, 0)); GB.moveTo(P(b, 0)); } refresh(); }
    function absd(u) { var d = f(u) - g(u); return isFinite(d) ? Math.abs(d) : 0; }
    function riem() { if (!st.n) return 0; var h = (st.b - st.a) / st.n, s = 0; for (var i = 0; i < st.n; i++) s += absd(st.a + (i + 0.5) * h) * h; return s; }
    function refresh() {
      var fu = f(st.u), gu = g(st.u);
      out('len', isFinite(fu - gu) ? F(Math.abs(fu - gu), 3) : '—');
      out('which', !isFinite(fu - gu) ? '—' : Math.abs(fu - gu) < 1e-9 ? 'hai đường cắt nhau' : (fu > gu ? 'đường thứ nhất (xanh dương)' : 'đường thứ hai (cam)'));
      var r = roots(function (u) { return f(u) - g(u); }, st.a, st.b);
      out('cut', r.length ? r.map(function (x) { return v + ' = ' + F(x, 3); }).join(' ; ') : 'không có');
      out('signed', F(simpson(function (u) { var d = f(u) - g(u); return isFinite(d) ? d : 0; }, st.a, st.b, 1200), 4));
      out('S', F(simpson(absd, st.a, st.b, 2400), 4));
      out('R', st.n ? F(riem(), 4) + ' (' + st.n + ' dải)' : 'ẩn');
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(cur().bbox, false); B.build(draw); } refresh(); }
    function curve(board, fn, lo, hi, attrs) {
      if (mode === 'x') return board.create('functiongraph', [fn, lo, hi], attrs);
      return board.create('curve', [function (t) { return fn(t); }, function (t) { return t; }, lo, hi], attrs);
    }
    function draw(board, C) {
      var o = cur(), lo = mode === 'x' ? o.bbox[0] : o.bbox[3], hi = mode === 'x' ? o.bbox[2] : o.bbox[1];
      var reg = board.create('curve', [[], []], { strokeWidth: 0, fillColor: C.fillGreen, fillOpacity: 1, highlight: false, fixed: true });
      reg.updateDataArray = function () { var X = [], Y = [], n = 160, i, u, p; for (i = 0; i <= n; i++) { u = st.a + (st.b - st.a) * i / n; p = P(u, f(u)); X.push(p[0]); Y.push(isFinite(p[1]) ? p[1] : 0); } for (i = n; i >= 0; i--) { u = st.a + (st.b - st.a) * i / n; p = P(u, g(u)); X.push(isFinite(p[0]) ? p[0] : 0); Y.push(p[1]); } this.dataX = X; this.dataY = Y; };
      var rs = board.create('curve', [[], []], { strokeColor: C.purple, strokeWidth: 1, fillColor: C.fillPurple, fillOpacity: 1, highlight: false, fixed: true });
      rs.updateDataArray = function () { var X = [], Y = [], h = (st.b - st.a) / (st.n || 1); for (var i = 0; i < st.n; i++) { var u0 = st.a + i * h, um = u0 + h / 2, fm = f(um), gm = g(um); if (!isFinite(fm - gm)) continue; [[u0, gm], [u0, fm], [u0 + h, fm], [u0 + h, gm], [u0, gm]].forEach(function (q) { var p = P(q[0], q[1]); X.push(p[0]); Y.push(p[1]); }); X.push(NaN); Y.push(NaN); } this.dataX = X; this.dataY = Y; };
      curve(board, function (u) { return o.f(u); }, lo, hi, { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      curve(board, function (u) { return o.g(u); }, lo, hi, { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      var strip = board.create('curve', [[], []], { strokeColor: C.yellow, strokeWidth: 2.5, fillColor: C.yellow, fillOpacity: 0.35, highlight: false, fixed: true });
      strip.updateDataArray = function () { var bb = cur().bbox, hw = (mode === 'x' ? bb[2] - bb[0] : bb[1] - bb[3]) * 0.012, u = st.u, a = f(u), b = g(u); var pts = [[u - hw, b], [u - hw, a], [u + hw, a], [u + hw, b], [u - hw, b]].map(function (q) { return P(q[0], q[1]); }); this.dataX = pts.map(function (p) { return p[0]; }); this.dataY = pts.map(function (p) { return p[1]; }); };
      GA = board.create('glider', P(st.a, 0).concat([mode === 'x' ? board.defaultAxes.x : board.defaultAxes.y]), { name: 'a', size: 5, color: C.green, label: { offset: mode === 'x' ? [-4, -16] : [-18, 0] } });
      GB = board.create('glider', P(st.b, 0).concat([mode === 'x' ? board.defaultAxes.x : board.defaultAxes.y]), { name: 'b', size: 5, color: C.green, label: { offset: mode === 'x' ? [-4, -16] : [-18, 0] } });
      var coord = function (q) { return mode === 'x' ? q.X() : q.Y(); };
      GA.on('drag', function () { setAB(Math.round(coord(GA) * 100) / 100, st.b); });
      GB.on('drag', function () { setAB(st.a, Math.round(coord(GB) * 100) / 100); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, S: simpson(absd, st.a, st.b, 2400) }; };
  });
})();
