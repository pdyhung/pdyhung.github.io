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
  GeoWidget.register('ch20_nhan_chia', function (ui, el) {
    var D = { a: 2, b: 1, c: 1, d: -1 }, st = { a: D.a, b: D.b, c: D.c, d: D.d };
    var s1 = ui.slider({ label: 'z₁ = a + bi: a', min: -3, max: 3, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; upd(); } });
    var s2 = ui.slider({ label: 'z₁: b', min: -3, max: 3, step: 1, value: st.b, decimals: 0, onInput: function (v) { st.b = v; upd(); } });
    var s3 = ui.slider({ label: 'z₂ = c + di: c', min: -3, max: 3, step: 1, value: st.c, decimals: 0, onInput: function (v) { st.c = v; upd(); } });
    var s4 = ui.slider({ label: 'z₂: d', min: -3, max: 3, step: 1, value: st.d, decimals: 0, onInput: function (v) { st.d = v; upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; st.c = D.c; st.d = D.d; s1.set(D.a); s2.set(D.b); s3.set(D.c); s4.set(D.d); upd(); }, 'btn secondary');
    var out = ui.readout([['z1', 'z₁'], ['z2', 'z₂'], ['tich', 'Tích z₁·z₂ = (ac − bd) + (ad + bc)i'], ['lh', 'Liên hợp của z₂'], ['mau', 'z₂·(liên hợp z₂) = c² + d²'], ['tu', 'Tử: z₁·(liên hợp z₂)'], ['thuong', 'Thương z₁ : z₂']]);
    var B = GeoWidget.board2d(ui, { bbox: [-12, 12, 12, -12], axis: true, grid: true, aria: 'Tích và thương hai số phức' });
    function refresh() {
      var a = st.a, b = st.b, c = st.c, d = st.d, m = c * c + d * d;
      out('z1', cs(a, b)); out('z2', cs(c, d)); out('tich', cs(a * c - b * d, a * d + b * c)); out('lh', cs(c, -d)); out('mau', f(m));
      out('tu', cs(a * c + b * d, b * c - a * d));
      out('thuong', m === 0 ? 'không xác định (z₂ = 0)' : '(' + cs(a * c + b * d, b * c - a * d) + ') : ' + f(m) + ' = ' + cs((a * c + b * d) / m, (b * c - a * d) / m));
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      var a = st.a, b = st.b, c = st.c, d = st.d, m = c * c + d * d;
      vec(board, a, b, C.blue, 'z₁', 3); vec(board, c, d, C.orange, 'z₂', 3);
      vec(board, a * c - b * d, a * d + b * c, C.green, 'z₁·z₂', 3);
      if (m !== 0) vec(board, (a * c + b * d) / m, (b * c - a * d) / m, C.purple, 'z₁ : z₂', 3);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
