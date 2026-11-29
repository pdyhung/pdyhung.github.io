(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 4 : d); };
  var PI = Math.PI, rd = function (d) { return d * PI / 180; };
  GeoWidget.register('ch18_nhan_doi', function (ui, el) {
    var st = { a: 30, b: 50 };
    var sa = ui.slider({ label: 'Góc a (độ)', min: -180, max: 180, step: 1, value: st.a, decimals: 0, unit: '°', onInput: function (v) { st.a = v; refresh(); } });
    var sb = ui.slider({ label: 'Góc b (độ)', min: -180, max: 180, step: 1, value: st.b, decimals: 0, unit: '°', onInput: function (v) { st.b = v; refresh(); } });
    var out = ui.readout([['s2', 'sin 2a'], ['s2b', '2 sin a cos a'], ['c2', 'cos 2a'], ['c2b', 'cos²a − sin²a'], ['c2c', '1 − 2sin²a  |  2cos²a − 1'], ['h1', 'sin²a'], ['h1b', '(1 − cos 2a)/2'], ['h2', 'cos²a'], ['h2b', '(1 + cos 2a)/2'], ['p1', 'cos a cos b'], ['p1b', '[cos(a − b) + cos(a + b)]/2'], ['t1', 'sin a + sin b'], ['t1b', '2 sin((a + b)/2) cos((a − b)/2)'], ['t2', 'cos a + cos b'], ['t2b', '2 cos((a + b)/2) cos((a − b)/2)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-200, 1.6, 200, -1.6], axis: true, grid: false, keepAspect: false, aria: 'So sánh sin 2x và 2 sin x cos x' });
    function refresh() {
      var a = rd(st.a), b = rd(st.b);
      out('s2', f(Math.sin(2 * a))); out('s2b', f(2 * Math.sin(a) * Math.cos(a)));
      out('c2', f(Math.cos(2 * a))); out('c2b', f(Math.cos(a) * Math.cos(a) - Math.sin(a) * Math.sin(a)));
      out('c2c', f(1 - 2 * Math.sin(a) * Math.sin(a)) + '  |  ' + f(2 * Math.cos(a) * Math.cos(a) - 1));
      out('h1', f(Math.sin(a) * Math.sin(a))); out('h1b', f((1 - Math.cos(2 * a)) / 2));
      out('h2', f(Math.cos(a) * Math.cos(a))); out('h2b', f((1 + Math.cos(2 * a)) / 2));
      out('p1', f(Math.cos(a) * Math.cos(b))); out('p1b', f((Math.cos(a - b) + Math.cos(a + b)) / 2));
      out('t1', f(Math.sin(a) + Math.sin(b))); out('t1b', f(2 * Math.sin((a + b) / 2) * Math.cos((a - b) / 2)));
      out('t2', f(Math.cos(a) + Math.cos(b))); out('t2b', f(2 * Math.cos((a + b) / 2) * Math.cos((a - b) / 2)));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return Math.sin(rd(2 * x)); }], { strokeColor: C.blue, strokeWidth: 4, highlight: false });
      board.create('functiongraph', [function (x) { return 2 * Math.sin(rd(x)) * Math.cos(rd(x)); }], { strokeColor: C.orange, strokeWidth: 2, dash: 2, highlight: false });
      board.create('point', [function () { return st.a; }, function () { return Math.sin(rd(2 * st.a)); }], { name: '', size: 6, color: C.purple, fixed: true });
      board.create('text', [-190, 1.35, 'Xanh: y = sin 2x. Cam nét đứt: y = 2 sin x cos x (trục x tính bằng độ). Hai đường trùng nhau.'], { color: C.muted, fixed: true, fontSize: 12 });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
