/* ch01_xe_thang.js — Xe chuyển động thẳng biến đổi đều: x = x0 + v0 t + a t²/2, v = v0 + a t.
   Thanh trượt x0, v0, a, t; nút phát; dấu vị trí mỗi giây (giản đồ chuyển động). */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var TMAX = 10;
  GeoWidget.register('ch01_xe_thang', function (ui, el) {
    var D0 = { x0: 0, v0: 2, a: 1.5, t: 4 };
    var st = { x0: D0.x0, v0: D0.v0, a: D0.a, t: D0.t, playing: false, last: 0 };
    function X(t) { return st.x0 + st.v0 * t + st.a * t * t / 2; }
    function V(t) { return st.v0 + st.a * t; }
    var sx = ui.slider({ label: 'Vị trí đầu x₀', min: -20, max: 20, step: 0.5, value: st.x0, decimals: 1, unit: 'm', onInput: function (v) { st.x0 = v; fit(); refresh(); } });
    var sv = ui.slider({ label: 'Vận tốc đầu v₀', min: -10, max: 10, step: 0.1, value: st.v0, decimals: 1, unit: 'm/s', onInput: function (v) { st.v0 = v; fit(); refresh(); } });
    var sa = ui.slider({ label: 'Gia tốc a', min: -3, max: 3, step: 0.1, value: st.a, decimals: 1, unit: 'm/s²', onInput: function (v) { st.a = v; fit(); refresh(); } });
    var stt = ui.slider({ label: 'Thời điểm t', min: 0, max: TMAX, step: 0.01, value: st.t, decimals: 2, unit: 's', onInput: function (v) { st.t = v; st.playing = false; refresh(); } });
    var row = ui.row();
    var play = ui.button(row, '▶ Chạy từ t = 0', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.x0 = D0.x0; st.v0 = D0.v0; st.a = D0.a; st.t = D0.t; sx.set(D0.x0); sv.set(D0.v0); sa.set(D0.a); stt.set(D0.t); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['t', 'Thời điểm t'], ['x', 'Vị trí x(t)'], ['v', 'Vận tốc v(t)'], ['a', 'Gia tốc a'], ['dx', 'Độ dịch chuyển Δx = x − x₀'], ['vtb', 'Vận tốc trung bình Δx / t'], ['kind', 'Tính chất chuyển động']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 9, 30, -5], keepAspect: false, ratio: 0.45, maxH: 360, aria: 'Xe chạy trên đường thẳng, có mũi tên vận tốc và gia tốc', hint: 'Kéo thanh trượt t hoặc bấm ▶ · Cuộn để phóng to' });
    function fit() {
      if (!B || !B.board) return;
      var lo = Infinity, hi = -Infinity;
      for (var i = 0; i <= 100; i++) { var x = X(i * TMAX / 100); lo = Math.min(lo, x); hi = Math.max(hi, x); }
      var pad = Math.max(4, (hi - lo) * 0.08);
      var w = hi - lo + 2 * pad, hgt = w * 0.4;
      B.board.setBoundingBox([lo - pad, hgt * 0.62, hi + pad, -hgt * 0.38], false);
    }
    function refresh() {
      var t = st.t, x = X(t), v = V(t), dx = x - st.x0;
      out('t', f(t) + ' s'); out('x', f(x) + ' m'); out('v', f(v) + ' m/s'); out('a', f(st.a) + ' m/s²');
      out('dx', f(dx) + ' m'); out('vtb', t > 0 ? f(dx / t) + ' m/s' : '—');
      var kind = st.a === 0 ? (v === 0 ? 'đứng yên' : 'thẳng đều') : (v === 0 ? 'đang dừng tức thời (v = 0)' : (v * st.a > 0 ? 'nhanh dần (v cùng dấu a)' : 'chậm dần (v ngược dấu a)'));
      out('kind', kind);
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var bb = function () { return board.getBoundingBox(); };
      var H = function () { var b = bb(); return (b[1] - b[3]); };
      board.create('axis', [[0, 0], [1, 0]], { strokeColor: C.muted, ticks: { strokeColor: C.border, label: { strokeColor: C.muted, fontSize: 12 } } });
      var cx = function () { return X(st.t); }, u = function () { return H() * 0.06; };
      var car = board.create('polygon', [[function () { return cx() - u() * 0.9; }, function () { return u() * 0.3; }], [function () { return cx() + u() * 0.9; }, function () { return u() * 0.3; }], [function () { return cx() + u() * 0.9; }, function () { return u() * 1.5; }], [function () { return cx() - u() * 0.9; }, function () { return u() * 1.5; }]], { fillColor: C.blue, fillOpacity: 0.85, borders: { strokeColor: C.blue }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('point', [cx, 0], { name: '', size: 3, color: C.text, fixed: true });
      for (var i = 0; i <= TMAX; i++) (function (i) {
        board.create('point', [function () { return X(i); }, 0], { name: '', size: 2, color: C.muted, fixed: true, visible: function () { return i <= st.t + 1e-9; } });
      })(i);
      var k = function () { return (bb()[2] - bb()[0]) * 0.025; };   // tỉ lệ mũi tên: 1 m/s ↔ 2,5 % bề rộng
      board.create('arrow', [[cx, function () { return u() * 2.4; }], [function () { return cx() + V(st.t) * k(); }, function () { return u() * 2.4; }]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false });
      board.create('text', [function () { return cx() + V(st.t) * k() + (V(st.t) >= 0 ? 0.3 : -3) * u(); }, function () { return u() * 2.4; }, 'v'], { color: C.green, fontSize: 15, fixed: true });
      board.create('arrow', [[cx, function () { return u() * 3.6; }], [function () { return cx() + st.a * k() * 2; }, function () { return u() * 3.6; }]], { strokeColor: C.orange, strokeWidth: 4, fixed: true, highlight: false });
      board.create('text', [function () { return cx() + st.a * k() * 2 + (st.a >= 0 ? 0.3 : -2.5) * u(); }, function () { return u() * 3.6; }, 'a'], { color: C.orange, fontSize: 15, fixed: true });
      board.create('text', [function () { return bb()[0] + 0.5 * u(); }, function () { return bb()[1] - 0.8 * u(); }, function () { return 't = ' + f(st.t) + ' s'; }], { fontSize: 14, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t = Math.min(TMAX, st.t + (now - st.last) / 1000); st.last = now;
        stt.set(st.t);
        if (st.t >= TMAX) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { x0: st.x0, v0: st.v0, a: st.a, t: st.t, x: X(st.t), v: V(st.t) }; };
  });
})();
