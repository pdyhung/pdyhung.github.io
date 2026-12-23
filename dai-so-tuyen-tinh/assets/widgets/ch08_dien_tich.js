/* ch08_dien_tich.js — Ảnh của một hình qua A: diện tích nhân với |det A|, det âm thì hình bị lật. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var SHAPES = {
    vuong: [[0, 0], [2, 0], [2, 2], [0, 2]],
    tamgiac: [[-1, -1], [3, 0], [0, 2]],
    chuF: [[0, 0], [0.6, 0], [0.6, 1.2], [1.6, 1.2], [1.6, 1.8], [0.6, 1.8], [0.6, 2.4], [2, 2.4], [2, 3], [0, 3]],
    tron: (function () { var p = []; for (var i = 0; i < 72; i++) { var a = i * Math.PI / 36; p.push([1.5 * Math.cos(a), 1.5 * Math.sin(a)]); } return p; })()
  };
  function area(p) { var s = 0; for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - a[1] * b[0]; } return Math.abs(s) / 2; }
  GeoWidget.register('ch08_dien_tich', function (ui, el) {
    var st = { A: [[2, 1], [0, 1.5]], shape: 'chuF', t: 1 };
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = LA.num(M); draw2(); } });
    var row = ui.row('Ma trận mẫu');
    [['Giãn', [[2, 0], [0, 1.5]]], ['Trượt', [[1, 1], [0, 1]]], ['Lật', [[-1, 0], [0, 1]]], ['Bẹp', [[1, 2], [0.5, 1]]]].forEach(function (p) {
      ui.button(row, p[0], function () { st.A = p[1]; mi.set(p[1]); draw2(); }, 'chip');
    });
    ui.select({ label: 'Hình', value: 'chuF', options: [['chuF', 'Chữ F'], ['vuong', 'Hình vuông'], ['tamgiac', 'Tam giác'], ['tron', 'Hình tròn']], onChange: function (v) { st.shape = v; draw2(); } });
    ui.slider({ label: 'Biến đổi dần', min: 0, max: 1, step: 0.05, value: 1, decimals: 2, onInput: function (v) { st.t = v; draw2(); } });
    var out = ui.readout([['d', 'det A'], ['a', 'Diện tích hình gốc'], ['b', 'Diện tích ảnh (ở t hiện tại)'], ['r', 'Tỉ số ảnh : gốc'], ['o', 'Chiều của hình']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 6, 8, -6], axis: true, grid: true, aria: 'Một hình phẳng và ảnh của nó qua ma trận A' });
    function mat() { var A = st.A, t = st.t; return [[1 - t + t * A[0][0], t * A[0][1]], [t * A[1][0], 1 - t + t * A[1][1]]]; }
    function image() { var M = mat(); return SHAPES[st.shape].map(function (p) { return [M[0][0] * p[0] + M[0][1] * p[1], M[1][0] * p[0] + M[1][1] * p[1]]; }); }
    function draw(board, C) {
      var M = mat(), d = M[0][0] * M[1][1] - M[0][1] * M[1][0];
      var all = SHAPES[st.shape].concat(image());
      var ext = [0, 1].map(function (i) { return Math.max.apply(null, all.map(function (p) { return Math.abs(p[i]); })); });
      if (ext[0] > 7 || ext[1] > 4.8) { var h = Math.max(ext[1] * 1.15, ext[0] * 0.85); board.setBoundingBox([-h / 0.75, h, h / 0.75, -h], true); }
      function poly(pts, o) { board.create('polygon', pts, Object.assign({ vertices: { visible: false }, fixed: true, hasInnerPoints: false }, o)); }
      poly(SHAPES[st.shape], { fillColor: C.blue, fillOpacity: 0.15, borders: { strokeColor: C.blue, dash: 2, fixed: true } });
      var c = d >= -1e-9 ? C.green : C.red;
      poly(image(), { fillColor: c, fillOpacity: 0.3, borders: { strokeColor: c, strokeWidth: 2, fixed: true } });
      LA.arrow(board, [0, 0], [M[0][0], M[1][0]], C.blue); LA.arrow(board, [0, 0], [M[0][1], M[1][1]], C.orange);
    }
    function draw2() {
      var A = st.A, d = A[0][0] * A[1][1] - A[0][1] * A[1][0], a0 = area(SHAPES[st.shape]), a1 = area(image());
      out('d', f(d)); out('a', f(a0)); out('b', f(a1)); out('r', f(a1 / a0));
      out('o', Math.abs(d) < 1e-9 ? 'bị ép bẹp' : d > 0 ? 'giữ nguyên chiều' : 'bị lật (đổi chiều)');
      if (B) B.build(draw);
    }
    draw2();
    el.__debug = function () { return { det: st.A[0][0] * st.A[1][1] - st.A[0][1] * st.A[1][0], ratio: area(image()) / area(SHAPES[st.shape]) }; };
  });
})();
