/* ch06_toc_do_trung_binh — tốc độ trung bình trên [t0, t0+h] → tốc độ tức thời f'(t0) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  var FN = {
    nuoc: { name: 'Nước chảy vào bể: V(t) = 3t − 0,2t² (m³)', f: function (t) { return 3 * t - 0.2 * t * t; }, d: function (t) { return 3 - 0.4 * t; }, unit: 'm³/phút', sym: 'V', bbox: [-1, 13, 10.5, -1.6] },
    vk: { name: 'Vi khuẩn: N(t) = 2t² + 30t + 200 (nghìn con)', f: function (t) { return 2 * t * t + 30 * t + 200; }, d: function (t) { return 4 * t + 30; }, unit: 'nghìn con/giờ', sym: 'N', bbox: [-1, 800, 10.5, -90] },
    nhiet: { name: 'Nhiệt độ cốc nước: T(t) = 20 + 60e^(−t/5) (°C)', f: function (t) { return 20 + 60 * Math.exp(-t / 5); }, d: function (t) { return -12 * Math.exp(-t / 5); }, unit: '°C/phút', sym: 'T', bbox: [-1, 95, 10.5, -10] }
  };
  GeoWidget.register('ch06_toc_do_trung_binh', function (ui, el) {
    var D = { fn: 'nuoc', t: 2, h: 2 };
    var st = { fn: D.fn, t: D.t, h: D.h };
    var sel = ui.select({ label: 'Tình huống', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].name]; }), onChange: function (v) { st.fn = v; view(); } });
    var s1 = ui.slider({ label: 'Thời điểm t₀', min: 0.5, max: 8, step: 0.01, value: st.t, decimals: 2, onInput: function (v) { st.t = v; place(); refresh(); } });
    var s2 = ui.slider({ label: 'Bước h', min: 0.01, max: 2, step: 0.01, value: st.h, decimals: 2, onInput: function (v) { st.h = v; place(); refresh(); } });
    var row = ui.row();
    ui.button(row, 'h : 2', function () { st.h = Math.max(0.01, +(st.h / 2).toFixed(3)); s2.set(st.h); place(); refresh(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; st.t = D.t; st.h = D.h; sel.value = st.fn; s1.set(st.t); s2.set(st.h); view(); }, 'btn secondary');
    var out = ui.readout([['dt', 'Δt = h'], ['df', 'Δf = f(t₀ + h) − f(t₀)'], ['avg', 'Tốc độ trung bình Δf/Δt'], ['ins', "Tốc độ tức thời f'(t₀)"], ['gap', 'Chênh lệch |trung bình − tức thời|']]);
    var B = GeoWidget.board2d(ui, { bbox: FN.nuoc.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị, cát tuyến và tiếp tuyến' });
    var Q0, Q1;
    function fn() { return FN[st.fn]; }
    function place() { if (!Q0) return; Q0.moveTo([st.t, 0]); Q1.moveTo([st.t + st.h, 0]); if (B && B.board) B.board.update(); }
    function refresh() {
      var o = fn(), df = o.f(st.t + st.h) - o.f(st.t), avg = df / st.h, ins = o.d(st.t);
      out('dt', F(st.h, 2)); out('df', F(df, 4)); out('avg', F(avg, 4) + ' ' + o.unit); out('ins', F(ins, 4) + ' ' + o.unit); out('gap', F(Math.abs(avg - ins), 4));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(fn().bbox, false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var o = fn();
      board.create('functiongraph', [o.f, 0, 10], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      var A = board.create('point', [function () { return st.t; }, function () { return o.f(st.t); }], { name: 'A', size: 4, color: C.orange, fixed: true });
      var Bp = board.create('point', [function () { return st.t + st.h; }, function () { return o.f(st.t + st.h); }], { name: 'B', size: 4, color: C.green, fixed: true });
      board.create('line', [A, Bp], { strokeColor: C.green, strokeWidth: 2, highlight: false });
      board.create('line', [[function () { return st.t; }, function () { return o.f(st.t); }], [function () { return st.t + 1; }, function () { return o.f(st.t) + o.d(st.t); }]], { strokeColor: C.yellow, dash: 2, strokeWidth: 2, highlight: false });
      Q0 = board.create('glider', [st.t, 0, board.defaultAxes.x], { name: 't₀', size: 5, color: C.orange, label: { offset: [-8, -18] } });
      Q1 = board.create('glider', [st.t + st.h, 0, board.defaultAxes.x], { name: 't₀+h', size: 5, color: C.green, label: { offset: [4, -18] } });
      Q0.on('drag', function () { st.t = clamp(Math.round(Q0.X() * 100) / 100, 0.5, 8); s1.set(st.t); Q1.moveTo([st.t + st.h, 0]); refresh(); });
      Q1.on('drag', function () { st.h = clamp(Math.round((Q1.X() - st.t) * 100) / 100, 0.01, 2); s2.set(st.h); Q1.moveTo([st.t + st.h, 0]); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
