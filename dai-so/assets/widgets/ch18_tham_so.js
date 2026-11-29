(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var PI = Math.PI;
  var E = {
    a: { t: 'x = 3cos t, y = 3sin t', x: function (t) { return 3 * Math.cos(t); }, y: function (t) { return 3 * Math.sin(t); }, r: [0, 2 * PI], rel: 'x² + y² = 9 (đường tròn tâm O, bán kính 3)' },
    b: { t: 'x = 4cos t, y = 2sin t', x: function (t) { return 4 * Math.cos(t); }, y: function (t) { return 2 * Math.sin(t); }, r: [0, 2 * PI], rel: 'x²/16 + y²/4 = 1 (elip)' },
    c: { t: 'x = t, y = t² − 2', x: function (t) { return t; }, y: function (t) { return t * t - 2; }, r: [-3, 3], rel: 'y = x² − 2 (parabol)' },
    d: { t: 'x = 2t + 1, y = 3 − t', x: function (t) { return 2 * t + 1; }, y: function (t) { return 3 - t; }, r: [-4, 4], rel: 'x + 2y = 7 (đường thẳng)' },
    e: { t: 'x = 3cos 2t, y = 3sin 2t', x: function (t) { return 3 * Math.cos(2 * t); }, y: function (t) { return 3 * Math.sin(2 * t); }, r: [0, 2 * PI], rel: 'x² + y² = 9 (cùng đường tròn, quay nhanh gấp đôi)' },
    f: { t: 'x = 3sin t, y = 3cos t', x: function (t) { return 3 * Math.sin(t); }, y: function (t) { return 3 * Math.cos(t); }, r: [0, 2 * PI], rel: 'x² + y² = 9 (cùng đường tròn, bắt đầu ở (0; 3) và quay cùng chiều kim đồng hồ)' }
  };
  GeoWidget.register('ch18_tham_so', function (ui, el) {
    var st = { e: 'a', t: 1 };
    ui.select({ label: 'Phương trình tham số', value: st.e, options: Object.keys(E).map(function (k) { return [k, E[k].t]; }), onChange: function (v) { st.e = v; st.t = E[v].r[0] + (E[v].r[1] - E[v].r[0]) / 4; st.sl.input.min = E[v].r[0]; st.sl.input.max = E[v].r[1]; st.sl.set(st.t); refresh(); } });
    st.sl = ui.slider({ label: 'Tham số t', min: 0, max: 2 * PI, step: 0.05, value: st.t, decimals: 2, onInput: function (v) { st.t = v; refresh(); } });
    var out = ui.readout([['t', 't'], ['x', 'x(t)'], ['y', 'y(t)'], ['rel', 'Khử tham số']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 7, 8, -7], axis: true, grid: true, aria: 'Đường cong cho bởi phương trình tham số' });
    function refresh() {
      var e = E[st.e]; out('t', f(st.t)); out('x', f(e.x(st.t))); out('y', f(e.y(st.t))); out('rel', e.rel);
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('curve', [function (t) { return E[st.e].x(t); }, function (t) { return E[st.e].y(t); }, function () { return E[st.e].r[0]; }, function () { return E[st.e].r[1]; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('point', [function () { return E[st.e].x(st.t); }, function () { return E[st.e].y(st.t); }], { name: '', size: 6, color: C.orange, fixed: true });
      board.create('text', [-7.5, 6.2, function () { return E[st.e].t; }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
