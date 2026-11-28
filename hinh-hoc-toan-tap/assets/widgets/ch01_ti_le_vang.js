(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  var PHI = (1 + Math.sqrt(5)) / 2;
  GeoWidget.register('ch01_ti_le_vang', function (ui, el) {
    var D = { L: 10, x: 6 };
    var st = { L: D.L, x: D.x, rect: true };
    var GC = null;
    var r2 = function (v) { return Math.round(v * 100) / 100; };
    var sL = ui.slider({ label: 'Độ dài AB', min: 4, max: 10, step: 0.1, value: st.L, decimals: 1, onInput: function (v) { st.L = v; if (st.x > v - 0.1) { st.x = r2(v - 0.1); sx.set(st.x); } B.build(draw); } });
    var sx = ui.slider({ label: 'Độ dài AC (vị trí C)', min: 0.1, max: 9.9, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = Math.min(v, r2(st.L - 0.01)); if (GC) GC.moveTo([st.x, -1]); refresh(); } });
    var row = ui.row();
    ui.checkbox('Hiện hình chữ nhật AB × AC', true, function (v) { st.rect = v; B.build(draw); }, row);
    var row2 = ui.row();
    ui.button(row2, 'Đặt C ở điểm vàng', function () { st.x = r2(st.L / PHI); sx.set(st.x); if (GC) GC.moveTo([st.x, -1]); refresh(); }, 'chip');
    ui.button(row2, '↺ Đặt lại', function () { st.L = D.L; st.x = D.x; sL.set(D.L); sx.set(D.x); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['AC', 'AC'], ['CB', 'CB'], ['q1', 'AB : AC'], ['q2', 'AC : CB'], ['phi', 'φ = (1 + √5) : 2'], ['ok', 'Tỉ lệ vàng?']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 10.5, 11, -3.8], axis: false, grid: false, aria: 'Đoạn AB chia bởi điểm C và hình chữ nhật vàng' });
    function refresh() {
      var cb = st.L - st.x, q1 = st.L / st.x, q2 = st.x / cb;
      out('AC', f(st.x)); out('CB', f(cb)); out('q1', GeoWidget.fmt(q1, 3)); out('q2', GeoWidget.fmt(q2, 3)); out('phi', GeoWidget.fmt(PHI, 3));
      out('ok', Math.abs(q1 - q2) < 0.01 ? 'CÓ: AB : AC = AC : CB ≈ φ' : 'Chưa: hai tỉ số còn khác nhau');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var A = board.create('point', [0, -1], { name: 'A', size: 3, color: C.blue, fixed: true, label: { offset: [-6, -14] } });
      var Bp = board.create('point', [st.L, -1], { name: 'B', size: 3, color: C.blue, fixed: true, label: { offset: [-6, -14] } });
      var seg = board.create('segment', [A, Bp], { strokeColor: C.blue, strokeWidth: 4, highlight: false });
      GC = board.create('glider', [st.x, -1, seg], { name: 'C', size: 5, color: C.orange, label: { offset: [-6, -14] } });
      GC.on('drag', function () { st.x = Math.max(0.1, Math.min(r2(st.L - 0.01), r2(GC.X()))); sx.set(st.x); refresh(); });
      if (st.rect) {
        var X = function () { return GC.X(); };
        board.create('polygon', [[0, 0], [function () { return st.L; }, 0], [function () { return st.L; }, X], [0, X]], { fillColor: C.fillOrange, fillOpacity: 1, borders: { strokeColor: C.orange, strokeWidth: 2 }, vertices: { visible: false }, highlight: false });
        board.create('polygon', [[0, 0], [X, 0], [X, X], [0, X]], { fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false }, highlight: false });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
