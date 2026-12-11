/* ch07_ti_so — tiêu chuẩn tỉ số: |aₙ₊₁/aₙ| tiến tới L; so với 1; hội tụ tuyệt đối hay có điều kiện. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  var NMAX = 30;
  var fact = function (n) { var p = 1; for (var k = 2; k <= n; k++) p *= k; return p; };
  var SETS = {
    r1: { t: 'Σ 2ⁿ/n!', a: function (n) { return Math.pow(2, n) / fact(n); }, L: 0, kl: 'L = 0 < 1 ⇒ hội tụ tuyệt đối' },
    r2: { t: 'Σ n!/3ⁿ', a: function (n) { return fact(n) / Math.pow(3, n); }, L: Infinity, kl: 'L = +∞ > 1 ⇒ phân kỳ' },
    r3: { t: 'Σ n²/2ⁿ', a: function (n) { return n * n / Math.pow(2, n); }, L: 0.5, kl: 'L = ½ < 1 ⇒ hội tụ tuyệt đối' },
    r4: { t: 'Σ (−1)ⁿ·n/3ⁿ', a: function (n) { return (n % 2 ? -1 : 1) * n / Math.pow(3, n); }, L: 1 / 3, kl: 'L = ⅓ < 1 ⇒ hội tụ tuyệt đối' },
    r5: { t: 'Σ 1/n', a: function (n) { return 1 / n; }, L: 1, kl: 'L = 1: tiêu chuẩn không kết luận (thực tế phân kỳ)' },
    r6: { t: 'Σ (−1)ⁿ⁺¹/n', a: function (n) { return (n % 2 ? 1 : -1) / n; }, L: 1, kl: 'L = 1: tiêu chuẩn không kết luận (thực tế hội tụ có điều kiện)' }
  };
  GeoWidget.register('ch07_ti_so', function (ui, el) {
    var st = { k: 'r1', n: 6 };
    var cur = function () { return SETS[st.k]; };
    var pts = [];
    var rat = function (n) { return Math.abs(cur().a(n + 1) / cur().a(n)); };
    var sum = function (f, n) { var s = 0; for (var k = 1; k <= n; k++) s += f(k); return s; };
    var sel = ui.select({ label: 'Chuỗi', value: st.k, options: Object.keys(SETS).map(function (k) { return [k, SETS[k].t]; }), onChange: function (x) { st.k = x; B.build(draw); refresh(); } });
    var sN = ui.slider({ label: 'Chỉ số n', min: 1, max: NMAX, step: 1, value: st.n, decimals: 0, onInput: function (x) { st.n = Math.round(x); upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.n = 6; sN.set(6); upd(); }, 'btn secondary');
    var out = ui.readout([['a', 'aₙ'], ['r', '|aₙ₊₁/aₙ|'], ['L', 'L = lim |aₙ₊₁/aₙ|'], ['sa', 'Σ |aₖ| (k ≤ n)'], ['ss', 'Σ aₖ (k ≤ n)'], ['kl', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, 2.6, NMAX + 1.5, -0.3], axis: true, grid: true, keepAspect: false, aria: 'Tỉ số hai số hạng liên tiếp so với đường y = 1' });
    function refresh() {
      var s = cur(), n = st.n;
      out('a', F(s.a(n), 6)); out('r', F(rat(n), 5)); out('L', isFinite(s.L) ? F(s.L, 4) : '+∞');
      out('sa', F(sum(function (k) { return Math.abs(s.a(k)); }, n), 5)); out('ss', F(sum(s.a, n), 5)); out('kl', s.kl);
    }
    function upd() { for (var k = 1; k <= NMAX; k++) if (pts[k]) pts[k].setAttribute({ visible: k <= st.n }); if (B && B.board) B.board.update(); refresh(); }
    function draw(board, C) {
      var s = cur();
      board.create('line', [[0, 1], [1, 1]], { strokeColor: C.red, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      board.create('text', [NMAX * 0.7, 1.08, 'y = 1 (ngưỡng)'], { strokeColor: C.red, fixed: true, fontSize: 14 });
      if (isFinite(s.L) && s.L !== 1) board.create('line', [[0, s.L], [1, s.L]], { strokeColor: C.green, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      pts = [];
      for (var k = 1; k <= NMAX; k++) pts[k] = board.create('point', [k, rat(k)], { size: 3, fillColor: C.blue, strokeColor: C.blue, withLabel: false, fixed: true, highlight: false, visible: k <= st.n });
      board.create('point', [function () { return st.n; }, function () { return rat(st.n); }], { size: 6, fillColor: C.red, strokeColor: C.red, withLabel: false, fixed: true, highlight: false });
      board.create('text', [1, 2.45, 'chấm xanh: |aₙ₊₁/aₙ|; đường xanh lá: giới hạn L'], { strokeColor: C.blue, fixed: true, fontSize: 14 });
    }
    B.build(draw); refresh();
    el.__debug = function () { return { st: st, r: rat(st.n) }; };
  });
})();
