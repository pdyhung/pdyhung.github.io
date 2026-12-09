/* ch02_gia_tri_trung_gian — định lý giá trị trung gian: chọn mức k, chia đôi từng bước tìm c */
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
    cub: { t: 'f(x) = x³ − x − 1', f: function (x) { return x * x * x - x - 1; }, bb: [-1, 6, 3, -4], a: 1, b: 2, k: 2 },
    cos: { t: 'f(x) = cos x', f: function (x) { return Math.cos(x); }, bb: [-0.5, 1.6, 3.5, -1.6], a: 0, b: 3, k: 0 },
    sq:  { t: 'f(x) = x²', f: function (x) { return x * x; }, bb: [-1, 11, 4, -2], a: 0, b: 3, k: 5 }
  };
  GeoWidget.register('ch02_gia_tri_trung_gian', function (ui, el) {
    var st = { fn: 'cub', a: 1, b: 2, k: 2, lo: 1, hi: 2, n: 0 };
    var sel = ui.select({ label: 'Hàm liên tục', value: st.fn, options: Object.keys(FAM).map(function (k) { return [k, FAM[k].t]; }), onChange: function (v) { var d = FAM[v]; st.fn = v; st.a = d.a; st.b = d.b; st.k = d.k; sa.set(st.a); sb.set(st.b); sk.set(st.k); reset(); } });
    var sa = ui.slider({ label: 'Đầu mút a', min: -1, max: 3, step: 0.1, value: st.a, decimals: 1, onInput: function (v) { st.a = Math.min(v, st.b - 0.1); reset(); } });
    var sb = ui.slider({ label: 'Đầu mút b', min: 0, max: 3.5, step: 0.1, value: st.b, decimals: 1, onInput: function (v) { st.b = Math.max(v, st.a + 0.1); reset(); } });
    var sk = ui.slider({ label: 'Mức k', min: -3, max: 10, step: 0.1, value: st.k, decimals: 1, onInput: function (v) { st.k = v; reset(); } });
    var row = ui.row();
    ui.button(row, 'Chia đôi 1 bước', function () { bisect(1); }, 'btn');
    ui.button(row, 'Chia đôi 5 bước', function () { bisect(5); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại khoảng', function () { reset(); }, 'btn secondary');
    var out = ui.readout([['fa', 'f(a)'], ['fb', 'f(b)'], ['ok', 'k nằm giữa f(a) và f(b)?'], ['n', 'Số lần chia đôi'], ['I', 'Khoảng chứa c: [lo; hi]'], ['w', 'Độ rộng hi − lo'], ['c', 'c ≈ (lo + hi)/2'], ['fc', 'f(c)']]);
    var B = GeoWidget.board2d(ui, { bbox: FAM.cub.bb, axis: true, grid: true, keepAspect: false, hint: 'Kéo điểm A, B (xanh) dọc đồ thị; đường vàng là mức y = k', aria: 'Chia đôi khoảng để tìm c sao cho f(c) = k' });
    var A, Bp;
    function f(x) { return FAM[st.fn].f(x); }
    function between() { var u = f(st.a), v = f(st.b); return Math.min(u, v) <= st.k && st.k <= Math.max(u, v); }
    function reset() { st.lo = st.a; st.hi = st.b; st.n = 0; if (B) { B.board && B.board.setBoundingBox(FAM[st.fn].bb, false); B.build(draw); } refresh(); }
    function bisect(times) {
      if (!between()) return;
      for (var i = 0; i < times; i++) {
        var m = (st.lo + st.hi) / 2, g = function (x) { return f(x) - st.k; };
        if (g(st.lo) * g(m) <= 0) st.hi = m; else st.lo = m;
        st.n++;
      }
      if (B) B.build(draw); refresh();
    }
    function refresh() {
      var ok = between(), c = (st.lo + st.hi) / 2;
      out('fa', F(f(st.a), 4)); out('fb', F(f(st.b), 4));
      out('ok', ok ? '✔ có: tồn tại c trong [a; b] với f(c) = k' : '✘ không: định lý không cho kết luận');
      out('n', String(st.n)); out('I', '[' + F(st.lo, 5) + '; ' + F(st.hi, 5) + ']'); out('w', F(st.hi - st.lo, 6)); out('c', F(c, 6)); out('fc', F(f(c), 6));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      sampled(board, f, C.blue, 3, -Infinity, Infinity);
      hline(board, C, function () { return st.k; }, C.yellow);
      var lo = board.create('segment', [[function () { return st.lo; }, 0], [function () { return st.lo; }, function () { return f(st.lo); }]], { strokeColor: C.orange, strokeWidth: 2, fixed: true, highlight: false });
      var hi = board.create('segment', [[function () { return st.hi; }, 0], [function () { return st.hi; }, function () { return f(st.hi); }]], { strokeColor: C.green, strokeWidth: 2, fixed: true, highlight: false });
      board.create('point', [function () { return (st.lo + st.hi) / 2; }, function () { return f((st.lo + st.hi) / 2); }], { name: 'c', size: 4, color: C.purple, fixed: true, showInfobox: false });
      A = board.create('point', [st.a, f(st.a)], { name: 'A', size: 5, color: C.blue, showInfobox: false });
      Bp = board.create('point', [st.b, f(st.b)], { name: 'B', size: 5, color: C.blue, showInfobox: false });
      A.on('drag', function () { st.a = Math.round(clamp(A.X(), -1, st.b - 0.1) * 10) / 10; A.moveTo([st.a, f(st.a)]); sa.set(st.a); st.lo = st.a; st.hi = st.b; st.n = 0; refresh(); });
      Bp.on('drag', function () { st.b = Math.round(clamp(Bp.X(), st.a + 0.1, 3.5) * 10) / 10; Bp.moveTo([st.b, f(st.b)]); sb.set(st.b); st.lo = st.a; st.hi = st.b; st.n = 0; refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
