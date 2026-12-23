/* ch06_ma_tran.js — Kéo ảnh của e1, e2 (hai cột của A): lưới và hình chữ F biến đổi theo. */
(function () {
  'use strict';
  GeoWidget.register('ch06_ma_tran', function (ui, el) {
    var H = window.CH06, st = { c1: [1, 0], c2: [1, 1], x: [2, 1] }, inx = [], mi = null;
    function M() { return [[st.c1[0], st.c2[0]], [st.c1[1], st.c2[1]]]; }
    function setM(A) { var N = LA.num(A); st.c1 = [N[0][0], N[1][0]]; st.c2 = [N[0][1], N[1][1]]; B.build(draw); }
    mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: M(), onChange: setM });
    var g = ui.group('Vectơ x');
    [0, 1].forEach(function (i) { inx.push(ui.number({ label: 'Thành phần ' + (i + 1), value: st.x[i], min: -5, max: 5, step: 0.5, onChange: function (v) { st.x[i] = v; B.build(draw); } }, g)); });
    var row = ui.row('Mẫu');
    [['Giữ nguyên', [[1, 0], [0, 1]]], ['Trượt', [[1, 1], [0, 1]]], ['Quay 90°', [[0, -1], [1, 0]]], ['Ép dẹt', [[1, 2], [0.5, 1]]]].forEach(function (s) {
      ui.button(row, s[0], function () { mi.set(s[1]); setM(s[1]); }, 'chip');
    });
    var out = ui.readout([['e1', 'T(e₁) = cột 1'], ['e2', 'T(e₂) = cột 2'], ['t', 'T(x) = Ax']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6, 7, -6], axis: true, grid: true, aria: 'Ảnh của lưới, chữ F và vectơ x qua ma trận A' });
    var P = LA.panel(ui);
    function T(p) { return H.mv(M(), p); }
    var shown = '';
    function refresh() {
      H.sync(inx[0], st.x[0]); H.sync(inx[1], st.x[1]);
      var y = T(st.x);
      out('e1', H.pair(st.c1)); out('e2', H.pair(st.c2)); out('t', H.pair(y));
      var s = '$$A\\vec x = ' + H.tm(M()) + H.tv(st.x) + ' = ' + H.tn(st.x[0]) + '\\,{\\color{#3b82f6}' + H.tv(st.c1) + '} + (' + H.tn(st.x[1]) + ')\\,{\\color{#e8590c}' + H.tv(st.c2) + '} = ' + H.tv(y) + '$$';
      if (s !== shown) { shown = s; P(s); }
    }
    function after() { mi.set(M()); refresh(); }
    function draw(board, C) {
      LA.grid2(board, M, C.green, { n: 5 });
      H.poly(board, H.F, function (p) { return p; }, C.muted, { fillOpacity: 0.08 });
      H.poly(board, H.F, T, C.green);
      var x = function () { return T(st.x); };
      H.vec(board, x, C.purple); H.label(board, x, 'T(x)', C.purple);
      H.vec(board, function () { return st.c1; }, C.blue); H.vec(board, function () { return st.c2; }, C.orange);
      H.drag(board, st, 'c1', C.blue, 'T(e₁)', after); H.drag(board, st, 'c2', C.orange, 'T(e₂)', after);
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
