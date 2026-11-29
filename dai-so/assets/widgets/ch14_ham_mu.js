(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch14_ham_mu', function (ui, el) {
    var st = { a: 2, b: 1.5, x: 2 };
    var sa = ui.slider({ label: 'Giá trị ban đầu a', min: -5, max: 5, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; B.build(draw); } });
    var sb = ui.slider({ label: 'Cơ số (tỉ số chung) b', min: 0.1, max: 3, step: 0.05, value: st.b, decimals: 2, onInput: function (v) { st.b = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Điểm P: x', min: -3, max: 5, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = 2; st.b = 1.5; st.x = 2; sa.set(2); sb.set(1.5); sx.set(2); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ct', 'Công thức'], ['kind', 'Loại'], ['y0', 'Giá trị tại x = 0'], ['yp', 'Giá trị tại P'], ['tab', 'x = 0,1,2,3,4'], ['rat', 'Tỉ số hai giá trị liên tiếp'], ['asy', 'Đường tiệm cận ngang']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4, 12, 6, -6], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số mũ y = a·b^x' });
    function refresh() {
      var a = st.a, b = st.b;
      out('ct', 'y = ' + f(a, 1) + ' · ' + f(b) + '^x');
      out('kind', a === 0 ? 'hàm hằng 0' : (b > 1 ? (a > 0 ? 'tăng trưởng mũ' : 'giảm dần xuống −∞ (a âm)') : b < 1 ? (a > 0 ? 'suy giảm mũ' : 'tăng dần về 0 (a âm)') : 'hàm hằng (b = 1)'));
      out('y0', f(a, 2)); out('yp', f(a * Math.pow(b, st.x), 3));
      out('tab', [0, 1, 2, 3, 4].map(function (x) { return f(a * Math.pow(b, x), 2); }).join(' ; '));
      out('rat', f(b, 2) + ' (mỗi lần x tăng 1, y nhân với ' + f(b, 2) + ')'); out('asy', 'y = 0');
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return st.a * Math.pow(st.b, x); }, -4, 6], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      var P = board.create('point', [function () { return st.x; }, function () { return st.a * Math.pow(st.b, st.x); }], { name: '', size: 5, color: C.orange, fixed: true });
      board.create('text', [function () { return st.x + 0.2; }, function () { return st.a * Math.pow(st.b, st.x) + 0.8; }, function () { return 'P(' + f(st.x, 1) + '; ' + f(st.a * Math.pow(st.b, st.x), 2) + ')'; }], { color: C.orange, fixed: true });
      board.create('point', [0, function () { return st.a; }], { name: '', size: 4, color: C.green, fixed: true });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
