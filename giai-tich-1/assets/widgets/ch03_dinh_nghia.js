/* ch03_dinh_nghia — thương số gia [f(a+h) − f(a)]/h từ hai phía hội tụ về f'(a) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var FN = {
    sq: { f: function (x) { return x * x / 4; }, d: function (x) { return x / 2; } },
    inv: { f: function (x) { return 1 / x; }, d: function (x) { return -1 / (x * x); } },
    sqrt: { f: function (x) { return Math.sqrt(x); }, d: function (x) { return 1 / (2 * Math.sqrt(x)); } },
    sin: { f: function (x) { return Math.sin(x); }, d: function (x) { return Math.cos(x); } }
  };
  GeoWidget.register('ch03_dinh_nghia', function (ui, el) {
    var D = { fn: 'sq', a: 2, h: 1 };
    var st = { fn: D.fn, a: D.a, h: D.h };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: [['sq', 'f(x) = x²/4'], ['inv', 'f(x) = 1/x'], ['sqrt', 'f(x) = √x'], ['sin', 'f(x) = sin x']], onChange: function (v) { st.fn = v; sync(); } });
    var sa = ui.slider({ label: 'Điểm a', min: 1.5, max: 3, step: 0.05, value: st.a, decimals: 2, onInput: function (v) { st.a = v; sync(); } });
    var sh = ui.slider({ label: 'Số gia h', min: 0.001, max: 1, step: 0.001, value: st.h, decimals: 3, onInput: function (v) { st.h = v; sync(); } });
    var row = ui.row();
    ui.button(row, 'h : 10', function () { st.h = Math.max(0.001, st.h / 10); sh.set(st.h); sync(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; st.a = D.a; st.h = D.h; sel.value = st.fn; sa.set(st.a); sh.set(st.h); sync(); }, 'btn secondary');
    var out = ui.readout([['cur', 'Thương số gia với h hiện tại (phải ; trái)'], ['q1', 'h = 1 : phải ; trái'], ['q2', 'h = 0,1 : phải ; trái'], ['q3', 'h = 0,01 : phải ; trái'], ['q4', 'h = 0,001 : phải ; trái'], ['sym', 'Thương số gia đối xứng [f(a+h) − f(a−h)]/(2h)'], ['ex', "Đạo hàm f′(a) (đúng)"]]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.8, 3.2, 5.2, -1.2], axis: true, grid: true, aria: 'Đồ thị hàm số, điểm a và điểm a + h, cát tuyến và tiếp tuyến' });
    var P, Q;
    function fn() { return FN[st.fn]; }
    function dq(f, a, h) { return (f(a + h) - f(a)) / h; }
    function sync() { place(); refresh(); if (B && B.board) B.board.update(); }
    function place() { if (!P) return; var f = fn().f; P.moveTo([st.a, f(st.a)]); Q.moveTo([st.a + st.h, f(st.a + st.h)]); }
    function refresh() {
      var f = fn().f, a = st.a, h = st.h;
      out('cur', F(dq(f, a, h), 5) + ' ; ' + F(dq(f, a, -h), 5));
      [1, 0.1, 0.01, 0.001].forEach(function (k, i) { out('q' + (i + 1), F(dq(f, a, k), 5) + ' ; ' + F(dq(f, a, -k), 5)); });
      out('sym', F((f(a + h) - f(a - h)) / (2 * h), 5)); out('ex', F(fn().d(a), 5));
    }
    function draw(board, C) {
      var f = fn();
      var fx = function (x) { return fn().f(x); };
      var G = board.create('functiongraph', [fx, 0.05, 5.2], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[function () { return st.a; }, function () { return fx(st.a); }], [function () { return st.a + 1; }, function () { return fx(st.a) + fn().d(st.a); }]], { strokeColor: C.yellow, dash: 2, strokeWidth: 2, fixed: true, highlight: false });
      board.create('line', [[function () { return st.a; }, function () { return fx(st.a); }], [function () { return st.a + st.h; }, function () { return fx(st.a + st.h); }]], { strokeColor: C.orange, strokeWidth: 2.5, fixed: true, highlight: false });
      board.create('segment', [[function () { return st.a; }, function () { return fx(st.a); }], [function () { return st.a + st.h; }, function () { return fx(st.a); }]], { strokeColor: C.green, strokeWidth: 2, highlight: false });
      board.create('segment', [[function () { return st.a + st.h; }, function () { return fx(st.a); }], [function () { return st.a + st.h; }, function () { return fx(st.a + st.h); }]], { strokeColor: C.purple, strokeWidth: 2, highlight: false });
      P = board.create('glider', [st.a, fx(st.a), G], { name: 'a', size: 5, color: C.blue, label: { offset: [-14, 12] } });
      Q = board.create('glider', [st.a + st.h, fx(st.a + st.h), G], { name: 'a + h', size: 5, color: C.orange, label: { offset: [6, -16] } });
      P.on('drag', function () { st.a = clamp(+P.X().toFixed(2), 1.5, 3); sa.set(st.a); sync(); });
      Q.on('drag', function () { st.h = clamp(+(Q.X() - st.a).toFixed(3), 0.001, 1); sh.set(st.h); sync(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
