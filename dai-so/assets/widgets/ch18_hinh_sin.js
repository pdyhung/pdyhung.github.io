(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var PI = Math.PI;
  GeoWidget.register('ch18_hinh_sin', function (ui, el) {
    var D = { A: 2, B: 1, C: 0, D: 1 };
    var st = { A: D.A, B: D.B, C: D.C, D: D.D, x: 0 };
    var sl = {};
    sl.A = ui.slider({ label: 'A (hệ số biên độ)', min: -4, max: 4, step: 0.25, value: st.A, decimals: 2, onInput: function (v) { st.A = v; refresh(); } });
    sl.B = ui.slider({ label: 'B (hệ số của x)', min: 0.25, max: 4, step: 0.25, value: st.B, decimals: 2, onInput: function (v) { st.B = v; refresh(); } });
    sl.C = ui.slider({ label: 'C (dịch ngang)', min: -3, max: 3, step: 0.1, value: st.C, decimals: 1, onInput: function (v) { st.C = v; refresh(); } });
    sl.D = ui.slider({ label: 'D (đường trung bình)', min: -4, max: 4, step: 0.25, value: st.D, decimals: 2, onInput: function (v) { st.D = v; refresh(); } });
    var sx = ui.slider({ label: 'Điểm thử x (radian)', min: -6, max: 6, step: 0.1, value: st.x, decimals: 1, onInput: function (v) { st.x = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { ['A', 'B', 'C', 'D'].forEach(function (k) { st[k] = D[k]; sl[k].set(D[k]); }); refresh(); }, 'btn secondary');
    var out = ui.readout([['eq', 'Công thức'], ['mid', 'Đường trung bình'], ['amp', 'Biên độ |A|'], ['per', 'Chu kỳ 2π/|B|'], ['mx', 'Giá trị lớn nhất'], ['mn', 'Giá trị nhỏ nhất'], ['ph', 'Dịch ngang so với y = sin x'], ['yv', 'y tại điểm thử']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị y = A sin(B(x − C)) + D' });
    function y(x) { return st.A * Math.sin(st.B * (x - st.C)) + st.D; }
    function sg(k, d) { return k < 0 ? ' − ' + f(-k, d) : ' + ' + f(k, d); }
    function refresh() {
      out('eq', 'y = ' + f(st.A) + ' sin(' + f(st.B) + '(x' + sg(-st.C, 1) + '))' + sg(st.D));
      out('mid', 'y = ' + f(st.D)); out('amp', f(Math.abs(st.A))); out('per', f(2 * PI / st.B, 3));
      out('mx', f(st.D + Math.abs(st.A))); out('mn', f(st.D - Math.abs(st.A)));
      out('ph', (st.C >= 0 ? 'sang phải ' : 'sang trái ') + f(Math.abs(st.C), 1) + (st.A < 0 ? '; lật qua trục' : ''));
      out('yv', f(y(st.x), 3));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [Math.sin], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, highlight: false });
      board.create('functiongraph', [y], { strokeColor: C.blue, strokeWidth: 4, highlight: false });
      board.create('line', [[0, function () { return st.D; }], [1, function () { return st.D; }]], { strokeColor: C.green, dash: 2, strokeWidth: 2, highlight: false });
      board.create('line', [[0, function () { return st.D + Math.abs(st.A); }], [1, function () { return st.D + Math.abs(st.A); }]], { strokeColor: C.orange, dash: 3, strokeWidth: 1, highlight: false });
      board.create('line', [[0, function () { return st.D - Math.abs(st.A); }], [1, function () { return st.D - Math.abs(st.A); }]], { strokeColor: C.orange, dash: 3, strokeWidth: 1, highlight: false });
      board.create('point', [function () { return st.x; }, function () { return y(st.x); }], { name: '', size: 5, color: C.purple, fixed: true });
      board.create('text', [-6.8, 6.3, 'Xám nét đứt: y = sin x. Xanh lá: đường trung bình. Cam: giá trị lớn nhất và nhỏ nhất.'], { color: C.muted, fixed: true, fontSize: 12 });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
