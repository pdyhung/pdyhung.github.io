/* ch04_rinter.js — Mặt tiếp xúc: c_i = Rinter·c, tanφ_i = Rinter·tanφ; so sánh bao sức chống cắt của đất và của mặt tiếp xúc */
(function () {
  'use strict';
  GeoWidget.register('ch04_rinter', function (ui, el) {
    var LY = [['Đất san lấp', 1, 24, 0.7, 8000, 0.3], ['Sét dẻo mềm', 8, 20, 0.6, 6000, 0.35], ['Cát mịn chặt vừa', 1, 30, 0.8, 25000, 0.3], ['Cát lẫn sét, chặt vừa', 3, 31, 0.8, 35000, 0.3], ['Sét nửa cứng', 30, 24, 0.7, 45000, 0.3]];
    var st = { ly: 1, R: 0.6, sn: 50 }, Rin, g = ui.group('Mặt tiếp xúc');
    ui.select({ label: 'Lớp đất (số liệu Đồ án 1)', value: '1', options: LY.map(function (l, i) { return [String(i), l[0] + ': c′ = ' + l[1] + ', φ′ = ' + l[2] + '°']; }), onChange: function (v) { st.ly = +v; st.R = LY[st.ly][3]; Rin.value = st.R; draw(); } });
    Rin = ui.number({ label: 'Rinter (0,1 đến 1)', value: st.R, min: 0.1, max: 1, step: 0.05, onChange: function (v) { st.R = v; draw(); } }, g);
    ui.number({ label: 'Ứng suất pháp hữu hiệu σ′n (kN/m²)', value: st.sn, min: 0, max: 500, step: 5, onChange: function (v) { st.sn = v; draw(); } }, g);
    var out = ui.readout([['cs', 'Đất: c′, φ′'], ['ci', 'Tiếp xúc: c_i, φ_i'], ['ts', 'τ tối đa của đất'], ['ti', 'τ tối đa của tiếp xúc'], ['rt', 'Tỉ số τ_i / τ_đất'], ['G', 'G_i = Rinter²·G']]);
    var K = MK.svg(ui, 600, 380, draw);
    function calc() {
      var l = LY[st.ly], D = Math.PI / 180, tp = Math.tan(l[2] * D), ci = st.R * l[1], tpi = st.R * tp, G = l[4] / (2 * (1 + l[5]));
      return { c: l[1], phi: l[2], ci: ci, phii: Math.atan(tpi) / D, ts: l[1] + st.sn * tp, ti: ci + st.sn * tpi, G: G, Gi: st.R * st.R * G };
    }
    function draw() {
      var C = K.C(), c = calc(), x0 = 70, y0 = 345, w = 500, h = 255, smax = Math.max(100, st.sn * 1.6), tmax = Math.max(c.ts, c.c + smax * Math.tan(c.phi * Math.PI / 180)) * 1.05, i;
      K.clear();
      function X(s) { return x0 + w * s / smax; } function Y(t) { return y0 - h * t / tmax; }
      K.line(x0, y0, x0 + w, y0, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 - h, { 'stroke-width': 2 });
      var ta = Math.tan(c.phi * Math.PI / 180), tb = st.R * ta;
      K.poly([[X(0), Y(c.c)], [X(smax), Y(c.c + smax * ta)], [X(smax), Y(c.ci + smax * tb)], [X(0), Y(c.ci)]], { fill: C.fillOrange, stroke: 'none' });
      K.line(X(0), Y(c.c), X(smax), Y(c.c + smax * ta), { stroke: C.blue, 'stroke-width': 3 }); K.line(X(0), Y(c.ci), X(smax), Y(c.ci + smax * tb), { stroke: C.orange, 'stroke-width': 3 });
      K.line(X(st.sn), y0, X(st.sn), Y(c.ts), { stroke: C.muted, 'stroke-dasharray': '5 5' });
      K.circle(X(st.sn), Y(c.ts), 6, { fill: C.blue }); K.circle(X(st.sn), Y(c.ti), 6, { fill: C.orange });
      K.text(x0 + w, y0 + 26, "σ′n (kN/m²), tới " + MK.f(smax, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 + 8, y0 - h + 2, 'τ (kN/m²), tới ' + MK.f(tmax, 0), { 'font-size': 18, fill: C.muted });
      K.text(x0 + 14, 24, 'Đất: τ = c′ + σ′n·tanφ′', { 'font-size': 18, fill: C.blue }); K.text(x0 + 14, 48, 'Tiếp xúc: τ = Rinter·(c′ + σ′n·tanφ′)', { 'font-size': 18, fill: C.orange });
      out('cs', MK.f(c.c, 1) + ' kN/m², ' + MK.f(c.phi, 1) + '°'); out('ci', MK.f(c.ci, 2) + ' kN/m², ' + MK.f(c.phii, 2) + '°');
      out('ts', MK.f(c.ts, 2) + ' kN/m²'); out('ti', MK.f(c.ti, 2) + ' kN/m²'); out('rt', MK.f(c.ti / Math.max(c.ts, 1e-9), 3)); out('G', MK.f(c.Gi, 0) + ' kN/m² (G = ' + MK.f(c.G, 0) + ')');
    }
    draw(); el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
