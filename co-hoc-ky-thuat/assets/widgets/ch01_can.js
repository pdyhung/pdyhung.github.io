/* ch01_can.js — Treo một vật vào lực kế ở Trái Đất, Mặt Trăng, Sao Hỏa, Sao Mộc: khối lượng giữ nguyên, trọng lượng đổi.
   Lò xo giãn và mũi tên W cùng tỉ lệ với trọng lượng. */
(function () {
  'use strict';
  var NOI = [['dat', 'Trái Đất', 9.81], ['trang', 'Mặt Trăng', 1.62], ['hoa', 'Sao Hỏa', 3.71], ['moc', 'Sao Mộc', 24.79]], K = 2.8 / 24790;   // đơn vị hình / N
  GeoWidget.register('ch01_can', function (ui, el) {
    var st = { m: 850, noi: 'dat' }, B, P;
    function noi() { return NOI.filter(function (q) { return q[0] === st.noi; })[0]; }
    function W() { return st.m * noi()[2]; }
    var sel = ui.select({ label: 'Nơi cân', value: st.noi, options: NOI.map(function (q) { return [q[0], q[1] + ' (g = ' + CO.s(q[2]) + ')']; }), onChange: function (v) { st.noi = v; upd(); } });
    var sm = ui.slider({ label: 'Khối lượng m', min: 0, max: 1000, step: 0.1, value: st.m, decimals: 1, unit: 'kg', onInput: function (v) { st.m = v; upd(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st.m = 850; st.noi = 'dat'; sm.set(850); sel.value = 'dat'; B && B.resetView(); upd(); }, 'btn secondary');
    var out = ui.readout([['m', 'Khối lượng'], ['s', 'Khối lượng (slug)'], ['n', 'Trọng lượng (N)'], ['k', 'Trọng lượng (kN)'], ['l', 'Trọng lượng (lb)']]);
    B = GeoWidget.board2d(ui, { bbox: [-6.4, 6.2, 6.4, -4], hint: 'Đổi nơi cân hoặc khối lượng ở bảng bên', aria: 'Vật treo dưới lực kế và biểu đồ trọng lượng ở bốn nơi' });
    P = CO.panel(ui);
    function upd() {
      out('m', CO.s(st.m, 1) + ' kg'); out('s', CO.s(st.m / 14.594, 2)); out('n', CO.s(W(), 1)); out('k', CO.s(W() / 1000, 3)); out('l', CO.s(W() / 4.448, 1));
      P('$$W = mg = ' + CO.n(st.m, 1) + '\\text{ kg} \\cdot ' + CO.n(noi()[2]) + '\\ \\text{m/s}^2 = ' + CO.n(W(), 1) + '\\text{ N} \\approx ' + CO.n(+(W() / 1000).toPrecision(3), 6) + '\\text{ kN}$$');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var x = -3.6, top = 5.4, y = function () { return top - 1.5 - K * W(); }, a = function () { return 0.5 + 1.3 * Math.cbrt(st.m / 1000); };   // y: đáy lò xo; a: cạnh vật
      CO.draw(board, [[[x - 1.4, top], [x + 1.4, top]]].concat([0, 1, 2, 3, 4, 5].map(function (i) { return [[x - 1.3 + 0.45 * i, top], [x - 1.1 + 0.45 * i, top + 0.25]]; })), { color: C.muted });
      CO.draw(board, function () { return CO.shape.spring([x, top], [x, y()], 0.28, 8); }, { color: C.text, width: 2 });
      CO.draw(board, function () { return CO.shape.rect([x, y() - a() / 2], a(), a()); }, { color: C.text, width: 2, fill: C.muted, opacity: 0.25 });
      CO.force(board, function () { return [x, y() - a() / 2]; }, function () { return [0, -W() - a() / 2 / K]; }, C.blue, { scale: K, label: 'W' });
      CO.text(board, function () { return [x + a() / 2 + 0.95, y() - a() / 2]; }, function () { return CO.s(st.m, 0) + ' kg'; }, C.text);
      NOI.forEach(function (q, i) {                                                                    // thanh so sánh
        var yy = 3.9 - 2 * i, w = function () { return 6.1 * st.m * q[2] / 24790; };
        CO.draw(board, function () { return CO.shape.rect([w() / 2, yy], w(), 0.6); }, { color: C.blue, fill: C.blue, opacity: 0.35, width: 1.5 });
        board.create('text', [0, yy + 0.65, function () { return (q[0] === st.noi ? '➤ ' : '') + q[1] + ': ' + CO.s(st.m * q[2] / 1000, 2) + ' kN'; }], { fixed: true, highlight: false, fontSize: 14, color: C.text });
      });
    }
    if (B) B.build(draw); upd();
    el.__debug = function () { return st; };
  });
})();
