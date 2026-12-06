/* ch04_hat_tu_truong.js — Hạt mang điện trong từ trường đều B (hướng vào trang). r = m v sinθ/(|q|B), T = 2πm/(|q|B). */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var E = 1.60e-19, MP = 1.67e-27;
  GeoWidget.register('ch04_hat_tu_truong', function (ui, el) {
    var D0 = { q: 1, m: 1, v: 5, B: 50, th: 90 };
    var st = { q: D0.q, m: D0.m, v: D0.v, B: D0.B, th: D0.th, phase: 0, playing: false, last: 0 };
    function Q() { return Math.abs(st.q) * E; }
    function M() { return st.m * MP; }
    function V() { return st.v * 1e5; }
    function Bt() { return st.B * 1e-3; }
    function sn() { return st.q > 0 ? 1 : -1; }
    function rr() { return st.q === 0 ? Infinity : M() * V() * Math.sin(st.th * Math.PI / 180) / (Q() * Bt()); }   // m
    function rc() { var r = rr(); return isFinite(r) ? r * 100 : Infinity; }     // cm
    function TT() { return st.q === 0 ? Infinity : 2 * Math.PI * M() / (Q() * Bt()); }
    function px() { var r = rc(); return isFinite(r) ? r * Math.sin(st.phase) : st.phase * 6; }
    function py() { var r = rc(); return isFinite(r) ? sn() * r * (1 - Math.cos(st.phase)) : 0; }
    var s0 = ui.slider({ label: 'Điện tích q', min: -3, max: 3, step: 1, value: st.q, decimals: 0, unit: 'e', onInput: function (v) { st.q = v; st.phase = 0; fit(); refresh(); } });
    var s1 = ui.slider({ label: 'Khối lượng m', min: 0.5, max: 8, step: 0.5, value: st.m, decimals: 1, unit: 'mₚ', onInput: function (v) { st.m = v; fit(); refresh(); } });
    var s2 = ui.slider({ label: 'Tốc độ v', min: 1, max: 10, step: 0.5, value: st.v, decimals: 1, unit: '×10⁵ m/s', onInput: function (v) { st.v = v; fit(); refresh(); } });
    var s3 = ui.slider({ label: 'Cảm ứng từ B', min: 10, max: 100, step: 5, value: st.B, decimals: 0, unit: 'mT', onInput: function (v) { st.B = v; fit(); refresh(); } });
    var s4 = ui.slider({ label: 'Góc θ giữa v và B', min: 10, max: 90, step: 5, value: st.th, decimals: 0, unit: '°', onInput: function (v) { st.th = v; fit(); refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Chạy', function () { st.phase = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.phase = 0; st.q = D0.q; st.m = D0.m; st.v = D0.v; st.B = D0.B; st.th = D0.th; s0.set(D0.q); s1.set(D0.m); s2.set(D0.v); s3.set(D0.B); s4.set(D0.th); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['r', 'Bán kính quỹ đạo r'], ['T', 'Chu kì T'], ['fr', 'Tần số f'], ['F', 'Lực từ F = |q|vB sinθ'], ['K', 'Động năng (không đổi)'], ['dir', 'Chiều quay'], ['p', 'Bước xoắn (dọc B)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-20, 18, 20, -18], axis: false, grid: false, aria: 'Hạt mang điện chuyển động tròn trong từ trường đều hướng vào trang', hint: 'B hướng vào trang (dấu ×). Đổi q, m, v, B rồi bấm ▶ Chạy' });
    function fitBox(cx, cy, hw, hh) {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;   // khớp tỉ lệ khung để không bị cắt
      if (hw / hh > A) hh = hw / A; else hw = hh * A;
      B.board.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], true);
    }
    function fit() {
      var r = rc();
      if (!isFinite(r)) fitBox(15, 0, 24, 14); else fitBox(0, sn() * r, r * 1.4 + 1, r * 1.4 + 1);
    }
    function refresh() {
      var r = rc();
      out('r', isFinite(r) ? f(r, 2) + ' cm' : 'vô hạn (đi thẳng)');
      out('T', isFinite(TT()) ? f(TT() * 1e6, 3) + ' μs' : '—');
      out('fr', isFinite(TT()) ? f(1 / TT() / 1e6, 3) + ' MHz' : '—');
      out('F', f(Q() * V() * Bt() * Math.sin(st.th * Math.PI / 180) * 1e15, 2) + ' ×10⁻¹⁵ N');
      out('K', f(0.5 * M() * V() * V() / E, 0) + ' eV');
      out('dir', st.q === 0 ? 'không bị lệch' : (st.q > 0 ? 'ngược chiều kim đồng hồ' : 'cùng chiều kim đồng hồ'));
      out('p', st.q === 0 ? '—' : f(V() * Math.cos(st.th * Math.PI / 180) * TT() * 100, 1) + ' cm');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var gx = function (i) { return function () { var b = board.getBoundingBox(); return b[0] + (b[2] - b[0]) * (0.06 + 0.88 * i / 7); }; };
      var gy = function (j) { return function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * (0.08 + 0.84 * j / 4); }; };
      for (var i = 0; i < 8; i++) for (var j = 0; j < 5; j++) board.create('text', [gx(i), gy(j), '×'], { color: C.muted, fontSize: 15, fixed: true, highlight: false });
      board.create('curve', [function (t) { var r = rc(); return isFinite(r) ? r * Math.sin(t) : t * 6; }, function (t) { var r = rc(); return isFinite(r) ? sn() * r * (1 - Math.cos(t)) : 0; }, 0, function () { return isFinite(rc()) ? 2 * Math.PI : 6; }], { strokeColor: C.blue, strokeWidth: 2, dash: 2, highlight: false });
      var k = function () { var b = board.getBoundingBox(); return (b[2] - b[0]) * 0.13; };
      var ph = function () { return st.phase; };
      board.create('arrow', [[px, py], [function () { return px() + k() * Math.cos(isFinite(rc()) ? ph() : 0); }, function () { return py() + k() * (isFinite(rc()) ? sn() * Math.sin(ph()) : 0); }]], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false });
      board.create('arrow', [[px, py], [function () { return px() - (isFinite(rc()) ? k() * 0.8 * Math.sin(ph()) : 0); }, function () { return py() + (isFinite(rc()) ? sn() * k() * 0.8 * Math.cos(ph()) : 0); }]], { strokeColor: C.orange, strokeWidth: 3, fixed: true, highlight: false });
      board.create('point', [px, py], { name: '', size: 6, color: C.purple, fillColor: C.purple, strokeColor: C.text, fixed: true, label: { visible: false } });
      board.create('text', [function () { var b = board.getBoundingBox(); return b[0] + (b[2] - b[0]) * 0.03; }, function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * 0.04; }, '→ v (xanh lá)   → F (cam, hướng vào tâm)'], { color: C.text, fontSize: 12, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = (now - st.last) / 1000; st.last = now;
        st.phase += isFinite(rc()) ? 2 * Math.PI * dt / 4 : dt * 1.2;
        if (!isFinite(rc()) && st.phase > 3) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { q: st.q, m: st.m, v: st.v, B: st.B, th: st.th, r_cm: rc(), T_us: TT() * 1e6, F: Q() * V() * Bt() * Math.sin(st.th * Math.PI / 180), phase: st.phase }; };
  });
})();
