(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  GeoWidget.register('ch18_pythagore', function (ui, el) {
    var st = { s: 0.6, sign: 1 };
    var ss = ui.slider({ label: 'Cho sin θ = ', min: -1, max: 1, step: 0.01, value: st.s, decimals: 2, onInput: function (v) { st.s = v; refresh(); } });
    ui.select({ label: 'Dấu của cos θ (góc phần tư)', value: '1', options: [['1', 'cos θ > 0 (góc phần tư I hoặc IV)'], ['-1', 'cos θ < 0 (góc phần tư II hoặc III)']], onChange: function (v) { st.sign = +v; refresh(); } });
    var out = ui.readout([['s2', 'sin²θ'], ['c', 'cos θ = ± √(1 − sin²θ)'], ['c2', 'cos²θ'], ['sum', 'sin²θ + cos²θ'], ['t', 'tan θ = sin θ / cos θ'], ['q', 'Góc phần tư'], ['deg', 'Một góc θ thỏa mãn (độ)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.8, 1.6, 1.8, -1.6], axis: true, grid: true, aria: 'Tam giác vuông trên đường tròn đơn vị' });
    function cosv() { return st.sign * Math.sqrt(Math.max(0, 1 - st.s * st.s)); }
    function refresh() {
      var c = cosv(), s = st.s;
      out('s2', f(s * s)); out('c', f(c)); out('c2', f(c * c)); out('sum', f(s * s + c * c)); out('t', Math.abs(c) < 1e-9 ? 'không xác định' : f(s / c));
      var q = Math.abs(c) < 1e-9 ? 'trên trục Oy' : (c > 0 ? (s >= 0 ? 'I' : 'IV') : (s >= 0 ? 'II' : 'III'));
      out('q', q);
      var a = Math.atan2(s, c) * 180 / Math.PI; if (a < 0) a += 360;
      out('deg', f(a, 1) + '°');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('circle', [[0, 0], 1], { strokeColor: C.text, strokeWidth: 2, fillColor: 'none', highlight: false, fixed: true });
      var O = board.create('point', [0, 0], { name: '', size: 2, fixed: true, color: C.muted });
      var P = board.create('point', [cosv, function () { return st.s; }], { name: 'P', size: 6, color: C.orange, fixed: true });
      var H = board.create('point', [cosv, 0], { name: '', size: 3, fixed: true, color: C.blue });
      board.create('polygon', [O, H, P], { fillColor: C.fillBlue, borders: { strokeColor: C.blue, strokeWidth: 3 }, vertices: { visible: false }, highlight: false });
      board.create('text', [-1.7, 1.4, function () { return 'cos² + sin² = ' + f(cosv() * cosv(), 2) + ' + ' + f(st.s * st.s, 2) + ' = 1'; }], { color: C.text, fixed: true });
      board.create('text', [-1.7, 1.15, function () { return 'cạnh huyền OP = 1'; }], { color: C.muted, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
