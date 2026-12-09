/* ch04_luong_giac — tan, cot, sec, csc: đồ thị, đạo hàm theo công thức và kiểm tra bằng thương sai phân */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };

  var FN = {
    tan: { f: Math.tan, d: function (x) { return 1 / Math.pow(Math.cos(x), 2); }, name: 'tan x', dn: '1/cos²x = 1 + tan²x', x0: 0.6 },
    cot: { f: function (x) { return 1 / Math.tan(x); }, d: function (x) { return -1 / Math.pow(Math.sin(x), 2); }, name: 'cot x', dn: '−1/sin²x = −(1 + cot²x)', x0: 1 },
    sec: { f: function (x) { return 1 / Math.cos(x); }, d: function (x) { return Math.tan(x) / Math.cos(x); }, name: 'sec x', dn: 'sec x·tan x', x0: 0.6 },
    csc: { f: function (x) { return 1 / Math.sin(x); }, d: function (x) { return -1 / (Math.tan(x) * Math.sin(x)) * Math.cos(x) / Math.cos(x); }, name: 'csc x', dn: '−csc x·cot x', x0: 1 }
  };
  FN.csc.d = function (x) { return -Math.cos(x) / Math.pow(Math.sin(x), 2); };
  GeoWidget.register('ch04_luong_giac', function (ui, el) {
    var st = { fn: 'tan', x0: 0.6 };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: [['tan', 'f(x) = tan x'], ['cot', 'f(x) = cot x'], ['sec', 'f(x) = sec x'], ['csc', 'f(x) = csc x']], onChange: function (v) { st.fn = v; st.x0 = FN[v].x0; sx.set(st.x0); place(); refresh(); } });
    var sx = ui.slider({ label: 'Hoành độ x₀ (radian)', min: -3, max: 3, step: 0.05, value: st.x0, decimals: 2, onInput: function (v) { st.x0 = v; place(); refresh(); } });
    var out = ui.readout([['rule', 'Công thức đạo hàm'], ['f', 'f(x₀)'], ['d', 'f′(x₀) theo công thức'], ['num', 'Thương sai phân (h = 0,0001)'], ['gap', 'Chênh lệch']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3.6, 6, 3.6, -6], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị tan, cot, sec, csc, đạo hàm và tiếp tuyến' });
    var Q;
    function cur() { return FN[st.fn]; }
    function lim(y) { return isFinite(y) && Math.abs(y) < 60 ? y : NaN; }
    function f(x) { return lim(cur().f(x)); }
    function df(x) { return lim(cur().d(x)); }
    function place() { if (Q) Q.moveTo([st.x0, 0]); }
    function refresh() {
      var x = st.x0, h = 0.0001, nm = (cur().f(x + h) - cur().f(x - h)) / (2 * h), d = df(x);
      out('rule', '(' + cur().name + ')′ = ' + cur().dn);
      if (isNaN(d)) { out('f', 'không xác định (gần điểm gián đoạn)'); out('d', '—'); out('num', '—'); out('gap', '—'); }
      else { out('f', F(f(x), 4)); out('d', F(d, 4)); out('num', F(nm, 4)); out('gap', F(Math.abs(nm - d), 4)); }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [f, -3.6, 3.6], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [df, -3.6, 3.6], { strokeColor: C.green, strokeWidth: 2.5, dash: 2, highlight: false });
      Q = board.create('glider', [st.x0, 0, board.defaultAxes.x], { name: 'x₀', size: 5, color: C.orange, label: { offset: [6, -16] } });
      var P = board.create('point', [function () { return st.x0; }, function () { return f(st.x0); }], { name: '', size: 4, color: C.blue, fixed: true });
      var G = board.create('point', [function () { return st.x0; }, function () { return df(st.x0); }], { name: '', size: 4, color: C.green, fixed: true });
      board.create('segment', [Q, P], { strokeColor: C.blue, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('segment', [P, G], { strokeColor: C.green, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('line', [[function () { return st.x0 - 0.5; }, function () { return f(st.x0) - 0.5 * df(st.x0); }], [function () { return st.x0 + 0.5; }, function () { return f(st.x0) + 0.5 * df(st.x0); }]], { strokeColor: C.orange, strokeWidth: 2, highlight: false });
      Q.on('drag', function () { st.x0 = clamp(+Q.X().toFixed(2), -3, 3); sx.set(st.x0); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
