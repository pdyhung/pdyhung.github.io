(function () {
  'use strict';
  GeoWidget.register('ch01_he_thanh', function (ui, el) {
    var L = 1.6, AAB = 1500;
    var D = { P: 30, h: 1.2, d: 20 };
    var st = Object.assign({}, D);
    var sP = ui.slider({ label: 'Tải P', min: 0, max: 100, step: 1, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var sh = ui.slider({ label: 'Chiều cao điểm C (AC)', min: 0.3, max: 2.5, step: 0.05, value: st.h, decimals: 2, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    var sd = ui.slider({ label: 'Đường kính thanh giằng BC', min: 10, max: 40, step: 1, value: st.d, unit: 'mm', onInput: function (v) { st.d = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sP.set(st.P); sh.set(st.h); sd.set(st.d); redraw(); }, 'btn secondary');
    var out = ui.readout([['th', 'Góc giữa BC và AB'], ['fbc', 'Lực F_BC'], ['fab', 'Lực F_AB'], ['sbc', 'σ_BC (thanh tròn)'], ['sab', 'σ_AB (30 × 50 mm)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.7, 2.8, 2.6, -0.8], axis: false, grid: false, ratio: 0.8, maxH: 460,
      hint: 'Màu thanh theo ứng suất: cam là kéo, xanh là nén', aria: 'Giá treo hai thanh với tải tại B' });
    function calc() {
      var BC = Math.hypot(L, st.h), Fbc = st.P * BC / st.h, Fab = st.P * L / st.h;
      return { BC: BC, Fbc: Fbc, Fab: Fab, sbc: Fbc * 1000 / (Math.PI * st.d * st.d / 4), sab: -Fab * 1000 / AAB, th: Math.atan2(st.h, L) * 180 / Math.PI };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc();
      M.hatch([0, -0.6], [0, 2.7], [-1, 0], 0.15, 14);
      var w1 = 0.05 + st.d / 40 * 0.05;
      board.create('segment', [[0, st.h], [L, 0]], { fixed: true, highlight: false, strokeColor: M.heat(r.sbc / 250), strokeWidth: 4 + st.d / 4 });
      M.poly([[0, -0.06], [L, -0.06], [L, 0.06], [0, 0.06]], { fill: M.heat(r.sab / 250), color: C.text, width: 1 });
      [[0, 0], [L, 0], [0, st.h]].forEach(function (p) { board.create('point', p, { fixed: true, highlight: false, name: '', size: 4, strokeColor: C.text, fillColor: C.bg }); });
      M.text([-0.12, -0.15], 'A'); M.text([L + 0.12, 0.15], 'B'); M.text([0.13, st.h + 0.1], 'C');
      if (st.P > 0) M.force([L, -0.08], [L, -0.08 - 0.15 - 0.4 * st.P / 100], 'P', { labelAt: [L + 0.15, -0.4] });
      M.text([L / 2 + 0.15, st.h / 2 + 0.15], 'BC: ' + GeoWidget.fmt(r.Fbc, 1) + ' kN', { color: C.text, size: 13, ax: 'left' });
      M.text([L / 2, -0.3], 'AB: ' + GeoWidget.fmt(r.Fab, 1) + ' kN (nén)', { color: C.text, size: 13 });
      M.dim([0, 0], [L, 0], '1,6 m', [0, -0.55], { ty: 0.1 });
    }
    function redraw() {
      var r = calc();
      out('th', GeoWidget.fmt(r.th, 1) + '°');
      out('fbc', GeoWidget.fmt(r.Fbc, 1) + ' kN (kéo)');
      out('fab', GeoWidget.fmt(r.Fab, 1) + ' kN (nén)');
      out('sbc', GeoWidget.fmt(r.sbc, 1) + ' MPa' + (r.sbc > 160 ? ' > 160' : ''));
      out('sab', GeoWidget.fmt(r.sab, 1) + ' MPa');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
