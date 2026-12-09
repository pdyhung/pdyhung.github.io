/* ch01_tien_toi — x tiến tới a từ hai phía, bảng giá trị f(x) tự cập nhật */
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
    sq: { g: function (x, a) { return x + a; }, raw: function (x, a) { return (x * x - a * a) / (x - a); }, L: function (a) { return 2 * a; }, bbox: [-4.5, 6.5, 4.5, -6.5] },
    cu: { g: function (x, a) { return x * x + a * x + a * a; }, raw: function (x, a) { return (x * x * x - a * a * a) / (x - a); }, L: function (a) { return 3 * a * a; }, bbox: [-4, 14, 4, -2] }
  };
  GeoWidget.register('ch01_tien_toi', function (ui, el) {
    var D = { fn: 'sq', a: 1, h: 0.5 };
    var st = { fn: D.fn, a: D.a, h: D.h };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: [['sq', 'f(x) = (x² − a²)/(x − a)'], ['cu', 'f(x) = (x³ − a³)/(x − a)']], onChange: function (v) { st.fn = v; view(); } });
    var sa = ui.slider({ label: 'Điểm a', min: -2, max: 2, step: 0.1, value: st.a, decimals: 1, onInput: function (v) { st.a = v; place(); refresh(); } });
    var sh = ui.slider({ label: 'Khoảng cách h', min: 0.001, max: 2, step: 0.001, value: st.h, decimals: 3, onInput: function (v) { st.h = v; place(); refresh(); } });
    var row = ui.row();
    ui.button(row, 'h : 10', function () { st.h = Math.max(0.001, st.h / 10); sh.set(st.h); place(); refresh(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; st.a = D.a; st.h = D.h; sel.value = st.fn; sa.set(st.a); sh.set(st.h); view(); }, 'btn secondary');
    var out = ui.readout([['xl', 'x = a − h (bên trái)'], ['fl', 'f(a − h)'], ['xr', 'x = a + h (bên phải)'], ['fr', 'f(a + h)'], ['t', 'f(a ± h/10) ; f(a ± h/100)'], ['fa', 'f(a)'], ['L', 'Giới hạn L = lim f(x) khi x → a']]);
    var B = GeoWidget.board2d(ui, { bbox: FN.sq.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị có điểm rỗng, hai điểm tiến tới a từ hai phía' });
    var QL, QR, H;
    function fn() { return FN[st.fn]; }
    function place() { if (!QL) return; QL.moveTo([st.a - st.h, 0]); QR.moveTo([st.a + st.h, 0]); H.moveTo([st.a, fn().L(st.a)]); }
    function refresh() {
      var a = st.a, h = st.h, f = fn();
      out('xl', F(a - h)); out('fl', F(f.raw(a - h, a), 4)); out('xr', F(a + h)); out('fr', F(f.raw(a + h, a), 4));
      out('t', F(f.raw(a - h / 10, a), 4) + ' | ' + F(f.raw(a + h / 10, a), 4) + ' ; ' + F(f.raw(a - h / 100, a), 5) + ' | ' + F(f.raw(a + h / 100, a), 5));
      out('fa', 'không xác định (thế vào được 0/0)'); out('L', F(f.L(a), 2));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(fn().bbox, false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var f = fn();
      board.create('functiongraph', [function (x) { return f.g(x, st.a); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, function () { return f.L(st.a); }], [1, function () { return f.L(st.a); }]], { strokeColor: C.yellow, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      H = hole(board, C, [st.a, f.L(st.a)], C.blue);
      QL = board.create('glider', [st.a - st.h, 0, board.defaultAxes.x], { name: 'a − h', size: 5, color: C.orange, label: { offset: [-30, -18] } });
      QR = board.create('glider', [st.a + st.h, 0, board.defaultAxes.x], { name: 'a + h', size: 5, color: C.green, label: { offset: [4, -18] } });
      var PL = board.create('point', [function () { return QL.X(); }, function () { return f.g(QL.X(), st.a); }], { name: '', size: 3, color: C.orange, fixed: true });
      var PR = board.create('point', [function () { return QR.X(); }, function () { return f.g(QR.X(), st.a); }], { name: '', size: 3, color: C.green, fixed: true });
      board.create('segment', [QL, PL], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5 });
      board.create('segment', [QR, PR], { strokeColor: C.green, dash: 2, strokeWidth: 1.5 });
      QL.on('drag', function () { st.h = clamp(+(st.a - QL.X()).toFixed(3), 0.001, 2); sh.set(st.h); QR.moveTo([st.a + st.h, 0]); refresh(); });
      QR.on('drag', function () { st.h = clamp(+(QR.X() - st.a).toFixed(3), 0.001, 2); sh.set(st.h); QL.moveTo([st.a - st.h, 0]); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
