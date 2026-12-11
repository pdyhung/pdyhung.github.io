/* ch04_tich_luy — giá trị trung bình, độ dịch chuyển, quãng đường và lượng tích lũy của một tốc độ v(t) trên [a; b]. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function simpson(f, a, b, n) { n = n || 400; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 600, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-12) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-12) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-6) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-12) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function region(board, top, bot, a, b, attrs, swap) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 160, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } for (i = n; i >= 0; i--) { x = A + (Bb - A) * i / n; X.push(x); Y.push(bot(x)); } if (swap) { this.dataX = Y; this.dataY = X; } else { this.dataX = X; this.dataY = Y; } }; return c; }

  var SETS = {
    v1: { t: 'v(t) = t² − 4t + 3 (m/s)', f: function (t) { return t * t - 4 * t + 3; }, a: 0, b: 4, s0: 0, bbox: [-0.8, 4.5, 5.5, -2.2], u: 'm', q: 'Vị trí' },
    v2: { t: 'v(t) = 2t − 4 (m/s)', f: function (t) { return 2 * t - 4; }, a: 0, b: 5, s0: 0, bbox: [-0.8, 7, 6, -5], u: 'm', q: 'Vị trí' },
    v3: { t: 'v(t) = 2 sin t (m/s)', f: function (t) { return 2 * Math.sin(t); }, a: 0, b: 2 * PI, s0: 0, bbox: [-0.8, 3, 7.2, -3], u: 'm', q: 'Vị trí' },
    v4: { t: 'r(t) = 2 + 0,4t (lít/phút, vòi nước)', f: function (t) { return 2 + 0.4 * t; }, a: 0, b: 10, s0: 5, bbox: [-1.2, 7.5, 11.5, -1.5], u: 'lít', q: 'Lượng nước' }
  };
  GeoWidget.register('ch04_tich_luy', function (ui, el) {
    var st = { k: 'v1', a: 0, b: 4, s0: 0, T: 2.5 };
    var cur = function () { return SETS[st.k]; };
    var v = function (t) { return cur().f(t); };
    function D(a, b) { return simpson(v, a, b, 600); }
    function dist(a, b) { var r = [a].concat(roots(v, a, b).filter(function (x) { return x > a + 1e-9 && x < b - 1e-9; })).concat([b]), s = 0; for (var i = 0; i + 1 < r.length; i++) s += Math.abs(simpson(v, r[i], r[i + 1], 200)); return s; }
    function avg() { return D(st.a, st.b) / (st.b - st.a); }
    var sel = ui.select({ label: 'Tốc độ thay đổi', value: st.k, options: Object.keys(SETS).map(function (k) { return [k, SETS[k].t]; }), onChange: function (x) { st.k = x; st.a = SETS[x].a; st.b = SETS[x].b; st.s0 = SETS[x].s0; st.T = (st.a + st.b) / 2 + 0.3; sync(); B.bbox = SETS[x].bbox; if (B.board) B.board.setBoundingBox(SETS[x].bbox, false); B.build(draw); } });
    var grp = ui.group('Đoạn thời gian và giá trị ban đầu (nhập số)');
    var na = ui.number({ label: 'a', value: st.a, min: -2, max: 12, step: 0.1, onChange: function (x) { st.a = Math.min(x, st.b - 0.1); clampT(); sync(); upd(); } }, grp);
    var nb = ui.number({ label: 'b', value: st.b, min: -2, max: 12, step: 0.1, onChange: function (x) { st.b = Math.max(x, st.a + 0.1); clampT(); sync(); upd(); } }, grp);
    var ns = ui.number({ label: 'Giá trị ban đầu s(a)', value: st.s0, min: -100, max: 100, step: 1, onChange: function (x) { st.s0 = x; refresh(); } }, grp);
    var sT = ui.slider({ label: 'Thời điểm t (điểm cam)', min: -2, max: 12, step: 0.01, value: st.T, decimals: 2, onInput: function (x) { st.T = x; clampT(); upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { sel.value = 'v1'; st.k = 'v1'; st.a = 0; st.b = 4; st.s0 = 0; st.T = 2.5; sync(); B.bbox = SETS.v1.bbox; if (B.board) B.board.setBoundingBox(SETS.v1.bbox, false); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['avg', 'Giá trị trung bình'], ['net', 'Biến thiên ∫ v dt'], ['dist', 'Tổng ∫ |v| dt (quãng đường)'], ['sb', 'Giá trị cuối s(b)'], ['sT', 'Giá trị s(t) tại điểm cam'], ['c', 'Điểm c có v(c) = trung bình']]);
    var B = GeoWidget.board2d(ui, { bbox: SETS.v1.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị tốc độ v(t), phần diện tích dương và âm, đường giá trị trung bình' });
    var gA = null, gB = null, gT = null;
    function clampT() { st.T = Math.max(st.a, Math.min(st.b, st.T)); }
    function sync() { na.value = +st.a.toFixed(3); nb.value = +st.b.toFixed(3); ns.value = st.s0; sT.set(st.T); }
    function refresh() {
      var m = avg(), u = cur().u;
      out('avg', F(m, 3) + ' ' + (u === 'm' ? 'm/s' : 'lít/phút'));
      out('net', F(D(st.a, st.b), 3) + ' ' + u);
      out('dist', F(dist(st.a, st.b), 3) + ' ' + u);
      out('sb', F(st.s0 + D(st.a, st.b), 3) + ' ' + u);
      out('sT', 's(' + F(st.T, 2) + ') = ' + F(st.s0 + D(st.a, st.T), 3) + ' ' + u);
      var cs = roots(function (t) { return v(t) - m; }, st.a, st.b);
      out('c', cs.length ? cs.slice(0, 3).map(function (c) { return F(c, 3); }).join('; ') : '—');
    }
    function upd() { if (B && B.board) { if (gA) gA.moveTo([st.a, 0]); if (gB) gB.moveTo([st.b, 0]); if (gT) gT.moveTo([st.T, 0]); B.board.update(); } refresh(); }
    function draw(board, C) {
      var A = function () { return st.a; }, Bf = function () { return st.b; };
      region(board, function (t) { return Math.max(0, v(t)); }, function () { return 0; }, A, Bf, { fillColor: C.green, fillOpacity: 0.3 });
      region(board, function () { return 0; }, function (t) { return Math.min(0, v(t)); }, A, Bf, { fillColor: C.red, fillOpacity: 0.3 });
      region(board, function (t) { return v(t); }, function () { return 0; }, A, function () { return st.T; }, { fillColor: C.orange, fillOpacity: 0.18 });
      board.create('functiongraph', [v], { strokeColor: C.blue, strokeWidth: 3, highlight: false, fixed: true });
      board.create('curve', [[], []], { strokeColor: C.orange, strokeWidth: 2.5, dash: 2, highlight: false, fixed: true }).updateDataArray = function () { var m = avg(); this.dataX = [st.a, st.b]; this.dataY = [m, m]; };
      board.create('text', [function () { return st.b + 0.1; }, function () { return avg(); }, function () { return 'TB = ' + F(avg(), 2); }], { strokeColor: C.orange, fixed: true, fontSize: 14 });
      var xa = board.defaultAxes.x;
      gA = board.create('glider', [st.a, 0, xa], { name: 'a', size: 5, color: C.green, label: { offset: [-4, -18] } });
      gB = board.create('glider', [st.b, 0, xa], { name: 'b', size: 5, color: C.green, label: { offset: [-4, -18] } });
      gT = board.create('glider', [st.T, 0, xa], { name: 't', size: 4, color: C.orange, label: { offset: [4, 14] } });
      board.create('segment', [[function () { return st.T; }, 0], [function () { return st.T; }, function () { return v(st.T); }]], { strokeColor: C.orange, strokeWidth: 2, dash: 1, fixed: true, highlight: false });
      gA.on('drag', function () { st.a = Math.min(gA.X(), st.b - 0.1); clampT(); sync(); board.update(); refresh(); });
      gB.on('drag', function () { st.b = Math.max(gB.X(), st.a + 0.1); clampT(); sync(); board.update(); refresh(); });
      gT.on('drag', function () { st.T = gT.X(); clampT(); sT.set(st.T); board.update(); refresh(); });
      gA.on('up', upd); gB.on('up', upd); gT.on('up', upd);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, avg: avg(), net: D(st.a, st.b), dist: dist(st.a, st.b) }; };
  });
})();
