(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x); };
  GeoWidget.register('ch06_ban_do', function (ui, el) {
    var D = { a: [1, 2], b: [6, 5], u: 1 };
    var st = { a: D.a.slice(), b: D.b.slice(), u: D.u };
    var PA = null, PB = null;
    var g = ui.group('Nhập tọa độ (mỗi ô vuông = u km)');
    var ax = ui.number({ label: 'Nhà A: x', value: st.a[0], min: -8, max: 8, step: 1, onChange: function (v) { st.a[0] = clamp(v, 8); sync(); } }, g);
    var ay = ui.number({ label: 'Nhà A: y', value: st.a[1], min: -6, max: 6, step: 1, onChange: function (v) { st.a[1] = clamp(v, 6); sync(); } }, g);
    var bx = ui.number({ label: 'Trường B: x', value: st.b[0], min: -8, max: 8, step: 1, onChange: function (v) { st.b[0] = clamp(v, 8); sync(); } }, g);
    var by = ui.number({ label: 'Trường B: y', value: st.b[1], min: -6, max: 6, step: 1, onChange: function (v) { st.b[1] = clamp(v, 6); sync(); } }, g);
    var iu = ui.number({ label: 'Độ dài 1 ô (km)', value: st.u, min: 0.1, max: 5, step: 0.1, onChange: function (v) { st.u = Math.max(0.1, Math.min(5, v)); refresh(); } }, g);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a.slice(); st.b = D.b.slice(); st.u = D.u; sync(); }, 'btn secondary');
    var out = ui.readout([['dx', 'Đi ngang |Δx|'], ['dy', 'Đi dọc |Δy|'], ['grid', 'Quãng đường theo phố (km)'], ['air', 'Khoảng cách chim bay (km)'], ['mid', 'Trung điểm AB']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 7, 9, -7], axis: true, grid: true, aria: 'Bản đồ lưới ô vuông với nhà A và trường B' });
    function clamp(v, m) { return Math.max(-m, Math.min(m, Math.round(v))); }
    function sync() { if (PA) { PA.moveTo(st.a); PB.moveTo(st.b); } refresh(); }
    function refresh() {
      ax.value = st.a[0]; ay.value = st.a[1]; bx.value = st.b[0]; by.value = st.b[1]; iu.value = st.u;
      var dx = Math.abs(st.b[0] - st.a[0]), dy = Math.abs(st.b[1] - st.a[1]);
      out('dx', f(dx) + ' ô');
      out('dy', f(dy) + ' ô');
      out('grid', f((dx + dy) * st.u));
      out('air', f(Math.hypot(dx, dy) * st.u));
      out('mid', '(' + f((st.a[0] + st.b[0]) / 2) + '; ' + f((st.a[1] + st.b[1]) / 2) + ')');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      PA = board.create('point', st.a.slice(), { name: 'A', size: 5, color: C.blue, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
      PB = board.create('point', st.b.slice(), { name: 'B', size: 5, color: C.orange, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
      var K = board.create('point', [function () { return PB.X(); }, function () { return PA.Y(); }], { size: 2, name: '', color: C.green, fixed: true });
      board.create('segment', [PA, K], { strokeColor: C.green, strokeWidth: 3 });
      board.create('segment', [K, PB], { strokeColor: C.green, strokeWidth: 3 });
      board.create('segment', [PA, PB], { strokeColor: C.muted, dash: 2, strokeWidth: 2 });
      board.create('point', [function () { return (PA.X() + PB.X()) / 2; }, function () { return (PA.Y() + PB.Y()) / 2; }], { name: 'M', size: 3, color: C.purple, fixed: true });
      [[PA, 'a', 8, 6], [PB, 'b', 8, 6]].forEach(function (t) {
        t[0].on('drag', function () {
          var x = clamp(t[0].X(), 8), y = clamp(t[0].Y(), 6);
          st[t[1]] = [x, y];
          if (t[0].X() !== x || t[0].Y() !== y) t[0].moveTo([x, y]);
          refresh();
        });
      });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
