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
  GeoWidget.register('ch20_cong_tru', function (ui, el) {
    var D = { a1: 2, b1: 3, a2: -4, b2: 1, m: 'ca' }, st = { a1: D.a1, b1: D.b1, a2: D.a2, b2: D.b2, m: D.m };
    var s1 = ui.slider({ label: 'z₁: phần thực', min: -5, max: 5, step: 0.5, value: st.a1, decimals: 1, onInput: function (v) { st.a1 = v; upd(); } });
    var s2 = ui.slider({ label: 'z₁: phần ảo', min: -5, max: 5, step: 0.5, value: st.b1, decimals: 1, onInput: function (v) { st.b1 = v; upd(); } });
    var s3 = ui.slider({ label: 'z₂: phần thực', min: -5, max: 5, step: 0.5, value: st.a2, decimals: 1, onInput: function (v) { st.a2 = v; upd(); } });
    var s4 = ui.slider({ label: 'z₂: phần ảo', min: -5, max: 5, step: 0.5, value: st.b2, decimals: 1, onInput: function (v) { st.b2 = v; upd(); } });
    ui.select({ label: 'Hiển thị', value: st.m, options: [['ca', 'Cộng và trừ'], ['cong', 'Chỉ phép cộng (hình bình hành)'], ['tru', 'Chỉ phép trừ']], onChange: function (v) { st.m = v; upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a1 = D.a1; st.b1 = D.b1; st.a2 = D.a2; st.b2 = D.b2; s1.set(D.a1); s2.set(D.b1); s3.set(D.a2); s4.set(D.b2); upd(); }, 'btn secondary');
    var out = ui.readout([['z1', 'z₁'], ['z2', 'z₂'], ['s', 'z₁ + z₂'], ['d', 'z₁ − z₂'], ['ct', 'Cách tính']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, aria: 'Cộng và trừ hai số phức trong mặt phẳng phức' });
    function refresh() {
      out('z1', cs(st.a1, st.b1)); out('z2', cs(st.a2, st.b2));
      out('s', cs(st.a1 + st.a2, st.b1 + st.b2)); out('d', cs(st.a1 - st.a2, st.b1 - st.b2));
      out('ct', 'phần thực: ' + f(st.a1) + ' ± ' + f(st.a2) + ';  phần ảo: ' + f(st.b1) + ' ± ' + f(st.b2));
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      var sx = st.a1 + st.a2, sy = st.b1 + st.b2;
      if (st.m !== 'tru') { seg(board, [st.a1, st.b1], [sx, sy], C.muted); seg(board, [st.a2, st.b2], [sx, sy], C.muted); vec(board, sx, sy, C.green, 'z₁ + z₂', 3); }
      if (st.m !== 'cong') { seg(board, [st.a2, st.b2], [st.a1, st.b1], C.purple, 0); vec(board, st.a1 - st.a2, st.b1 - st.b2, C.purple, 'z₁ − z₂', 2); }
      vec(board, st.a1, st.b1, C.blue, 'z₁', 3); vec(board, st.a2, st.b2, C.orange, 'z₂', 3);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
