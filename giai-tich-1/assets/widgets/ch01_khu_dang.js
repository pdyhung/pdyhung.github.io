/* ch01_khu_dang — khử dạng vô định 0/0: phân tích nhân tử, nhân liên hợp, quy đồng */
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

  var EX = {
    e1: { t: '(x² − 4)/(x − 2), x → 2', a: 2, f: function (x) { return (x * x - 4) / (x - 2); }, g: function (x) { return x + 2; }, gt: 'x + 2', m: 'Phân tích nhân tử: x² − 4 = (x − 2)(x + 2)', bbox: [-3, 6.5, 5, -1.5], dom: [-10, 10] },
    e2: { t: '(x³ − 1)/(x − 1), x → 1', a: 1, f: function (x) { return (x * x * x - 1) / (x - 1); }, g: function (x) { return x * x + x + 1; }, gt: 'x² + x + 1', m: 'Hằng đẳng thức: x³ − 1 = (x − 1)(x² + x + 1)', bbox: [-3, 7, 3, -1], dom: [-10, 10] },
    e3: { t: '(√(x + 1) − 1)/x, x → 0', a: 0, f: function (x) { return x < -1 ? NaN : (Math.sqrt(x + 1) - 1) / x; }, g: function (x) { return 1 / (Math.sqrt(x + 1) + 1); }, gt: '1/(√(x + 1) + 1)', m: 'Nhân tử và mẫu với lượng liên hợp √(x + 1) + 1', bbox: [-1.5, 1.4, 5, -0.3], dom: [-1, 30] },
    e4: { t: '(1/x − 1/2)/(x − 2), x → 2', a: 2, f: function (x) { return (1 / x - 0.5) / (x - 2); }, g: function (x) { return -1 / (2 * x); }, gt: '−1/(2x)', m: 'Quy đồng: 1/x − 1/2 = (2 − x)/(2x)', bbox: [-1, 0.6, 5, -1.4], dom: [0.05, 30] },
    e5: { t: '(x² + x − 6)/(x² − 4), x → 2', a: 2, f: function (x) { return (x * x + x - 6) / (x * x - 4); }, g: function (x) { return (x + 3) / (x + 2); }, gt: '(x + 3)/(x + 2)', m: 'Phân tích cả tử và mẫu: (x − 2)(x + 3) / [(x − 2)(x + 2)]', bbox: [-5, 5, 5, -4], dom: [-10, 10] }
  };
  GeoWidget.register('ch01_khu_dang', function (ui, el) {
    var D = { ex: 'e1', x: 3 };
    var st = { ex: D.ex, x: D.x };
    var sel = ui.select({ label: 'Giới hạn cần tính', value: st.ex, options: Object.keys(EX).map(function (k) { return [k, 'lim ' + EX[k].t]; }), onChange: function (v) { st.ex = v; st.x = EX[v].a + 1; sx.set(st.x); view(); } });
    var sx = ui.slider({ label: 'Hoành độ x', min: -4, max: 5, step: 0.001, value: st.x, decimals: 3, onInput: function (v) { st.x = v; if (Q) Q.moveTo([st.x, 0]); refresh(); } });
    var row = ui.row();
    ui.button(row, 'x = a + 0,01', function () { st.x = ex().a + 0.01; sx.set(st.x); if (Q) Q.moveTo([st.x, 0]); refresh(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.ex = D.ex; st.x = D.x; sel.value = st.ex; sx.set(st.x); view(); }, 'btn secondary');
    var out = ui.readout([['sub', 'Thế trực tiếp x = a'], ['m', 'Cách khử'], ['s', 'Biểu thức rút gọn (x ≠ a)'], ['fx', 'Biểu thức ban đầu tại x'], ['gx', 'Biểu thức rút gọn tại x'], ['L', 'Giới hạn = thế x = a vào biểu thức rút gọn']]);
    var B = GeoWidget.board2d(ui, { bbox: EX.e1.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số có điểm rỗng tại x = a' });
    var Q;
    function ex() { return EX[st.ex]; }
    function refresh() {
      var o = ex(), fx = o.f(st.x);
      out('sub', '0/0: dạng vô định'); out('m', o.m); out('s', o.gt);
      out('fx', isFinite(fx) && Math.abs(st.x - o.a) > 1e-12 ? F(fx, 5) : 'không xác định');
      out('gx', F(o.g(st.x), 5)); out('L', F(o.g(o.a), 4));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(ex().bbox, false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var o = ex();
      board.create('functiongraph', [o.g, o.dom[0], o.dom[1]], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      hole(board, C, [o.a, o.g(o.a)], C.blue);
      board.create('segment', [[o.a, 0], [o.a, o.g(o.a)]], { strokeColor: C.yellow, dash: 2, strokeWidth: 1.5, fixed: true });
      Q = board.create('glider', [st.x, 0, board.defaultAxes.x], { name: 'x', size: 5, color: C.orange, label: { offset: [4, -16] } });
      var P = board.create('point', [function () { return Q.X(); }, function () { var v = o.f(Q.X()); return isFinite(v) ? v : NaN; }], { name: 'P', size: 4, color: C.orange, fixed: true });
      board.create('segment', [Q, P], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5 });
      Q.on('drag', function () { st.x = Math.round(Q.X() * 1000) / 1000; sx.set(st.x); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
