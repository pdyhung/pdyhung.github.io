/* ch08_bernoulli.js — Ống dòng thay đổi tiết diện: A1 v1 = A2 v2 ; P1 + ½ρv1² + ρgh1 = P2 + ½ρv2² + ρgh2. */
(function () {
  'use strict';
  var G = 9.8;
  var f = function (x, d) { return GeoWidget.fmt(x, d); };
  var LIQ = [['nuoc', 'Nước (1000 kg/m³)', 1000], ['bien', 'Nước biển (1025 kg/m³)', 1025], ['dau', 'Dầu hỏa (800 kg/m³)', 800]];
  GeoWidget.register('ch08_bernoulli', function (ui, el) {
    var D0 = { A1: 20, A2: 5, v1: 1.5, P1: 150, dh: 0, rho: 1000 };
    var st = { A1: D0.A1, A2: D0.A2, v1: D0.v1, P1: D0.P1, dh: D0.dh, rho: D0.rho, parts: [], playing: true, last: 0 };
    for (var i = 0; i < 40; i++) st.parts.push({ x: (i % 10) * 1.2 + (i < 20 ? 0 : 0.5), lane: [-0.7, -0.25, 0.25, 0.7][Math.floor(i / 10)] });
    var s1 = ui.slider({ label: 'Tiết diện A₁ (chỗ 1)', min: 5, max: 40, step: 0.5, value: st.A1, decimals: 1, unit: 'cm²', onInput: function (v) { st.A1 = v; params(); } });
    var s2 = ui.slider({ label: 'Tiết diện A₂ (chỗ 2)', min: 2, max: 40, step: 0.5, value: st.A2, decimals: 1, unit: 'cm²', onInput: function (v) { st.A2 = v; params(); } });
    var s3 = ui.slider({ label: 'Tốc độ v₁ tại chỗ 1', min: 0.1, max: 4, step: 0.1, value: st.v1, decimals: 1, unit: 'm/s', onInput: function (v) { st.v1 = v; refresh(); } });
    var s4 = ui.slider({ label: 'Áp suất tuyệt đối P₁', min: 100, max: 400, step: 1, value: st.P1, decimals: 0, unit: 'kPa', onInput: function (v) { st.P1 = v; refresh(); } });
    var s5 = ui.slider({ label: 'Chỗ 2 cao hơn chỗ 1 (Δh)', min: -1.5, max: 1.5, step: 0.1, value: st.dh, decimals: 1, unit: 'm', onInput: function (v) { st.dh = v; params(); } });
    var sl = ui.select({ label: 'Chất lỏng', value: 'nuoc', options: LIQ.map(function (l) { return [l[0], l[1]]; }), onChange: function (v) { LIQ.forEach(function (l) { if (l[0] === v) st.rho = l[2]; }); refresh(); } });
    var row = ui.row();
    var pb = ui.button(row, '⏸ Dừng dòng', function () { st.playing = !st.playing; st.last = 0; pb.textContent = st.playing ? '⏸ Dừng dòng' : '▶ Chạy dòng'; });
    ui.button(row, '↺ Đặt lại', function () { st.A1 = D0.A1; st.A2 = D0.A2; st.v1 = D0.v1; st.P1 = D0.P1; st.dh = D0.dh; st.rho = D0.rho; s1.set(D0.A1); s2.set(D0.A2); s3.set(D0.v1); s4.set(D0.P1); s5.set(D0.dh); sl.value = 'nuoc'; params(); }, 'btn secondary');
    var out = ui.readout([['Q', 'Lưu lượng Q = A₁v₁ = A₂v₂'], ['v2', 'Tốc độ v₂ = v₁A₁/A₂'], ['dP', 'Chênh áp suất P₁ − P₂'], ['P2', 'Áp suất P₂'], ['warn', 'Nhận xét']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 4.6, 12.5, -3.8], keepAspect: false, ratio: 0.62, maxH: 420, aria: 'Ống dòng có hai tiết diện, các hạt nước chảy nhanh hơn ở chỗ hẹp', hint: 'Nét đứt ngang: mốc h = 0 · Đổi A₁, A₂, v₁ · hạt chảy nhanh ở chỗ hẹp · chỗ 1 bên trái, chỗ 2 bên phải' });
    function calc() {
      var A1 = st.A1 * 1e-4, A2 = st.A2 * 1e-4, Q = A1 * st.v1, v2 = Q / A2, P1 = st.P1 * 1000;
      var P2 = P1 + 0.5 * st.rho * (st.v1 * st.v1 - v2 * v2) - st.rho * G * st.dh;
      return { Q: Q, v2: v2, P1: P1, P2: P2, dP: P1 - P2 };
    }
    function sm(x) { var u = Math.max(0, Math.min(1, (x - 4.2) / 1.6)); return u * u * (3 - 2 * u); }
    function Ax(x) { return st.A1 + (st.A2 - st.A1) * sm(x); }
    function hw(A) { return 1.2 * Math.sqrt(A / 20); }
    function cy(x) { return st.dh * sm(x); }
    function vx(x) { return st.v1 * st.A1 / Ax(x); }
    function params() { if (B) B.build(draw); refresh(); }
    function refresh() {
      var c = calc();
      out('Q', f(c.Q * 1000, 3) + ' L/s = ' + f(c.Q, 5) + ' m³/s'); out('v2', f(c.v2, 2) + ' m/s (gấp ' + f(c.v2 / st.v1, 2) + ' lần v₁)');
      out('dP', f(c.dP, 0) + ' Pa'); out('P2', f(c.P2 / 1000, 2) + ' kPa');
      out('warn', c.P2 < 0 ? 'P₂ < 0: không thể xảy ra trong thực tế (chất lỏng sẽ sôi/tạo bọt khí); mô hình lí tưởng hết đúng' : (st.dh === 0 ? 'chỗ hẹp: v lớn, P nhỏ' : 'P₂ giảm do tăng tốc và do lên cao'));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var n = 60, top = [], bot = [];
      for (var i = 0; i <= n; i++) { var x = 12 * i / n; top.push([x, cy(x) + hw(Ax(x))]); bot.push([x, cy(x) - hw(Ax(x))]); }
      board.create('polygon', top.concat(bot.slice().reverse()), { vertices: { visible: false }, fillColor: C.fillBlue, borders: { strokeWidth: 0 }, fixed: true, highlight: false });
      board.create('curve', [top.map(function (p) { return p[0]; }), top.map(function (p) { return p[1]; })], { strokeColor: C.muted, strokeWidth: 4, fixed: true, highlight: false });
      board.create('curve', [bot.map(function (p) { return p[0]; }), bot.map(function (p) { return p[1]; })], { strokeColor: C.muted, strokeWidth: 4, fixed: true, highlight: false });
      board.create('segment', [[0, 0], [12, 0]], { strokeColor: C.muted, strokeWidth: 1, dash: 3, fixed: true, highlight: false });
      [[2, '1'], [9.5, '2']].forEach(function (m) {
        board.create('segment', [[m[0], -3.4], [m[0], 4.0]], { strokeColor: C.purple, strokeWidth: 1, dash: 2, fixed: true, highlight: false });
        board.create('text', [m[0] + 0.15, 4.0, 'chỗ ' + m[1]], { fontSize: 13, color: C.purple, anchorY: 'top', fixed: true });
      });
      st.parts.forEach(function (p) {
        board.create('point', [function () { return p.x; }, function () { return cy(p.x) + p.lane * hw(Ax(p.x)); }], { name: '', size: 3, color: C.orange, fillColor: C.orange, strokeColor: C.orange, fixed: true, highlight: false });
      });
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = Math.min(0.05, (now - st.last) / 1000); st.last = now;
        st.parts.forEach(function (p) { p.x += Math.min(vx(p.x), 12) * 0.45 * dt; if (p.x > 12) p.x -= 12; });
        B.board.update();
      });
    }
    refresh();
    el.__debug = function () { var c = calc(); return { A1: st.A1, A2: st.A2, v1: st.v1, P1: st.P1, dh: st.dh, rho: st.rho, Q: c.Q, v2: c.v2, P2: c.P2, dP: c.dP }; };
  });
})();
