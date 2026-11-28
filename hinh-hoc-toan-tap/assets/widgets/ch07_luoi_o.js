(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var f3 = function (x) { return GeoWidget.fmt(x, 3); };
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var T = function (board, C, x, y, s, ax) { return board.create('text', [x, y, s], { anchorX: ax || 'middle', anchorY: 'middle', fontSize: 14, color: C.text, fixed: true, highlight: false }); };

  GeoWidget.register('ch07_luoi_o', function (ui, el) {
    var D = { a: 6, b: 4 };
    var st = { a: D.a, b: D.b }, P = null;
    var sa = ui.slider({ label: 'Chiều dài a (số ô)', min: 1, max: 12, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; sync(); } });
    var sb = ui.slider({ label: 'Chiều rộng b (số ô)', min: 1, max: 8, step: 1, value: st.b, decimals: 0, onInput: function (v) { st.b = v; sync(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; sa.set(st.a); sb.set(st.b); sync(); }, 'btn secondary');
    var out = ui.readout([['rows', 'Số hàng × số ô mỗi hàng'], ['cnt', 'Số ô vuông đơn vị'], ['S', 'Diện tích S = a · b'], ['P', 'Chu vi 2(a + b)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 9.5, 13.5, -1.5], axis: false, grid: true, aria: 'Hình chữ nhật trên lưới ô vuông đơn vị' });
    function refresh() {
      out('rows', st.b + ' × ' + st.a);
      out('cnt', String(st.a * st.b) + ' ô');
      out('S', st.a + ' · ' + st.b + ' = ' + (st.a * st.b) + ' (đơn vị diện tích)');
      out('P', String(2 * (st.a + st.b)) + ' (đơn vị dài)');
      if (B && B.board) B.board.update();
    }
    function sync() { if (P) P.moveTo([st.a, st.b]); refresh(); }
    function draw(board, C) {
      board.create('polygon', [[0, 0], [function () { return st.a; }, 0], [function () { return st.a; }, function () { return st.b; }], [0, function () { return st.b; }]], { fillColor: C.fillBlue, fillOpacity: 0.85, borders: { strokeColor: C.blue, strokeWidth: 3 }, vertices: { visible: false }, highlight: false, fixed: true });
      P = board.create('point', [st.a, st.b], { name: '', size: 6, color: C.orange, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
      P.on('drag', function () {
        st.a = cl(Math.round(P.X()), 1, 12); st.b = cl(Math.round(P.Y()), 1, 8);
        P.moveTo([st.a, st.b]); sa.set(st.a); sb.set(st.b); refresh();
      });
      T(board, C, function () { return st.a / 2; }, -0.7, function () { return 'a = ' + st.a; });
      T(board, C, -0.6, function () { return st.b / 2; }, function () { return 'b = ' + st.b; });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
