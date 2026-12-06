/* ch06_truot_bang.js — Bảo toàn mômen động lượng: người trượt băng / ghế xoay cầm tạ co tay.
   I(r) = I_thân + 2·m·r² ; L = I·ω không đổi ; K = ½Iω² = L²/(2I). */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch06_truot_bang', function (ui, el) {
    var D0 = { I0: 1.6, m: 4, r1: 0.8, w1: 2, r2: 0.2 };
    var st = { I0: D0.I0, m: D0.m, r1: D0.r1, w1: D0.w1, r2: D0.r2, r: D0.r1, phi: 0, playing: false, last: 0, t: 0 };
    function Ir(r) { return st.I0 + 2 * st.m * r * r; }
    function L() { return Ir(st.r1) * st.w1; }
    function w() { return L() / Ir(st.r); }
    function K() { return 0.5 * Ir(st.r) * w() * w(); }
    var B;
    var g = ui.group('Người và hai quả tạ (gõ số rồi Enter)');
    var inp = {};
    [['I0', 'Mômen quán tính của thân I_thân (kg·m²)', 0.1, 50, 0.1], ['m', 'Khối lượng mỗi tay/tạ m (kg)', 0.5, 20, 0.5], ['r1', 'Bán kính lúc duỗi tay r₁ (m)', 0.1, 1.2, 0.05], ['w1', 'Tốc độ góc lúc duỗi tay ω₁ (rad/s)', 0.1, 20, 0.1], ['r2', 'Bán kính sau khi co tay r₂ (m)', 0.05, 1.2, 0.05]].forEach(function (k) {
      inp[k[0]] = ui.number({ label: k[1], value: st[k[0]], min: k[2], max: k[3], step: k[4], onChange: function (v) { st[k[0]] = v; if (k[0] === 'r1') { st.r = v; sr.set(v); } refresh(); } }, g);
    });
    var sr = ui.slider({ label: 'Bán kính hiện tại r của tay/tạ (m)', min: 0.05, max: 1.2, step: 0.01, value: st.r, decimals: 2, unit: 'm', onInput: function (v) { st.r = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Co tay', function () { st.r = st.r1; st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; ['I0', 'm', 'r1', 'w1', 'r2'].forEach(function (k) { st[k] = D0[k]; inp[k].value = D0[k]; }); st.r = D0.r1; sr.set(D0.r1); refresh(); }, 'btn secondary');
    var out = ui.readout([['I1', 'Mômen quán tính ban đầu I₁'], ['L', 'Mômen động lượng L = I₁ω₁ (không đổi)'], ['I', 'Mômen quán tính hiện tại I(r)'], ['w', 'Tốc độ góc hiện tại ω = L/I'], ['K', 'Động năng quay hiện tại'], ['K1', 'Động năng ban đầu'], ['dK', 'Công người thực hiện (ΔK)'], ['I2', 'Khi co tới r₂: I₂'], ['w2', 'Khi co tới r₂: ω₂'], ['K2', 'Khi co tới r₂: K₂']]);
    B = GeoWidget.board2d(ui, { bbox: [-3.2, 3, 3.2, -3], axis: false, grid: false, aria: 'Nhìn từ trên xuống: người xoay với hai tay duỗi hoặc co', hint: 'Kéo r hoặc bấm ▶ Co tay: I giảm thì ω tăng, L không đổi' });
    function refresh() {
      var I1 = Ir(st.r1), I2 = Ir(st.r2), w2 = L() / I2, K1 = 0.5 * I1 * st.w1 * st.w1;
      out('I1', f(I1) + ' kg·m²'); out('L', f(L()) + ' kg·m²/s'); out('I', f(Ir(st.r)) + ' kg·m²'); out('w', f(w()) + ' rad/s'); out('K', f(K()) + ' J'); out('K1', f(K1) + ' J'); out('dK', f(K() - K1) + ' J');
      out('I2', f(I2) + ' kg·m²'); out('w2', f(w2) + ' rad/s'); out('K2', f(0.5 * I2 * w2 * w2) + ' J');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var S = 2, ctr = board.create('point', [0, 0], { visible: false, fixed: true });
      [0, 1].forEach(function (i) { board.create('circle', [ctr, function () { return (i ? st.r2 : st.r1) * S; }], { strokeColor: C.muted, strokeWidth: 1, dash: 3, fillOpacity: 0, fixed: true, highlight: false }); });
      [0, 1].forEach(function (k) {
        var e = board.create('point', [function () { return st.r * S * Math.cos(st.phi + k * Math.PI); }, function () { return st.r * S * Math.sin(st.phi + k * Math.PI); }], { visible: false, fixed: true });
        board.create('segment', [ctr, e], { strokeColor: C.orange, strokeWidth: 6, fixed: true, highlight: false });
        board.create('point', [function () { return e.X(); }, function () { return e.Y(); }], { name: '', size: 9, color: C.red, fixed: true });
      });
      board.create('circle', [ctr, 0.55], { strokeColor: C.blue, strokeWidth: 2, fillColor: C.blue, fillOpacity: 0.35, fixed: true, highlight: false });
      board.create('text', [-3.0, 2.6, function () { return 'r = ' + f(st.r) + ' m · I = ' + f(Ir(st.r)) + ' kg·m² · ω = ' + f(w()) + ' rad/s'; }], { color: C.text, fontSize: 13, fixed: true });
      board.create('text', [-3.0, -3.0, function () { return 'L = Iω = ' + f(L()) + ' kg·m²/s · K = ' + f(K()) + ' J · vòng nét đứt: r₁ và r₂'; }], { color: C.muted, fontSize: 12, fixed: true });
      fitBox(board, -3.2, -3.7, 3.2, 3); refresh();
    }
    function fitBox(board, x0, y0, x1, y1) {
      var A = board.canvasWidth / board.canvasHeight, w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      if (w / h > A) h = w / A; else w = h * A;
      board.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.last) st.last = now;
        var dt = Math.min(0.1, (now - st.last) / 1000); st.last = now;
        if (!st.playing) { if (B.board) { st.phi += w() * dt * 0.4; B.board.update(); } return; }
        st.t += dt; var u = Math.min(1, st.t / 3); u = u * u * (3 - 2 * u);
        st.r = st.r1 + (st.r2 - st.r1) * u; sr.set(st.r);
        st.phi += w() * dt * 0.4;
        if (st.t >= 3) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { r: st.r, I: Ir(st.r), w: w(), L: L(), K: K(), I2: Ir(st.r2), w2: L() / Ir(st.r2) }; };
  });
})();
