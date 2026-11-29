(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function cl(v) { v = Math.round(v * 1e6) / 1e6; return v || 0; }
  function cs(a, b) {
    a = cl(a); b = cl(b);
    if (b === 0) return f(a);
    var bs = (Math.abs(b) === 1 ? '' : f(Math.abs(b))) + 'i';
    if (a === 0) return (b < 0 ? '−' : '') + bs;
    return f(a) + (b < 0 ? ' − ' : ' + ') + bs;
  }
  function vec(board, x, y, col, lab, w) {
    if (x === 0 && y === 0) return;
    board.create('arrow', [[0, 0], [x, y]], { strokeColor: col, strokeWidth: w || 3, highlight: false, fixed: true });
    board.create('point', [x, y], { name: '', size: 3, color: col, fixed: true, highlight: false });
    if (lab) board.create('text', [x + 0.25, y + 0.25, lab], { strokeColor: col, fontSize: 14, fixed: true, highlight: false });
  }
  function seg(board, p, q, col, dash) {
    board.create('segment', [p, q], { strokeColor: col, strokeWidth: 1.5, dash: dash === undefined ? 2 : dash, highlight: false, fixed: true, straightFirst: false, straightLast: false });
  }
  function arg(a, b) { var t = Math.atan2(b, a); if (t < 0) t += 2 * Math.PI; return t; }
  GeoWidget.register('ch20_modun_arg', function (ui, el) {
    var D = { a: -3, b: 3, c: 3, d: -1 }, st = { a: D.a, b: D.b, c: D.c, d: D.d };
    var s1 = ui.slider({ label: 'z₁: phần thực', min: -6, max: 6, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; upd(); } });
    var s2 = ui.slider({ label: 'z₁: phần ảo', min: -6, max: 6, step: 0.5, value: st.b, decimals: 1, onInput: function (v) { st.b = v; upd(); } });
    var s3 = ui.slider({ label: 'z₂: phần thực', min: -6, max: 6, step: 0.5, value: st.c, decimals: 1, onInput: function (v) { st.c = v; upd(); } });
    var s4 = ui.slider({ label: 'z₂: phần ảo', min: -6, max: 6, step: 0.5, value: st.d, decimals: 1, onInput: function (v) { st.d = v; upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; st.c = D.c; st.d = D.d; s1.set(D.a); s2.set(D.b); s3.set(D.c); s4.set(D.d); upd(); }, 'btn secondary');
    var out = ui.readout([['z1', 'z₁'], ['m1', '|z₁| = √(a² + b²)'], ['g1', 'Argument của z₁ (0° đến 360°)'], ['z2', 'z₂'], ['m2', '|z₂|'], ['g2', 'Argument của z₂'], ['kc', 'Khoảng cách |z₁ − z₂|'], ['td', 'Trung điểm (z₁ + z₂) : 2']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: true, aria: 'Môđun, argument, khoảng cách và trung điểm' });
    function ag(a, b) { return a === 0 && b === 0 ? 'không xác định (z = 0)' : f(arg(a, b) * 180 / Math.PI) + '° ≈ ' + f(arg(a, b)) + ' rad'; }
    function refresh() {
      var a = st.a, b = st.b, c = st.c, d = st.d;
      out('z1', cs(a, b)); out('m1', f(Math.hypot(a, b))); out('g1', ag(a, b));
      out('z2', cs(c, d)); out('m2', f(Math.hypot(c, d))); out('g2', ag(c, d));
      out('kc', f(Math.hypot(a - c, b - d))); out('td', cs((a + c) / 2, (b + d) / 2));
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      var a = st.a, b = st.b, c = st.c, d = st.d, t = arg(a, b), r = Math.min(1.2, Math.hypot(a, b) / 2);
      seg(board, [a, b], [c, d], C.muted, 0);
      if (a !== 0 || b !== 0) board.create('curve', [function (u) { return r * Math.cos(u); }, function (u) { return r * Math.sin(u); }, 0, t], { strokeColor: C.blue, strokeWidth: 2, highlight: false, fixed: true });
      vec(board, a, b, C.blue, 'z₁', 3); vec(board, c, d, C.orange, 'z₂', 3);
      board.create('point', [(a + c) / 2, (b + d) / 2], { name: '', size: 5, color: C.green, fixed: true, highlight: false });
      board.create('text', [(a + c) / 2 + 0.25, (b + d) / 2 - 0.6, 'M'], { strokeColor: C.green, fontSize: 14, fixed: true, highlight: false });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
