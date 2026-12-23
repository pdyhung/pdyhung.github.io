/* ch06_anh_hat_nhan.js — Ảnh của tam giác, ảnh im(T), hạt nhân ker(T) và tạo ảnh của một vectơ w. */
(function () {
  'use strict';
  GeoWidget.register('ch06_anh_hat_nhan', function (ui, el) {
    var H = window.CH06, st = { A: [[1, -1], [-2, 2]], w: [2, -4] }, inw = [], mi;
    var TRI = [[0, 0], [3, 1], [1, 3]];
    mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (A) { st.A = LA.num(A); B.build(draw); } });
    var g = ui.group('Vectơ đích w');
    [0, 1].forEach(function (i) { inw.push(ui.number({ label: 'Thành phần ' + (i + 1), value: st.w[i], min: -6, max: 6, step: 0.5, onChange: function (v) { st.w[i] = v; B.build(draw); } }, g)); });
    var row = ui.row('Mẫu');
    [['Ép xuống đường thẳng', [[1, -1], [-2, 2]]], ['Không ép', [[2, 1], [0, 1]]], ['Ma trận 0', [[0, 0], [0, 0]]]].forEach(function (s) {
      ui.button(row, s[0], function () { st.A = s[1].map(function (r) { return r.slice(); }); mi.set(st.A); B.build(draw); }, 'chip');
    });
    var out = ui.readout([['im', 'Ảnh im(T)'], ['ker', 'Hạt nhân ker(T)'], ['pre', 'Tạo ảnh của w']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 7, 8, -7], axis: true, grid: true, aria: 'Ảnh, hạt nhân và tạo ảnh của một phép biến đổi tuyến tính' });
    var P = LA.panel(ui);
    function T(p) { return H.mv(st.A, p); }
    function info() {
      var s = LA.solve(st.A, st.w), K = LA.nullBasis(st.A), C = LA.colBasis(st.A);
      return { s: s, K: K.map(LA.num), C: C.map(LA.num) };
    }
    function span(v) { return 'span{' + H.pair(v) + '}'; }
    function refresh() {
      var I = info();
      H.sync(inw[0], st.w[0]); H.sync(inw[1], st.w[1]);
      out('im', I.C.length === 2 ? 'cả mặt phẳng R²' : I.C.length === 1 ? 'đường thẳng ' + span(I.C[0]) : 'chỉ gồm vectơ 0');
      out('ker', I.K.length === 0 ? 'chỉ gồm vectơ 0' : I.K.length === 1 ? 'đường thẳng ' + span(I.K[0]) : 'cả mặt phẳng R²');
      var x = LA.num(I.s.x);
      var pre = I.s.type === 'none' ? 'tập rỗng (w không thuộc ảnh)' : I.s.type === 'unique' ? 'một vectơ: ' + H.pair(x) : I.K.length === 1 ? H.pair(x) + ' + t' + H.pair(I.K[0]) : 'cả mặt phẳng R²';
      out('pre', pre);
      P('$$A = ' + H.tm(st.A) + ', \\qquad \\vec w = ' + H.tv(st.w) + '$$');
    }
    function draw(board, C) {
      var I = info();
      function line(p, d, color, o) {
        board.create('line', [H.hid(board, p[0], p[1]), H.hid(board, p[0] + d[0], p[1] + d[1])], Object.assign({ strokeColor: color, highlightStrokeColor: color, strokeWidth: 3, fixed: true }, o || {}));
      }
      H.poly(board, TRI, function (p) { return p; }, C.blue);
      if (I.C.length === 1) line([0, 0], I.C[0], C.green, { strokeOpacity: 0.45, strokeWidth: 7 });
      H.poly(board, TRI, T, C.green, { fillOpacity: 0.3 });
      if (I.K.length === 1) { line([0, 0], I.K[0], C.red); }
      if (I.s.type === 'infinite' && I.K.length === 1) line(LA.num(I.s.x), I.K[0], C.purple, { dash: 2 });
      if (I.s.type === 'unique') board.create('point', LA.num(I.s.x), { name: 'tạo ảnh của w', size: 4, color: C.purple, fixed: true });
      H.vec(board, function () { return st.w; }, C.purple);
      H.drag(board, st, 'w', C.purple, 'w', function () { B.build(draw); });
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
