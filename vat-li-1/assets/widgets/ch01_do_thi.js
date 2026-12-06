/* ch01_do_thi.js — Đồ thị x–t, v–t, a–t của chuyển động thẳng biến đổi đều.
   v–t: diện tích có dấu từ 0 đến t = độ dịch chuyển; x–t: hệ số góc tiếp tuyến = vận tốc; a–t: diện tích = Δv. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var TMAX = 10;
  GeoWidget.register('ch01_do_thi', function (ui, el) {
    var D0 = { x0: 0, v0: 6, a: -2, t: 5, g: 'v' };
    var st = { x0: D0.x0, v0: D0.v0, a: D0.a, t: D0.t, g: D0.g };
    function X(t) { return st.x0 + st.v0 * t + st.a * t * t / 2; }
    function V(t) { return st.v0 + st.a * t; }
    var sel = ui.select({ label: 'Đồ thị đang xem', value: st.g, options: [['x', 'Tọa độ theo thời gian (x–t)'], ['v', 'Vận tốc theo thời gian (v–t)'], ['a', 'Gia tốc theo thời gian (a–t)']], onChange: function (v) { st.g = v; B.build(draw); } });
    var s0 = ui.slider({ label: 'Vị trí đầu x₀', min: -20, max: 20, step: 0.5, value: st.x0, decimals: 1, unit: 'm', onInput: function (v) { st.x0 = v; fit(); refresh(); } });
    var sv = ui.slider({ label: 'Vận tốc đầu v₀', min: -10, max: 10, step: 0.1, value: st.v0, decimals: 1, unit: 'm/s', onInput: function (v) { st.v0 = v; fit(); refresh(); } });
    var sa = ui.slider({ label: 'Gia tốc a', min: -4, max: 4, step: 0.1, value: st.a, decimals: 1, unit: 'm/s²', onInput: function (v) { st.a = v; fit(); refresh(); } });
    var stt = ui.slider({ label: 'Thời điểm t', min: 0, max: TMAX, step: 0.05, value: st.t, decimals: 2, unit: 's', onInput: function (v) { st.t = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.x0 = D0.x0; st.v0 = D0.v0; st.a = D0.a; st.t = D0.t; st.g = D0.g; sel.value = D0.g; s0.set(D0.x0); sv.set(D0.v0); sa.set(D0.a); stt.set(D0.t); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['t', 'Thời điểm t'], ['x', 'Tọa độ x(t)'], ['v', 'Vận tốc v(t)'], ['a', 'Gia tốc a'], ['area', 'Diện tích có dấu dưới v–t từ 0 đến t'], ['dx', 'Độ dịch chuyển x(t) − x₀'], ['dist', 'Quãng đường từ 0 đến t']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 10, 11, -10], keepAspect: false, axis: true, ratio: 0.62, aria: 'Đồ thị chuyển động theo thời gian', hint: 'Kéo thanh trượt t · Cuộn để phóng to · Shift + kéo để dời' });
    function Fn(t) { return st.g === 'x' ? X(t) : st.g === 'v' ? V(t) : st.a; }
    function dist(t) {   // quãng đường = tích phân |v|
      var tc = st.a !== 0 ? -st.v0 / st.a : -1;
      if (tc > 0 && tc < t) return Math.abs(X(tc) - X(0)) + Math.abs(X(t) - X(tc));
      return Math.abs(X(t) - X(0));
    }
    function fit() {
      if (!B || !B.board) return;
      var lo = 0, hi = 0;
      for (var i = 0; i <= 100; i++) { var y = Fn(i * TMAX / 100); lo = Math.min(lo, y); hi = Math.max(hi, y); }
      if (hi - lo < 2) { hi += 1; lo -= 1; }
      var pad = (hi - lo) * 0.12;
      B.board.setBoundingBox([-0.9, hi + pad, TMAX + 0.9, lo - pad], false);
    }
    function refresh() {
      var t = st.t, dx = X(t) - st.x0;
      out('t', f(t) + ' s'); out('x', f(X(t)) + ' m'); out('v', f(V(t)) + ' m/s'); out('a', f(st.a) + ' m/s²');
      out('area', f(dx) + ' m'); out('dx', f(dx) + ' m'); out('dist', f(dist(t)) + ' m');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var lab = { x: 'x (m)', v: 'v (m/s)', a: 'a (m/s²)' }[st.g];
      board.create('text', [function () { return board.getBoundingBox()[2] - 0.8; }, function () { var b = board.getBoundingBox(); return 0 + (b[1] - b[3]) * 0.04; }, 't (s)'], { color: C.muted, fontSize: 13, fixed: true });
      board.create('text', [0.15, function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * 0.04; }, lab], { color: C.muted, fontSize: 13, fixed: true });
      var col = { x: C.blue, v: C.green, a: C.orange }[st.g];
      if (st.g === 'v' || st.g === 'a') {
        // vùng diện tích có dấu: phần dương xanh, phần âm đỏ
        [1, -1].forEach(function (s) {
          var c = board.create('curve', [[], []], { strokeWidth: 0, fillColor: s > 0 ? C.green : C.red, fillOpacity: 0.25, highlight: false });
          c.updateDataArray = function () {
            var xs = [0], ys = [0], n = 80;
            for (var i = 0; i <= n; i++) { var t = st.t * i / n, y = Fn(t); xs.push(t); ys.push(s > 0 ? Math.max(0, y) : Math.min(0, y)); }
            xs.push(st.t); ys.push(0); this.dataX = xs; this.dataY = ys;
          };
        });
      }
      board.create('functiongraph', [Fn, 0, TMAX], { strokeColor: col, strokeWidth: 3, highlight: false });
      var P = board.create('point', [function () { return st.t; }, function () { return Fn(st.t); }], { name: '', size: 4, color: col, fixed: true });
      board.create('segment', [[function () { return st.t; }, 0], P], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
      if (st.g === 'x') {   // tiếp tuyến: hệ số góc = v(t)
        board.create('functiongraph', [function (t) { return X(st.t) + V(st.t) * (t - st.t); }, function () { return st.t - 2; }, function () { return st.t + 2; }], { strokeColor: C.green, strokeWidth: 2, dash: 2, highlight: false });
        board.create('text', [function () { return st.t + 0.3; }, function () { return X(st.t); }, function () { return 'hệ số góc = v = ' + f(V(st.t)); }], { color: C.green, fontSize: 13, fixed: true, anchorY: 'top' });
      }
      fit(); refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { g: st.g, v0: st.v0, a: st.a, t: st.t, x: X(st.t), v: V(st.t), dist: dist(st.t) }; };
  });
})();
