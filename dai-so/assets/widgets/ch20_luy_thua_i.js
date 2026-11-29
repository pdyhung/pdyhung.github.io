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
  var VL = ['1', 'i', '−1', '−i'], PT = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  GeoWidget.register('ch20_luy_thua_i', function (ui, el) {
    var st = { n: 3 };
    var sn = ui.slider({ label: 'Số mũ n', min: -8, max: 24, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.n = 3; sn.set(3); upd(); }, 'btn secondary');
    var out = ui.readout([['n', 'Số mũ n'], ['r', 'Số dư r của n khi chia cho 4 (0 ≤ r ≤ 3)'], ['v', 'iⁿ = i^r'], ['pt', 'Điểm biểu diễn (x; y)'], ['tab', 'Bảng i⁰, i¹, i², i³']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2.2, 2.2, 2.2, -2.2], axis: true, grid: true, aria: 'Điểm i^n trên đường tròn đơn vị' });
    function rem() { return ((st.n % 4) + 4) % 4; }
    function refresh() {
      var r = rem();
      out('n', String(st.n)); out('r', String(r)); out('v', 'i^' + st.n + ' = i^' + r + ' = ' + VL[r]);
      out('pt', '(' + PT[r][0] + '; ' + PT[r][1] + ')'); out('tab', '1,  i,  −1,  −i  (lặp lại sau mỗi 4 số mũ)');
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      board.create('circle', [[0, 0], 1], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, highlight: false, fixed: true });
      for (var k = 0; k < 4; k++) {
        board.create('point', [PT[k][0], PT[k][1]], { name: '', size: 3, color: C.muted, fixed: true, highlight: false });
        board.create('text', [PT[k][0] * 1.25 - 0.1, PT[k][1] * 1.25 + 0.05, 'i^' + k + ' = ' + VL[k]], { strokeColor: C.muted, fontSize: 12, fixed: true, highlight: false });
      }
      var r = rem();
      vec(board, PT[r][0], PT[r][1], C.orange, '', 3);
      board.create('point', [PT[r][0], PT[r][1]], { name: '', size: 6, color: C.orange, fixed: true, highlight: false });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
