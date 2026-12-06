/* ch03_dinh_luat_ohm.js — R = ρL/A, định luật Ohm, đồ thị I–U của vật dẫn ohmic và bóng đèn. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var MAT = { dong: ['Đồng', 1.68e-8], nhom: ['Nhôm', 2.65e-8], vonfram: ['Vonfram', 5.6e-8], sat: ['Sắt', 9.71e-8], nicrom: ['Nicrom', 1.10e-6] };
  GeoWidget.register('ch03_dinh_luat_ohm', function (ui, el) {
    var D0 = { mat: 'nicrom', L: 2, A: 0.5, U: 12, T: 20 };
    var st = { mat: D0.mat, L: D0.L, A: D0.A, U: D0.U, T: D0.T, lamp: false };
    function rho() { return MAT[st.mat][1] * (1 + 0.004 * (st.T - 20)); }
    function R() { return rho() * st.L / (st.A * 1e-6); }
    function I(u) { return u / R(); }
    function lampI(u) { return 2 * Math.pow(Math.max(u, 0) / 12, 0.6); }
    var sel = ui.select({ label: 'Vật liệu', value: st.mat, options: Object.keys(MAT).map(function (k) { return [k, MAT[k][0] + ' (ρ₂₀ = ' + (MAT[k][1] * (MAT[k][1] < 1e-6 ? 1e8 : 1e6)).toPrecision(3).replace('.', ',') + (MAT[k][1] < 1e-6 ? '·10⁻⁸' : '·10⁻⁶') + ' Ω·m)']; }), onChange: function (v) { st.mat = v; refresh(); } });
    var s1 = ui.slider({ label: 'Chiều dài L', min: 0.5, max: 10, step: 0.1, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; refresh(); } });
    var s2 = ui.slider({ label: 'Tiết diện A', min: 0.1, max: 2, step: 0.05, value: st.A, decimals: 2, unit: 'mm²', onInput: function (v) { st.A = v; refresh(); } });
    var s3 = ui.slider({ label: 'Nhiệt độ dây t', min: 20, max: 500, step: 10, value: st.T, decimals: 0, unit: '°C', onInput: function (v) { st.T = v; refresh(); } });
    var s4 = ui.slider({ label: 'Hiệu điện thế U', min: 0, max: 24, step: 0.5, value: st.U, decimals: 1, unit: 'V', onInput: function (v) { st.U = v; refresh(); } });
    ui.checkbox('Thêm đường đặc trưng của bóng đèn dây tóc (12 V; 24 W)', st.lamp, function (v) { st.lamp = v; refresh(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.mat = D0.mat; st.L = D0.L; st.A = D0.A; st.U = D0.U; st.T = D0.T; sel.value = D0.mat; s1.set(D0.L); s2.set(D0.A); s3.set(D0.T); s4.set(D0.U); refresh(); }, 'btn secondary');
    var out = ui.readout([['rho', 'Điện trở suất ρ'], ['R', 'Điện trở R = ρL/A'], ['I', 'Dòng điện I = U/R'], ['Il', 'Bóng đèn: I tại U này'], ['Rl', 'Bóng đèn: R = U/I']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 3.5, 26, -0.4], axis: true, grid: false, keepAspect: false, aria: 'Đồ thị I theo U của dây dẫn ohmic và bóng đèn', hint: 'Đường xanh: dây dẫn (đường thẳng qua gốc) · Đường cam: bóng đèn (cong)' });
    function view() {
      if (!B || !B.board) return;
      var ym = Math.max(I(24), 3.2) * 1.1;
      B.board.setBoundingBox([-2.5, ym, 26, -0.22 * ym], false);
    }
    function refresh() {
      out('rho', (st.T === 20 ? '' : '≈ ') + (rho() < 1e-6 ? f(rho() * 1e8, 2) + '·10⁻⁸ Ω·m' : f(rho() * 1e6, 2) + '·10⁻⁶ Ω·m'));
      out('R', f(R()) + ' Ω'); out('I', f(I(st.U)) + ' A');
      out('Il', st.lamp ? f(lampI(st.U)) + ' A' : '(bật đường bóng đèn)');
      out('Rl', st.lamp && st.U > 0 ? f(st.U / lampI(st.U)) + ' Ω' : '—');
      view();
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return I(x); }, 0, 24], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [function (x) { return lampI(x); }, 0, 24], { strokeColor: C.orange, strokeWidth: 3, highlight: false, visible: function () { return st.lamp; } });
      board.create('segment', [[function () { return st.U; }, 0], [function () { return st.U; }, function () { return I(st.U); }]], { strokeColor: C.muted, dash: 2, fixed: true, highlight: false });
      board.create('point', [function () { return st.U; }, function () { return I(st.U); }], { name: '', size: 6, color: C.purple, fixed: true });
      board.create('point', [function () { return st.U; }, function () { return lampI(st.U); }], { name: '', size: 5, color: C.red, fixed: true, visible: function () { return st.lamp; } });
      board.create('text', [function () { var b = board.getBoundingBox(); return b[2] - (b[2] - b[0]) * 0.07; }, function () { var b = board.getBoundingBox(); return (b[1] - b[3]) * 0.04; }, 'U (V)'], { color: C.muted, fontSize: 13, fixed: true });
      board.create('text', [function () { var b = board.getBoundingBox(); return b[0] + (b[2] - b[0]) * 0.015; }, function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * 0.03; }, 'I (A)'], { color: C.muted, fontSize: 13, fixed: true });
      view(); refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { mat: st.mat, L: st.L, A: st.A, U: st.U, T: st.T, rho: rho(), R: R(), I: I(st.U) }; };
  });
})();
