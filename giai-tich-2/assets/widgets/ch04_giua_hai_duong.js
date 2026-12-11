/* ch04_giua_hai_duong — diện tích giữa hai đường cong: dải dọc (theo x) hoặc dải ngang (theo y), nhiều giao điểm. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function simpson(f, a, b, n) { n = n || 400; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 600, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-12) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-12) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-6) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-12) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function region(board, top, bot, a, b, attrs, swap) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 160, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } for (i = n; i >= 0; i--) { x = A + (Bb - A) * i / n; X.push(x); Y.push(bot(x)); } if (swap) { this.dataX = Y; this.dataY = X; } else { this.dataX = X; this.dataY = Y; } }; return c; }

  var SETS = {
    p1: { v: 'x', t: 'y = 2x và y = x² (dải dọc)', f: function (x) { return 2 * x; }, g: function (x) { return x * x; }, nf: '2x', ng: 'x²', a: 0, b: 2, bbox: [-1, 5, 3.5, -1] },
    p2: { v: 'x', t: 'y = 2 − x và y = x² − 4 (dải dọc)', f: function (x) { return 2 - x; }, g: function (x) { return x * x - 4; }, nf: '2 − x', ng: 'x² − 4', a: -3, b: 2, bbox: [-4.5, 6, 3.5, -5] },
    p3: { v: 'x', t: 'y = x³ và y = x² + 2x (ba giao điểm)', f: function (x) { return x * x * x; }, g: function (x) { return x * x + 2 * x; }, nf: 'x³', ng: 'x² + 2x', a: -1, b: 2, bbox: [-2, 9, 3, -2.5] },
    p4: { v: 'x', t: 'y = sin x và y = cos x', f: Math.sin, g: Math.cos, nf: 'sin x', ng: 'cos x', a: 0, b: 2 * PI, bbox: [-0.8, 1.8, 7, -1.8] },
    p5: { v: 'y', t: 'x = y và x = y² − 2y (dải ngang)', f: function (y) { return y; }, g: function (y) { return y * y - 2 * y; }, nf: 'y', ng: 'y² − 2y', a: 0, b: 3, bbox: [-2, 4, 4.5, -1] },
    p6: { v: 'y', t: 'x = y + 2 và x = y² (dải ngang)', f: function (y) { return y + 2; }, g: function (y) { return y * y; }, nf: 'y + 2', ng: 'y²', a: -1, b: 2, bbox: [-1.5, 3, 5, -2] }
  };
  GeoWidget.register('ch04_giua_hai_duong', function (ui, el) {
    var k0 = el.getAttribute('data-set') || 'p1';
    var st = { k: k0, a: SETS[k0].a, b: SETS[k0].b, p: (SETS[k0].a + SETS[k0].b) / 2 + 0.2, n: 8 };
    var cur = function () { return SETS[st.k]; };
    var f = function (u) { return cur().f(u); }, g = function (u) { return cur().g(u); };
    var d = function (u) { return f(u) - g(u); };
    function signed() { return simpson(d, st.a, st.b, 800); }
    function area() { var r = [st.a].concat(roots(d, st.a, st.b).filter(function (x) { return x > st.a + 1e-9 && x < st.b - 1e-9; })).concat([st.b]), s = 0; for (var i = 0; i + 1 < r.length; i++) s += Math.abs(simpson(d, r[i], r[i + 1], 400)); return s; }
    function sumN() { var h = (st.b - st.a) / st.n, s = 0; for (var i = 0; i < st.n; i++) s += Math.abs(d(st.a + (i + 0.5) * h)) * h; return s; }
    var sel = ui.select({ label: 'Hai đường cong', value: st.k, options: Object.keys(SETS).map(function (k) { return [k, SETS[k].t]; }), onChange: function (x) { st.k = x; st.a = SETS[x].a; st.b = SETS[x].b; st.p = (st.a + st.b) / 2 + 0.2; sync(); if (B.board) B.board.setBoundingBox(SETS[x].bbox, false); B.build(draw); } });
    var grp = ui.group('Cận tích phân và vị trí dải (nhập số)');
    var na = ui.number({ label: 'Cận dưới', value: st.a, min: -10, max: 10, step: 0.1, onChange: function (x) { st.a = Math.min(x, st.b - 0.05); sync(); upd(); } }, grp);
    var nb = ui.number({ label: 'Cận trên', value: st.b, min: -10, max: 10, step: 0.1, onChange: function (x) { st.b = Math.max(x, st.a + 0.05); sync(); upd(); } }, grp);
    var np = ui.number({ label: 'Vị trí dải', value: +st.p.toFixed(3), min: -10, max: 10, step: 0.05, onChange: function (x) { st.p = x; sync(); upd(); } }, grp);
    var sN = ui.slider({ label: 'Số dải n', min: 1, max: 60, step: 1, value: st.n, decimals: 0, onInput: function (x) { st.n = x; upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.k = k0; sel.value = k0; st.a = SETS[k0].a; st.b = SETS[k0].b; st.p = (st.a + st.b) / 2 + 0.2; st.n = 8; sN.set(8); sync(); if (B.board) B.board.setBoundingBox(SETS[k0].bbox, false); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ip', 'Giao điểm trong đoạn'], ['h', 'Độ dài dải tại vị trí đang chọn'], ['sg', 'Tích phân có dấu ∫(f − g)'], ['S', 'Diện tích ∫|f − g|'], ['Sn', 'Tổng n dải Σ|f − g|·Δ']]);
    var B = GeoWidget.board2d(ui, { bbox: SETS[k0].bbox, axis: true, grid: true, keepAspect: false, aria: 'Miền phẳng giữa hai đường cong với một dải mỏng' });
    var gA = null, gB = null, gP = null;
    function sync() { st.p = Math.max(st.a, Math.min(st.b, st.p)); na.value = +st.a.toFixed(3); nb.value = +st.b.toFixed(3); np.value = +st.p.toFixed(3); }
    function refresh() {
      var o = cur(), v = o.v, rr = roots(d, st.a, st.b);
      out('ip', rr.length ? rr.slice(0, 4).map(function (u) { return v === 'x' ? '(' + F(u, 3) + '; ' + F(f(u), 3) + ')' : '(' + F(f(u), 3) + '; ' + F(u, 3) + ')'; }).join(' ') : 'không có');
      out('h', (v === 'x' ? 'x = ' : 'y = ') + F(st.p, 2) + ' → |' + o.nf + ' − (' + o.ng + ')| = ' + F(Math.abs(d(st.p)), 3));
      out('sg', F(signed(), 4)); out('S', F(area(), 4)); out('Sn', F(sumN(), 4) + ' (n = ' + st.n + ')');
    }
    function upd() { if (B && B.board) { var y = cur().v === 'y'; if (gA) gA.moveTo(y ? [0, st.a] : [st.a, 0]); if (gB) gB.moveTo(y ? [0, st.b] : [st.b, 0]); if (gP) gP.moveTo(y ? [0, st.p] : [st.p, 0]); B.board.update(); } refresh(); }
    function draw(board, C) {
      var o = cur(), sw = o.v === 'y';
      var A = function () { return st.a; }, Bf = function () { return st.b; };
      region(board, function (u) { return f(u); }, function (u) { return Math.min(f(u), g(u)); }, A, Bf, { fillColor: C.green, fillOpacity: 0.3 }, sw);
      region(board, function (u) { return g(u); }, function (u) { return Math.min(f(u), g(u)); }, A, Bf, { fillColor: C.purple, fillOpacity: 0.3 }, sw);
      var rects = board.create('curve', [[], []], { strokeColor: C.muted, strokeWidth: 1, fillColor: 'none', highlight: false, fixed: true });
      rects.updateDataArray = function () { var h = (st.b - st.a) / st.n, X = [], Y = []; for (var i = 0; i < st.n; i++) { var u0 = st.a + i * h, u1 = u0 + h, m = u0 + h / 2, lo = Math.min(f(m), g(m)), hi = Math.max(f(m), g(m)); var P = [[u0, lo], [u1, lo], [u1, hi], [u0, hi], [u0, lo]]; P.forEach(function (q) { X.push(sw ? q[1] : q[0]); Y.push(sw ? q[0] : q[1]); }); X.push(NaN); Y.push(NaN); } this.dataX = X; this.dataY = Y; };
      var mk = function (fn, col) { return sw ? board.create('curve', [function (t) { return fn(t); }, function (t) { return t; }, o.bbox[3] - 2, o.bbox[1] + 2], { strokeColor: col, strokeWidth: 3, highlight: false, fixed: true }) : board.create('functiongraph', [fn], { strokeColor: col, strokeWidth: 3, highlight: false, fixed: true }); };
      mk(f, C.blue); mk(g, C.orange);
      var strip = board.create('curve', [[], []], { strokeColor: C.red, strokeWidth: 2, fillColor: C.red, fillOpacity: 0.45, highlight: false, fixed: true });
      strip.updateDataArray = function () { var w = Math.max(0.04, (st.b - st.a) / 40), u0 = st.p - w / 2, u1 = st.p + w / 2, lo = Math.min(f(st.p), g(st.p)), hi = Math.max(f(st.p), g(st.p)); var P = [[u0, lo], [u1, lo], [u1, hi], [u0, hi], [u0, lo]]; this.dataX = P.map(function (q) { return sw ? q[1] : q[0]; }); this.dataY = P.map(function (q) { return sw ? q[0] : q[1]; }); };
      var ax = sw ? board.defaultAxes.y : board.defaultAxes.x;
      var pos = function (u) { return sw ? [0, u] : [u, 0]; };
      gA = board.create('glider', pos(st.a).concat([ax]), { name: sw ? 'c' : 'a', size: 5, color: C.green, label: { offset: [6, -14] } });
      gB = board.create('glider', pos(st.b).concat([ax]), { name: sw ? 'd' : 'b', size: 5, color: C.green, label: { offset: [6, -14] } });
      gP = board.create('glider', pos(st.p).concat([ax]), { name: '', size: 4, color: C.red });
      var get = function (pt) { return sw ? pt.Y() : pt.X(); };
      gA.on('drag', function () { st.a = Math.min(get(gA), st.b - 0.05); sync(); board.update(); refresh(); });
      gB.on('drag', function () { st.b = Math.max(get(gB), st.a + 0.05); sync(); board.update(); refresh(); });
      gP.on('drag', function () { st.p = get(gP); sync(); board.update(); refresh(); });
      gA.on('up', upd); gB.on('up', upd); gP.on('up', upd);
      var H = o.bbox[1] - o.bbox[3];
      board.create('text', [o.bbox[0] + 0.15, o.bbox[1] - 0.06 * H, (sw ? 'x = ' : 'y = ') + o.nf], { strokeColor: C.blue, fixed: true, fontSize: 15 });
      board.create('text', [o.bbox[0] + 0.15, o.bbox[1] - 0.14 * H, (sw ? 'x = ' : 'y = ') + o.ng], { strokeColor: C.orange, fixed: true, fontSize: 15 });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, signed: signed(), area: area(), sumN: sumN() }; };
  });
})();
