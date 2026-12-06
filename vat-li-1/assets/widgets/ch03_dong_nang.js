/* ch03_dong_nang.js — Động năng tịnh tiến K = ½ m v². Đồ thị K theo v (parabol); so sánh v gấp đôi và hệ quy chiếu chuyển động. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch03_dong_nang', function (ui, el) {
    var D0 = { m: 2, v: 6, u: 0 };
    var st = { m: D0.m, v: D0.v, u: D0.u };
    function K(m, v) { return 0.5 * m * v * v; }
    function R() { return Math.max(Math.abs(st.v) * 2.5, Math.abs(st.v - st.u) * 1.25, 8); }
    var sm = ui.slider({ label: 'Khối lượng m', min: 0.1, max: 100, step: 0.1, value: st.m, decimals: 1, unit: 'kg', onInput: function (v) { st.m = v; fit(); refresh(); } });
    var sv = ui.slider({ label: 'Vận tốc v (so với mặt đất)', min: -30, max: 30, step: 0.1, value: st.v, decimals: 1, unit: 'm/s', onInput: function (v) { st.v = v; fit(); refresh(); } });
    var su = ui.slider({ label: 'Vận tốc u của hệ quy chiếu quan sát', min: -30, max: 30, step: 0.1, value: st.u, decimals: 1, unit: 'm/s', onInput: function (v) { st.u = v; fit(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.m = D0.m; st.v = D0.v; st.u = D0.u; sm.set(D0.m); sv.set(D0.v); su.set(D0.u); fit(); refresh(); }, 'btn secondary');
    ui.button(row, 'Gấp đôi v', function () { st.v = Math.max(-30, Math.min(30, 2 * st.v)); sv.set(st.v); fit(); refresh(); }, 'chip');
    var out = ui.readout([['K', 'Động năng K = ½mv²'], ['K2', 'K khi v gấp đôi'], ['ratio', 'Tỉ số K(2v) / K(v)'], ['kv', 'K / v² (= m/2)'], ['vp', 'Vận tốc trong hệ quan sát v′ = v − u'], ['Kp', 'Động năng đo trong hệ đó K′ = ½mv′²'], ['kj', 'K tính theo kJ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-20, 80, 20, -12], axis: true, grid: false, keepAspect: false, ratio: 0.55, maxH: 380, aria: 'Đồ thị động năng K theo vận tốc v, dạng parabol', hint: 'Đổi m, v, u · Cuộn để phóng to' });
    function fit() {
      if (!B || !B.board) return;
      var r = R(), ym = Math.max(K(st.m, r), 1);
      B.board.setBoundingBox([-r, ym * 1.02, r, -ym * 0.3], false);
    }
    function refresh() {
      var k = K(st.m, st.v), vp = st.v - st.u;
      out('K', f(k) + ' J'); out('K2', f(K(st.m, 2 * st.v)) + ' J');
      out('ratio', k > 0 ? f(K(st.m, 2 * st.v) / k) : '—');
      out('kv', f(st.v !== 0 ? k / (st.v * st.v) : st.m / 2, 3) + ' kg');
      out('vp', f(vp) + ' m/s'); out('Kp', f(K(st.m, vp)) + ' J'); out('kj', f(k / 1000, 4) + ' kJ');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var bb = function () { return board.getBoundingBox(); };
      board.create('functiongraph', [function (x) { return K(st.m, x); }, -70, 70], { strokeColor: C.muted, strokeWidth: 2, highlight: false });
      function dot(xf, yf, name, col, off) {
        board.create('segment', [[xf, 0], [xf, yf]], { strokeColor: col, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
        board.create('point', [xf, yf], { name: name, size: 5, color: col, fixed: true, highlight: false, label: { offset: off, fontSize: 13 } });
      }
      dot(function () { return st.v; }, function () { return K(st.m, st.v); }, 'K', C.blue, [8, 8]);
      dot(function () { return 2 * st.v; }, function () { return K(st.m, 2 * st.v); }, '4K', C.purple, [8, -6]);
      dot(function () { return st.v - st.u; }, function () { return K(st.m, st.v - st.u); }, 'K′', C.orange, [-24, 6]);
      board.create('text', [function () { return bb()[2] - (bb()[2] - bb()[0]) * 0.16; }, function () { return -(bb()[1]) * 0.1; }, 'v (m/s)'], { fontSize: 13, color: C.muted, fixed: true });
      board.create('text', [function () { return bb()[0] + (bb()[2] - bb()[0]) * 0.02; }, function () { return bb()[1] * 0.95; }, 'K (J)'], { fontSize: 13, color: C.muted, fixed: true });
      fit(); refresh();
    }
    if (B) B.build(draw);
    if (B && window.ResizeObserver) new ResizeObserver(function () { fit(); if (B.board) B.board.update(); }).observe(ui.stage);
    refresh();
    el.__debug = function () { return { m: st.m, v: st.v, u: st.u, K: K(st.m, st.v), Kp: K(st.m, st.v - st.u) }; };
  });
})();
