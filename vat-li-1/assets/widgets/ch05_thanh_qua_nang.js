/* ch05_thanh_qua_nang.js — Mômen quán tính của thanh khối lượng M, dài L = 1,2 m, mang hai chất điểm m₁, m₂.
   I = M L²/12 + M·xa² (trục song song) + m₁(x₁ − xa)² + m₂(x₂ − xa)². x tính từ tâm thanh, xa là vị trí trục. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var L = 1.2, S = 4, TMAX = 5;
  function fitBox(B, cx, cy, hw, hh) {
    var b = B && B.board; if (!b) return;
    var cw = b.canvasWidth || 600, ch = b.canvasHeight || 400, a = cw / ch;
    if (hw / hh < a) hw = hh * a; else hh = hw / a;
    b.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], false);
  }

  GeoWidget.register('ch05_thanh_qua_nang', function (ui, el) {
    var D0 = { M: 2, m1: 1, x1: -0.4, m2: 1, x2: 0.4, xa: 0, tau: 1 };
    var st = { M: D0.M, m1: D0.m1, x1: D0.x1, m2: D0.m2, x2: D0.x2, xa: D0.xa, tau: D0.tau, t: 0, playing: false, last: 0 };
    var B;
    function parts() {
      var rod = st.M * L * L / 12 + st.M * st.xa * st.xa;
      var i1 = st.m1 * Math.pow(st.x1 - st.xa, 2), i2 = st.m2 * Math.pow(st.x2 - st.xa, 2);
      return { cm: st.M * L * L / 12, rod: rod, i1: i1, i2: i2, I: rod + i1 + i2 };
    }
    function al() { return st.tau / parts().I; }
    function phi() { return 0.5 * al() * st.t * st.t; }
    var s1 = ui.slider({ label: 'Khối lượng thanh M', min: 0.5, max: 5, step: 0.1, value: st.M, decimals: 1, unit: 'kg', onInput: function (v) { st.M = v; refresh(); } });
    var s2 = ui.slider({ label: 'Khối lượng m₁', min: 0, max: 5, step: 0.1, value: st.m1, decimals: 1, unit: 'kg', onInput: function (v) { st.m1 = v; refresh(); } });
    var s3 = ui.slider({ label: 'Vị trí x₁ của m₁ (từ tâm thanh)', min: -0.6, max: 0.6, step: 0.01, value: st.x1, decimals: 2, unit: 'm', onInput: function (v) { st.x1 = v; refresh(); } });
    var s4 = ui.slider({ label: 'Khối lượng m₂', min: 0, max: 5, step: 0.1, value: st.m2, decimals: 1, unit: 'kg', onInput: function (v) { st.m2 = v; refresh(); } });
    var s5 = ui.slider({ label: 'Vị trí x₂ của m₂ (từ tâm thanh)', min: -0.6, max: 0.6, step: 0.01, value: st.x2, decimals: 2, unit: 'm', onInput: function (v) { st.x2 = v; refresh(); } });
    var s6 = ui.slider({ label: 'Vị trí trục quay xₐ (từ tâm thanh)', min: -0.6, max: 0.6, step: 0.01, value: st.xa, decimals: 2, unit: 'm', onInput: function (v) { st.xa = v; refresh(); } });
    var s7 = ui.slider({ label: 'Mômen lực thử τ', min: 0, max: 5, step: 0.1, value: st.tau, decimals: 1, unit: 'N·m', onInput: function (v) { st.tau = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Quay thử với mômen τ', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.t = 0; st.M = D0.M; st.m1 = D0.m1; st.x1 = D0.x1; st.m2 = D0.m2; st.x2 = D0.x2; st.xa = D0.xa; st.tau = D0.tau; s1.set(D0.M); s2.set(D0.m1); s3.set(D0.x1); s4.set(D0.m2); s5.set(D0.x2); s6.set(D0.xa); s7.set(D0.tau); refresh(); }, 'btn secondary');
    var out = ui.readout([['cm', 'Thanh quanh tâm: ML²/12'], ['rod', 'Thanh quanh trục: ML²/12 + M·xₐ²'], ['i1', 'Chất điểm 1: m₁(x₁ − xₐ)²'], ['i2', 'Chất điểm 2: m₂(x₂ − xₐ)²'], ['I', 'Mômen quán tính I'], ['al', 'Gia tốc góc α = τ / I'], ['w', 'Tốc độ góc ω (khi quay thử)']]);
    B = GeoWidget.board2d(ui, { bbox: [-6, 4, 6, -4], keepAspect: false, ratio: 0.62, maxH: 400, aria: 'Thanh quay quanh trục có hai quả nặng trượt được', hint: 'Đổi vị trí quả nặng và trục quay · Bấm ▶ để quay thử' });
    function fit() { fitBox(B, 0, 0, 5.6, 3.4); }
    function pos(x) { var c = Math.cos(phi()), s = Math.sin(phi()), q = (x - st.xa) * S; return [q * c, q * s]; }
    function refresh() {
      var p = parts();
      out('cm', f(p.cm) + ' kg·m²'); out('rod', f(p.rod) + ' kg·m²'); out('i1', f(p.i1) + ' kg·m²'); out('i2', f(p.i2) + ' kg·m²'); out('I', f(p.I) + ' kg·m²');
      out('al', f(al(), 3) + ' rad/s²'); out('w', f(al() * st.t, 2) + ' rad/s');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('segment', [[function () { return pos(-L / 2)[0]; }, function () { return pos(-L / 2)[1]; }], [function () { return pos(L / 2)[0]; }, function () { return pos(L / 2)[1]; }]], { strokeColor: C.muted, strokeWidth: 9, fixed: true, highlight: false });
      board.create('point', [function () { return pos(0)[0]; }, function () { return pos(0)[1]; }], { name: '', size: 3, color: C.purple, fixed: true });
      board.create('text', [function () { return pos(0)[0] - 0.35; }, function () { return pos(0)[1] - 0.5; }, 'tâm'], { color: C.purple, fontSize: 12, fixed: true });
      [['m1', 'x1', C.orange, 'm₁'], ['m2', 'x2', C.green, 'm₂']].forEach(function (a) {
        board.create('circle', [[function () { return pos(st[a[1]])[0]; }, function () { return pos(st[a[1]])[1]; }], function () { return 0.12 + 0.12 * Math.cbrt(st[a[0]]); }], { strokeColor: a[2], fillColor: a[2], fillOpacity: 0.55, strokeWidth: 2, fixed: true, highlight: false });
        board.create('text', [function () { return pos(st[a[1]])[0] - 0.2; }, function () { return pos(st[a[1]])[1] + 0.6; }, a[3]], { color: a[2], fontSize: 14, fixed: true });
      });
      board.create('circle', [[0, 0], 0.2], { strokeColor: C.red, fillColor: C.red, fillOpacity: 0.9, strokeWidth: 2, fixed: true, highlight: false });
      board.create('text', [-0.35, -0.75, 'trục'], { color: C.red, fontSize: 13, fixed: true });
      board.create('text', [function () { var q = board.getBoundingBox(); return q[0] + 0.02 * (q[2] - q[0]); }, function () { var q = board.getBoundingBox(); return q[1] - 0.1 * (q[1] - q[3]); }, function () { return 'I = ' + f(parts().I) + ' kg·m²'; }], { fontSize: 15, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      if (window.ResizeObserver) new ResizeObserver(function () { fit(); if (B.board) B.board.update(); }).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t = Math.min(TMAX, st.t + (now - st.last) / 1000); st.last = now;
        if (st.t >= TMAX) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { var p = parts(); return { M: st.M, m1: st.m1, x1: st.x1, m2: st.m2, x2: st.x2, xa: st.xa, I: p.I, rod: p.rod, i1: p.i1, i2: p.i2, al: al() }; };
  });
})();
