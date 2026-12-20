/* ch03 bài 2: dàn Pratt có thanh đầu xiên, nhịp 12 m (4 khoang × 3 m) — đổi ba lực ở nút biên dưới và chiều cao, xem lực trong các thanh */
(function () {
  'use strict';
  GeoWidget.register('ch03_dan_nut', function (ui, el) {
    var L3 = GeoWidget.ch03, fmt = GeoWidget.fmt;
    var D = { PB: 20, PC: 20, PD: 20, h: 4 };
    var st = Object.assign({}, D), ctl = {};
    [['PB', 'Lực tại B'], ['PC', 'Lực tại C'], ['PD', 'Lực tại D']].forEach(function (q) {
      ctl[q[0]] = ui.slider({ label: q[1], min: 0, max: 40, step: 1, value: st[q[0]], unit: 'kN', onInput: function (v) { st[q[0]] = v; redraw(); } });
    });
    ctl.h = ui.slider({ label: 'Chiều cao dàn h', min: 2, max: 6, step: 0.5, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var SHOW = [['AF', 'thanh đầu xiên'], ['AB', 'biên dưới'], ['BF', 'thanh đứng'], ['FC', 'thanh xiên'], ['FG', 'biên trên'], ['CG', 'thanh đứng giữa']];
    var out = ui.readout([['R', 'Phản lực R_A ; R_E']].concat(SHOW.map(function (q) { return [q[0], 'F_' + q[0] + ' (' + q[1] + ')']; })));
    var B = GeoWidget.board2d(ui, { bbox: [-2.2, 6.4, 14.2, -3.2], axis: false, grid: false, ratio: 0.6, maxH: 440,
      hint: 'Cam: kéo · Xanh: nén · Số ghi lực dọc (kN), dương là kéo · Mũi tên xanh lá: phản lực', aria: 'Dàn Pratt nhịp 12 m với lực dọc trong các thanh' });
    var cur = null;
    function calc() {
      var t = L3.truss('pratt_nghieng', 4, 3, st.h), loads = [];
      if (st.PB) loads.push({ n: 1, Fy: -st.PB }); if (st.PC) loads.push({ n: 2, Fy: -st.PC }); if (st.PD) loads.push({ n: 3, Fy: -st.PD });
      var m = L3.model(t, loads);
      return { t: t, m: m, r: GeoWidget.Frame.solve(m) };
    }
    function force(nm) {
      var t = cur.t;
      for (var k = 0; k < t.members.length; k++) { var a = L3.mname(t, k); if (a === nm || a === nm[1] + nm[0]) return cur.r.mem[k].N(0); }
      return NaN;
    }
    function draw(board, C) { if (cur.r.ok) L3.draw(board, C, cur.m, cur.r, { size: 0.45, diagram: 'N', showReactions: true, values: true }); }
    function redraw() {
      cur = calc();
      out('R', fmt(cur.r.R[0][1], 2) + ' kN ; ' + fmt(cur.r.R[4][1], 2) + ' kN');
      SHOW.forEach(function (q) { var F = force(q[0]); if (Math.abs(F) < 1e-9) F = 0; out(q[0], fmt(F, 2) + ' kN' + (F > 0 ? ' (kéo)' : F < 0 ? ' (nén)' : ' (không lực)')); });
      L3.view(ui, B, [-2.2, Math.max(st.h, 3) + 2.4, 14.2, -3.2], 0.6, 440, draw);
    }
    redraw();
    el.__debug = function () { return { st: st, F: SHOW.map(function (q) { return force(q[0]); }) }; };
  });
})();
