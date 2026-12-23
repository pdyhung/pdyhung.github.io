/* ch08_bien_doi_dong.js — Phép biến đổi dòng trên hình bình hành tạo bởi hai dòng: diện tích có dấu thay đổi ra sao. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch08_bien_doi_dong', function (ui, el) {
    var START = [[3, 1], [1, 2]];
    var st = { A: START, prev: START, k: 2, op: null, fac: 1 };
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$ (mỗi dòng là một vectơ)', value: START, onChange: function (M) { st.A = LA.num(M); st.prev = st.A; st.op = null; st.fac = 1; draw2(); } });
    var sl = ui.slider({ label: 'Hệ số k', min: -2, max: 3, step: 0.5, value: st.k, decimals: 1, onInput: function (v) { st.k = v; draw2(); } });
    var row = ui.row('Thực hiện một phép');
    function apply(B, op, fac) {
      if (B.some(function (r) { return r.some(function (x) { return Math.abs(x) > 99; }); })) return;
      st.prev = st.A; st.A = B; st.op = op; st.fac = fac; mi.set(B); draw2();
    }
    ui.button(row, 'Đổi chỗ d₁, d₂', function () { apply([st.A[1], st.A[0]], 'd_1 \\leftrightarrow d_2', -1); }, 'chip');
    ui.button(row, 'd₁ → k·d₁', function () { var k = st.k; apply([st.A[0].map(function (x) { return k * x; }), st.A[1]], 'd_1 \\to ' + LA.texN(k) + 'd_1', k); }, 'chip');
    ui.button(row, 'd₂ → d₂ + k·d₁', function () { var k = st.k; apply([st.A[0], st.A[1].map(function (x, i) { return x + k * st.A[0][i]; })], 'd_2 \\to d_2 + (' + LA.texN(k) + ')d_1', 1); }, 'chip');
    ui.button(row, 'A → k·A', function () { var k = st.k; apply(st.A.map(function (r) { return r.map(function (x) { return k * x; }); }), 'A \\to ' + LA.texN(k) + 'A', k * k); }, 'chip');
    ui.button(ui.row(), '↺ Đặt lại', function () { st.A = st.prev = START; st.op = null; st.fac = 1; mi.set(START); if (B) B.resetView(); draw2(); }, 'btn secondary');
    var out = ui.readout([['a', 'det trước phép'], ['b', 'det hiện tại'], ['c', 'Hệ số nhân vào det']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 7, 9, -7], axis: true, grid: true, aria: 'Hình bình hành tạo bởi hai dòng của ma trận' });
    var P = LA.panel(ui);
    function det(A) { return A[0][0] * A[1][1] - A[0][1] * A[1][0]; }
    function para(board, A, style) {
      var u = A[0], v = A[1];
      board.create('polygon', [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v], Object.assign({ vertices: { visible: false }, fixed: true, hasInnerPoints: false }, style));
    }
    function draw(board, C) {
      var d = det(st.A), pts = st.A.concat(st.prev, [[st.A[0][0] + st.A[1][0], st.A[0][1] + st.A[1][1]]]);
      var ext = [0, 1].map(function (i) { return Math.max.apply(null, pts.map(function (p) { return Math.abs(p[i]); })); });
      if (ext[0] > 7 || ext[1] > 4.8) { var h = Math.max(ext[1] * 1.15, ext[0] * 0.85); board.setBoundingBox([-h / 0.75, h, h / 0.75, -h], true); }
      if (st.op) para(board, st.prev, { fillOpacity: 0, borders: { strokeColor: C.muted, dash: 2, strokeWidth: 2, fixed: true } });
      para(board, st.A, { fillColor: d >= 0 ? C.green : C.red, fillOpacity: 0.28, borders: { strokeColor: d >= 0 ? C.green : C.red, fixed: true } });
      [[0, C.blue, 'd₁'], [1, C.orange, 'd₂']].forEach(function (a) {
        var v = st.A[a[0]]; LA.arrow(board, [0, 0], v, a[1]);
        var L = Math.hypot(v[0], v[1]) || 1;
        board.create('text', [v[0] + 0.45 * v[0] / L, v[1] + 0.45 * v[1] / L + (a[0] ? 0.15 : -0.15), a[2]], { color: a[1], fontSize: 16, anchorX: 'middle', fixed: true });
      });
    }
    function draw2() {
      var d0 = det(st.prev), d = det(st.A);
      out('a', f(d0)); out('b', f(d)); out('c', st.op ? f(st.fac) : '—');
      P('<p>$\\det A = \\det' + LA.texM(st.A) + ' = ' + LA.texN(d) + '$, diện tích hình bình hành $= |\\det A| = ' + LA.texN(Math.abs(d)) + '$.</p>' +
        (st.op ? '<p>Phép vừa làm: $' + st.op + '$, nên $' + LA.texN(d) + ' = ' + (st.fac < 0 ? '(' + LA.texN(st.fac) + ')' : LA.texN(st.fac)) + '\\cdot ' + (d0 < 0 ? '(' + LA.texN(d0) + ')' : LA.texN(d0)) + '$.</p>' : '<p>Xanh: det dương. Đỏ: det âm (hai dòng đổi thứ tự quay).</p>'));
      if (B) B.build(draw);
    }
    draw2();
    el.__debug = function () { return { A: st.A, det: det(st.A), fac: st.fac }; };
  });
})();
