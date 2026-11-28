(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  GeoWidget.register('ch01_duong_tron', function (ui, el) {
    var D = { O: [0, 0], P: [3, 4], r: 5 };
    var st = { O: D.O.slice(), P: D.P.slice(), r: D.r, many: false };
    var PP = null, OO = null;
    var sr = ui.slider({ label: 'Bán kính r', min: 0.5, max: 6, step: 0.1, value: st.r, decimals: 1, onInput: function (v) { st.r = v; refresh(); } });
    var g = ui.group('Tọa độ điểm P (nhập số)');
    var inX = ui.number({ label: 'Hoành độ P', value: st.P[0], min: -7, max: 7, onChange: function (v) { st.P[0] = v; if (PP) PP.moveTo(st.P); refresh(); } }, g);
    var inY = ui.number({ label: 'Tung độ P', value: st.P[1], min: -7, max: 7, onChange: function (v) { st.P[1] = v; if (PP) PP.moveTo(st.P); refresh(); } }, g);
    var row = ui.row();
    ui.checkbox('Hiện 24 điểm cách O đúng r', false, function (v) { st.many = v; B.build(draw); }, row);
    var row2 = ui.row();
    ui.button(row2, '↺ Đặt lại', function () { st.O = D.O.slice(); st.P = D.P.slice(); st.r = D.r; sr.set(D.r); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['OP', 'Khoảng cách OP'], ['r', 'Bán kính r'], ['pos', 'Vị trí của P']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7.5, 7.5, 7.5, -7.5], axis: true, grid: true, aria: 'Đường tròn tâm O bán kính r và điểm P' });
    function refresh() {
      var d = Math.hypot(st.P[0] - st.O[0], st.P[1] - st.O[1]);
      inX.value = st.P[0]; inY.value = st.P[1];
      out('OP', f(d)); out('r', f(st.r));
      out('pos', Math.abs(d - st.r) < 0.005 ? 'P nằm TRÊN đường tròn (OP = r)' : (d < st.r ? 'P nằm TRONG đường tròn (OP < r)' : 'P nằm NGOÀI đường tròn (OP > r)'));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      OO = board.create('point', st.O, { name: 'O', size: 4, color: C.blue, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
      OO.on('drag', function () { st.O = [r1(OO.X()), r1(OO.Y())]; refresh(); });
      board.create('circle', [OO, function () { return st.r; }], { strokeColor: C.blue, strokeWidth: 3, fillColor: C.fillBlue, fillOpacity: 1, highlight: false });
      if (st.many) for (var i = 0; i < 24; i++) (function (i) {
        board.create('point', [function () { return OO.X() + st.r * Math.cos(i * Math.PI / 12); }, function () { return OO.Y() + st.r * Math.sin(i * Math.PI / 12); }], { name: '', size: 2, color: C.green, fixed: true });
      })(i);
      PP = board.create('point', st.P, { name: 'P', size: 5, color: C.orange, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
      PP.on('drag', function () { st.P = [r1(PP.X()), r1(PP.Y())]; refresh(); });
      board.create('segment', [OO, PP], { strokeColor: C.orange, dash: 2, strokeWidth: 2 });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
