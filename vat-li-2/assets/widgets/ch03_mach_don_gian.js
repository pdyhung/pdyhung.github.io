/* ch03_mach_don_gian.js — Nguồn có điện trở trong r nối với điện trở R: U = ε − I·r. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch03_mach_don_gian', function (ui, el) {
    var D0 = { e: 12, r: 1, R: 5, mode: 'kin' };
    var st = { e: D0.e, r: D0.r, R: D0.R, mode: D0.mode };
    function I() { return st.mode === 'ho' ? 0 : st.mode === 'doan' ? st.e / st.r : st.e / (st.R + st.r); }
    function U() { return st.e - I() * st.r; }
    var s1 = ui.slider({ label: 'Suất điện động ε', min: 1, max: 24, step: 0.5, value: st.e, decimals: 1, unit: 'V', onInput: function (v) { st.e = v; refresh(); } });
    var s2 = ui.slider({ label: 'Điện trở trong r', min: 0.1, max: 5, step: 0.1, value: st.r, decimals: 1, unit: 'Ω', onInput: function (v) { st.r = v; refresh(); } });
    var s3 = ui.slider({ label: 'Điện trở ngoài R', min: 0.5, max: 20, step: 0.5, value: st.R, decimals: 1, unit: 'Ω', onInput: function (v) { st.R = v; refresh(); } });
    var sel = ui.select({ label: 'Trạng thái mạch', value: st.mode, options: [['kin', 'Mạch kín (có R)'], ['ho', 'Mạch hở (ngắt mạch)'], ['doan', 'Đoản mạch (R = 0)']], onChange: function (v) { st.mode = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = D0.e; st.r = D0.r; st.R = D0.R; st.mode = D0.mode; s1.set(D0.e); s2.set(D0.r); s3.set(D0.R); sel.value = D0.mode; refresh(); }, 'btn secondary');
    var out = ui.readout([['I', 'Cường độ dòng điện I'], ['U', 'Hiệu điện thế đầu cực U'], ['Ir', 'Độ giảm thế trong nguồn I·r'], ['P', 'Công suất cung cấp cho R'], ['H', 'Hiệu suất nguồn U/ε'], ['Is', 'Dòng đoản mạch ε/r']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 14, 14, -1.5], axis: true, grid: false, keepAspect: false, aria: 'Đồ thị U theo I của nguồn điện và đường đặc trưng của điện trở R', hint: 'Đường xanh: U = ε − I·r · Đường cam: U = I·R · Điểm tím là điểm làm việc' });
    function view() {
      if (!B || !B.board) return;
      var xm = st.e / st.r;
      B.board.setBoundingBox([-0.12 * xm, 1.25 * st.e, 1.12 * xm, -0.26 * st.e], false);
    }
    function refresh() {
      var i = I(), u = U();
      out('I', f(i) + ' A'); out('U', f(u) + ' V'); out('Ir', f(i * st.r) + ' V');
      out('P', st.mode === 'kin' ? f(i * i * st.R) + ' W' : '0 W');
      out('H', f(u / st.e * 100, 1) + ' %'); out('Is', f(st.e / st.r) + ' A');
      view();
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return st.e - x * st.r; }, 0, function () { return st.e / st.r; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [function (x) { return x * st.R; }, 0], { strokeColor: C.orange, strokeWidth: 3, dash: 2, highlight: false, visible: function () { return st.mode === 'kin'; } });
      board.create('point', [function () { return I(); }, function () { return U(); }], { name: '', size: 6, color: C.purple, fixed: true });
      board.create('point', [0, function () { return st.e; }], { name: 'ε', size: 3, color: C.green, fixed: true, label: { offset: [8, 8] } });
      board.create('point', [function () { return st.e / st.r; }, 0], { name: 'ε/r', size: 3, color: C.red, fixed: true, label: { offset: [-10, 14] } });
      board.create('text', [function () { var b = board.getBoundingBox(); return b[2] - (b[2] - b[0]) * 0.08; }, function () { var b = board.getBoundingBox(); return (b[1] - b[3]) * 0.04; }, 'I (A)'], { color: C.muted, fontSize: 13, fixed: true });
      board.create('text', [function () { var b = board.getBoundingBox(); return b[0] + (b[2] - b[0]) * 0.015; }, function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * 0.03; }, 'U (V)'], { color: C.muted, fontSize: 13, fixed: true });
      view(); refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { e: st.e, r: st.r, R: st.R, mode: st.mode, I: I(), U: U() }; };
  });
})();
