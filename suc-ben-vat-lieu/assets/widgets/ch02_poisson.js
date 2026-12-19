(function () {
  'use strict';
  /* Phân tố vuông chịu σx, σy (σz = 0): biến dạng theo Hooke tổng quát, hình biến dạng phóng đại */
  GeoWidget.register('ch02_poisson', function (ui, el) {
    var E = 200000;
    var D = { sx: 120, sy: 0, nu: 0.3 };
    var st = Object.assign({}, D);
    var s1 = ui.slider({ label: 'σx', min: -200, max: 200, step: 1, value: st.sx, unit: 'MPa', onInput: function (v) { st.sx = v; redraw(); } });
    var s2 = ui.slider({ label: 'σy', min: -200, max: 200, step: 1, value: st.sy, unit: 'MPa', onInput: function (v) { st.sy = v; redraw(); } });
    var s3 = ui.slider({ label: 'Hệ số Poisson ν', min: 0, max: 0.5, step: 0.01, value: st.nu, decimals: 2, onInput: function (v) { st.nu = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Ví dụ 2', function () { st.sx = 120; st.sy = -60; st.nu = 0.3; s1.set(120); s2.set(-60); s3.set(0.3); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.sx); s2.set(st.sy); s3.set(st.nu); redraw(); }, 'btn secondary');
    var out = ui.readout([['ex', 'εx'], ['ey', 'εy'], ['ez', 'εz (bề dày)'], ['e', 'Biến dạng thể tích e']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3.4, 3.4, 3.4, -3.4], axis: false, grid: false, ratio: 0.85, maxH: 440,
      hint: 'Nét đứt: phân tố ban đầu. Hình tô: sau biến dạng, phóng đại 400 lần', aria: 'Phân tố vuông chịu ứng suất hai trục' });
    function calc() {
      var ex = (st.sx - st.nu * st.sy) / E, ey = (st.sy - st.nu * st.sx) / E, ez = -st.nu * (st.sx + st.sy) / E;
      return { ex: ex, ey: ey, ez: ez, e: ex + ey + ez };
    }
    function me(x) { return GeoWidget.fmt(x * 1e6, 0) + ' με'; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), k = 400, a = 1.2;
      var wx = a * (1 + k * r.ex), wy = a * (1 + k * r.ey);
      [[[-a, -a], [a, -a]], [[a, -a], [a, a]], [[a, a], [-a, a]], [[-a, a], [-a, -a]]].forEach(function (sg) { M.line(sg[0], sg[1], { color: C.muted, width: 1.2, dash: 2 }); });
      M.poly([[-wx, -wy], [wx, -wy], [wx, wy], [-wx, wy]], { fill: C.fillBlue, color: C.blue, width: 2 });
      function face(s, horiz) {
        if (Math.abs(s) < 0.5) return;
        var L = 0.25 + 0.6 * Math.abs(s) / 200, w = horiz ? wx : wy, lab = (horiz ? 'σx = ' : 'σy = ') + GeoWidget.fmt(s, 0);
        [1, -1].forEach(function (sg) {
          var p0 = horiz ? [sg * (w + 0.08), 0] : [0, sg * (w + 0.08)], p1 = horiz ? [sg * (w + 0.08 + L), 0] : [0, sg * (w + 0.08 + L)];
          if (s > 0) M.force(p0, p1, sg > 0 ? lab : '', { color: C.orange, labelAt: horiz ? [p1[0] + 0.05 * sg, 0.3] : [0.9, p1[1]] });
          else M.force(p1, p0, sg > 0 ? lab : '', { color: C.blue, labelAt: horiz ? [p1[0], 0.3] : [0.9, p1[1]] });
        });
      }
      face(st.sx, true); face(st.sy, false);
      M.text([0, 0], 'E = 200 GPa', { color: C.muted, size: 12 });
    }
    function redraw() {
      var r = calc();
      out('ex', me(r.ex)); out('ey', me(r.ey) + (Math.abs(r.ey) < 1e-7 ? ' (không co ngang)' : '')); out('ez', me(r.ez)); out('e', me(r.e));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
