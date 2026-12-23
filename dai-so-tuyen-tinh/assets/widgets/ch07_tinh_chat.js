/* ch07_tinh_chat.js — Thử các tính chất của phép nhân ma trận: ảnh chữ F qua vế trái (tô xanh) và vế phải (nét đứt cam). */
(function () {
  'use strict';
  GeoWidget.register('ch07_tinh_chat', function (ui, el) {
    var H = window.CH07, st = { p: 'gh', A: [[1, 1], [0, 1]], B: [[0, -1], [1, 0]], C: [[1, 0], [0, -1]] };
    function mm(X, Y) { return LA.num(LA.mm(X, Y)); }
    function add(X, Y) { return LA.num(LA.madd(X, Y)); }
    var I = [[1, 0], [0, 1]];
    var PR = {
      gh: ['AB', 'BA', function () { return [mm(st.A, st.B), mm(st.B, st.A)]; }],
      kh: ['(AB)C', 'A(BC)', function () { return [mm(mm(st.A, st.B), st.C), mm(st.A, mm(st.B, st.C))]; }],
      pt: ['A(B+C)', 'AB+AC', function () { return [mm(st.A, add(st.B, st.C)), add(mm(st.A, st.B), mm(st.A, st.C))]; }],
      pp: ['(B+C)A', 'BA+CA', function () { return [mm(add(st.B, st.C), st.A), add(mm(st.B, st.A), mm(st.C, st.A))]; }],
      dv: ['AI', 'A', function () { return [mm(st.A, I), st.A]; }]
    };
    ui.select({ label: 'So sánh', value: st.p, options: [['gh', 'Giao hoán: AB và BA'], ['kh', 'Kết hợp: (AB)C và A(BC)'], ['pt', 'Phân phối trái: A(B+C) và AB+AC'], ['pp', 'Phân phối phải: (B+C)A và BA+CA'], ['dv', 'Đơn vị: AI và A']], onChange: function (v) { st.p = v; B.build(draw); } });
    ['A', 'B', 'C'].forEach(function (k) { LA.matrixInput(ui, { label: 'Ma trận $' + k + '$', value: st[k], onChange: function (M) { st[k] = LA.num(M); B.build(draw); } }); });
    var out = ui.readout([['l', 'Vế trái (theo dòng)'], ['r', 'Vế phải (theo dòng)'], ['e', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6, 7, -6], axis: true, grid: true, aria: 'Ảnh chữ F qua vế trái và vế phải' });
    var P = LA.panel(ui);
    function draw(board, C) {
      var q = PR[st.p], v = q[2](), L = v[0], R = v[1], eq = H.same(L, R);
      H.poly(board, H.F, function (p) { return p; }, C.muted, { fillOpacity: 0.08 });
      H.poly(board, H.F, function (p) { return H.mv(L, p); }, C.green, { fillOpacity: 0.3 });
      H.poly(board, H.F, function (p) { return H.mv(R, p); }, C.orange, { fillOpacity: 0, borders: { strokeColor: C.orange, highlightStrokeColor: C.orange, strokeWidth: 3, dash: 2, fixed: true } });
      out('l', q[0] + ' = ' + H.row(L)); out('r', q[1] + ' = ' + H.row(R));
      out('e', eq ? 'bằng nhau (hai hình trùng khít)' : 'khác nhau');
      P('$$' + q[0] + ' = ' + H.tm(L) + (eq ? ' = ' : ' \\ne ') + H.tm(R) + ' = ' + q[1] + '$$');
    }
    if (B) B.build(draw);
    el.__debug = function () { return st; };
  });
})();
