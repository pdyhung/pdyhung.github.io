/* ch08_nghich_dao_2x2.js — A kéo lưới đi, A⁻¹ kéo về; det = 0 thì lưới bẹp, không quay về được. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch08_nghich_dao_2x2', function (ui, el) {
    var st = { A: [[2, 1], [1, 1]], x: [1, 2], t: 1 };
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = LA.num(M); draw2(); } });
    var row0 = ui.row('Ma trận mẫu');
    [['Khả nghịch', [[2, 1], [1, 1]]], ['Lật mặt', [[0, 1], [1, 0]]], ['det = 0', [[2, 1], [4, 2]]]].forEach(function (p) {
      ui.button(row0, p[0], function () { st.A = p[1]; mi.set(p[1]); draw2(); }, 'chip');
    });
    var gx = ui.group('Vectơ x');
    var ix = [0, 1].map(function (i) { return ui.number({ label: 'Thành phần ' + (i + 1), value: st.x[i], min: -5, max: 5, step: 0.5, onChange: function (v) { st.x[i] = v; draw2(); } }, gx); });
    var sl = ui.slider({ label: 'Giai đoạn (0 → 1: nhân A; 1 → 2: nhân A⁻¹)', min: 0, max: 2, step: 0.05, value: st.t, decimals: 2, onInput: function (v) { st.t = v; draw2(); } });
    var out = ui.readout([['d', 'det A'], ['y', 'y = Ax'], ['z', 'A⁻¹y']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 6, 8, -6], axis: true, grid: false, aria: 'Lưới tọa độ bị biến đổi bởi ma trận A và ma trận nghịch đảo' });
    var P = LA.panel(ui);
    function det() { var A = st.A; return A[0][0] * A[1][1] - A[0][1] * A[1][0]; }
    function mul(M, v) { return [M[0][0] * v[0] + M[0][1] * v[1], M[1][0] * v[0] + M[1][1] * v[1]]; }
    /* ma trận đang hiển thị */
    function cur() {
      var A = st.A, d = det(), t = Math.abs(d) < 1e-9 ? Math.min(st.t, 1) : st.t;
      var M = [[1 - Math.min(t, 1) + Math.min(t, 1) * A[0][0], Math.min(t, 1) * A[0][1]], [Math.min(t, 1) * A[1][0], 1 - Math.min(t, 1) + Math.min(t, 1) * A[1][1]]];
      if (t <= 1) return M;
      var s = t - 1, N = [[1 - s + s * A[1][1] / d, -s * A[0][1] / d], [-s * A[1][0] / d, 1 - s + s * A[0][0] / d]];
      return [[N[0][0] * A[0][0] + N[0][1] * A[1][0], N[0][0] * A[0][1] + N[0][1] * A[1][1]], [N[1][0] * A[0][0] + N[1][1] * A[1][0], N[1][0] * A[0][1] + N[1][1] * A[1][1]]];
    }
    function draw(board, C) {
      var M = cur(), tip = mul(M, st.x), pts = [tip, [M[0][0] + M[0][1], M[1][0] + M[1][1]], [M[0][0], M[1][0]], [M[0][1], M[1][1]]];
      var ext = [0, 1].map(function (i) { return Math.max.apply(null, pts.map(function (p) { return Math.abs(p[i]); })); });
      if (ext[0] > 7 || ext[1] > 4.8) { var h = Math.max(ext[1] * 1.15, ext[0] * 0.85); board.setBoundingBox([-h / 0.75, h, h / 0.75, -h], true); }
      LA.grid2(board, M, C.muted, { n: 5 });
      var e1 = [M[0][0], M[1][0]], e2 = [M[0][1], M[1][1]];
      board.create('polygon', [[0, 0], e1, [e1[0] + e2[0], e1[1] + e2[1]], e2], { fillColor: C.green, fillOpacity: 0.28, borders: { strokeColor: C.green, fixed: true }, vertices: { visible: false }, fixed: true, hasInnerPoints: false });
      LA.arrow(board, [0, 0], e1, C.blue); LA.arrow(board, [0, 0], e2, C.orange);
      var v = mul(M, st.x); LA.arrow(board, [0, 0], v, C.purple);
      board.create('point', v, { name: st.t === 0 || st.t === 2 ? 'x' : st.t === 1 ? 'Ax' : '', size: 3, color: C.purple, fixed: true, label: { offset: [8, 8] } });
    }
    function draw2() {
      var d = det(), sing = Math.abs(d) < 1e-9, y = mul(st.A, st.x), A = st.A;
      ix.forEach(function (e, i) { if (document.activeElement !== e) e.value = st.x[i]; });
      out('d', f(d)); out('y', '(' + f(y[0]) + '; ' + f(y[1]) + ')');
      out('z', sing ? 'không tồn tại' : '(' + f(st.x[0]) + '; ' + f(st.x[1]) + ')');
      var T = function (x) { return LA.texN(x); };
      P(sing ? '<p>$\\det A = 0$: cả mặt phẳng bị ép xuống một đường thẳng (hoặc một điểm). Nhiều vectơ cùng đến một chỗ, nên <b>không có</b> phép quay ngược: $A^{-1}$ không tồn tại.</p>'
        : '$$A^{-1} = \\dfrac{1}{' + T(d) + '}' + LA.texM([[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]]) + ' = ' + LA.texM(LA.inv(A)) + '$$');
      if (B) B.build(draw);
    }
    draw2();
    el.__debug = function () { return { det: det(), y: mul(st.A, st.x), t: st.t }; };
  });
})();
