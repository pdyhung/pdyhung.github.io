/* ch02_gian_doan — phân loại gián đoạn: khử được, bước nhảy, vô cực, dao động */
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

  var NM = { none: 'liên tục tại a', rem: 'gián đoạn khử được (removable)', jump: 'gián đoạn bước nhảy (jump)', inf: 'gián đoạn vô cực (infinite)', osc: 'gián đoạn dao động (oscillating)' };
  var FAM = {
    rem:  { t: 'Khử được: f(x) = x + 1 (x ≠ a), f(a) = a + 1 + s', s: 'Độ lệch s của f(a)', f: function (x, a, s) { return x + 1; } },
    jump: { t: 'Bước nhảy: f(x) = x (x < a), x + s (x ≥ a)', s: 'Bước nhảy s', f: function (x, a, s) { return x < a ? x : x + s; } },
    inf:  { t: 'Vô cực: f(x) = s/(x − a)', s: 'Hệ số s', f: function (x, a, s) { return s / (x - a); } },
    osc:  { t: 'Dao động: f(x) = s·sin(1/(x − a))', s: 'Biên độ s', f: function (x, a, s) { return s * Math.sin(1 / (x - a)); } }
  };
  function info(fn, a, s) {
    var z = Math.abs(s) < 1e-9;
    if (fn === 'rem') return { Ll: a + 1, Lr: a + 1, fa: a + 1 + s, kind: z ? 'none' : 'rem' };
    if (fn === 'jump') return { Ll: a, Lr: a + s, fa: a + s, kind: z ? 'none' : 'jump' };
    if (fn === 'inf') return z ? { Ll: 0, Lr: 0, fa: 0, kind: 'none' } : { Ll: -Math.sign(s) * Infinity, Lr: Math.sign(s) * Infinity, fa: null, kind: 'inf' };
    return z ? { Ll: 0, Lr: 0, fa: 0, kind: 'none' } : { Ll: NaN, Lr: NaN, fa: 0, kind: 'osc' };
  }
  function lim(v) { return isNaN(v) ? 'không tồn tại' : (v === Infinity ? '+∞' : (v === -Infinity ? '−∞' : F(v, 2))); }
  GeoWidget.register('ch02_gian_doan', function (ui, el) {
    var D = { fn: 'jump', a: 1, s: 2 };
    var st = { fn: D.fn, a: D.a, s: D.s };
    var sel = ui.select({ label: 'Loại hàm', value: st.fn, options: Object.keys(FAM).map(function (k) { return [k, FAM[k].t]; }), onChange: function (v) { st.fn = v; view(); } });
    var sa = ui.slider({ label: 'Điểm a (kéo điểm A trên trục hoặc gõ số)', min: -3, max: 3, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; view(); } });
    var ss = ui.slider({ label: 'Tham số s', min: -3, max: 3, step: 0.1, value: st.s, decimals: 1, onInput: function (v) { st.s = v; view(); } });
    var row = ui.row();
    ui.button(row, 'Cho s = 0', function () { st.s = 0; ss.set(0); view(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; st.a = D.a; st.s = D.s; sel.value = st.fn; sa.set(st.a); ss.set(st.s); view(); }, 'btn secondary');
    var out = ui.readout([['Ll', 'Giới hạn trái (x → a⁻)'], ['Lr', 'Giới hạn phải (x → a⁺)'], ['fa', 'Giá trị f(a)'], ['kind', 'Loại'], ['why', 'Lí do']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 5, 6, -5], axis: true, grid: true, keepAspect: false, hint: 'Kéo điểm A trên trục Ox để đổi a', aria: 'Đồ thị hàm số gián đoạn tại a, kèm phân loại' });
    var A;
    function refresh() {
      var i = info(st.fn, st.a, st.s);
      out('Ll', lim(i.Ll)); out('Lr', lim(i.Lr)); out('fa', i.fa == null ? 'không xác định' : F(i.fa, 2)); out('kind', NM[i.kind]);
      var why = { none: 'ba điều kiện liên tục đều thỏa', rem: 'hai giới hạn bằng nhau nhưng khác f(a)', jump: 'hai giới hạn hữu hạn nhưng khác nhau', inf: 'giới hạn là vô cực, đồ thị có tiệm cận đứng x = a', osc: 'f dao động mãi, không dần tới số nào' };
      out('why', why[i.kind]);
      if (B && B.board) B.board.update();
    }
    function view() { if (B) B.build(draw); refresh(); }
    function draw(board, C) {
      var f = FAM[st.fn], a = st.a, s = st.s, i = info(st.fn, a, s);
      var g = function (x) { return f.f(x, a, s); };
      sampled(board, g, C.blue, 3, -Infinity, function () { return st.a - 1e-9; });
      sampled(board, g, C.blue, 3, function () { return st.a + 1e-9; }, Infinity);
      if (i.kind !== 'none') vline(board, C, function () { return st.a; }, i.kind === 'inf' ? C.red : C.muted);
      if (i.kind === 'rem') { hole(board, C, [a, a + 1], C.blue); dot(board, C, [a, i.fa], C.yellow, 'f(a)'); }
      if (i.kind === 'jump') { hole(board, C, [a, a], C.blue); dot(board, C, [a + s, a + s], C.blue); }
      if (i.kind === 'osc') { dot(board, C, [a, 0], C.yellow, 'f(a)'); }
      A = board.create('point', [a, 0], { name: 'a', size: 5, color: C.orange, showInfobox: false, label: { offset: [6, -16] } });
      A.on('drag', function () { st.a = clamp(Math.round(A.X() * 2) / 2, -3, 3); A.moveTo([st.a, 0]); sa.set(st.a); view(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
