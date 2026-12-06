/* ch05_don_bay.js — Cân bằng quay: tấm ván dài 4 m (khối lượng M, trọng tâm ở giữa) đặt trên điểm tựa tại xp.
   Hai vật m₁, m₂ đặt ở x₁, x₂. Mômen đối với điểm tựa: τ = −g·Σ mᵢ(xᵢ − xp) (ngược chiều kim đồng hồ dương). */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var G = 9.8, S = 1.5, HL = 2;
  function fitBox(B, cx, cy, hw, hh) {
    var b = B && B.board; if (!b) return;
    var cw = b.canvasWidth || 600, ch = b.canvasHeight || 400, a = cw / ch;
    if (hw / hh < a) hw = hh * a; else hh = hw / a;
    b.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], false);
  }

  GeoWidget.register('ch05_don_bay', function (ui, el) {
    var D0 = { m1: 6, x1: -1.5, m2: 9, x2: 1, M: 4, xp: 0 };
    var st = { m1: D0.m1, x1: D0.x1, m2: D0.m2, x2: D0.x2, M: D0.M, xp: D0.xp, phi: 0, last: 0 };
    var B;
    function T1() { return -st.m1 * G * (st.x1 - st.xp); }
    function T2() { return -st.m2 * G * (st.x2 - st.xp); }
    function TM() { return -st.M * G * (0 - st.xp); }
    function TN() { return T1() + T2() + TM(); }
    function xb() { return st.xp - (st.m1 * (st.x1 - st.xp) + st.M * (0 - st.xp)) / st.m2; }
    function target() { return 0.32 * Math.tanh(TN() / 40); }
    var s1 = ui.slider({ label: 'Khối lượng m₁', min: 0, max: 20, step: 0.5, value: st.m1, decimals: 1, unit: 'kg', onInput: function (v) { st.m1 = v; refresh(); } });
    var s2 = ui.slider({ label: 'Vị trí x₁ của m₁ (từ tâm ván)', min: -2, max: 2, step: 0.05, value: st.x1, decimals: 2, unit: 'm', onInput: function (v) { st.x1 = v; refresh(); } });
    var s3 = ui.slider({ label: 'Khối lượng m₂', min: 0.5, max: 20, step: 0.5, value: st.m2, decimals: 1, unit: 'kg', onInput: function (v) { st.m2 = v; refresh(); } });
    var s4 = ui.slider({ label: 'Vị trí x₂ của m₂ (từ tâm ván)', min: -2, max: 2, step: 0.05, value: st.x2, decimals: 2, unit: 'm', onInput: function (v) { st.x2 = v; refresh(); } });
    var s5 = ui.slider({ label: 'Khối lượng ván M', min: 0, max: 10, step: 0.5, value: st.M, decimals: 1, unit: 'kg', onInput: function (v) { st.M = v; refresh(); } });
    var s6 = ui.slider({ label: 'Vị trí điểm tựa xp (từ tâm ván)', min: -1.5, max: 1.5, step: 0.05, value: st.xp, decimals: 2, unit: 'm', onInput: function (v) { st.xp = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '⚖ Đặt m₂ để cân bằng', function () { var x = Math.max(-HL, Math.min(HL, xb())); st.x2 = Math.round(x * 100) / 100; s4.set(st.x2); refresh(); });
    ui.button(row, '↺ Đặt lại', function () { st.m1 = D0.m1; st.x1 = D0.x1; st.m2 = D0.m2; st.x2 = D0.x2; st.M = D0.M; st.xp = D0.xp; st.phi = 0; s1.set(D0.m1); s2.set(D0.x1); s3.set(D0.m2); s4.set(D0.x2); s5.set(D0.M); s6.set(D0.xp); refresh(); }, 'btn secondary');
    var out = ui.readout([['t1', 'Mômen của m₁'], ['t2', 'Mômen của m₂'], ['tm', 'Mômen của trọng lực ván'], ['tn', 'Mômen tổng đối với điểm tựa'], ['st', 'Tình trạng'], ['N', 'Phản lực điểm tựa N = (m₁ + m₂ + M)g'], ['xb', 'Vị trí x₂ để cân bằng']]);
    B = GeoWidget.board2d(ui, { bbox: [-7, 4, 7, -3], keepAspect: false, ratio: 0.55, maxH: 380, aria: 'Bập bênh với hai vật và điểm tựa di chuyển được', hint: 'Đổi khối lượng, vị trí các vật và điểm tựa · Ván tự nghiêng theo mômen tổng' });
    function fit() { fitBox(B, 0, 0.6, 6.2, 3.3); }
    function pt(x, off) { var c = Math.cos(st.phi), s = Math.sin(st.phi), q = (x - st.xp) * S; return [q * c - (off || 0) * s, q * s + (off || 0) * c]; }
    function refresh() {
      var n = TN();
      out('t1', f(T1()) + ' N·m'); out('t2', f(T2()) + ' N·m'); out('tm', f(TM()) + ' N·m'); out('tn', f(n) + ' N·m');
      out('st', Math.abs(n) < 0.005 ? 'cân bằng (Στ = 0)' : (n > 0 ? 'quay ngược chiều kim đồng hồ: bên trái hạ xuống' : 'quay cùng chiều kim đồng hồ: bên phải hạ xuống'));
      out('N', f((st.m1 + st.m2 + st.M) * G) + ' N');
      var x = xb(); out('xb', Math.abs(x) <= HL + 1e-9 ? f(x) + ' m' : f(x) + ' m (ngoài ván)');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('segment', [[-7, -1.2], [7, -1.2]], { strokeColor: C.border, strokeWidth: 3, fixed: true, highlight: false });
      board.create('polygon', [[0, 0], [-0.6, -1.2], [0.6, -1.2]], { fillColor: C.fillPurple, fillOpacity: 1, borders: { strokeColor: C.purple, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('segment', [[function () { return pt(-HL)[0]; }, function () { return pt(-HL)[1]; }], [function () { return pt(HL)[0]; }, function () { return pt(HL)[1]; }]], { strokeColor: C.muted, strokeWidth: 9, fixed: true, highlight: false });
      board.create('point', [function () { return pt(0)[0]; }, function () { return pt(0)[1]; }], { name: '', size: 3, color: C.text, fixed: true });
      board.create('text', [function () { return pt(0)[0] - 0.7; }, function () { return pt(0)[1] - 0.45; }, 'G (ván)'], { color: C.text, fontSize: 11, fixed: true });
      [['m1', 'x1', C.orange, 'm₁'], ['m2', 'x2', C.green, 'm₂']].forEach(function (a) {
        var rr = function () { return 0.18 + 0.1 * Math.cbrt(st[a[0]]); };
        board.create('circle', [[function () { return pt(st[a[1]], 0.15 + rr())[0]; }, function () { return pt(st[a[1]], 0.15 + rr())[1]; }], rr], { strokeColor: a[2], fillColor: a[2], fillOpacity: 0.5, strokeWidth: 2, fixed: true, highlight: false });
        board.create('text', [function () { return pt(st[a[1]], 0.5 + 2 * rr())[0] - 0.2; }, function () { return pt(st[a[1]], 0.5 + 2 * rr())[1]; }, a[3]], { color: a[2], fontSize: 14, fixed: true });
      });
      board.create('text', [function () { var q = board.getBoundingBox(); return q[0] + 0.02 * (q[2] - q[0]); }, function () { var q = board.getBoundingBox(); return q[1] - 0.1 * (q[1] - q[3]); }, function () { return 'Στ = ' + f(TN()) + ' N·m'; }], { fontSize: 15, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      if (window.ResizeObserver) new ResizeObserver(function () { fit(); if (B.board) B.board.update(); }).observe(ui.stage);
      ui.loop(function (now) {
        var dt = st.last ? Math.min(0.05, (now - st.last) / 1000) : 0.016; st.last = now;
        var tg = target(), d = tg - st.phi;
        if (Math.abs(d) > 1e-4) { st.phi += d * Math.min(1, dt * 3); if (B.board) B.board.update(); }
      });
    }
    refresh();
    el.__debug = function () { return { m1: st.m1, x1: st.x1, m2: st.m2, x2: st.x2, M: st.M, xp: st.xp, t1: T1(), t2: T2(), tm: TM(), tn: TN(), N: (st.m1 + st.m2 + st.M) * G, xb: xb(), phi: st.phi }; };
  });
})();
