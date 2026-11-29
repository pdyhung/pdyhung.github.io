(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch15_do_thi_log', function (ui, el) {
    var D = { b: 2, p: 3 }, st = { b: 2, p: 3 };
    var sb = ui.slider({ label: 'Cơ số b', min: 1.1, max: 6, step: 0.1, value: st.b, decimals: 1, onInput: function (v) { st.b = v; B.build(draw); } });
    var sp = ui.slider({ label: 'p: hoành độ điểm P trên y = b^x', min: -3, max: 4, step: 0.25, value: st.p, decimals: 2, onInput: function (v) { st.p = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.b = D.b; st.p = D.p; sb.set(D.b); sp.set(D.p); B.build(draw); }, 'btn secondary');
    ui.button(row, 'b = e', function () { st.b = Math.E; sb.set(Math.E); B.build(draw); }, 'chip');
    var out = ui.readout([['P', 'P thuộc y = b^x'], ['Q', 'Q thuộc y = log_b x (đối xứng P qua y = x)'], ['dom', 'Miền xác định của log_b x'], ['asy', 'Tiệm cận đứng'], ['pts', 'Điểm chung: (1; 0) và (b; 1)'], ['tab', 'x → log_b x']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4, 8, 8, -4], axis: true, grid: true, aria: 'Đồ thị y = b^x, y = log_b x và đường y = x' });
    function lg(x) { return Math.log(x) / Math.log(st.b); }
    function refresh() {
      var b = st.b, y = Math.pow(b, st.p);
      out('P', '(' + f(st.p, 2) + '; ' + f(y, 3) + ')'); out('Q', '(' + f(y, 3) + '; ' + f(st.p, 2) + ')');
      out('dom', 'x > 0'); out('asy', 'x = 0 (trục Oy)'); out('pts', '(1; 0) và (' + f(b, 2) + '; 1)');
      out('tab', [0.25, 0.5, 1, 2, 4, 8].map(function (x) { return f(x, 2) + '→' + f(lg(x), 2); }).join('; '));
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return Math.pow(st.b, x); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [lg, 0.0001, 40], { strokeColor: C.green, strokeWidth: 3, highlight: false });
      board.create('line', [[0, 0], [1, 1]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('line', [[0, 0], [0, 1]], { strokeColor: C.red, dash: 3, strokeWidth: 1.5, fixed: true, highlight: false });
      var P = board.create('point', [function () { return st.p; }, function () { return Math.pow(st.b, st.p); }], { name: '', size: 6, color: C.orange, fixed: true });
      var Q = board.create('point', [function () { return Math.pow(st.b, st.p); }, function () { return st.p; }], { name: '', size: 6, color: C.purple, fixed: true });
      board.create('segment', [P, Q], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('text', [-3.8, 7, 'xanh dương: y = b^x · xanh lá: y = log_b x'], { color: C.muted, fixed: true });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
