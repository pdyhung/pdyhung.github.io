/* ch06_momen_dong_luong.js — Mômen động lượng của chất điểm chuyển động thẳng đối với điểm O: L = m v r sinθ = m v d (d = khoảng cách vuông góc từ O tới đường đi).
   Phần 2: xung lượng góc τΔt = ΔL lên vật rắn. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch06_momen_dong_luong', function (ui, el) {
    var D0 = { m: 2, v: 5, d: 3, x: -4, I2: 2, t2: 6, dt2: 4, w02: 0 };
    var st = { m: D0.m, v: D0.v, d: D0.d, x: D0.x, I2: D0.I2, t2: D0.t2, dt2: D0.dt2, w02: D0.w02, playing: false, last: 0 };
    function r() { return Math.hypot(st.x, st.d); }
    function sinT() { return st.d / r(); }
    function Lz() { return st.m * st.v * st.d; }
    var B;
    var g = ui.group('Chất điểm chuyển động thẳng (gõ số rồi Enter)');
    var inp = {};
    [['m', 'Khối lượng m (kg)', 0.1, 100, 0.1], ['v', 'Tốc độ v (m/s)', 0, 40, 0.5], ['d', 'Khoảng cách vuông góc d từ O (m)', 0, 8, 0.5]].forEach(function (k) {
      inp[k[0]] = ui.number({ label: k[1], value: st[k[0]], min: k[2], max: k[3], step: k[4], onChange: function (v) { st[k[0]] = v; fit(); refresh(); } }, g);
    });
    var sx = ui.slider({ label: 'Vị trí x của chất điểm (m)', min: -10, max: 10, step: 0.1, value: st.x, decimals: 1, unit: 'm', onInput: function (v) { st.x = v; st.playing = false; refresh(); } });
    var g2 = ui.group('Xung lượng góc lên vật rắn (đĩa quay quanh trục cố định)');
    var inp2 = {};
    [['I2', 'Mômen quán tính I (kg·m²)', 0.1, 100, 0.1], ['t2', 'Mômen lực τ (N·m)', -100, 100, 0.5], ['dt2', 'Thời gian tác dụng Δt (s)', 0, 60, 0.5], ['w02', 'Tốc độ góc đầu ω₀ (rad/s)', -100, 100, 0.5]].forEach(function (k) {
      inp2[k[0]] = ui.number({ label: k[1], value: st[k[0]], min: k[2], max: k[3], step: k[4], onChange: function (v) { st[k[0]] = v; refresh(); } }, g2);
    });
    var row = ui.row();
    ui.button(row, '▶ Chạy', function () { st.x = -10; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; ['m', 'v', 'd', 'I2', 't2', 'dt2', 'w02'].forEach(function (k) { st[k] = D0[k]; (inp[k] || inp2[k]).value = D0[k]; }); st.x = D0.x; sx.set(D0.x); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['r', 'Khoảng cách r từ O tới vật'], ['th', 'Góc θ giữa r và v'], ['rp', 'Cánh tay đòn r⊥ = r·sinθ'], ['L', 'Mômen động lượng L = m·v·r·sinθ'], ['dir', 'Chiều quay quanh O'], ['wO', 'Tốc độ góc của vật quanh O'], ['chk', 'Kiểm tra: m·r²·ω'],
      ['dL', 'Xung lượng góc ΔL = τΔt'], ['Lf', 'Mômen động lượng cuối L = Iω₀ + τΔt'], ['wf', 'Tốc độ góc cuối ω = L/I']]);
    B = GeoWidget.board2d(ui, { bbox: [-11, 8, 11, -2], axis: false, grid: false, aria: 'Chất điểm chuyển động thẳng đối với điểm O, cánh tay đòn không đổi', hint: 'Kéo thanh trượt x hoặc bấm ▶ Chạy: L không đổi dù r đổi' });
    function fit() { if (B && B.board) fitBox(B.board, -11, -2, 11, Math.max(st.d, 3) + 2.2); }
    function refresh() {
      var rr = r(), s = sinT(), wo = st.v * s / rr;
      out('r', f(rr) + ' m'); out('th', f(Math.asin(Math.min(1, s)) * 180 / Math.PI) + '° (hoặc ' + f(180 - Math.asin(Math.min(1, s)) * 180 / Math.PI) + '° khi vật đã qua điểm gần nhất)');
      out('rp', f(rr * s) + ' m'); out('L', f(st.m * st.v * rr * s) + ' kg·m²/s'); out('dir', st.d > 0 && st.v > 0 ? 'cùng chiều kim đồng hồ (vật đi sang phải, ở phía trên O)' : 'L = 0');
      out('wO', f(wo) + ' rad/s'); out('chk', f(st.m * rr * rr * wo) + ' kg·m²/s');
      var dL = st.t2 * st.dt2, Lf = st.I2 * st.w02 + dL;
      out('dL', f(dL) + ' kg·m²/s'); out('Lf', f(Lf) + ' kg·m²/s'); out('wf', f(Lf / st.I2) + ' rad/s');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var O = board.create('point', [0, 0], { name: 'O', size: 4, color: C.text, fixed: true, label: { offset: [-14, -14], fontSize: 13 } });
      board.create('segment', [[-11, function () { return st.d; }], [11, function () { return st.d; }]], { strokeColor: C.muted, strokeWidth: 1.5, dash: 3, fixed: true, highlight: false });
      var H = board.create('point', [0, function () { return st.d; }], { visible: false, fixed: true });
      board.create('segment', [O, H], { strokeColor: C.orange, strokeWidth: 3, fixed: true, highlight: false });
      var P = board.create('point', [function () { return st.x; }, function () { return st.d; }], { name: '', size: 7, color: C.blue, fixed: true });
      board.create('segment', [O, P], { strokeColor: C.blue, strokeWidth: 2, fixed: true, highlight: false });
      board.create('arrow', [P, [function () { return st.x + Math.min(5, st.v * 0.5); }, function () { return st.d; }]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return st.v > 0; } });
      board.create('text', [0.2, function () { return st.d / 2; }, 'd = r⊥'], { color: C.orange, fontSize: 13, fixed: true });
      board.create('text', [function () { return st.x / 2 - 0.6; }, function () { return st.d / 2 + 0.5; }, 'r'], { color: C.blue, fontSize: 13, fixed: true });
      board.create('text', [-10.6, function () { return Math.max(st.d, 3) + 1.6; }, function () { return 'L = m·v·r·sinθ = ' + f(st.m * st.v * r() * sinT()) + ' kg·m²/s (không đổi)'; }], { color: C.text, fontSize: 13, fixed: true });
      fit(); refresh();
    }
    function fitBox(board, x0, y0, x1, y1) {
      var A = board.canvasWidth / board.canvasHeight, w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      if (w / h > A) h = w / A; else w = h * A;
      board.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.x = Math.min(10, st.x + st.v * Math.max(0.5, 1) * (now - st.last) / 1000 * 0.8); st.last = now;
        sx.set(st.x);
        if (st.x >= 10) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { m: st.m, v: st.v, d: st.d, x: st.x, r: r(), L: st.m * st.v * r() * sinT(), dL: st.t2 * st.dt2, wf: (st.I2 * st.w02 + st.t2 * st.dt2) / st.I2 }; };
  });
})();
