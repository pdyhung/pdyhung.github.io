/* ch07_nghich_dao.js — Cho đầu ra y, tìm mọi đầu vào x với Ax = y. Khả nghịch: đúng một x. */
(function () {
  'use strict';
  GeoWidget.register('ch07_nghich_dao', function (ui, el) {
    var H = window.CH07, st = { A: [[2, 1], [1, 1]], y: [3, 2] };
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = LA.num(M); B.build(draw); } });
    var g = ui.group('Đầu ra y'), iny = [0, 1].map(function (i) { return ui.number({ label: 'Thành phần ' + (i + 1), value: st.y[i], min: -6, max: 6, step: 0.5, onChange: function (v) { st.y[i] = v; B.build(draw); } }, g); });
    var row = ui.row('Mẫu');
    [['Khả nghịch', [[2, 1], [1, 1]]], ['Quay 90°', [[0, -1], [1, 0]]], ['Ép xuống đường thẳng', [[1, 2], [0.5, 1]]]].forEach(function (s) {
      ui.button(row, s[0], function () { st.A = s[1].map(function (r) { return r.slice(); }); mi.set(st.A); B.build(draw); }, 'chip');
    });
    var out = ui.readout([['t', 'Số đầu vào x thỏa Ax = y'], ['x', 'Đầu vào x'], ['k', 'A khả nghịch?']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6, 7, -6], axis: true, grid: true, aria: 'Đầu ra y và các đầu vào x có ảnh là y' });
    var P = LA.panel(ui);
    function draw(board, C) {
      function refresh() {
        H.sync(iny[0], st.y[0]); H.sync(iny[1], st.y[1]);
        var s = LA.solve(st.A, st.y), inv = LA.inv(st.A);
        out('k', inv ? 'có' : 'không');
        var head = 'Giải $A\\vec x = \\vec y$: ';
        if (s.type === 'unique') {
          var x = LA.num(s.x);
          out('t', 'đúng 1'); out('x', H.pair(x));
          P('$$\\vec x = A^{-1}\\vec y = ' + LA.texM(inv) + H.tv(st.y) + ' = ' + LA.texV(s.x) + '$$');
        } else if (s.type === 'infinite') {
          var full = s.basis.length === 2;
          out('t', 'vô số'); out('x', full ? 'mọi vectơ của mặt phẳng' : H.pair(LA.num(s.x)) + ' + t·' + H.pair(LA.num(s.basis[0])));
          P('$$\\vec x = ' + LA.texV(s.x) + s.basis.map(function (v, i) { return ' + ' + (i ? 's' : 't') + LA.texV(v); }).join('') + '$$');
        } else {
          out('t', 'không có'); out('x', 'không tồn tại');
          P('<p>$\\vec y$ nằm ngoài ảnh của $A$: không đầu vào nào cho ra $\\vec y$.</p>');
        }
      }
      var sol = LA.solve(st.A, st.y), M = st.A;
      var big = Math.max.apply(null, st.y.concat(sol.x ? LA.num(sol.x) : []).map(Math.abs));
      var half = Math.max(6, big * 1.3 + 1);
      board.setBoundingBox([-half, half, half, -half], true);
      /* ảnh của A khi A không khả nghịch */
      if (!LA.inv(M)) {
        var col = M[0][0] || M[1][0] ? [M[0][0], M[1][0]] : [M[0][1], M[1][1]];
        if (col[0] || col[1]) board.create('line', [[0, 0], col], { strokeColor: C.muted, highlightStrokeColor: C.muted, strokeWidth: 6, strokeOpacity: 0.3, fixed: true });
      }
      if (sol.type === 'infinite' && sol.basis.length === 1) {
        var p = LA.num(sol.x), n = LA.num(sol.basis[0]);
        board.create('line', [p, [p[0] + n[0], p[1] + n[1]]], { strokeColor: C.purple, highlightStrokeColor: C.purple, strokeWidth: 3, fixed: true });
        H.label(board, function () { return p; }, 'các x', C.purple);
      }
      if (sol.type !== 'none') {
        var x = LA.num(sol.x);
        H.vec(board, function () { return x; }, C.purple); if (sol.type === 'unique') H.label(board, function () { return x; }, 'x', C.purple);
      }
      H.vec(board, function () { return st.y; }, C.green);
      var Y = H.drag(board, st, 'y', C.green, 'y', function () {});
      Y.on('up', function () { B.build(draw); });
      Y.on('drag', function () { refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    el.__debug = function () { return st; };
  });
})();
