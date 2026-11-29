(function () {
  'use strict';
  GeoWidget.register('ch01_vo_ti', function (ui, el) {
    var st = { n: 2, k: 1 };
    var sn = ui.slider({ label: 'Số n (tính √n)', min: 1, max: 50, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = v; zoom(); } });
    var sk = ui.slider({ label: 'Số chữ số thập phân', min: 0, max: 4, step: 1, value: st.k, decimals: 0, onInput: function (v) { st.k = v; zoom(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.n = 2; st.k = 1; sn.set(2); sk.set(1); zoom(); }, 'btn secondary');
    var out = ui.readout([['lo', 'Cận dưới'], ['hi', 'Cận trên'], ['sq', 'Kiểm tra bình phương'], ['kind', 'Loại số']]);
    var B = GeoWidget.board2d(ui, { bbox: [0, 1, 8, -1], axis: false, grid: false, keepAspect: false, aria: 'Kẹp căn bậc hai giữa hai số thập phân' });
    function bounds() { var s = Math.pow(10, st.k), r = Math.sqrt(st.n), lo = Math.floor(r * s + 1e-12) / s; return { r: r, lo: lo, hi: lo + 1 / s, s: s }; }
    function txt(x) { return x.toFixed(st.k).replace('.', ','); }
    function refresh() {
      var b = bounds(), perfect = Math.round(b.r) * Math.round(b.r) === st.n;
      out('lo', txt(b.lo)); out('hi', perfect && st.k >= 0 && Math.abs(b.lo - b.r) < 1e-12 ? txt(b.lo) + ' (đúng bằng)' : txt(b.hi));
      out('sq', txt(b.lo) + '² = ' + (b.lo * b.lo).toFixed(2 * st.k).replace('.', ',') + ' ≤ ' + st.n + (perfect ? '' : ' < ' + (b.hi * b.hi).toFixed(2 * st.k).replace('.', ',') ));
      out('kind', perfect ? '√' + st.n + ' = ' + Math.round(b.r) + ': số hữu tỉ (số nguyên)' : '√' + st.n + ' là số vô tỉ: kẹp mãi không bao giờ “trúng”');
    }
    function zoom() {
      var b = bounds(), w = Math.max(1 / b.s, 1e-4) * 3;
      if (B && B.board) B.board.setBoundingBox([b.lo - w, 1, b.hi + w, -1], false);
      refresh(); if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('axis', [[0, 0], [1, 0]], { strokeColor: C.muted, ticks: { strokeColor: C.muted, label: { color: C.text } } });
      board.create('segment', [[function () { return bounds().lo; }, 0], [function () { return bounds().hi; }, 0]], { strokeColor: C.green, strokeWidth: 10, highlight: false, fixed: true });
      board.create('point', [function () { return Math.sqrt(st.n); }, 0], { name: '', size: 5, color: C.orange, fixed: true });
      board.create('text', [function () { return Math.sqrt(st.n); }, 0.45, function () { return '√' + st.n + ' ≈ ' + Math.sqrt(st.n).toFixed(st.k + 2).replace('.', ','); }], { color: C.text, fixed: true, anchorX: 'middle' });
      zoom();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
