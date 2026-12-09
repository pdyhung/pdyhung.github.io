/* ch03_toc_do — vận tốc trung bình Δs/Δt trên [t0, t0+h] tiến tới vận tốc tức thời khi h → 0 */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var FN = {
    fall: { s: function (t) { return 5 * t * t; }, v: function (t) { return 10 * t; }, bbox: [-0.6, 140, 5.6, -20] },
    cube: { s: function (t) { return t * t * t; }, v: function (t) { return 3 * t * t; }, bbox: [-0.6, 140, 5.6, -20] },
    car: { s: function (t) { return 2 * t * t + 3 * t; }, v: function (t) { return 4 * t + 3; }, bbox: [-0.6, 80, 5.6, -11] }
  };
  GeoWidget.register('ch03_toc_do', function (ui, el) {
    var D = { fn: 'fall', t0: 2, h: 1 };
    var st = { fn: D.fn, t0: D.t0, h: D.h }, playing = false, last = 0;
    var sel = ui.select({ label: 'Chuyển động', value: st.fn, options: [['fall', 's(t) = 5t² (đá rơi)'], ['cube', 's(t) = t³'], ['car', 's(t) = 2t² + 3t (xe)']], onChange: function (v) { st.fn = v; view(); } });
    var s0 = ui.slider({ label: 'Thời điểm t₀ (s)', min: 0, max: 4, step: 0.05, value: st.t0, decimals: 2, onInput: function (v) { st.t0 = v; sync(); } });
    var sh = ui.slider({ label: 'Khoảng thời gian h (s)', min: 0.001, max: 1, step: 0.001, value: st.h, decimals: 3, onInput: function (v) { st.h = v; sync(); } });
    var row = ui.row();
    ui.button(row, 'h : 10', function () { st.h = Math.max(0.001, st.h / 10); sh.set(st.h); sync(); }, 'btn secondary');
    ui.button(row, '▶ Cho h → 0', function () { st.h = 1; playing = true; last = 0; sh.set(st.h); sync(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { playing = false; st.fn = D.fn; st.t0 = D.t0; st.h = D.h; sel.value = st.fn; s0.set(st.t0); sh.set(st.h); view(); }, 'btn secondary');
    var out = ui.readout([['t', 'Hai thời điểm t₀ ; t₀ + h'], ['ds', 'Quãng đường đi thêm Δs (m)'], ['dt', 'Thời gian Δt = h (s)'], ['vtb', 'Vận tốc trung bình Δs/Δt (m/s)'], ['vtt', 'Vận tốc tức thời v(t₀) (m/s)'], ['sai', 'Chênh lệch |Δs/Δt − v(t₀)|']]);
    var B = GeoWidget.board2d(ui, { bbox: FN.fall.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị quãng đường theo thời gian, cát tuyến và tiếp tuyến' });
    var P, Q;
    function fn() { return FN[st.fn]; }
    function sync() { place(); refresh(); }
    function place() { if (!P) return; P.moveTo([st.t0, fn().s(st.t0)]); Q.moveTo([st.t0 + st.h, fn().s(st.t0 + st.h)]); }
    function refresh() {
      var f = fn(), t1 = st.t0 + st.h, ds = f.s(t1) - f.s(st.t0), vb = ds / st.h, vi = f.v(st.t0);
      out('t', F(st.t0, 2) + ' ; ' + F(t1, 3)); out('ds', F(ds, 4)); out('dt', F(st.h, 3));
      out('vtb', F(vb, 4)); out('vtt', F(vi, 3)); out('sai', F(Math.abs(vb - vi), 4));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(fn().bbox, false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var f = fn();
      var G = board.create('functiongraph', [f.s, 0, 5.2], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[function () { return st.t0; }, function () { return f.s(st.t0); }], [function () { return st.t0 + 1; }, function () { return f.s(st.t0) + f.v(st.t0); }]], { strokeColor: C.yellow, dash: 2, strokeWidth: 2, fixed: true, highlight: false });
      board.create('line', [[function () { return st.t0; }, function () { return f.s(st.t0); }], [function () { return st.t0 + st.h; }, function () { return f.s(st.t0 + st.h); }]], { strokeColor: C.orange, strokeWidth: 2.5, fixed: true, highlight: false });
      board.create('segment', [[function () { return st.t0; }, function () { return f.s(st.t0); }], [function () { return st.t0 + st.h; }, function () { return f.s(st.t0); }]], { strokeColor: C.green, strokeWidth: 2, highlight: false });
      board.create('segment', [[function () { return st.t0 + st.h; }, function () { return f.s(st.t0); }], [function () { return st.t0 + st.h; }, function () { return f.s(st.t0 + st.h); }]], { strokeColor: C.purple, strokeWidth: 2, highlight: false });
      P = board.create('glider', [st.t0, f.s(st.t0), G], { name: 't₀', size: 5, color: C.blue, label: { offset: [-22, 12] } });
      Q = board.create('glider', [st.t0 + st.h, f.s(st.t0 + st.h), G], { name: 't₀+h', size: 5, color: C.orange, label: { offset: [6, -16] } });
      P.on('drag', function () { st.t0 = clamp(+P.X().toFixed(2), 0, 4); s0.set(st.t0); sync(); });
      Q.on('drag', function () { st.h = clamp(+(Q.X() - st.t0).toFixed(3), 0.001, 1); sh.set(st.h); sync(); });
      refresh();
    }
    ui.loop(function (tm) {
      if (!playing) { last = 0; return; }
      var dt = last ? tm - last : 16; last = tm;
      st.h = Math.max(0.001, st.h * Math.exp(-dt / 700)); sh.set(st.h); sync();
      if (st.h <= 0.001) playing = false;
    });
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
