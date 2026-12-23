/* ch05_tich_mv.js — Ax là tổ hợp các cột của A: đi x1·a1 rồi x2·a2. */
(function () {
  'use strict';
  GeoWidget.register('ch05_tich_mv', function (ui, el) {
    var st = { A: [[2, -1], [1, 2]], x: [2, 1] }, B = null;
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$ (cột 1 xanh, cột 2 cam)', value: st.A, onChange: function (M) { st.A = LA.num(M); redraw(); } });
    var sl = [0, 1].map(function (i) {
      return ui.slider({ label: 'x' + (i + 1), min: -3, max: 3, step: 0.5, value: st.x[i], decimals: 1, onInput: function (v) { st.x[i] = v; redraw(); } });
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st.A = [[2, -1], [1, 2]]; st.x = [2, 1]; mi.set(st.A); sl[0].set(2); sl[1].set(1); redraw(); }, 'btn secondary');
    var out = ui.readout([['x', 'Vectơ x'], ['y', 'Tích Ax']]);
    B = GeoWidget.board2d(ui, { bbox: [-7, 8, 7, -4], axis: true, grid: true, aria: 'Hai cột của A và tổ hợp x1 a1 + x2 a2' });
    var P = LA.panel(ui);
    function res() { return LA.num(LA.mv(st.A, st.x)); }
    function info() {
      var y = res(), A = st.A, x = st.x, t = function (v) { var s = LA.texN(v); return v < 0 ? '(' + s + ')' : s; };
      var f = function (v) { return GeoWidget.fmt(v, 2); };
      out('x', '(' + f(x[0]) + '; ' + f(x[1]) + ')'); out('y', '(' + f(y[0]) + '; ' + f(y[1]) + ')');
      P('<b>Nhìn theo cột</b> $$A\\vec x = ' + t(x[0]) + LA.texV([A[0][0], A[1][0]]) + ' + ' + t(x[1]) + LA.texV([A[0][1], A[1][1]]) + ' = ' + LA.texV(y) + '$$' +
        '<b>Nhìn theo dòng</b> $$A\\vec x = \\begin{bmatrix}' + A.map(function (r) { return t(r[0]) + '\\cdot' + t(x[0]) + ' + ' + t(r[1]) + '\\cdot' + t(x[1]); }).join('\\\\') + '\\end{bmatrix} = ' + LA.texV(y) + '$$');
    }
    function draw(board, C) {
      var A = st.A, x = st.x, a1 = [A[0][0], A[1][0]], a2 = [A[0][1], A[1][1]];
      var p = [x[0] * a1[0], x[0] * a1[1]], y = res();
      var nz = function (v) { return Math.abs(v[0]) + Math.abs(v[1]) > 1e-9; };
      if (nz(a1)) LA.arrow(board, [0, 0], a1, C.blue, { strokeWidth: 2, strokeOpacity: 0.45, dash: 2 });
      if (nz(a2)) LA.arrow(board, [0, 0], a2, C.orange, { strokeWidth: 2, strokeOpacity: 0.45, dash: 2 });
      if (nz(p)) LA.arrow(board, [0, 0], p, C.blue);
      if (Math.abs(y[0] - p[0]) + Math.abs(y[1] - p[1]) > 1e-9) LA.arrow(board, p, y, C.orange);
      if (nz(y)) LA.arrow(board, [0, 0], y, C.green, { strokeWidth: 4 });
      board.create('point', y, { name: 'Ax', size: 3, color: C.green, fixed: true, label: { strokeColor: C.green, offset: [8, 10] } });
    }
    function redraw() { info(); if (B) B.build(draw); }
    redraw();
    el.__debug = function () { return st; };
  });
})();
