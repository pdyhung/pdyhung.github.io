(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var f3 = function (x) { return GeoWidget.fmt(x, 3); };
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var T = function (board, C, x, y, s, ax) { return board.create('text', [x, y, s], { anchorX: ax || 'middle', anchorY: 'middle', fontSize: 14, color: C.text, fixed: true, highlight: false }); };

  GeoWidget.register('ch07_chu_vi', function (ui, el) {
    var D = { a: 5, b: 3, P0: 16 };
    var st = { a: D.a, b: D.b, P0: D.P0 }, P = null;
    var sa = ui.slider({ label: 'Chiều dài a', min: 1, max: 12, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; sync(); } });
    var sb = ui.slider({ label: 'Chiều rộng b', min: 1, max: 8, step: 1, value: st.b, decimals: 0, onInput: function (v) { st.b = v; sync(); } });
    var g = ui.group('Bài toán ngược: biết chu vi và một cạnh');
    var inP = ui.number({ label: 'Chu vi cho trước', value: st.P0, min: 2, max: 40, step: 1, onChange: function (v) { st.P0 = v; refresh(); } }, g);
    var row = ui.row();
    ui.button(row, 'Đặt b để chu vi đúng bằng giá trị cho trước', function () {
      var nb = st.P0 / 2 - st.a;
      if (nb >= 1 && nb <= 8) { st.b = Math.round(nb * 2) / 2; sb.set(st.b); sync(); }
    }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; st.P0 = D.P0; sa.set(st.a); sb.set(st.b); inP.value = st.P0; sync(); }, 'btn secondary');
    var out = ui.readout([['half', 'Nửa chu vi a + b'], ['P', 'Chu vi 2(a + b)'], ['S', 'Diện tích a · b'], ['bn', 'Cạnh b để chu vi bằng giá trị cho trước']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, 9.5, 13.5, -1.5], axis: false, grid: true, aria: 'Hình chữ nhật và chu vi' });
    function refresh() {
      out('half', f(st.a + st.b));
      out('P', f(2 * (st.a + st.b)));
      out('S', f(st.a * st.b));
      var nb = st.P0 / 2 - st.a;
      out('bn', nb > 0 ? f(nb) + ' (= ' + f(st.P0) + ' : 2 − ' + f(st.a) + ')' : 'không tồn tại (nửa chu vi nhỏ hơn a)');
      if (B && B.board) B.board.update();
    }
    function sync() { if (P) P.moveTo([st.a, st.b]); refresh(); }
    function draw(board, C) {
      board.create('polygon', [[0, 0], [function () { return st.a; }, 0], [function () { return st.a; }, function () { return st.b; }], [0, function () { return st.b; }]], { fillColor: C.fillOrange, fillOpacity: 0.7, borders: { strokeColor: C.orange, strokeWidth: 4 }, vertices: { visible: false }, highlight: false, fixed: true });
      P = board.create('point', [st.a, st.b], { name: '', size: 6, color: C.blue, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
      P.on('drag', function () {
        st.a = cl(Math.round(P.X()), 1, 12); st.b = cl(Math.round(P.Y()), 1, 8);
        P.moveTo([st.a, st.b]); sa.set(st.a); sb.set(st.b); refresh();
      });
      T(board, C, function () { return st.a / 2; }, -0.7, function () { return 'a = ' + f(st.a); });
      T(board, C, -0.8, function () { return st.b / 2; }, function () { return 'b = ' + f(st.b); });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
