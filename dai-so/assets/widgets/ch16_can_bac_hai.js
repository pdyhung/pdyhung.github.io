(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var sgn = function (v) { return (v < 0 ? '− ' : '+ ') + f(Math.abs(v)); };
  GeoWidget.register('ch16_can_bac_hai', function (ui, el) {
    var st = { a: 3, b: 5 };
    var sa = ui.slider({ label: 'a (trong √(x + a))', min: -6, max: 6, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; B.build(draw); } });
    var sb = ui.slider({ label: 'b (vế phải)', min: -3, max: 5, step: 0.5, value: st.b, decimals: 1, onInput: function (v) { st.b = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = 3; st.b = 5; sa.set(3); sb.set(5); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['pt', 'Phương trình'], ['dk', 'Điều kiện'], ['sq', 'Bình phương hai vế'], ['x', 'Giá trị x tìm được'], ['th', 'Thử lại'], ['kl', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 32, -3], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị y = căn(x + a) và đường y = b' });
    function info() {
      var a = st.a, b = st.b, x = b * b - a, ok = b >= 0;
      return { x: x, ok: ok };
    }
    function refresh() {
      var a = st.a, b = st.b, r = info();
      out('pt', '√(x ' + sgn(a) + ') = ' + f(b));
      out('dk', 'x ≥ ' + f(-a));
      if (!r.ok) {
        out('sq', 'Không bình phương: vế trái ≥ 0 mà vế phải = ' + f(b) + ' < 0');
        out('x', '—'); out('th', '—'); out('kl', 'Vô nghiệm (hai đồ thị không cắt nhau)');
      } else {
        out('sq', 'x ' + sgn(a) + ' = ' + f(b * b));
        out('x', 'x = ' + f(r.x));
        out('th', '√(' + f(r.x) + ' ' + sgn(a) + ') = √' + f(b * b) + ' = ' + f(Math.sqrt(r.x + a)) + ' = b ✓');
        out('kl', 'Có đúng một nghiệm x = ' + f(r.x));
      }
    }
    function draw(board, C) {
      var a = st.a, b = st.b, r = info();
      board.create('functiongraph', [function (x) { return Math.sqrt(x + a); }, -a, 40], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, b], [1, b]], { strokeColor: C.orange, strokeWidth: 2.5, straightFirst: true, straightLast: true, fixed: true, highlight: false });
      if (r.ok && r.x >= -a) {
        board.create('point', [r.x, b], { name: '', size: 5, color: C.green, fixed: true });
        board.create('text', [r.x + 0.6, b + 0.5, 'x = ' + f(r.x)], { color: C.green, fixed: true });
      }
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
