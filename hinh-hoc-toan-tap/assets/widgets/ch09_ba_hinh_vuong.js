(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  GeoWidget.register('ch09_ba_hinh_vuong', function (ui, el) {
    var D = { a: 3, b: 4 };
    var st = { a: D.a, b: D.b };
    var sa = ui.slider({ label: 'Cạnh góc vuông a (BC)', min: 1, max: 7, step: 0.1, value: st.a, decimals: 1, onInput: function (v) { st.a = v; refresh(); } });
    var sb = ui.slider({ label: 'Cạnh góc vuông b (CA)', min: 1, max: 7, step: 0.1, value: st.b, decimals: 1, onInput: function (v) { st.b = v; refresh(); } });
    var row = ui.row();
    ui.button(row, 'Bộ ba 3-4-5', function () { setAB(3, 4); }, 'chip');
    ui.button(row, 'Vuông cân a = b', function () { setAB(5, 5); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { setAB(D.a, D.b); }, 'btn secondary');
    var out = ui.readout([['a2', 'Hình vuông cạnh a: a²'], ['b2', 'Hình vuông cạnh b: b²'], ['c2', 'Hình vuông cạnh c: c²'], ['sum', 'a² + b²'], ['c', 'Cạnh huyền c = AB'], ['chk', 'So sánh']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 15, 15, -8], axis: false, grid: false, aria: 'Tam giác vuông ABC và ba hình vuông dựng trên ba cạnh' });
    var pB, pA;
    function setAB(a, b) { st.a = a; st.b = b; sa.set(a); sb.set(b); refresh(); }
    function refresh() {
      var a = st.a, b = st.b, c = Math.hypot(a, b);
      out('a2', f(a * a)); out('b2', f(b * b)); out('c2', f(c * c)); out('sum', f(a * a + b * b));
      out('c', f(c));
      out('chk', 'c² = ' + f(c * c) + ' và a² + b² = ' + f(a * a + b * b));
      if (pB) { pB.moveTo([a, 0]); pA.moveTo([0, b]); }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var X = function (fn) { return function () { return fn(); }; };
      var a = function () { return st.a; }, b = function () { return st.b; };
      var poly = function (pts, col, fill) {
        board.create('polygon', pts, { vertices: { visible: false }, borders: { strokeColor: col, strokeWidth: 2 }, fillColor: fill, highlight: false, hasInnerPoints: false });
      };
      poly([[0, 0], [a, 0], [a, function () { return -st.a; }], [0, function () { return -st.a; }]], C.blue, C.fillBlue);
      poly([[0, 0], [0, b], [function () { return -st.b; }, b], [function () { return -st.b; }, 0]], C.orange, C.fillOrange);
      poly([[0, b], [a, 0], [function () { return st.a + st.b; }, a], [b, function () { return st.a + st.b; }]], C.green, C.fillGreen);
      board.create('polygon', [[0, 0], [a, 0], [0, b]], { vertices: { visible: false }, borders: { strokeColor: C.text, strokeWidth: 3 }, fillColor: C.fillPurple, highlight: false, hasInnerPoints: false });
      var txt = function (x, y, s) { board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: 14, color: C.text, fixed: true, cssStyle: 'font-weight:600' }); };
      txt(function () { return st.a / 2; }, function () { return -st.a / 2; }, function () { return 'a² = ' + f(st.a * st.a); });
      txt(function () { return -st.b / 2; }, function () { return st.b / 2; }, function () { return 'b² = ' + f(st.b * st.b); });
      txt(function () { return (st.a + st.b) / 2 + st.b / 2; }, function () { return (st.a + st.b) / 2 + st.a / 2 + 0; }, function () { var c = Math.hypot(st.a, st.b); return 'c² = ' + f(c * c); });
      board.create('point', [0, 0], { name: 'C', size: 3, color: C.text, fixed: true, label: { offset: [-14, -14] } });
      pB = board.create('point', [st.a, 0], { name: 'B', size: 5, color: C.blue, label: { offset: [6, 10] } });
      pA = board.create('point', [0, st.b], { name: 'A', size: 5, color: C.orange, label: { offset: [8, 6] } });
      pB.on('drag', function () { st.a = Math.min(7, Math.max(1, r1(pB.X()))); sa.set(st.a); refresh(); });
      pA.on('drag', function () { st.b = Math.min(7, Math.max(1, r1(pA.Y()))); sb.set(st.b); refresh(); });
      pB.setAttribute({ fixed: false }); pA.setAttribute({ fixed: false });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
