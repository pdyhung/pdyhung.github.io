(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var NAMES = { 3: 'tam giác', 4: 'tứ giác', 5: 'ngũ giác', 6: 'lục giác', 7: 'thất giác', 8: 'bát giác', 9: 'cửu giác', 10: 'thập giác', 11: 'đa giác 11 cạnh', 12: 'đa giác 12 cạnh' };
  GeoWidget.register('ch03_da_giac', function (ui, el) {
    var D = { n: 6, fan: true, dent: false };
    var st = { n: D.n, fan: D.fan, dent: D.dent };
    var R0 = 4;
    var sl = ui.slider({ label: 'Số cạnh n', min: 3, max: 12, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); if (st.n < 4) st.dent = false, cb.checked = false; B.build(draw); } });
    var row = ui.row();
    var cb = ui.checkbox('Làm lõm đỉnh A₁ (đa giác lõm)', st.dent, function (v) { st.dent = v && st.n >= 4; cb.checked = st.dent; B.build(draw); }, row);
    ui.checkbox('Chia tam giác từ đỉnh A₁', st.fan, function (v) { st.fan = v; B.build(draw); }, row);
    var row2 = ui.row();
    ui.button(row2, '↺ Đặt lại', function () { st.n = D.n; st.fan = D.fan; st.dent = D.dent; sl.set(D.n); cb.checked = false; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ten', 'Tên gọi'], ['loai', 'Loại'], ['dc', 'Số đường chéo'], ['tg', 'Số tam giác khi chia từ A₁'], ['sum', 'Tổng các góc trong'], ['goc', 'Mỗi góc trong (nếu đều)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7.5, 7.5, 7.5, -7.5], axis: false, grid: false, aria: 'Đa giác n cạnh, chia thành tam giác từ một đỉnh' });
    function pts() {
      var a = [];
      for (var i = 0; i < st.n; i++) {
        var t = Math.PI / 2 + 2 * Math.PI * i / st.n, r = (i === 0 && st.dent) ? 1.8 : R0;
        a.push([r * Math.cos(t), r * Math.sin(t)]);
      }
      return a;
    }
    function refresh() {
      var n = st.n;
      out('ten', NAMES[n] + ' (' + n + ' cạnh, ' + n + ' đỉnh)');
      out('loai', st.dent ? 'đa giác lõm' : 'đa giác lồi, đều');
      out('dc', n * (n - 3) / 2 + '');
      out('tg', (n - 2) + '');
      out('sum', (n - 2) * 180 + '°');
      out('goc', st.dent ? 'không đều' : f((n - 2) * 180 / n) + '°');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var P = pts(), pp = P.map(function (q, i) { return board.create('point', q, { name: 'A' + (i + 1), size: 3, color: i === 0 ? C.orange : C.blue, fixed: true, label: { offset: [q[0] * 4, q[1] * 4 + 4], color: C.text } }); });
      board.create('polygon', pp, { fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false } });
      if (st.fan) for (var i = 2; i < st.n - 1; i++) board.create('segment', [pp[0], pp[i]], { strokeColor: C.green, strokeWidth: 1.5, dash: 2 });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
