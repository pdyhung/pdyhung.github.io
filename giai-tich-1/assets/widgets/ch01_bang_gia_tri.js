/* ch01_bang_gia_tri — ước lượng giới hạn (hai phía, một phía) từ đồ thị và bảng giá trị */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function hole(board, C, xy, col) {
    return board.create('point', xy, { name: '', fixed: true, size: 4, strokeWidth: 2, strokeColor: col, fillColor: C.bg, highlightFillColor: C.bg, highlightStrokeColor: col, showInfobox: false });
  }
  function dot(board, C, xy, col, name) {
    return board.create('point', xy, { name: name || '', fixed: true, size: 4, strokeColor: col, fillColor: col, showInfobox: false });
  }

  var FN = {
    sinc: { a: 0, f: function (x) { return x === 0 ? NaN : Math.sin(x) / x; }, pieces: [[function (x) { return x === 0 ? 1 : Math.sin(x) / x; }, -20, 20]], holes: [[0, 1]], dots: [], bbox: [-10, 1.6, 10, -0.6] },
    sqrt: { a: 0, f: function (x) { return x === 0 || x < -4 ? NaN : (Math.sqrt(x + 4) - 2) / x; }, pieces: [[function (x) { return 1 / (Math.sqrt(x + 4) + 2); }, -4, 40]], holes: [[0, 0.25]], dots: [], bbox: [-4.5, 0.6, 8, -0.1] },
    cosx: { a: 0, f: function (x) { return x === 0 ? NaN : (1 - Math.cos(x)) / (x * x); }, pieces: [[function (x) { return x === 0 ? 0.5 : (1 - Math.cos(x)) / (x * x); }, -20, 20]], holes: [[0, 0.5]], dots: [], bbox: [-9, 0.7, 9, -0.1] },
    jump: { a: 1, f: function (x) { return x < 1 ? x + 1 : (x - 1) * (x - 1); }, pieces: [[function (x) { return x + 1; }, -5, 1], [function (x) { return (x - 1) * (x - 1); }, 1, 6]], holes: [[1, 2]], dots: [[1, 0]], bbox: [-2.5, 4.5, 4, -1] },
    remov: { a: 2, f: function (x) { return x === 2 ? 1 : x * x; }, pieces: [[function (x) { return x * x; }, -5, 5]], holes: [[2, 4]], dots: [[2, 1]], bbox: [-1.5, 7, 4, -1] }
  };
  GeoWidget.register('ch01_bang_gia_tri', function (ui, el) {
    var D = { fn: 'sinc', x: 1.5, h: 0.1 };
    var st = { fn: D.fn, x: D.x, h: D.h };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: [['sinc', 'sin x / x, x → 0'], ['sqrt', '(√(x + 4) − 2) / x, x → 0'], ['cosx', '(1 − cos x) / x², x → 0'], ['jump', 'x + 1 nếu x < 1; (x − 1)² nếu x ≥ 1'], ['remov', 'x² nếu x ≠ 2; f(2) = 1']], onChange: function (v) { st.fn = v; st.x = FN[v].a + 1.5; sx.set(st.x); view(); } });
    var sx = ui.slider({ label: 'Hoành độ x của điểm P', min: -4, max: 6, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = v; if (Q) Q.moveTo([st.x, 0]); refresh(); } });
    var sh = ui.slider({ label: 'Bước h của bảng', min: 0.001, max: 1, step: 0.001, value: st.h, decimals: 3, onInput: function (v) { st.h = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; st.x = D.x; st.h = D.h; sel.value = st.fn; sx.set(st.x); sh.set(st.h); view(); }, 'btn secondary');
    var out = ui.readout([['P', 'Điểm P (x; f(x))'], ['l', 'f(a − h) ; f(a − h/10) ; f(a − h/100)'], ['r', 'f(a + h) ; f(a + h/10) ; f(a + h/100)'], ['Ll', 'Ước lượng giới hạn bên trái'], ['Lr', 'Ước lượng giới hạn bên phải'], ['fa', 'Giá trị f(a)'], ['kl', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: FN.sinc.bbox, axis: true, grid: false, keepAspect: false, aria: 'Đồ thị hàm số và bảng giá trị hai phía của a' });
    var Q;
    function fn() { return FN[st.fn]; }
    function est(v) { return Math.round(v * 1000) / 1000; }
    function refresh() {
      var o = fn(), a = o.a, h = st.h, y = o.f(st.x);
      out('P', '(' + F(st.x, 2) + '; ' + (isFinite(y) ? F(y, 4) : 'không xác định') + ')');
      out('l', [h, h / 10, h / 100].map(function (d) { return F(o.f(a - d), 5); }).join(' ; '));
      out('r', [h, h / 10, h / 100].map(function (d) { return F(o.f(a + d), 5); }).join(' ; '));
      var L1 = est(o.f(a - 1e-4)), L2 = est(o.f(a + 1e-4));
      out('Ll', 'lim (x → ' + a + '⁻) ≈ ' + F(L1)); out('Lr', 'lim (x → ' + a + '⁺) ≈ ' + F(L2));
      var fa = o.f(a); out('fa', isFinite(fa) ? F(fa) : 'không xác định');
      out('kl', Math.abs(L1 - L2) < 2e-3 ? 'Hai phía bằng nhau: lim f(x) ≈ ' + F(L1) + (isFinite(fa) && Math.abs(fa - L1) > 1e-6 ? ' (khác f(a))' : '') : 'Hai phía khác nhau: giới hạn không tồn tại');
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(fn().bbox, false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var o = fn();
      o.pieces.forEach(function (p) { board.create('functiongraph', [p[0], p[1], p[2]], { strokeColor: C.blue, strokeWidth: 3, highlight: false }); });
      board.create('line', [[o.a, 0], [o.a, 1]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
      o.holes.forEach(function (p) { hole(board, C, p, C.blue); });
      o.dots.forEach(function (p) { dot(board, C, p, C.blue); });
      Q = board.create('glider', [st.x, 0, board.defaultAxes.x], { name: 'x', size: 5, color: C.orange, label: { offset: [4, -16] } });
      var P = board.create('point', [function () { return Q.X(); }, function () { var v = o.f(Q.X()); return isFinite(v) ? v : NaN; }], { name: 'P', size: 4, color: C.orange, fixed: true });
      board.create('segment', [Q, P], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5 });
      Q.on('drag', function () { st.x = Math.round(Q.X() * 100) / 100; sx.set(st.x); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
