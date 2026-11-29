(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch14_mu_tuyen_tinh', function (ui, el) {
    var st = { p: 10, q: 5, a: 1, b: 1.5 };
    var g = ui.group('Tuyến tính L(x) = p + q·x');
    ui.number({ label: 'p =', value: st.p, min: 0, max: 50, step: 1, onChange: function (v) { st.p = v; B.build(draw); } }, g);
    ui.number({ label: 'q =', value: st.q, min: 0, max: 20, step: 0.5, onChange: function (v) { st.q = v; B.build(draw); } }, g);
    var g2 = ui.group('Hàm mũ E(x) = a·b^x');
    ui.number({ label: 'a =', value: st.a, min: 0.1, max: 20, step: 0.5, onChange: function (v) { st.a = v > 0 ? v : 1; B.build(draw); } }, g2);
    ui.number({ label: 'b =', value: st.b, min: 1, max: 3, step: 0.05, onChange: function (v) { st.b = v >= 1 ? v : 1; B.build(draw); } }, g2);
    var out = ui.readout([['L', 'Tuyến tính'], ['E', 'Hàm mũ'], ['x', 'E vượt L lần đầu tại x nguyên'], ['tab', 'Bảng x → L ; E'], ['d', 'Thêm sau mỗi 1 đơn vị x']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 90, 16, -10], axis: true, grid: true, keepAspect: false, aria: 'So sánh đồ thị tuyến tính và hàm mũ' });
    function L(x) { return st.p + st.q * x; } function E(x) { return st.a * Math.pow(st.b, x); }
    function refresh() {
      out('L', 'L(x) = ' + f(st.p, 1) + ' + ' + f(st.q, 1) + 'x (cộng thêm ' + f(st.q, 1) + ' mỗi bước)');
      out('E', 'E(x) = ' + f(st.a, 1) + ' · ' + f(st.b) + '^x (nhân ' + f(st.b) + ' mỗi bước)');
      var x = -1; for (var i = 0; i <= 60; i++) { if (E(i) > L(i)) { x = i; break; } }
      var fx = -1; for (var j = 1; j <= 60; j++) { if (E(j) > L(j) && E(j - 1) <= L(j - 1)) { fx = j; break; } }
      out('x', x < 0 ? 'không trong 0…60 bước' : (E(0) > L(0) ? 'ngay từ x = 0' : 'x = ' + fx));
      out('tab', [0, 2, 4, 6, 8, 10].map(function (t) { return t + ': ' + f(L(t), 1) + ' ; ' + f(E(t), 1); }).join(' | '));
      out('d', 'L: +' + f(st.q, 1) + ' cố định; E từ x = 10 sang 11: +' + f(E(11) - E(10), 2));
    }
    function draw(board, C) {
      board.create('functiongraph', [L, -1, 16], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [E, -1, 16], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      board.create('text', [8.5, 80, 'Xanh: tuyến tính · Cam: mũ'], { color: C.text, fixed: true });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
