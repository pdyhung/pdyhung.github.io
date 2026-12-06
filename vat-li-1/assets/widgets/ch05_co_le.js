/* ch05_co_le.js — Mômen lực: τ = r F sinθ = r⊥ F. Cờ lê quay quanh bu lông O (gốc tọa độ).
   Lực F₁ đặt cách O một đoạn r, hợp với cờ lê góc θ; lực F₂ (tùy chọn) vuông góc cờ lê, đặt ở phía bên kia, cách O 0,20 m. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var S = 10, RAD = Math.PI / 180, R2 = 0.2;
  function fitBox(B, cx, cy, hw, hh) {
    var b = B && B.board; if (!b) return;
    var cw = b.canvasWidth || 600, ch = b.canvasHeight || 400, a = cw / ch;
    if (hw / hh < a) hw = hh * a; else hh = hw / a;
    b.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], false);
  }

  GeoWidget.register('ch05_co_le', function (ui, el) {
    var D0 = { F: 40, r: 0.3, th: 60, F2: 0 };
    var st = { F: D0.F, r: D0.r, th: D0.th, F2: D0.F2 };
    var B;
    var s1 = ui.slider({ label: 'Lực F₁', min: 0, max: 100, step: 1, value: st.F, decimals: 0, unit: 'N', onInput: function (v) { st.F = v; refresh(); } });
    var s2 = ui.slider({ label: 'Cánh tay r (điểm đặt cách trục)', min: 0.05, max: 0.55, step: 0.01, value: st.r, decimals: 2, unit: 'm', onInput: function (v) { st.r = v; refresh(); } });
    var s3 = ui.slider({ label: 'Góc θ giữa r và F₁', min: -180, max: 180, step: 1, value: st.th, decimals: 0, unit: '°', onInput: function (v) { st.th = v; refresh(); } });
    var s4 = ui.slider({ label: 'Lực F₂ (vuông góc cờ lê, bên trái trục)', min: 0, max: 100, step: 1, value: st.F2, decimals: 0, unit: 'N', onInput: function (v) { st.F2 = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '⟂ Đặt F₁ vuông góc', function () { st.th = 90; s3.set(90); refresh(); });
    ui.button(row, '↺ Đặt lại', function () { st.F = D0.F; st.r = D0.r; st.th = D0.th; st.F2 = D0.F2; s1.set(D0.F); s2.set(D0.r); s3.set(D0.th); s4.set(D0.F2); refresh(); }, 'btn secondary');
    var out = ui.readout([['rp', 'Cánh tay đòn r⊥ = r·sinθ'], ['fp', 'Thành phần vuông góc F⊥ = F·sinθ'], ['fl', 'Thành phần dọc cờ lê F∥ = F·cosθ'], ['t1', 'Mômen τ₁ = r F₁ sinθ'], ['t2', 'Mômen τ₂ của F₂'], ['tn', 'Mômen tổng τ'], ['dir', 'Tác dụng quay']]);
    B = GeoWidget.board2d(ui, { bbox: [-4, 5, 10, -5], keepAspect: false, ratio: 0.62, maxH: 420, aria: 'Cờ lê chịu lực, cánh tay đòn và mômen lực', hint: 'Đổi F₁, r, θ · Đường đứt: giá của lực · Đoạn đỏ: cánh tay đòn' });
    function fit() { fitBox(B, 3.2, 0, 6.6, 4.4); }
    function d() { return [Math.cos(st.th * RAD), Math.sin(st.th * RAD)]; }
    function P() { return [S * st.r, 0]; }
    function foot() { var p = P(), e = d(), k = -(p[0] * e[0]); return [p[0] + k * e[0], k * e[1]]; }
    function t1() { return st.r * st.F * Math.sin(st.th * RAD); }
    function t2() { return -R2 * st.F2; }
    function refresh() {
      var a = t1(), b = t2(), n = a + b;
      out('rp', f(st.r * Math.abs(Math.sin(st.th * RAD)), 4) + ' m'); out('fp', f(st.F * Math.sin(st.th * RAD)) + ' N'); out('fl', f(st.F * Math.cos(st.th * RAD)) + ' N');
      out('t1', f(a) + ' N·m'); out('t2', f(b) + ' N·m'); out('tn', f(n) + ' N·m');
      out('dir', Math.abs(n) < 0.005 ? 'không quay (τ = 0)' : (n > 0 ? 'ngược chiều kim đồng hồ (+)' : 'cùng chiều kim đồng hồ (−)'));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('segment', [[-3, 0], [5.8, 0]], { strokeColor: C.muted, strokeWidth: 12, fixed: true, highlight: false });
      board.create('circle', [[0, 0], 0.55], { strokeColor: C.text, strokeWidth: 2, fillColor: C.fillPurple, fixed: true, highlight: false });
      board.create('point', [0, 0], { name: '', size: 3, color: C.text, fixed: true });
      board.create('text', [-0.25, -1.1, 'O'], { fontSize: 14, fixed: true });
      /* F1 */
      var tip = function () { var L = Math.min(4, 0.04 * st.F); return [P()[0] + L * d()[0], L * d()[1]]; };
      board.create('line', [[function () { return P()[0] - 6 * d()[0]; }, function () { return -6 * d()[1]; }], [function () { return P()[0] + 6 * d()[0]; }, function () { return 6 * d()[1]; }]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
      board.create('segment', [[0, 0], [function () { return foot()[0]; }, function () { return foot()[1]; }]], { strokeColor: C.red, strokeWidth: 3, fixed: true, highlight: false });
      board.create('arrow', [[function () { return P()[0]; }, 0], [function () { return tip()[0]; }, function () { return tip()[1]; }]], { strokeColor: C.orange, strokeWidth: 4, fixed: true, highlight: false });
      board.create('point', [function () { return P()[0]; }, 0], { name: '', size: 5, color: C.orange, fixed: true });
      board.create('text', [function () { return tip()[0] + 0.15; }, function () { return tip()[1] + 0.15; }, 'F₁'], { color: C.orange, fontSize: 15, fixed: true });
      board.create('text', [function () { return foot()[0] * 0.5 - 0.5; }, function () { return foot()[1] * 0.5 + (foot()[1] >= 0 ? 0.25 : -0.55); }, 'r⊥'], { color: C.red, fontSize: 15, fixed: true });
      board.create('curve', [function (u) { return P()[0] + 0.9 * Math.cos(u); }, function (u) { return 0.9 * Math.sin(u); }, function () { return Math.min(0, st.th * RAD); }, function () { return Math.max(0, st.th * RAD); }], { strokeColor: C.green, strokeWidth: 2, fixed: true, highlight: false });
      board.create('text', [function () { return P()[0] + 1.0; }, function () { return -0.55 + (st.th >= 0 ? 0.9 : -0.1) * 0; }, function () { return 'θ = ' + f(st.th, 0) + '°'; }], { color: C.green, fontSize: 13, fixed: true });
      board.create('text', [function () { return P()[0] - 0.2; }, -0.9, 'r'], { fontSize: 14, fixed: true });
      /* F2: vuông góc cờ lê, hướng lên, đặt ở x = −S·R2 */
      board.create('arrow', [[-S * R2, 0], [-S * R2, function () { return Math.min(4, 0.04 * st.F2); }]], { strokeColor: C.blue, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return st.F2 > 0; } });
      board.create('text', [-S * R2 + 0.15, function () { return Math.min(4, 0.04 * st.F2) + 0.15; }, 'F₂'], { color: C.blue, fontSize: 15, fixed: true, visible: function () { return st.F2 > 0; } });
      board.create('text', [function () { var q = board.getBoundingBox(); return q[0] + 0.02 * (q[2] - q[0]); }, function () { var q = board.getBoundingBox(); return q[1] - 0.1 * (q[1] - q[3]); }, function () { return 'τ = ' + f(t1() + t2()) + ' N·m'; }], { fontSize: 15, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      if (window.ResizeObserver) new ResizeObserver(function () { fit(); if (B.board) B.board.update(); }).observe(ui.stage);
    }
    refresh();
    el.__debug = function () { return { F: st.F, r: st.r, th: st.th, F2: st.F2, rp: st.r * Math.sin(st.th * RAD), t1: t1(), t2: t2(), tn: t1() + t2() }; };
  });
})();
