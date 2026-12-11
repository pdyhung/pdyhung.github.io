/* ch08_dao_tich_phan — đạo hàm / tích phân từng số hạng của chuỗi lũy thừa: chuỗi mới có cùng bán kính hội tụ. */
(function () {
  'use strict';
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 4 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function fact(k) { var r = 1; for (var i = 2; i <= k; i++) r *= i; return r; }
  function simpson(f, a, b, n) { n = n || 200; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  var SET = {
    d1: { t: 'Đạo hàm: 1/(1 − x)² = Σ (n+1)xⁿ', f: function (x) { return 1 / ((1 - x) * (1 - x)); }, g: function (x) { return 1 / (1 - x); }, term: function (n, x) { return (n + 1) * Math.pow(x, n); }, rel: 'Lấy đạo hàm từng số hạng của Σ xⁿ = 1/(1 − x)', R: 1 },
    i1: { t: 'Tích phân: −ln(1 − x) = Σ xⁿ⁺¹/(n+1)', f: function (x) { return -Math.log(1 - x); }, g: function (x) { return 1 / (1 - x); }, term: function (n, x) { return Math.pow(x, n + 1) / (n + 1); }, rel: 'Lấy tích phân từng số hạng của Σ xⁿ từ 0 đến x', R: 1 },
    i2: { t: 'Tích phân: ln(1 + x) = Σ (−1)ⁿ xⁿ⁺¹/(n+1)', f: function (x) { return Math.log(1 + x); }, g: function (x) { return 1 / (1 + x); }, term: function (n, x) { return (n % 2 ? -1 : 1) * Math.pow(x, n + 1) / (n + 1); }, rel: 'Lấy tích phân từng số hạng của Σ (−x)ⁿ = 1/(1 + x)', R: 1 },
    i3: { t: 'Tích phân: arctan x = Σ (−1)ⁿ x²ⁿ⁺¹/(2n+1)', f: Math.atan, g: function (x) { return 1 / (1 + x * x); }, term: function (n, x) { return (n % 2 ? -1 : 1) * Math.pow(x, 2 * n + 1) / (2 * n + 1); }, rel: 'Lấy tích phân từng số hạng của Σ (−x²)ⁿ = 1/(1 + x²)', R: 1 },
    i4: { t: 'Tích phân: ∫₀ˣ e^(−t²) dt = Σ (−1)ⁿ x²ⁿ⁺¹/(n!(2n+1))', f: function (x) { return simpson(function (t) { return Math.exp(-t * t); }, 0, x, 400); }, g: function (x) { return Math.exp(-x * x); }, term: function (n, x) { return (n % 2 ? -1 : 1) * Math.pow(x, 2 * n + 1) / (fact(n) * (2 * n + 1)); }, rel: 'Lấy tích phân từng số hạng của Σ (−1)ⁿ x²ⁿ/n! = e^(−x²)', R: Infinity }
  };
  GeoWidget.register('ch08_dao_tich_phan', function (ui, el) {
    var st = { k: 'i2', N: 4, x: 0.6, base: true };
    var cur = function () { return SET[st.k]; };
    function S(x, N) { var s = 0; for (var n = 0; n < N; n++) s += cur().term(n, x); return s; }
    var sel = ui.select({ label: 'Chuỗi', value: st.k, options: Object.keys(SET).map(function (k) { return [k, SET[k].t]; }), onChange: function (v) { st.k = v; upd(); } });
    var sN = ui.slider({ label: 'Số hạng N', min: 1, max: 15, step: 1, value: st.N, decimals: 0, onInput: function (v) { st.N = Math.round(v); upd(); } });
    var sX = ui.slider({ label: 'Điểm x (điểm cam)', min: -2.5, max: 2.5, step: 0.02, value: st.x, decimals: 2, onInput: function (v) { st.x = v; upd(); } });
    ui.checkbox('Hiện hàm gốc (nét tím, trước khi đạo hàm/tích phân)', st.base, function (v) { st.base = !!v; upd(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.k = 'i2'; sel.value = 'i2'; st.N = 4; st.x = 0.6; sN.set(4); sX.set(0.6); upd(); }, 'btn secondary');
    var out = ui.readout([['rel', 'Quan hệ'], ['R', 'Bán kính hội tụ (không đổi)'], ['sn', 'Tổng riêng Sₙ(x)'], ['fx', 'Giá trị đúng f(x)'], ['err', 'Sai số |f − Sₙ|'], ['last', 'Số hạng cuối']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 4, 3, -4], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số và tổng riêng của chuỗi sau khi đạo hàm hoặc tích phân từng số hạng' });
    var gX = null;
    function refresh() {
      var s = cur(), R = s.R, ok = R === Infinity || Math.abs(st.x) < R;
      out('rel', s.rel); out('R', R === Infinity ? '∞' : F(R, 2)); out('sn', F(S(st.x, st.N), 6));
      out('fx', F(s.f(st.x), 6)); out('err', ok ? F(Math.abs(s.f(st.x) - S(st.x, st.N)), 6) : 'ngoài khoảng hội tụ'); out('last', F(s.term(st.N - 1, st.x), 6));
    }
    function upd() { if (B && B.board) { if (gX) gX.moveTo([st.x, 0]); B.board.update(); } refresh(); }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return st.base ? cur().g(x) : NaN; }], { strokeColor: C.purple, strokeWidth: 2, dash: 2, highlight: false, fixed: true });
      board.create('functiongraph', [function (x) { return cur().f(x); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false, fixed: true });
      board.create('functiongraph', [function (x) { return S(x, st.N); }], { strokeColor: C.orange, strokeWidth: 3, highlight: false, fixed: true });
      gX = board.create('glider', [st.x, 0, board.defaultAxes.x], { name: 'x', size: 5, color: C.orange, label: { offset: [4, 14] } });
      gX.on('drag', function () { st.x = Math.max(-2.5, Math.min(2.5, gX.X())); sX.set(st.x); board.update(); refresh(); });
      gX.on('up', upd);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, S: S(st.x, st.N), f: cur().f(st.x) }; };
  });
})();
