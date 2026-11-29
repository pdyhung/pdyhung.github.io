(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var sg = function (v, d) { return (v < 0 ? ' − ' : ' + ') + f(Math.abs(v), d); };
  function poly(a, b, c) {
    var s = (a === 1 ? '' : a === -1 ? '−' : f(a)) + 'x²';
    if (b !== 0) s += (b < 0 ? ' − ' : ' + ') + (Math.abs(b) === 1 ? '' : f(Math.abs(b))) + 'x';
    if (c !== 0) s += sg(c);
    return s;
  }

  GeoWidget.register('ch10_viet', function (ui, el) {
    var st = { S: 7, P: 10 };
    var ss = ui.slider({ label: 'Tổng S = x₁ + x₂', min: -12, max: 12, step: 0.5, value: st.S, decimals: 1, onInput: function (v) { st.S = v; B.build(draw); } });
    var sp = ui.slider({ label: 'Tích P = x₁x₂', min: -30, max: 40, step: 0.5, value: st.P, decimals: 1, onInput: function (v) { st.P = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.S = 7; st.P = 10; ss.set(7); sp.set(10); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['pt', 'Phương trình x² − Sx + P = 0'], ['delta', 'Δ = S² − 4P'], ['nghiem', 'Hai số cần tìm'], ['kt', 'Kiểm tra tổng, tích'], ['dau', 'Dấu của các nghiệm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 22, 9, -22], axis: true, grid: true, keepAspect: false, aria: 'Parabol y = x² − Sx + P; nghiệm là hai số có tổng S và tích P' });
    function roots() { var d = st.S * st.S - 4 * st.P; if (d < 0) return null; var r = Math.sqrt(d); return [(st.S - r) / 2, (st.S + r) / 2]; }
    function refresh() {
      var d = st.S * st.S - 4 * st.P, r = roots();
      out('pt', poly(1, -st.S, st.P) + ' = 0');
      out('delta', f(st.S) + '² − 4·' + f(st.P) + ' = ' + f(d));
      out('nghiem', r ? (d === 0 ? f(r[0], 3) + ' (hai số bằng nhau)' : f(r[0], 3) + ' và ' + f(r[1], 3)) : 'không tồn tại hai số thực như vậy');
      out('kt', r ? 'tổng = ' + f(r[0] + r[1], 3) + ' ; tích = ' + f(r[0] * r[1], 3) : '—');
      out('dau', !r ? '—' : st.P < 0 ? 'trái dấu' : st.P === 0 ? 'có một nghiệm bằng 0' : st.S > 0 ? 'cùng dương' : st.S < 0 ? 'cùng âm' : 'S = 0 và P > 0: không xảy ra');
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return x * x - st.S * x + st.P; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      var r = roots();
      if (r) r.forEach(function (x) {
        board.create('point', [x, 0], { name: '', size: 6, color: C.orange, fixed: true, highlight: false });
        board.create('text', [x + 0.3, 1.5, 'x = ' + f(x, 2)], { color: C.text, fixed: true });
      });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
