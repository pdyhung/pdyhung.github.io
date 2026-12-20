/* ch06_hyperbol.js — Đường hyperbol của Hardening Soil (PK.txHS): tiệm cận qa = qf/Rf, độ dốc đầu Ei, độ dốc cát tuyến E50, biến dạng khi đạt qf */
(function () {
  'use strict';
  GeoWidget.register('ch06_hyperbol', function (ui, el) {
    var st = { E50: 30000, m: 0.5, c: 1, phi: 30, s3: 100, Rf: 0.9, ea: 0.5, r1: false }, g = ui.group('Thông số đất (p_ref = 100 kN/m²) và điểm xem');
    [['E50', 'E50ref (kN/m²)', 1000, 300000, 1000], ['m', 'Số mũ m', 0, 1, 0.05], ['c', "c' (kN/m²)", 0, 100, 1], ['phi', "φ' (độ)", 10, 45, 1], ['s3', "σ₃' (kN/m²)", 5, 800, 5], ['Rf', 'Rf', 0.5, 0.99, 0.01], ['ea', 'Xem tại ε₁ (%)', 0.01, 30, 0.05]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    ui.checkbox('Vẽ thêm đường lý tưởng Rf = 1 (tiệm cận chính là q_f)', false, function (v) { st.r1 = v; draw(); }, g);
    var out = ui.readout([['ei', 'Ei (độ dốc tại gốc)'], ['e50', 'E50'], ['qf', 'q_f'], ['qa', 'q_a = q_f / Rf'], ['ef', 'ε₁ khi đạt q_f'], ['ea', 'ε₁ xem đang dùng'], ['q', 'q tại ε₁ đó'], ['es', 'Mô đun cát tuyến q/ε₁']]);
    var K = MK.svg(ui, 600, 372, draw);
    function tk(mx) { var s = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20], i = 0; while (i < s.length - 1 && mx / s[i] > 6) i++; return s[i]; }
    function draw() {
      var C = K.C(); K.clear(); var P = { E50ref: st.E50, m: st.m, pref: 100, Rf: st.Rf, c: st.c, phi: st.phi }, hs = PK.txHS(P, st.s3), ef = hs.qf / (hs.Ei * (1 - st.Rf)), i;
      var xm = ef * 1.08, ym = hs.qa * 1.1, x0 = 78, y0 = 40, w = 500, h = 250, X = function (e) { return x0 + e / xm * w; }, Y = function (q) { return y0 + h - q / ym * h; };
      var ev = Math.min(st.ea / 100, ef), qv = hs.q(ev);
      K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      K.text(x0 - 8, y0 - 14, 'q (kN/m²)', { 'font-size': 18, fill: C.muted }); K.text(x0 + w, y0 + h + 44, 'ε₁ (%)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      var step = tk(xm * 100); for (i = 0; i * step <= xm * 100 + 1e-9; i++) { var xx = X(i * step / 100); K.line(xx, y0 + h, xx, y0 + h + 6, { 'stroke-width': 1.5 }); K.text(xx, y0 + h + 26, MK.f(i * step, step < 1 ? 1 : 0), { 'font-size': 16, fill: C.muted, 'text-anchor': 'middle' }); }
      K.line(x0, Y(hs.qa), x0 + w, Y(hs.qa), { stroke: C.muted, 'stroke-dasharray': '3 6', 'stroke-width': 2 }); K.text(x0 + 8, Y(hs.qa) - 8, 'tiệm cận q_a = ' + MK.f(hs.qa, 0), { fill: C.muted, 'font-size': 17 });
      K.line(x0, Y(hs.qf), x0 + w, Y(hs.qf), { stroke: C.red, 'stroke-dasharray': '6 5' }); K.text(x0 + w - 4, Y(hs.qf) + 22, 'q_f = ' + MK.f(hs.qf, 0), { fill: C.red, 'font-size': 18, 'text-anchor': 'end' });
      /* tiếp tuyến gốc */
      var eT = Math.min(xm, hs.qa / hs.Ei); K.line(X(0), Y(0), X(eT), Y(hs.Ei * eT), { stroke: C.teal, 'stroke-width': 2.5, 'stroke-dasharray': '2 5' }); K.text(X(eT) + 8, Y(hs.Ei * eT) + 20, 'Ei', { fill: C.teal, 'font-size': 18 });
      if (st.r1) { var P1 = Object.assign({}, P, { Rf: 1 }), h1 = PK.txHS(P1, st.s3), p1 = []; for (i = 0; i <= 80; i++) { var e1 = xm * i / 80; p1.push([X(e1), Y(h1.q(e1))]); } K.poly(p1, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3, 'stroke-dasharray': '8 5' }); K.text(x0 + 10, Y(hs.qf) - 36, 'Rf = 1', { fill: C.orange, 'font-size': 17 }); }
      var pts = []; for (i = 0; i <= 100; i++) { var e = ef * i / 100; pts.push([X(e), Y(hs.q(e))]); } pts.push([X(xm), Y(hs.qf)]);
      K.poly(pts, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3.5 });
      var q5 = 0.5 * hs.qf, e5 = q5 / hs.E50; K.line(X(0), Y(0), X(e5), Y(q5), { stroke: C.purple, 'stroke-width': 3 }); K.circle(X(e5), Y(q5), 5, { fill: C.purple }); K.text(X(e5) + 10, Y(q5) + 24, 'E50', { fill: C.purple, 'font-size': 18 });
      K.circle(X(ef), Y(hs.qf), 5, { fill: C.red });
      K.line(X(ev), Y(0), X(ev), Y(qv), { stroke: C.green, 'stroke-dasharray': '5 4', 'stroke-width': 2 }); K.circle(X(ev), Y(qv), 6, { fill: C.green });
      K.text(x0 + 4, 362, 'xanh dương: hyperbol · tím: E50 · xanh ngọc: Ei · xanh lá: điểm xem', { 'font-size': 15, fill: C.muted });
      out('ei', MK.f(hs.Ei, 0) + ' kN/m²'); out('e50', MK.f(hs.E50, 0) + ' kN/m²'); out('qf', MK.f(hs.qf, 1) + ' kN/m²'); out('qa', MK.f(hs.qa, 1) + ' kN/m²'); out('ef', MK.f(ef * 100, 2) + ' %');
      out('ea', MK.f(ev * 100, 2) + ' %' + (st.ea / 100 > ef ? ' (bị chặn ở ε khi đạt q_f)' : '')); out('q', MK.f(qv, 1) + ' kN/m²'); out('es', MK.f(qv / ev, 0) + ' kN/m²');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
