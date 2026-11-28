(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x); };
  var N = ['A', 'B', 'C', 'D'];
  GeoWidget.register('ch06_da_giac', function (ui, el) {
    var D = [[-2, -1], [4, -1], [4, 3], [-2, 3]];
    var st = { v: D.map(function (a) { return a.slice(); }) };
    var P = [], inp = [];
    var g = ui.group('Nhập tọa độ các đỉnh (x; y)');
    N.forEach(function (n, i) {
      var a = ui.number({ label: n + ': x', value: st.v[i][0], min: -9, max: 9, step: 1, onChange: function (v) { st.v[i][0] = Math.max(-9, Math.min(9, v)); sync(); } }, g);
      var b = ui.number({ label: n + ': y', value: st.v[i][1], min: -7, max: 7, step: 1, onChange: function (v) { st.v[i][1] = Math.max(-7, Math.min(7, v)); sync(); } }, g);
      inp.push([a, b]);
    });
    var row = ui.row();
    ui.button(row, 'Tam giác (D = C)', function () { st.v[3] = st.v[2].slice(); sync(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st.v = D.map(function (a) { return a.slice(); }); sync(); }, 'btn secondary');
    var out = ui.readout([['AB', 'AB'], ['BC', 'BC'], ['CD', 'CD'], ['DA', 'DA'], ['P', 'Chu vi'], ['S', 'Diện tích'], ['k', 'Loại']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 8, 10, -8], axis: true, grid: true, aria: 'Tứ giác ABCD trên mặt phẳng tọa độ' });
    function sync() { P.forEach(function (p, i) { p.moveTo(st.v[i]); }); refresh(); }
    function len(i) { var a = st.v[i], b = st.v[(i + 1) % 4]; return Math.hypot(b[0] - a[0], b[1] - a[1]); }
    function area() {
      var s = 0;
      for (var i = 0; i < 4; i++) { var a = st.v[i], b = st.v[(i + 1) % 4]; s += a[0] * b[1] - b[0] * a[1]; }
      return Math.abs(s) / 2;
    }
    function kind() {
      var v = st.v;
      var rect = v[0][1] === v[1][1] && v[1][0] === v[2][0] && v[2][1] === v[3][1] && v[3][0] === v[0][0];
      var rect2 = v[0][0] === v[1][0] && v[1][1] === v[2][1] && v[2][0] === v[3][0] && v[3][1] === v[0][1];
      if (rect || rect2) return Math.abs(len(0) - len(1)) < 1e-9 ? 'hình vuông (cạnh song song trục)' : 'hình chữ nhật (cạnh song song trục)';
      if (v[2][0] === v[3][0] && v[2][1] === v[3][1]) return 'tam giác';
      return 'tứ giác';
    }
    function refresh() {
      st.v.forEach(function (a, i) { inp[i][0].value = a[0]; inp[i][1].value = a[1]; });
      for (var i = 0; i < 4; i++) out(N[i] + N[(i + 1) % 4], f(len(i)));
      out('P', f(len(0) + len(1) + len(2) + len(3)));
      out('S', f(area()));
      out('k', kind());
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      P = st.v.map(function (a, i) {
        var p = board.create('point', a.slice(), { name: N[i] + '', size: 5, color: C.blue, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
        p.on('drag', function () {
          var x = Math.max(-9, Math.min(9, r1(p.X()))), y = Math.max(-7, Math.min(7, r1(p.Y())));
          st.v[i] = [x, y];
          if (p.X() !== x || p.Y() !== y) p.moveTo([x, y]);
          refresh();
        });
        return p;
      });
      board.create('polygon', P, { fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false } });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
