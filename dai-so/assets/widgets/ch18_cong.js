(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 4 : d); };
  var PI = Math.PI, rd = function (d) { return d * PI / 180; };
  GeoWidget.register('ch18_cong', function (ui, el) {
    var st = { a: 30, b: 45 };
    var sa = ui.slider({ label: 'Góc a (độ)', min: -180, max: 180, step: 1, value: st.a, decimals: 0, unit: '°', onInput: function (v) { st.a = v; refresh(); } });
    var sb = ui.slider({ label: 'Góc b (độ)', min: -180, max: 180, step: 1, value: st.b, decimals: 0, unit: '°', onInput: function (v) { st.b = v; refresh(); } });
    var out = ui.readout([['sab', 'sin(a + b) tính thẳng'], ['sab2', 'sin a cos b + cos a sin b'], ['cab', 'cos(a + b) tính thẳng'], ['cab2', 'cos a cos b − sin a sin b'], ['tab', 'tan(a + b) tính thẳng'], ['tab2', '(tan a + tan b)/(1 − tan a tan b)'], ['sd', 'sin(a − b) tính thẳng'], ['sd2', 'sin a cos b − cos a sin b'], ['cd', 'cos(a − b) = cos a cos b + sin a sin b']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.8, 1.6, 1.8, -1.6], axis: true, grid: true, aria: 'Các góc a, b và a + b trên đường tròn đơn vị' });
    function refresh() {
      var a = rd(st.a), b = rd(st.b), sa_ = Math.sin(a), ca = Math.cos(a), sb_ = Math.sin(b), cb = Math.cos(b);
      var ok = function (v) { return Math.abs(v) > 1e8 ? 'không xác định' : f(v); };
      out('sab', f(Math.sin(a + b))); out('sab2', f(sa_ * cb + ca * sb_));
      out('cab', f(Math.cos(a + b))); out('cab2', f(ca * cb - sa_ * sb_));
      var den = 1 - Math.tan(a) * Math.tan(b);
      var ta = Math.abs(ca) < 1e-9 || Math.abs(cb) < 1e-9 || Math.abs(Math.cos(a + b)) < 1e-9;
      out('tab', ta ? 'không xác định' : f(Math.tan(a + b))); out('tab2', ta ? 'không xác định' : f((Math.tan(a) + Math.tan(b)) / den));
      out('sd', f(Math.sin(a - b))); out('sd2', f(sa_ * cb - ca * sb_)); out('cd', f(Math.cos(a - b)) + ' = ' + f(ca * cb + sa_ * sb_));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('circle', [[0, 0], 1], { strokeColor: C.text, strokeWidth: 2, fillColor: 'none', highlight: false, fixed: true });
      var O = board.create('point', [0, 0], { name: '', size: 2, fixed: true, color: C.muted });
      function pt(g, nm, col) { return board.create('point', [function () { return Math.cos(rd(g())); }, function () { return Math.sin(rd(g())); }], { name: nm, size: 5, color: col, fixed: true }); }
      var A = pt(function () { return st.a; }, 'a', C.blue), Bp = pt(function () { return st.b; }, 'b', C.green), S = pt(function () { return st.a + st.b; }, 'a+b', C.orange);
      [[A, C.blue], [Bp, C.green], [S, C.orange]].forEach(function (p) { board.create('segment', [O, p[0]], { strokeColor: p[1], strokeWidth: 3, highlight: false }); });
      board.create('text', [-1.7, 1.4, function () { return 'a = ' + st.a + '°, b = ' + st.b + '°, a + b = ' + (st.a + st.b) + '°'; }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
