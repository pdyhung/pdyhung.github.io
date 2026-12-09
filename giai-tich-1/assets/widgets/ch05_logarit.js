/* ch05_logarit — đạo hàm logarit của y = x^(c·h(x)): y′ = y · (ln y)′ */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var nd = function (fn, x) { var h = 1e-6; return (fn(x + h) - fn(x - h)) / (2 * h); };

  var EX = {
    x: { t: 'h(x) = x', h: function (x) { return x; }, dh: function () { return 1; }, x0: 2 },
    s: { t: 'h(x) = sin x', h: Math.sin, dh: Math.cos, x0: 1.5 },
    i: { t: 'h(x) = 1/x', h: function (x) { return 1 / x; }, dh: function (x) { return -1 / (x * x); }, x0: 2 }
  };
  GeoWidget.register('ch05_logarit', function (ui, el) {
    var st = { ex: 'x', c: 1, x: 2 };
    var sel = ui.select({ label: 'Hàm y = x^(c·h(x)), x > 0', value: st.ex, options: Object.keys(EX).map(function (k) { return [k, EX[k].t]; }), onChange: function (v) { st.ex = v; st.x = EX[v].x0; sx.set(st.x); view(); } });
    var grp = ui.group('Hệ số c');
    var nc = ui.number({ label: 'c', value: st.c, min: -3, max: 3, step: 0.5, onChange: function (v) { st.c = v; view(); } }, grp);
    var sx = ui.slider({ label: 'Hoành độ x', min: 0.1, max: 3.5, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = v; place(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.ex = 'x'; st.c = 1; st.x = 2; sel.value = 'x'; nc.value = 1; sx.set(2); view(); }, 'btn secondary');
    var out = ui.readout([['y', 'y = x^(c·h(x))'], ['ly', 'ln y = c·h(x)·ln x'], ['dly', '(ln y)′ = c·(h′·ln x + h/x)'], ['dy', 'y′ = y · (ln y)′'], ['num', 'Kiểm tra: (y(x+h) − y(x−h)) / 2h']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.6, 9, 4.2, -3], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị y = x mũ c nhân h(x) và tiếp tuyến' });
    var Q;
    function ex() { return EX[st.ex]; }
    function ly(x) { var o = ex(); return st.c * o.h(x) * Math.log(x); }
    function y(x) { return Math.exp(ly(x)); }
    function dly(x) { var o = ex(); return st.c * (o.dh(x) * Math.log(x) + o.h(x) / x); }
    function place() { if (Q) Q.moveTo([st.x, 0]); }
    function refresh() {
      var x = st.x;
      out('y', F(y(x), 4)); out('ly', F(ly(x), 4)); out('dly', F(dly(x), 4)); out('dy', F(y(x) * dly(x), 4)); out('num', F(nd(y, x), 4));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) B.build(draw); refresh(); }
    function draw(board, C) {
      board.create('functiongraph', [y, 0.02, 4.2], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [ly, 0.02, 4.2], { strokeColor: C.orange, strokeWidth: 2, dash: 2, highlight: false });
      Q = board.create('glider', [st.x, 0, board.defaultAxes.x], { name: 'x', size: 5, color: C.purple, label: { offset: [4, -16] } });
      var P = board.create('point', [function () { return Q.X(); }, function () { return y(Q.X()); }], { name: '', size: 4, color: C.blue, fixed: true });
      board.create('segment', [Q, P], { strokeColor: C.purple, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('line', [P, [function () { return Q.X() + 1; }, function () { return P.Y() + y(Q.X()) * dly(Q.X()); }]], { strokeColor: C.yellow, strokeWidth: 1.8, highlight: false });
      Q.on('drag', function () { st.x = clamp(Math.round(Q.X() * 100) / 100, 0.1, 3.5); sx.set(st.x); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
