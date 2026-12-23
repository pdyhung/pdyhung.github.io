/* ch10_nghiem_ngan.js — Đường nghiệm của a·x + b·y = c và nghiệm ngắn nhất nằm trong không gian dòng. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var tup = function (v) { return '(' + v.map(f).join('; ') + ')'; };
  var dot = function (a, b) { return a.reduce(function (s, x, i) { return s + x * b[i]; }, 0); };
  GeoWidget.register('ch10_nghiem_ngan', function (ui, el) {
    var st = { a: 1, b: 2, c: 5, t: 1.5 }, inp = {};
    var g = ui.group('Phương trình a·x + b·y = c');
    ['a', 'b', 'c'].forEach(function (k) { inp[k] = ui.number({ label: k, value: st[k], min: -10, max: 10, step: 0.5, onChange: function (v) { st[k] = v; redraw(); } }, g); });
    var sl = ui.slider({ label: 'Vị trí nghiệm x trên đường thẳng (t)', min: -4, max: 4, step: 0.1, value: st.t, decimals: 1, onInput: function (v) { st.t = v; redraw(); } });
    ui.button(ui.row(), 'Đưa x về nghiệm ngắn nhất', function () { st.t = 0; sl.set(0); redraw(); }, 'btn secondary');
    var out = ui.readout([['r', 'r₀ (trong không gian dòng)'], ['x', 'Nghiệm x đang chọn'], ['n', 'x − r₀ ∈ N(A)'], ['l', '‖x‖² = ‖r₀‖² + ‖x − r₀‖²'], ['m', '‖r₀‖ và ‖x‖']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 5, 6, -5], axis: true, grid: true, aria: 'Đường nghiệm và đường thẳng không gian dòng' });
    function data() {
      var q = st.a * st.a + st.b * st.b; if (q < 1e-9) return null;
      var r0 = [st.a * st.c / q, st.b * st.c / q], u = [-st.b / Math.sqrt(q), st.a / Math.sqrt(q)];
      return { r0: r0, u: u, x: [r0[0] + st.t * u[0], r0[1] + st.t * u[1]] };
    }
    function info() {
      var d = data();
      if (!d) { out('r', 'a và b không được cùng bằng 0'); ['x', 'n', 'l', 'm'].forEach(function (k) { out(k, '—'); }); return; }
      var n = [d.x[0] - d.r0[0], d.x[1] - d.r0[1]];
      out('r', tup(d.r0)); out('x', tup(d.x)); out('n', tup(n));
      out('l', f(dot(d.x, d.x)) + ' = ' + f(dot(d.r0, d.r0)) + ' + ' + f(dot(n, n)));
      out('m', f(Math.sqrt(dot(d.r0, d.r0))) + ' và ' + f(Math.sqrt(dot(d.x, d.x))));
    }
    function redraw() { if (B) B.build(draw); else info(); }
    function draw(board, C) {
      info();
      var d = data(); if (!d) return;
      var r0 = d.r0, u = d.u;
      function line(p, q, o) { board.create('line', [p, q], Object.assign({ fixed: true, strokeWidth: 2.5, highlight: false }, o)); }
      function hid(p) { return board.create('point', p, { visible: false, withLabel: false, fixed: true }); }
      line(hid(r0), hid([r0[0] + u[0], r0[1] + u[1]]), { strokeColor: C.orange });
      line(hid([0, 0]), hid([st.a, st.b]), { strokeColor: C.blue });
      line(hid([0, 0]), hid([u[0], u[1]]), { strokeColor: C.blue, strokeOpacity: 0.45, dash: 2 });
      var P = board.create('point', d.x, { name: 'x', size: 5, color: C.purple, label: { offset: [10, 10] } });
      var O = hid([0, 0]);
      LA.arrow(board, O, hid(r0), C.green, { strokeWidth: 4 });
      LA.arrow(board, O, P, C.purple);
      board.create('segment', [hid(r0), P], { strokeColor: C.red, strokeWidth: 3, highlight: false });
      board.create('text', [r0[0] + 0.15, r0[1] - 0.35, 'r₀'], { color: C.green, fixed: true, fontSize: 16 });
      P.on('drag', function () {
        var t = (P.X() - r0[0]) * u[0] + (P.Y() - r0[1]) * u[1];
        st.t = Math.max(-4, Math.min(4, Math.round(t * 10) / 10)); sl.set(st.t);
        P.setPosition(JXG.COORDS_BY_USER, [r0[0] + st.t * u[0], r0[1] + st.t * u[1]]); info();
      });
    }
    redraw();
    el.__debug = function () { return st; };
  });
})();
