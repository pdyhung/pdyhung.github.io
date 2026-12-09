/* ch02_lien_tuc_diem — kiểm tra ba điều kiện liên tục tại x = a, kéo giá trị f(a) */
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
    poly: { t: 'f(x) = x² − x  (x ≠ a)', h: function (x, a) { return x * x - x; }, Ll: function (a) { return a * a - a; }, Lr: function (a) { return a * a - a; } },
    rem:  { t: 'f(x) = (x² − a²)/(x − a) = x + a  (x ≠ a)', h: function (x, a) { return x + a; }, Ll: function (a) { return 2 * a; }, Lr: function (a) { return 2 * a; } },
    jump: { t: 'f(x) = x nếu x < a;  x + 2 nếu x > a', h: function (x, a) { return x < a ? x : x + 2; }, Ll: function (a) { return a; }, Lr: function (a) { return a + 2; } }
  };
  GeoWidget.register('ch02_lien_tuc_diem', function (ui, el) {
    var D = { fn: 'rem', a: 2, m: 3 };
    var st = { fn: D.fn, a: D.a, m: D.m };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: Object.keys(FAM).map(function (k) { return [k, FAM[k].t]; }), onChange: function (v) { st.fn = v; view(); } });
    var sa = ui.slider({ label: 'Điểm a', min: -3, max: 3, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; view(); } });
    var sm = ui.slider({ label: 'Giá trị f(a) (kéo điểm vàng hoặc gõ số)', min: -6, max: 12, step: 0.1, value: st.m, decimals: 1, onInput: function (v) { st.m = v; if (P) P.moveTo([st.a, st.m]); refresh(); } });
    var row = ui.row();
    ui.button(row, 'Đặt f(a) = giới hạn trái', function () { st.m = +fam().Ll(st.a).toFixed(2); sm.set(st.m); view(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; st.a = D.a; st.m = D.m; sel.value = st.fn; sa.set(st.a); sm.set(st.m); view(); }, 'btn secondary');
    var out = ui.readout([['Ll', 'Giới hạn trái lim f(x), x → a⁻'], ['Lr', 'Giới hạn phải lim f(x), x → a⁺'], ['fa', 'Giá trị f(a)'], ['c1', 'Điều kiện 1: f(a) xác định'], ['c2', 'Điều kiện 2: giới hạn tồn tại'], ['c3', 'Điều kiện 3: giới hạn = f(a)'], ['kq', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 9, 6, -5], axis: true, grid: true, keepAspect: false, hint: 'Kéo điểm vàng lên xuống để đổi f(a)', aria: 'Đồ thị hàm số có thể gián đoạn tại a; điểm vàng là (a; f(a))' });
    var P;
    function fam() { return FAM[st.fn]; }
    function refresh() {
      var f = fam(), a = st.a, Ll = f.Ll(a), Lr = f.Lr(a), ex = Math.abs(Ll - Lr) < 1e-9, eq = ex && Math.abs(Ll - st.m) < 0.005;
      out('Ll', F(Ll, 2)); out('Lr', F(Lr, 2)); out('fa', F(st.m, 2));
      out('c1', '✔ có'); out('c2', ex ? '✔ tồn tại (= ' + F(Ll, 2) + ')' : '✘ không tồn tại (hai phía khác nhau)');
      out('c3', !ex ? '✘ (không có giới hạn)' : (eq ? '✔ bằng nhau' : '✘ ' + F(Ll, 2) + ' ≠ ' + F(st.m, 2)));
      out('kq', eq ? 'f liên tục tại x = ' + F(a, 1) : 'f gián đoạn tại x = ' + F(a, 1));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) B.build(draw); refresh(); }
    function draw(board, C) {
      var f = fam(), a = st.a;
      sampled(board, function (x) { return f.h(x, a); }, C.blue, 3, -Infinity, function () { return st.a - 1e-9; });
      sampled(board, function (x) { return f.h(x, a); }, C.blue, 3, function () { return st.a + 1e-9; }, Infinity);
      vline(board, C, function () { return st.a; }, C.muted);
      var Ll = f.Ll(a), Lr = f.Lr(a);
      hole(board, C, [a, Ll], C.blue);
      if (Math.abs(Ll - Lr) > 1e-9) hole(board, C, [a, Lr], C.blue);
      P = board.create('point', [a, st.m], { name: 'f(a)', size: 6, color: C.yellow, showInfobox: false });
      P.on('drag', function () { st.m = Math.round(clamp(P.Y(), -6, 12) * 100) / 100; P.moveTo([st.a, st.m]); sm.set(st.m); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
