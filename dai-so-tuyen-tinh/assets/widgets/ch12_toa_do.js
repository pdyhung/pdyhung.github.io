/* ch12_toa_do.js — Tọa độ theo cơ sở {u1, u2}: khi hai vectơ đơn vị vuông góc, tọa độ chính là tích vô hướng. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(Math.abs(x) < 0.005 ? 0 : x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function pair(v) { return '(' + f(v[0]) + '; ' + f(v[1]) + ')'; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }

  GeoWidget.register('ch12_toa_do', function (ui, el) {
    var st = { th: 30, phi: 90, x: [3, 2] };
    function basis() {
      var a = st.th * Math.PI / 180, b = (st.th + st.phi) * Math.PI / 180;
      return [[Math.cos(a), Math.sin(a)], [Math.cos(b), Math.sin(b)]];
    }
    function coords() { var u = basis(); return [dot(st.x, u[0]), dot(st.x, u[1])]; }
    function sum() { var u = basis(), c = coords(); return [c[0] * u[0][0] + c[1] * u[1][0], c[0] * u[0][1] + c[1] * u[1][1]]; }
    var sth = ui.slider({ label: 'Góc của u₁ (độ)', min: -180, max: 180, step: 1, value: st.th, decimals: 0, onInput: function (v) { st.th = v; update(); } });
    var sph = ui.slider({ label: 'Góc giữa u₁ và u₂ (độ)', min: 40, max: 140, step: 1, value: st.phi, decimals: 0, onInput: function (v) { st.phi = v; update(); } });
    var g = ui.group('Vectơ x (tím)');
    var ix = [0, 1].map(function (i) { return ui.number({ label: 'Thành phần ' + (i + 1), value: st.x[i], min: -5, max: 5, step: 0.5, onChange: function (v) { st.x[i] = v; B.build(draw); } }, g); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st.th = 30; st.phi = 90; st.x = [3, 2]; sth.set(30); sph.set(90); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['c1', 'c₁ = x · u₁'], ['c2', 'c₂ = x · u₂'], ['s', 'c₁u₁ + c₂u₂'], ['n', '‖x‖²'], ['q', 'c₁² + c₂²']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3.2, 4, 4.8, -2.6], axis: true, grid: true, aria: 'Vectơ x và hai trục tạo bởi cơ sở u1, u2' });
    var P = LA.panel(ui);

    function refresh() {
      ix.forEach(function (e, i) { if (document.activeElement !== e) { e.value = st.x[i]; e.classList.remove('invalid'); } });
      var c = coords(), s = sum();
      out('c1', f(c[0])); out('c2', f(c[1])); out('s', pair(s));
      out('n', f(dot(st.x, st.x))); out('q', f(c[0] * c[0] + c[1] * c[1]));
      P(st.phi === 90
        ? '<p>Hai vectơ $\\hat u_1 \\perp \\hat u_2$: $c_1\\hat u_1 + c_2\\hat u_2$ (xanh lá) trùng đúng với $\\vec x$, và $c_1^2 + c_2^2 = \\|\\vec x\\|^2$.</p>'
        : '<p>$\\hat u_1$ và $\\hat u_2$ <b>không</b> vuông góc: tổng $c_1\\hat u_1 + c_2\\hat u_2$ (xanh lá) lệch khỏi $\\vec x$. Công thức tích vô hướng không còn dùng được.</p>');
    }
    function update() { if (B) B.board.update(); refresh(); }
    function draw(board, C) {
      function pt(fn) { return board.create('point', [function () { return fn()[0]; }, function () { return fn()[1]; }], { visible: false, withLabel: false }); }
      function lbl(fn, s, color) { board.create('text', [function () { return fn()[0]; }, function () { return fn()[1]; }, s], { color: color, fixed: true, anchorX: 'middle', fontSize: 16 }); }
      function u(i) { return function () { return basis()[i]; }; }
      function k(i, t) { return function () { var v = basis()[i]; return [t * v[0], t * v[1]]; }; }
      function part(i) { return function () { var c = coords()[i], v = basis()[i]; return [c * v[0], c * v[1]]; }; }
      var O = pt(function () { return [0, 0]; });
      [0, 1].forEach(function (i) {
        var col = i ? C.orange : C.blue;
        board.create('line', [O, pt(u(i))], { strokeColor: col, strokeWidth: 1.2, dash: 2, strokeOpacity: 0.7, fixed: true, highlight: false });
      });
      var X = board.create('point', st.x.slice(), { name: '', size: 5, color: C.purple, withLabel: false });
      X.on('drag', function () { st.x = [r1(X.X()), r1(X.Y())]; X.setPosition(JXG.COORDS_BY_USER, st.x); board.update(); refresh(); });
      [0, 1].forEach(function (i) {
        board.create('segment', [X, pt(part(i))], { strokeColor: C.muted, strokeWidth: 1.5, dash: 3, fixed: true, highlight: false });
        board.create('point', [function () { return part(i)()[0]; }, function () { return part(i)()[1]; }], { size: 3, color: i ? C.orange : C.blue, name: '', withLabel: false, fixed: true });
      });
      LA.arrow(board, O, X, C.purple);
      LA.arrow(board, O, pt(part(0)), C.blue, { strokeWidth: 6, strokeOpacity: 0.4 });
      LA.arrow(board, pt(part(0)), pt(sum), C.orange, { strokeWidth: 4, strokeOpacity: 0.6 });
      LA.arrow(board, O, pt(sum), C.green, { strokeWidth: 2, dash: 2 });
      [0, 1].forEach(function (i) {
        LA.arrow(board, O, pt(u(i)), i ? C.orange : C.blue, { strokeWidth: 4 });
        lbl(function () { var b = basis(), v = b[i], w = b[1 - i]; return [1.05 * v[0] - 0.32 * w[0], 1.05 * v[1] - 0.32 * w[1]]; }, i ? 'u₂' : 'u₁', i ? C.orange : C.blue);
      });
      lbl(function () { var n = Math.sqrt(dot(st.x, st.x)) || 1; return [st.x[0] * (1 + 0.45 / n), st.x[1] * (1 + 0.45 / n)]; }, 'x', C.purple);
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
