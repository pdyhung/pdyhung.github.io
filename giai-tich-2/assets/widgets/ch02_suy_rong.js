/* ch02_suy_rong — tích phân suy rộng ∫ x^(−p) dx: kéo cận tới vô cùng hoặc tới điểm kì dị */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function region(board, top, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 140, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } X.push(Bb); Y.push(0); X.push(A); Y.push(0); this.dataX = X; this.dataY = Y; }; return c; }
  GeoWidget.register('ch02_suy_rong', function (ui, el) {
    var st = { type: 'inf', p: 2, k: 1 };
    var f = function (x) { return Math.pow(x, -st.p); };
    var val = function () {
      var p = st.p, c = Math.pow(10, st.k), eps = Math.abs(p - 1) < 1e-9;
      if (st.type === 'inf') return eps ? Math.log(c) : (Math.pow(c, 1 - p) - 1) / (1 - p);
      var e = 1 / c; return eps ? -Math.log(e) : (1 - Math.pow(e, 1 - p)) / (1 - p);
    };
    var conv = function () { return st.type === 'inf' ? st.p > 1 + 1e-9 : st.p < 1 - 1e-9; };
    var lim = function () { return st.type === 'inf' ? 1 / (st.p - 1) : 1 / (1 - st.p); };
    var sel = ui.select({ label: 'Loại suy rộng', value: st.type, options: [['inf', '∫₁^b dx/xᵖ, cho b → ∞'], ['zero', '∫_ε^1 dx/xᵖ, cho ε → 0⁺']], onChange: function (v) { st.type = v; view(); } });
    var sp = ui.slider({ label: 'Số mũ p', min: 0.2, max: 3, step: 0.05, value: st.p, decimals: 2, onInput: function (v) { st.p = v; refresh(); } });
    var sk = ui.slider({ label: 'k (b = 10ᵏ hoặc ε = 10⁻ᵏ)', min: 0, max: 6, step: 0.1, value: st.k, decimals: 1, onInput: function (v) { st.k = v; place(); refresh(); } });
    var out = ui.readout([['lim', 'Cận hiện tại (b hoặc ε)'], ['I', 'Diện tích đã cắt'], ['L', 'Giới hạn khi k → ∞'], ['gap', 'Phần còn thiếu so với giới hạn'], ['v', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 2, 21, -0.5], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị 1/x^p và vùng diện tích bị cắt tại cận b hoặc ε' });
    var G;
    function bb() { return st.type === 'inf' ? [-1, 2, 21, -0.5] : [-0.1, 9, 1.3, -1]; }
    function pos() { var c = Math.pow(10, st.k); return st.type === 'inf' ? Math.min(c, 20.5) : Math.max(1 / c, 0.003); }
    function place() { if (G) G.moveTo([pos(), 0]); }
    function refresh() {
      var c = Math.pow(10, st.k), I = val();
      out('lim', st.type === 'inf' ? 'b = ' + F(c, 2) : 'ε = ' + F(1 / c, 6)); out('I', F(I, 5));
      if (conv()) { out('L', F(lim(), 5)); out('gap', F(lim() - I, 6)); out('v', 'hội tụ'); } else { out('L', '+∞'); out('gap', '∞'); out('v', 'phân kỳ (diện tích tăng mãi)'); }
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(bb(), false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var lo = st.type === 'inf' ? 1 : 0.003, hi = st.type === 'inf' ? 21 : 1.3;
      board.create('functiongraph', [f, lo, hi], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      region(board, function (x) { return Math.min(f(x), 1e4); }, function () { return st.type === 'inf' ? 1 : Math.max(1 / Math.pow(10, st.k), 0.003); }, function () { return st.type === 'inf' ? Math.min(Math.pow(10, st.k), 21) : 1; }, { fillColor: C.green, fillOpacity: 0.3 });
      G = board.create('glider', [pos(), 0, board.defaultAxes.x], { name: st.type === 'inf' ? 'b' : 'ε', size: 5, color: C.orange, label: { offset: [-4, -16] } });
      G.on('drag', function () {
        var x = G.X(); if (st.type === 'inf') { x = clamp(x, 1, 20); st.k = Math.log10(x); } else { x = clamp(x, 0.003, 1); st.k = -Math.log10(x); }
        st.k = Math.round(st.k * 10) / 10; sk.set(st.k); refresh();
      });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
