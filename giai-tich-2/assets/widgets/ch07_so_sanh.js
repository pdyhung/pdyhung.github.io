/* ch07_so_sanh — tiêu chuẩn so sánh: so các số hạng aₙ (xanh) và bₙ (cam); tỉ số aₙ/bₙ (xanh lá) cho so sánh giới hạn. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  var NMAX = 30;
  var SETS = {
    d1: { t: 'So sánh trực tiếp: 1/(n²+1) và 1/n²', a: function (n) { return 1 / (n * n + 1); }, b: function (n) { return 1 / (n * n); }, ymax: 1.1, ratio: false, rule: 'aₙ ≤ bₙ; Σ bₙ hội tụ (p = 2) ⇒ Σ aₙ hội tụ' },
    d2: { t: 'So sánh trực tiếp: 1/(√n+1) và 1/(2√n)', a: function (n) { return 1 / (Math.sqrt(n) + 1); }, b: function (n) { return 1 / (2 * Math.sqrt(n)); }, ymax: 0.6, ratio: false, rule: 'aₙ ≥ bₙ; Σ bₙ phân kỳ (p = ½) ⇒ Σ aₙ phân kỳ' },
    l1: { t: 'So sánh giới hạn: (n+1)/(n³+2) và 1/n²', a: function (n) { return (n + 1) / (n * n * n + 2); }, b: function (n) { return 1 / (n * n); }, ymax: 1.6, ratio: true, c: 1, rule: 'aₙ/bₙ → 1; Σ bₙ hội tụ ⇒ Σ aₙ hội tụ' },
    l2: { t: 'So sánh giới hạn: (2n+1)/(n²+n) và 1/n', a: function (n) { return (2 * n + 1) / (n * n + n); }, b: function (n) { return 1 / n; }, ymax: 2.3, ratio: true, c: 2, rule: 'aₙ/bₙ → 2; Σ bₙ phân kỳ ⇒ Σ aₙ phân kỳ' },
    l3: { t: 'So sánh giới hạn: 2ⁿ/(3ⁿ+1) và (2/3)ⁿ', a: function (n) { return Math.pow(2, n) / (Math.pow(3, n) + 1); }, b: function (n) { return Math.pow(2 / 3, n); }, ymax: 1.2, ratio: true, c: 1, rule: 'aₙ/bₙ → 1; Σ bₙ hình học (r = ⅔) hội tụ ⇒ Σ aₙ hội tụ' }
  };
  GeoWidget.register('ch07_so_sanh', function (ui, el) {
    var st = { k: 'd1', n: 8 };
    var cur = function () { return SETS[st.k]; };
    var pa = [], pb = [], pr = [];
    var sum = function (f, n) { var s = 0; for (var k = 1; k <= n; k++) s += f(k); return s; };
    var sel = ui.select({ label: 'Cặp chuỗi', value: st.k, options: Object.keys(SETS).map(function (k) { return [k, SETS[k].t]; }), onChange: function (x) { st.k = x; fit(); B.build(draw); refresh(); } });
    var sN = ui.slider({ label: 'Số số hạng n', min: 1, max: NMAX, step: 1, value: st.n, decimals: 0, onInput: function (x) { st.n = Math.round(x); upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.n = 8; sN.set(8); upd(); }, 'btn secondary');
    var out = ui.readout([['a', 'aₙ'], ['b', 'bₙ'], ['r', 'Tỉ số aₙ/bₙ'], ['sa', 'Σ aₖ (k ≤ n)'], ['sb', 'Σ bₖ (k ≤ n)'], ['rule', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, cur().ymax, NMAX + 1.5, -cur().ymax * 0.12], axis: true, grid: true, keepAspect: false, aria: 'Các số hạng của hai chuỗi và tỉ số của chúng' });
    function fit() { if (B && B.board) B.board.setBoundingBox([-1.5, cur().ymax, NMAX + 1.5, -cur().ymax * 0.12], false); }
    function refresh() {
      var s = cur(), n = st.n;
      out('a', F(s.a(n), 6)); out('b', F(s.b(n), 6)); out('r', F(s.a(n) / s.b(n), 5));
      out('sa', F(sum(s.a, n), 5)); out('sb', F(sum(s.b, n), 5)); out('rule', s.rule);
    }
    function upd() { for (var k = 1; k <= NMAX; k++) { [pa, pb, pr].forEach(function (arr) { if (arr[k]) arr[k].setAttribute({ visible: k <= st.n }); }); } if (B && B.board) B.board.update(); refresh(); }
    function draw(board, C) {
      var s = cur(), h = s.ymax;
      pa = []; pb = []; pr = [];
      if (s.ratio) board.create('line', [[0, s.c], [1, s.c]], { strokeColor: C.green, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      for (var k = 1; k <= NMAX; k++) {
        pb[k] = board.create('point', [k, s.b(k)], { size: 3, face: 'diamond', fillColor: C.orange, strokeColor: C.orange, withLabel: false, fixed: true, highlight: false, visible: k <= st.n });
        pa[k] = board.create('point', [k, s.a(k)], { size: 3, fillColor: C.blue, strokeColor: C.blue, withLabel: false, fixed: true, highlight: false, visible: k <= st.n });
        if (s.ratio) pr[k] = board.create('point', [k, s.a(k) / s.b(k)], { size: 2, fillColor: C.green, strokeColor: C.green, withLabel: false, fixed: true, highlight: false, visible: k <= st.n });
      }
    }
    B.build(draw); refresh();
    el.__debug = function () { return { st: st, a: cur().a(st.n), b: cur().b(st.n) }; };
  });
})();
