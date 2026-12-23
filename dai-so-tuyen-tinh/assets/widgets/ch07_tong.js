/* ch07_tong.js — Tổng (A + B)x và bội (cA)x của biến đổi tuyến tính. */
(function () {
  'use strict';
  GeoWidget.register('ch07_tong', function (ui, el) {
    var H = window.CH07, st = { A: [[1, 1], [0, 1]], B: [[0, -1], [1, 0]], x: [2, 1], c: 1.5, mode: 'sum' };
    var miA = LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = LA.num(M); B.build(draw); } });
    var miB = LA.matrixInput(ui, { label: 'Ma trận $B$', value: st.B, onChange: function (M) { st.B = LA.num(M); B.build(draw); } });
    ui.select({ label: 'Phép toán', value: st.mode, options: [['sum', 'Tổng A + B'], ['mul', 'Bội cA']], onChange: function (v) { st.mode = v; B.build(draw); } });
    var sc = ui.slider({ label: 'Số c', min: -2, max: 2, step: 0.25, value: st.c, decimals: 2, onInput: function (v) { st.c = v; if (B) { B.board.update(); refresh(); } } });
    var g = ui.group('Vectơ x'), inx = [0, 1].map(function (i) { return ui.number({ label: 'Thành phần ' + (i + 1), value: st.x[i], min: -5, max: 5, step: 0.5, onChange: function (v) { st.x[i] = v; B.build(draw); } }, g); });
    var out = ui.readout([['a', 'Ax (xanh dương)'], ['b', 'Bx (cam)'], ['r', 'Kết quả (xanh lá)'], ['m', 'Ma trận kết quả (theo dòng)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6, 7, -6], axis: true, grid: true, aria: 'Các vectơ Ax, Bx và tổng hoặc bội của chúng' });
    var P = LA.panel(ui), shown = '';
    function R() { return st.A.map(function (r, i) { return r.map(function (a, j) { return st.mode === 'sum' ? a + st.B[i][j] : st.c * a; }); }); }
    function a() { return H.mv(st.A, st.x); }
    function b() { return H.mv(st.B, st.x); }
    function res() { return H.mv(R(), st.x); }
    function refresh() {
      H.sync(inx[0], st.x[0]); H.sync(inx[1], st.x[1]);
      var sum = st.mode === 'sum';
      out('a', H.pair(a())); out('b', sum ? H.pair(b()) : 'không dùng'); out('r', H.pair(res())); out('m', H.row(R()));
      var s = sum
        ? '$$(A+B)\\vec x = ' + H.tm(R()) + H.tv(st.x) + ' = {\\color{#3b82f6}' + H.tv(a()) + '} + {\\color{#e8590c}' + H.tv(b()) + '} = {\\color{#1a9e4b}' + H.tv(res()) + '}$$'
        : '$$(' + H.tn(st.c) + 'A)\\vec x = ' + H.tm(R()) + H.tv(st.x) + ' = ' + H.tn(st.c) + '\\,{\\color{#3b82f6}' + H.tv(a()) + '} = {\\color{#1a9e4b}' + H.tv(res()) + '}$$';
      if (s !== shown) { shown = s; P(s); }
    }
    function draw(board, C) {
      H.vec(board, a, C.blue); H.label(board, a, 'Ax', C.blue);
      if (st.mode === 'sum') {
        H.vec(board, b, C.orange, { strokeOpacity: 0.45, dash: 2 });
        H.vec(board, res, C.orange, {}, a);
        H.label(board, b, 'Bx', C.orange);
      }
      H.vec(board, res, C.green, { strokeWidth: st.mode === 'sum' ? 3 : 2 }); H.label(board, res, st.mode === 'sum' ? '(A+B)x' : '(cA)x', C.green);
      H.vec(board, function () { return st.x; }, C.purple);
      H.drag(board, st, 'x', C.purple, 'x', refresh);
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
