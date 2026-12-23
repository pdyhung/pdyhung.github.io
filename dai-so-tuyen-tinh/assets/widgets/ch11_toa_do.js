/* ch11_toa_do.js — Một điểm, hai bộ tọa độ: lưới vuông và lưới nghiêng theo cơ sở {b₁, b₂}. Kéo x, b₁, b₂ hoặc gõ số. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var snap = function (x) { return Math.round(x * 2) / 2; };
  function pair(x, y) { return '(' + f(x) + '; ' + f(y) + ')'; }

  GeoWidget.register('ch11_toa_do', function (ui, el) {
    var init = { b1x: 2, b1y: 1, b2x: -1, b2y: 1, x: 4, y: 5, grid: true };
    var st = Object.assign({}, init), inp = {};
    function det() { return st.b1x * st.b2y - st.b2x * st.b1y; }
    function coord() { var d = det(); return d ? [(st.x * st.b2y - st.b2x * st.y) / d, (st.b1x * st.y - st.x * st.b1y) / d] : null; }
    var gx = ui.group('Vectơ x (tọa độ chuẩn)'), g1 = ui.group('Vectơ cơ sở b₁'), g2 = ui.group('Vectơ cơ sở b₂');
    function num(key, label, parent) { inp[key] = ui.number({ label: label, value: st[key], min: -8, max: 8, step: 0.5, onChange: function (v) { st[key] = v; B.build(draw); } }, parent); }
    num('x', 'x₁', gx); num('y', 'x₂', gx);
    num('b1x', 'thành phần 1', g1); num('b1y', 'thành phần 2', g1);
    num('b2x', 'thành phần 1', g2); num('b2y', 'thành phần 2', g2);
    ui.checkbox('Hiện lưới của cơ sở B', st.grid, function (v) { st.grid = v; B.build(draw); });
    ui.button(ui.row(), '↺ Đặt lại', function () { Object.assign(st, init, { grid: st.grid }); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['s', 'Tọa độ chuẩn của x'], ['c', 'Tọa độ theo B: [x]_B'], ['r', 'Kiểm tra c₁b₁ + c₂b₂'], ['n', '{b₁, b₂} có là cơ sở?']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -5], axis: true, grid: true, aria: 'Lưới tọa độ theo cơ sở b1, b2 và điểm x' });

    function refresh() {
      Object.keys(inp).forEach(function (k) { if (document.activeElement !== inp[k]) { inp[k].value = st[k]; inp[k].classList.remove('invalid'); } });
      var c = coord();
      out('s', pair(st.x, st.y));
      out('c', c ? pair(c[0], c[1]) : 'không xác định');
      out('r', c ? pair(c[0] * st.b1x + c[1] * st.b2x, c[0] * st.b1y + c[1] * st.b2y) : '—');
      out('n', c ? 'Có (hai vectơ không cùng phương)' : 'Không (hai vectơ cùng phương)');
    }
    function draw(board, C) {
      function hid(fx, fy) { return board.create('point', [fx, fy], { visible: false, withLabel: false }); }
      if (st.grid) LA.grid2(board, function () { return [[st.b1x, st.b2x], [st.b1y, st.b2y]]; }, C.purple, { n: 12 });
      var O = hid(0, 0);
      var P1 = board.create('point', [st.b1x, st.b1y], { name: 'b₁', size: 4, color: C.blue, label: { offset: [8, -10] } });
      var P2 = board.create('point', [st.b2x, st.b2y], { name: 'b₂', size: 4, color: C.orange, label: { offset: [-20, 10] } });
      var X = board.create('point', [st.x, st.y], { name: 'x', size: 6, color: C.green, label: { offset: [10, 10] } });
      LA.arrow(board, O, P1, C.blue); LA.arrow(board, O, P2, C.orange);
      function mx() { var c = coord(); return c ? c[0] * st.b1x : 0; }
      function my() { var c = coord(); return c ? c[0] * st.b1y : 0; }
      var M = hid(mx, my);
      var vis = function () { return !!coord(); };
      LA.arrow(board, O, M, C.blue, { dash: 2, strokeWidth: 4, visible: vis });
      LA.arrow(board, M, X, C.orange, { dash: 2, strokeWidth: 4, visible: vis });
      function moved(P, kx, ky) {
        P.on('drag', function () { st[kx] = snap(P.X()); st[ky] = snap(P.Y()); P.setPosition(JXG.COORDS_BY_USER, [st[kx], st[ky]]); board.update(); refresh(); });
      }
      moved(P1, 'b1x', 'b1y'); moved(P2, 'b2x', 'b2y'); moved(X, 'x', 'y');
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
