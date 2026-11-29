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
  GeoWidget.register('ch20_phan_loai', function (ui, el) {
    var D = { a: 3, b: -2 }, st = { a: D.a, b: D.b };
    var sa = ui.slider({ label: 'Phần thực a', min: -5, max: 5, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; upd(); } });
    var sb = ui.slider({ label: 'Phần ảo b', min: -5, max: 5, step: 0.5, value: st.b, decimals: 1, onInput: function (v) { st.b = v; upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; sa.set(D.a); sb.set(D.b); upd(); }, 'btn secondary');
    var out = ui.readout([['z', 'Số phức z = a + bi'], ['re', 'Phần thực Re(z) = a'], ['im', 'Phần ảo Im(z) = b'], ['loai', 'Phân loại'], ['pt', 'Điểm biểu diễn (a; b)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 6, 6, -6], axis: true, grid: true, aria: 'Số phức a + bi trong mặt phẳng phức' });
    function refresh() {
      var a = st.a, b = st.b;
      out('z', cs(a, b)); out('re', f(a)); out('im', f(b)); out('pt', '(' + f(a) + '; ' + f(b) + ')');
      out('loai', a === 0 && b === 0 ? 'số 0: vừa là số thực vừa là số ảo' : b === 0 ? 'số thực (cũng là số phức)' : a === 0 ? 'số thuần ảo (cũng là số phức)' : 'số phức không thực và không thuần ảo');
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      seg(board, [st.a, 0], [st.a, st.b], C.muted); seg(board, [0, st.b], [st.a, st.b], C.muted);
      vec(board, st.a, st.b, C.blue, 'z', 3);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
