/* ch02_tiem_can_ngang — hàm hữu tỉ: x ra xa, f(x) tiến về tiệm cận ngang (nếu có) */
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

  var FAM = {
    same: { t: 'Cùng bậc: f(x) = (a·x² + x)/(c·x² + 1)', f: function (x, a, c) { return (a * x * x + x) / (c * x * x + 1); }, L: function (a, c) { return a / c; } },
    less: { t: 'Tử bậc thấp hơn: f(x) = (a·x + 1)/(c·x² + 1)', f: function (x, a, c) { return (a * x + 1) / (c * x * x + 1); }, L: function () { return 0; } },
    more: { t: 'Tử bậc cao hơn: f(x) = (a·x² + 1)/(c·x + 1)', f: function (x, a, c) { return (a * x * x + 1) / (c * x + 1); }, L: function () { return null; } }
  };
  GeoWidget.register('ch02_tiem_can_ngang', function (ui, el) {
    var D = { fn: 'same', a: 2, c: 1, x: 3 };
    var st = { fn: D.fn, a: D.a, c: D.c, x: D.x };
    var sel = ui.select({ label: 'So sánh bậc tử và mẫu', value: st.fn, options: Object.keys(FAM).map(function (k) { return [k, FAM[k].t]; }), onChange: function (v) { st.fn = v; view(); } });
    var sa = ui.slider({ label: 'Hệ số a', min: -4, max: 4, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; view(); } });
    var sc = ui.slider({ label: 'Hệ số c (> 0)', min: 0.5, max: 4, step: 0.5, value: st.c, decimals: 1, onInput: function (v) { st.c = v; view(); } });
    var nx = ui.number({ label: 'Điểm x (gõ số rất lớn, vd 1000 hoặc −5000; hoặc kéo điểm cam)', value: st.x, min: -1000000, max: 1000000, step: 1, onChange: function (v) { st.x = v; view(); } });
    var row = ui.row();
    ui.button(row, 'x × 10', function () { st.x = clamp(st.x * 10, -1e6, 1e6); nx.value = String(st.x); view(); }, 'btn secondary');
    ui.button(row, 'x → −x', function () { st.x = -st.x; nx.value = String(st.x); view(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; st.a = D.a; st.c = D.c; st.x = D.x; sel.value = st.fn; sa.set(st.a); sc.set(st.c); nx.value = String(st.x); view(); }, 'btn secondary');
    var out = ui.readout([['x', 'x'], ['fx', 'f(x)'], ['err', '|f(x) − L|'], ['Lp', 'lim f(x) khi x → +∞'], ['Lm', 'lim f(x) khi x → −∞'], ['ha', 'Tiệm cận ngang']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 8, 10, -8], axis: true, grid: true, keepAspect: false, hint: 'Kéo điểm cam theo trục Ox (trong khung), hoặc gõ x lớn vào ô số', aria: 'Đồ thị hàm hữu tỉ và tiệm cận ngang' });
    var P;
    function fam() { return FAM[st.fn]; }
    function lims() {
      var a = st.a, c = st.c;
      if (st.fn === 'more') { if (a === 0) return { p: 0, m: 0, L: 0 }; var s = Math.sign(a); return { p: s * Infinity, m: -s * Infinity, L: null }; }
      var L = fam().L(a, c); return { p: L, m: L, L: L };
    }
    function txt(v) { return v === Infinity ? '+∞' : (v === -Infinity ? '−∞' : F(v, 3)); }
    function refresh() {
      var f = fam().f, y = f(st.x, st.a, st.c), l = lims();
      out('x', F(st.x, 0)); out('fx', F(y, 6)); out('err', l.L == null ? 'không có L' : F(Math.abs(y - l.L), 6));
      out('Lp', txt(l.p)); out('Lm', txt(l.m)); out('ha', l.L == null ? 'không có tiệm cận ngang' : 'y = ' + F(l.L, 3));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) B.build(draw); refresh(); }
    function draw(board, C) {
      var f = fam().f, l = lims(), g = function (x) { return f(x, st.a, st.c); };
      if (st.fn === 'more') {
        var z = -1 / st.c;
        sampled(board, g, C.blue, 3, -Infinity, z - 1e-9); sampled(board, g, C.blue, 3, z + 1e-9, Infinity);
        vline(board, C, z, C.red);
      } else sampled(board, g, C.blue, 3, -Infinity, Infinity);
      if (l.L != null) hline(board, C, l.L, C.yellow);
      P = board.create('point', [clamp(st.x, -10, 10), g(clamp(st.x, -10, 10))], { name: '', size: 6, color: C.orange, showInfobox: false });
      var Q = board.create('point', [function () { return P.X(); }, 0], { name: '', size: 3, color: C.orange, fixed: true });
      board.create('segment', [P, Q], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5 });
      P.on('drag', function () { st.x = Math.round(clamp(P.X(), -10, 10) * 10) / 10; nx.value = String(st.x); P.moveTo([st.x, g(st.x)]); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
