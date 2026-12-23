/* ch02_co_so.js — Lưới tọa độ theo cơ sở {b₁, b₂} của R² và tọa độ [x]_B. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function pair(v) { return '(' + f(v[0]) + '; ' + f(v[1]) + ')'; }
  function crs(a, b) { return a[0] * b[1] - a[1] * b[0]; }
  function hidden(board, fn) { return board.create('point', [function () { return fn()[0]; }, function () { return fn()[1]; }], { visible: false, withLabel: false }); }
  function label(board, fn, s, color, dx, dy) { return board.create('text', [function () { return fn()[0] + dx; }, function () { return fn()[1] + dy; }, s], { color: color, fixed: true, anchorX: 'middle', cssStyle: 'white-space:nowrap' }); }

  GeoWidget.register('ch02_co_so', function (ui, el) {
    var st = { a: [2, 1], b: [-1, 1], x: [3, 3], grid: true };
    var inputs = [];
    function vecInputs(title, key) {
      var g = ui.group(title);
      [0, 1].forEach(function (i) { inputs.push([key, i, ui.number({ label: i ? 'y' : 'x', value: st[key][i], min: -8, max: 8, step: 0.1, onChange: function (v) { st[key][i] = v; B.build(draw); } }, g)]); });
    }
    function syncInputs() { inputs.forEach(function (q) { if (document.activeElement !== q[2]) { q[2].value = st[q[0]][q[1]]; q[2].classList.remove('invalid'); } }); }
    function handle(board, key, color) {
      var p = board.create('point', st[key].slice(), { name: '', size: 5, color: color, withLabel: false });
      p.on('drag', function () { st[key] = [r1(p.X()), r1(p.Y())]; p.setPosition(JXG.COORDS_BY_USER, st[key]); board.update(); refresh(); });
      return p;
    }
    vecInputs('Vectơ b₁ (xanh dương)', 'a'); vecInputs('Vectơ b₂ (cam)', 'b'); vecInputs('Vectơ x (tím)', 'x');
    ui.checkbox('Hiện lưới theo b₁, b₂', true, function (v) { st.grid = v; B.build(draw); });
    var row = ui.row();
    ui.button(row, 'Cơ sở chính tắc', function () { st.a = [1, 0]; st.b = [0, 1]; B.build(draw); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.a = [2, 1]; st.b = [-1, 1]; st.x = [3, 3]; B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['k', '{b₁, b₂} là cơ sở?'], ['c', 'Tọa độ [x] theo B'], ['x', 'x theo cơ sở chính tắc']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6, 7, -6], axis: true, grid: false, aria: 'Lưới tọa độ theo cơ sở' });
    var P = LA.panel(ui);
    function coords() { var d = crs(st.a, st.b); return Math.abs(d) < 1e-9 ? null : [crs(st.x, st.b) / d, crs(st.a, st.x) / d]; }
    function refresh() {
      syncInputs();
      var c = coords();
      out('k', c ? 'Có: độc lập và sinh ra R²' : 'Không: b₁, b₂ cùng phương'); out('c', c ? pair(c) : 'không xác định duy nhất'); out('x', pair(st.x));
      P(c ? '$$\\vec x = ' + LA.texN(c[0], 2) + '\\,\\vec b_1 + (' + LA.texN(c[1], 2) + ')\\,\\vec b_2,\\qquad [\\vec x]_{\\mathcal B} = ' + LA.texV(c, 2) + '$$' : '$$\\operatorname{span}(\\vec b_1, \\vec b_2) \\neq \\mathbb{R}^2$$');
    }
    function draw(board, C) {
      var O = hidden(board, function () { return [0, 0]; });
      function gridLine(k) { [['a', 'b', C.orange], ['b', 'a', C.blue]].forEach(function (q) {
        /* đoạn dài trên đường k·p + t·d (p: vectơ bước, d: phương); cơ sở suy biến thì co thành điểm */
        var p = q[0], d = q[1];
        function end(s) { return hidden(board, function () { var on = Math.abs(crs(st.a, st.b)) > 0.05 ? s * 20 : 0; return [k * st[p][0] + on * st[d][0], k * st[p][1] + on * st[d][1]]; }); }
        board.create('segment', [end(-1), end(1)], { strokeColor: q[2], highlightStrokeColor: q[2], strokeWidth: k ? 1 : 2, strokeOpacity: 0.45, fixed: true, highlight: false });
      }); }
      if (st.grid) for (var k = -8; k <= 8; k++) gridLine(k);
      var A = handle(board, 'a', C.blue), Bb = handle(board, 'b', C.orange), X = handle(board, 'x', C.purple);
      var P1x = hidden(board, function () { var c = coords(); return c ? [c[0] * st.a[0], c[0] * st.a[1]] : [0, 0]; });
      LA.arrow(board, O, P1x, C.blue, { dash: 2, strokeWidth: 5, strokeOpacity: 0.55 });
      LA.arrow(board, P1x, hidden(board, function () { return coords() ? st.x : [0, 0]; }), C.orange, { dash: 2, strokeWidth: 5, strokeOpacity: 0.55 });
      LA.arrow(board, O, A, C.blue); LA.arrow(board, O, Bb, C.orange); LA.arrow(board, O, X, C.purple);
      label(board, function () { return st.a; }, 'b₁', C.blue, 0.35, -0.4); label(board, function () { return st.b; }, 'b₂', C.orange, -0.45, 0.35);
      label(board, function () { return st.x; }, 'x', C.purple, 0.4, 0.3);
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
