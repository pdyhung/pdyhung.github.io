(function () {
  'use strict';
  /* Trục bậc 2 đoạn ngàm tại A; mômen xoắn tại B, C; biểu đồ T và góc xoay φ(x) */
  GeoWidget.register('ch03_goc_xoan', function (ui, el) {
    var G = 77000, L = [600, 400];
    var D = { tb: 1.5, tc: 0.5, d1: 50, d2: 30 };
    var st = Object.assign({}, D);
    var s1 = ui.slider({ label: 'Mômen tại B', min: -3, max: 3, step: 0.1, value: st.tb, decimals: 1, unit: 'kN·m', onInput: function (v) { st.tb = v; redraw(); } });
    var s2 = ui.slider({ label: 'Mômen tại C', min: -3, max: 3, step: 0.1, value: st.tc, decimals: 1, unit: 'kN·m', onInput: function (v) { st.tc = v; redraw(); } });
    var s3 = ui.slider({ label: 'Đường kính AB', min: 20, max: 80, step: 1, value: st.d1, unit: 'mm', onInput: function (v) { st.d1 = v; redraw(); } });
    var s4 = ui.slider({ label: 'Đường kính BC', min: 20, max: 80, step: 1, value: st.d2, unit: 'mm', onInput: function (v) { st.d2 = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.tb); s2.set(st.tc); s3.set(st.d1); s4.set(st.d2); redraw(); }, 'btn secondary');
    var out = ui.readout([['t', 'Mômen xoắn T (AB; BC)'], ['tau', 'τ_max (AB; BC)'], ['p', 'Góc xoắn (AB; BC)'], ['pc', 'Góc xoay đầu C']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.25, 2.2, 1.25, -2.2], axis: false, grid: false, keepAspect: false, ratio: 0.72, maxH: 480,
      hint: 'Trên: trục. Giữa: biểu đồ mômen xoắn T. Dưới: góc xoay φ dọc trục (độ)', aria: 'Trục bậc chịu xoắn, biểu đồ mômen xoắn và góc xoay' });
    function J(d) { return Math.PI * Math.pow(d / 2, 4) / 2; }
    function calc() {
      var T = [st.tb + st.tc, st.tc], d = [st.d1, st.d2];
      var p = T.map(function (t, i) { return t * 1e6 * L[i] / (J(d[i]) * G); });
      var tau = T.map(function (t, i) { return t * 1e6 * d[i] / 2 / J(d[i]); });
      return { T: T, p: p, tau: tau, phi: [0, p[0], p[0] + p[1]] };
    }
    function deg(x) { return x * 180 / Math.PI; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), xs = [0, 0.6, 1.0], i;
      var yb = 1.55, h = [st.d1, st.d2].map(function (d) { return 0.06 + d / 80 * 0.3; });
      M.hatch([0, yb - 0.45], [0, yb + 0.45], [-1, 0], 0.04, 6);
      for (i = 0; i < 2; i++) M.poly([[xs[i], yb - h[i]], [xs[i + 1], yb - h[i]], [xs[i + 1], yb + h[i]], [xs[i], yb + h[i]]], { fill: M.heat(Math.abs(r.tau[i]) / 150), color: C.text, width: 1.2 });
      ['A', 'B', 'C'].forEach(function (n, k) { M.text([xs[k], yb + 0.55], n, { size: 13 }); });
      [st.tb, st.tc].forEach(function (t, k) { if (Math.abs(t) > 0.01) M.text([xs[k + 1] + 0.04, yb - 0.5], (t > 0 ? '↻ ' : '↺ ') + GeoWidget.fmt(Math.abs(t), 1), { color: C.red, size: 12 }); });
      var y0 = 0.25, mT = Math.max(1, Math.abs(r.T[0]), Math.abs(r.T[1])), kT = 0.55 / mT;
      M.line([0, y0], [1, y0], { color: C.muted, width: 1 }); M.text([-0.12, y0], 'T', { color: C.muted, size: 13 });
      for (i = 0; i < 2; i++) {
        var hh = r.T[i] * kT;
        if (Math.abs(hh) > 1e-6) M.poly([[xs[i], y0], [xs[i + 1], y0], [xs[i + 1], y0 + hh], [xs[i], y0 + hh]], { fill: C.fillPurple, color: C.purple, width: 1.2 });
        M.text([(xs[i] + xs[i + 1]) / 2, y0 + hh + (hh >= 0 ? 0.12 : -0.12)], GeoWidget.fmt(r.T[i], 1), { size: 12 });
      }
      var yp = -1.35, mp = Math.max(1e-9, Math.abs(r.phi[1]), Math.abs(r.phi[2])), kp = 0.7 / mp;
      M.line([0, yp], [1, yp], { color: C.muted, width: 1 }); M.text([-0.12, yp], 'φ', { color: C.muted, size: 13 });
      for (i = 0; i < 2; i++) M.line([xs[i], yp + r.phi[i] * kp], [xs[i + 1], yp + r.phi[i + 1] * kp], { color: C.green, width: 2.5 });
      for (i = 1; i <= 2; i++) M.text([xs[i], yp + r.phi[i] * kp + (r.phi[i] >= 0 ? 0.15 : -0.15)], GeoWidget.fmt(deg(r.phi[i]), 2) + '°', { size: 11, color: C.green });
    }
    function redraw() {
      var r = calc();
      out('t', GeoWidget.fmt(r.T[0], 1) + '; ' + GeoWidget.fmt(r.T[1], 1) + ' kN·m');
      out('tau', GeoWidget.fmt(r.tau[0], 1) + '; ' + GeoWidget.fmt(r.tau[1], 1) + ' MPa');
      out('p', GeoWidget.fmt(deg(r.p[0]), 2) + '°; ' + GeoWidget.fmt(deg(r.p[1]), 2) + '°');
      out('pc', GeoWidget.fmt(r.phi[2], 4) + ' rad = ' + GeoWidget.fmt(deg(r.phi[2]), 2) + '°');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
