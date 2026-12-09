/* ch02_tiem_can_dung — f(x) = c/(x − a)^n: cho x tiến tới a, f(x) tăng không giới hạn */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var val = function (t, d) { return typeof t === 'function' ? t() : (t == null ? d : t); };
  function hole(board, C, xy, col) {
    return board.create('point', xy, { name: '', fixed: true, size: 4, strokeWidth: 2, strokeColor: col, fillColor: C.bg, highlightFillColor: C.bg, highlightStrokeColor: col, showInfobox: false });
  }
  function dot(board, C, xy, col, name) {
    return board.create('point', xy, { name: name || '', fixed: true, size: 4, strokeColor: col, fillColor: col, showInfobox: false });
  }
  /* đường cong lấy mẫu theo khung nhìn, ngắt nét khi hàm vô cực/không xác định */
  function sampled(board, fx, col, w, lo, hi, dash) {
    var c = board.create('curve', [[0], [0]], { strokeColor: col, strokeWidth: w, highlight: false, fixed: true, dash: dash || 0 });
    c.updateDataArray = function () {
      var bb = board.getBoundingBox(), a = Math.max(bb[0], val(lo, -Infinity)), b = Math.min(bb[2], val(hi, Infinity)), xs = [], ys = [], n = 1600;
      for (var i = 0; i <= n; i++) {
        var x = a + (b - a) * i / n, y = fx(x);
        if (!isFinite(y) || Math.abs(y) > 1e4) { xs.push(NaN); ys.push(NaN); } else { xs.push(x); ys.push(y); }
      }
      this.dataX = xs; this.dataY = ys;
    };
    return c;
  }
  function vline(board, C, xf, col) {
    return board.create('line', [[xf, 0], [xf, 1]], { strokeColor: col, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
  }
  function hline(board, C, yf, col) {
    return board.create('line', [[0, yf], [1, yf]], { strokeColor: col, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
  }

  GeoWidget.register('ch02_tiem_can_dung', function (ui, el) {
    var D = { c: 1, a: 1, n: 1, x: 1.5 };
    var st = { c: D.c, a: D.a, n: D.n, x: D.x };
    var f = function (x) { return st.c / Math.pow(x - st.a, st.n); };
    var sn = ui.select({ label: 'Số mũ n của mẫu', value: String(st.n), options: [['1', 'n = 1:  f(x) = c/(x − a)'], ['2', 'n = 2:  f(x) = c/(x − a)²']], onChange: function (v) { st.n = +v; view(); } });
    var sc = ui.slider({ label: 'Hệ số c', min: -3, max: 3, step: 0.5, value: st.c, decimals: 1, onInput: function (v) { if (v === 0) { v = 0.5; sc.set(v); } st.c = v; view(); } });
    var sa = ui.slider({ label: 'Vị trí a', min: -3, max: 3, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; if (Math.abs(st.x - v) < 1e-6) st.x = v + 0.5; view(); } });
    var nx = ui.number({ label: 'Điểm x (gõ số hoặc kéo điểm trên đồ thị)', value: st.x, min: -20, max: 20, step: 0.001, onChange: function (v) { setX(v); view(); } });
    var row = ui.row();
    ui.button(row, 'x → a⁺ (khoảng cách ÷ 10)', function () { setX(st.a + Math.max(1e-6, Math.abs(st.x - st.a) / 10)); view(); }, 'btn secondary');
    ui.button(row, 'x → a⁻ (khoảng cách ÷ 10)', function () { setX(st.a - Math.max(1e-6, Math.abs(st.x - st.a) / 10)); view(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.c = D.c; st.a = D.a; st.n = D.n; st.x = D.x; sn.value = String(st.n); sc.set(st.c); sa.set(st.a); view(); }, 'btn secondary');
    var out = ui.readout([['x', 'x'], ['d', 'Khoảng cách x − a'], ['fx', 'f(x)'], ['Ll', 'lim f(x) khi x → a⁻'], ['Lr', 'lim f(x) khi x → a⁺'], ['ta', 'Tiệm cận đứng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 8, 6, -8], axis: true, grid: true, keepAspect: false, hint: 'Kéo điểm cam trên đồ thị về phía đường x = a', aria: 'Đồ thị c/(x−a)^n với tiệm cận đứng x = a' });
    var P;
    function setX(v) { v = clamp(v, -20, 20); if (Math.abs(v - st.a) < 1e-6) v = st.a + (st.x >= st.a ? 1e-6 : -1e-6); st.x = v; nx.value = String(+v.toFixed(6)); }
    function inf(s) { return s > 0 ? '+∞' : '−∞'; }
    function refresh() {
      var sg = st.c > 0 ? 1 : -1;
      out('x', F(st.x, 6)); out('d', F(st.x - st.a, 6)); out('fx', Math.abs(f(st.x)) > 1e7 ? (f(st.x) > 0 ? '> 10⁷' : '< −10⁷') : F(f(st.x), 3));
      out('Ll', inf(st.n % 2 ? -sg : sg)); out('Lr', inf(sg)); out('ta', 'x = ' + F(st.a, 1));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) B.build(draw); refresh(); }
    function draw(board, C) {
      sampled(board, f, C.blue, 3, -Infinity, function () { return st.a - 1e-9; });
      sampled(board, f, C.blue, 3, function () { return st.a + 1e-9; }, Infinity);
      vline(board, C, function () { return st.a; }, C.red);
      P = board.create('point', [st.x, f(st.x)], { name: '', size: 6, color: C.orange, showInfobox: false });
      var Q = board.create('point', [function () { return P.X(); }, 0], { name: '', size: 3, color: C.orange, fixed: true });
      board.create('segment', [P, Q], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5 });
      P.on('drag', function () { setX(P.X()); P.moveTo([st.x, f(st.x)]); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
