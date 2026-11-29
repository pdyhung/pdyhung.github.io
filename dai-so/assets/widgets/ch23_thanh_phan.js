(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var D2R = Math.PI / 180;
  function deg(x, y) { var a = Math.atan2(y, x) / D2R; if (a < 0) a += 360; return Math.abs(a - 360) < 1e-9 ? 0 : a; }
  function vtxt(x, y) { return '(' + f(x) + '; ' + f(y) + ')'; }
  function pt(board, fx, fy) { return board.create('point', [fx, fy], { visible: false, fixed: true, name: '' }); }
  function arrow(board, p, q, col, w, dash) { return board.create('segment', [p, q], { strokeColor: col, strokeWidth: w || 3, lastArrow: { type: 2, size: 6 }, highlight: false, fixed: true, dash: dash || 0 }); }
  function label(board, fx, fy, ft, col) { return board.create('text', [fx, fy, ft], { color: col, fixed: true, fontSize: 14 }); }

  GeoWidget.register('ch23_thanh_phan', function (ui, el) {
    var D = { x1: -3, y1: -2, x2: 4, y2: 3 };
    var st = { x1: D.x1, y1: D.y1, x2: D.x2, y2: D.y2 };
    var g1 = ui.group('Điểm đầu A');
    var iA = [ui.number({ label: 'xA =', value: st.x1, min: -9, max: 9, step: 1, onChange: function (v) { st.x1 = Math.round(v); sync(); } }, g1),
              ui.number({ label: 'yA =', value: st.y1, min: -9, max: 9, step: 1, onChange: function (v) { st.y1 = Math.round(v); sync(); } }, g1)];
    var g2 = ui.group('Điểm cuối B');
    var iB = [ui.number({ label: 'xB =', value: st.x2, min: -9, max: 9, step: 1, onChange: function (v) { st.x2 = Math.round(v); sync(); } }, g2),
              ui.number({ label: 'yB =', value: st.y2, min: -9, max: 9, step: 1, onChange: function (v) { st.y2 = Math.round(v); sync(); } }, g2)];
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.x1 = D.x1; st.y1 = D.y1; st.x2 = D.x2; st.y2 = D.y2; sync(); }, 'btn secondary');
    var out = ui.readout([['comp', 'Tọa độ AB = (xB − xA; yB − yA)'], ['len', 'Độ dài |AB|'], ['dir', 'Góc hướng'], ['o', 'Vectơ bằng AB có điểm đầu O'], ['kind', 'Nhận xét']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, aria: 'Vectơ AB trên mặt phẳng tọa độ' });
    var A = null, Bp = null;
    function sync() { iA[0].value = st.x1; iA[1].value = st.y1; iB[0].value = st.x2; iB[1].value = st.y2; B.build(draw); }
    function refresh() {
      var dx = st.x2 - st.x1, dy = st.y2 - st.y1;
      out('comp', vtxt(dx, dy));
      out('len', dx === 0 && dy === 0 ? '0' : f(Math.hypot(dx, dy)));
      out('dir', dx === 0 && dy === 0 ? 'không xác định (vectơ-không)' : f(deg(dx, dy)) + '°');
      out('o', vtxt(dx, dy) + ' (điểm cuối ' + vtxt(dx, dy) + ')');
      out('kind', dx === 0 && dy === 0 ? 'A trùng B: vectơ-không' : 'Đi sang phải ' + f(dx) + ' đơn vị, lên ' + f(dy) + ' đơn vị');
    }
    function draw(board, C) {
      A = board.create('point', [st.x1, st.y1], { name: 'A', size: 5, color: C.blue, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
      Bp = board.create('point', [st.x2, st.y2], { name: 'B', size: 5, color: C.orange, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
      var O = pt(board, 0, 0);
      var T = pt(board, function () { return Bp.X() - A.X(); }, function () { return Bp.Y() - A.Y(); });
      var K = pt(board, function () { return Bp.X(); }, function () { return A.Y(); });
      arrow(board, A, Bp, C.blue, 3);
      arrow(board, O, T, C.purple, 2, 2);
      board.create('segment', [A, K], { strokeColor: C.green, dash: 2, strokeWidth: 2, highlight: false, fixed: true });
      board.create('segment', [K, Bp], { strokeColor: C.red, dash: 2, strokeWidth: 2, highlight: false, fixed: true });
      label(board, function () { return (A.X() + Bp.X()) / 2; }, function () { return A.Y() - 0.8; }, function () { return 'x: ' + f(Bp.X() - A.X()); }, C.green);
      label(board, function () { return Bp.X() + 0.3; }, function () { return (A.Y() + Bp.Y()) / 2; }, function () { return 'y: ' + f(Bp.Y() - A.Y()); }, C.red);
      function onDrag() {
        st.x1 = Math.round(A.X()); st.y1 = Math.round(A.Y()); st.x2 = Math.round(Bp.X()); st.y2 = Math.round(Bp.Y());
        iA[0].value = st.x1; iA[1].value = st.y1; iB[0].value = st.x2; iB[1].value = st.y2; refresh();
      }
      A.on('drag', onDrag); Bp.on('drag', onDrag);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
