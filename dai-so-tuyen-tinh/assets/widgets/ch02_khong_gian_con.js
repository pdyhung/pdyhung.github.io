/* ch02_khong_gian_con.js — Thử xem một tập con của R² có đóng kín với phép cộng và nhân với số hay không. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function pair(v) { return '(' + f(v[0]) + '; ' + f(v[1]) + ')'; }
  function crs(a, b) { return a[0] * b[1] - a[1] * b[0]; }
  function hidden(board, fn) { return board.create('point', [function () { return fn()[0]; }, function () { return fn()[1]; }], { visible: false, withLabel: false }); }
  function label(board, fn, s, color, dx, dy) { return board.create('text', [function () { return fn()[0] + dx; }, function () { return fn()[1] + dy; }, s], { color: color, fixed: true, anchorX: 'middle', cssStyle: 'white-space:nowrap' }); }

  /* has: điểm có thuộc tập; near: đưa một điểm về điểm gần đó thuộc tập */
  var SETS = {
    line: { name: 'Đường thẳng y = x/2 (qua gốc)', has: function (p) { return Math.abs(p[1] - p[0] / 2) < 1e-6; }, near: function (p) { var t = (2 * p[0] + p[1]) / 2.5; t = Math.round(t * 5) / 5; return [t, t / 2]; }, u: [4, 2], v: [-2, -1], sub: true },
    shift: { name: 'Đường thẳng y = x/2 + 2', has: function (p) { return Math.abs(p[1] - p[0] / 2 - 2) < 1e-6; }, near: function (p) { var x = r1((p[0] + (p[1] - 2) / 2) / 1.25); return [x, x / 2 + 2]; }, u: [2, 3], v: [-2, 1], sub: false },
    quad: { name: 'Góc phần tư thứ nhất (x ≥ 0, y ≥ 0)', has: function (p) { return p[0] > -1e-9 && p[1] > -1e-9; }, near: function (p) { return [Math.max(0, r1(p[0])), Math.max(0, r1(p[1]))]; }, u: [3, 1], v: [1, 2], sub: false },
    axes: { name: 'Hợp của hai trục tọa độ (xy = 0)', has: function (p) { return Math.abs(p[0]) < 1e-9 || Math.abs(p[1]) < 1e-9; }, near: function (p) { return Math.abs(p[0]) >= Math.abs(p[1]) ? [r1(p[0]), 0] : [0, r1(p[1])]; }, u: [3, 0], v: [0, 2], sub: false },
    zero: { name: 'Chỉ gốc tọa độ {0}', has: function (p) { return Math.abs(p[0]) < 1e-9 && Math.abs(p[1]) < 1e-9; }, near: function () { return [0, 0]; }, u: [0, 0], v: [0, 0], sub: true },
    all: { name: 'Toàn bộ mặt phẳng R²', has: function () { return true; }, near: function (p) { return [r1(p[0]), r1(p[1])]; }, u: [3, 1], v: [-1, 2], sub: true }
  };

  GeoWidget.register('ch02_khong_gian_con', function (ui, el) {
    var key = 'quad', st = { set: key, u: SETS[key].u.slice(), v: SETS[key].v.slice(), c: -1 };
    var sel = ui.select({ label: 'Tập H cần thử', value: key, options: Object.keys(SETS).map(function (k) { return [k, SETS[k].name]; }), onChange: function (k) { st.set = k; st.u = SETS[k].u.slice(); st.v = SETS[k].v.slice(); B.build(draw); } });
    var inputs = [];
    ['u', 'v'].forEach(function (k) {
      var g = ui.group('Vectơ ' + k + (k === 'u' ? ' (xanh dương)' : ' (cam)') + ', tự đưa về tập H');
      [0, 1].forEach(function (i) { inputs.push([k, i, ui.number({ label: i ? 'y' : 'x', value: st[k][i], min: -8, max: 8, step: 0.1, onChange: function (val) { var p = st[k].slice(); p[i] = val; st[k] = SETS[st.set].near(p); B.build(draw); } }, g)]); });
    });
    var sc = ui.slider({ label: 'Số c', min: -3, max: 3, step: 0.1, value: -1, decimals: 1, onInput: function (v) { st.c = v; refresh(); if (B) B.board.update(); } });
    var out = ui.readout([['z', '0 thuộc H?'], ['s', 'u + v (xanh lá)'], ['m', 'c·u (tím)'], ['k', 'H là không gian con?']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6, 7, -6], axis: true, grid: true, aria: 'Thử tính đóng kín của một tập con' });

    function sum() { return [st.u[0] + st.v[0], st.u[1] + st.v[1]]; }
    function mul() { return [st.c * st.u[0], st.c * st.u[1]]; }
    function yn(p) { return SETS[st.set].has(p) ? ' ✓ thuộc H' : ' ✗ NGOÀI H'; }
    function refresh() {
      inputs.forEach(function (q) { if (document.activeElement !== q[2]) { q[2].value = +st[q[0]][q[1]].toFixed(2); q[2].classList.remove('invalid'); } });
      var S = SETS[st.set];
      out('z', S.has([0, 0]) ? 'Có' : 'Không'); out('s', pair(sum()) + yn(sum())); out('m', pair(mul()) + yn(mul()));
      out('k', S.sub ? 'Có (đủ 3 điều kiện)' : 'Không (tìm được phản ví dụ)');
    }
    function draw(board, C) {
      var S = SETS[st.set], O = hidden(board, function () { return [0, 0]; });
      var soft = { strokeColor: C.yellow, highlightStrokeColor: C.yellow, strokeWidth: 9, strokeOpacity: 0.35, fixed: true, highlight: false };
      function line(p, q) { board.create('line', [board.create('point', p, { visible: false, withLabel: false }), board.create('point', q, { visible: false, withLabel: false })], soft); }
      function area(x0, y0, x1, y1) { board.create('polygon', [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { fillColor: C.yellow, fillOpacity: 0.16, borders: { visible: false }, vertices: { visible: false }, highlight: false, fixed: true, withLabel: false }); }
      if (st.set === 'line') line([0, 0], [2, 1]);
      else if (st.set === 'shift') line([0, 2], [2, 3]);
      else if (st.set === 'quad') area(0, 0, 40, 40);
      else if (st.set === 'axes') { line([0, 0], [1, 0]); line([0, 0], [0, 1]); }
      else if (st.set === 'all') area(-40, -40, 40, 40);
      else board.create('point', [0, 0], { size: 9, color: C.yellow, fixed: true, withLabel: false });
      function handle(k, color) {
        var p = board.create('point', st[k].slice(), { name: '', size: 5, color: color, withLabel: false });
        p.on('drag', function () { st[k] = S.near([p.X(), p.Y()]); p.setPosition(JXG.COORDS_BY_USER, st[k]); board.update(); refresh(); });
        return p;
      }
      var U = handle('u', C.blue), V = handle('v', C.orange), Sm = hidden(board, sum), M = hidden(board, mul);
      LA.arrow(board, O, M, C.purple, { strokeWidth: 6, strokeOpacity: 0.6 });
      LA.arrow(board, O, U, C.blue); LA.arrow(board, O, V, C.orange); LA.arrow(board, O, Sm, C.green);
      LA.arrow(board, U, Sm, C.orange, { dash: 2, strokeWidth: 2 });
      label(board, function () { return st.u; }, 'u', C.blue, 0.3, -0.4); label(board, function () { return st.v; }, 'v', C.orange, -0.3, 0.45);
      label(board, sum, 'u + v', C.green, 0.5, 0.45); label(board, mul, 'c·u', C.purple, -0.5, -0.45);
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
