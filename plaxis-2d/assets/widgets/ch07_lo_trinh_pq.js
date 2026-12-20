/* ch07_lo_trinh_pq.js — Lộ trình ứng suất hữu hiệu trên mặt phẳng p′–q (p′ = (σ′1+σ′3)/2, q = (σ1−σ3)/2): Drained, Undrained A, B; độ cứng Eu, Kw/n */
(function () {
  'use strict';
  GeoWidget.register('ch07_lo_trinh_pq', function (ui, el) {
    var st = { c: 7, phi: 18, sv: 46.75, su: 18, E: 3000, nu: 0.35, mode: 'do' }, D = Math.PI / 180;
    var g = ui.group('Đất (thông số hữu hiệu)');
    [['c', 'c′ (kN/m²)', 0, 200, 0.5], ['phi', 'φ′ (độ)', 5, 45, 1], ['sv', 'σ′v ban đầu (kN/m²)', 5, 400, 1], ['E', 'E′ (kN/m²)', 500, 300000, 100], ['nu', 'ν′', 0.05, 0.45, 0.01]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    var g2 = ui.group('Undrained B và đường tải');
    ui.number({ label: 'su dùng cho B (kN/m²)', value: st.su, min: 1, max: 400, step: 0.5, onChange: function (v) { st.su = v; draw(); } }, g2);
    ui.select({ label: 'Đường tải', value: st.mode, options: [['do', 'Dỡ ngang: σ3 giảm (hố đào)'], ['nen', 'Nén: σ1 tăng (móng)']], onChange: function (v) { st.mode = v; draw(); } });
    var out = ui.readout([['K0', 'K0 = 1 − sin φ′'], ['p0', 'p′0'], ['A', 'su (A) = c′cosφ′ + p′0 sinφ′'], ['AB', 'su (A) / su (B)'], ['D', 'q tại phá hoại, Drained'], ['Eu', 'Eu = 1,5E′/(1+ν′)'], ['Kw', 'Kw/n so với K′ (νu = 0,495)'], ['Bs', 'Skempton B']]);
    var K = MK.svg(ui, 600, 440, draw);
    function calc() {
      var sn = Math.sin(st.phi * D), cs = Math.cos(st.phi * D), K0 = 1 - sn, sh = K0 * st.sv, p0 = (st.sv + sh) / 2, q0 = (st.sv - sh) / 2, cc = st.c * cs;
      var x = st.mode === 'nen' ? (cc + p0 * sn - q0) / (1 - sn) : (cc + p0 * sn - q0) / (1 + sn);
      if (x < 0) x = 0;
      var pD = st.mode === 'nen' ? p0 + x : p0 - x, qD = q0 + x, suA = cc + p0 * sn;
      var Kp = st.E / (3 * (1 - 2 * st.nu)), nu2 = 0.495, Eu2 = st.E * (1 + nu2) / (1 + st.nu), Ku = Eu2 / (3 * (1 - 2 * nu2)), Kw = Ku - Kp;
      return { K0: K0, p0: p0, q0: q0, suA: suA, pD: pD, qD: qD, Eu: 1.5 * st.E / (1 + st.nu), kw: Kw / Kp, B: Kw / Ku, cc: cc, sn: sn };
    }
    function draw() {
      var C = K.C(); K.clear(); var c = calc(), x0 = 70, y0 = 30, w = 490, h = 290;
      var pm = Math.max(c.p0 * 1.5, c.pD * 1.15, 20), qm = Math.max(c.suA, st.su, c.qD, c.q0) * 1.25;
      function X(p) { return x0 + w * p / pm; } function Y(q) { return y0 + h - h * q / qm; }
      var i; for (i = 0; i <= 4; i++) { K.line(x0, Y(qm * i / 4), x0 + w, Y(qm * i / 4), { stroke: C.border }); K.text(x0 - 8, Y(qm * i / 4) + 6, MK.f(qm * i / 4, 0), { 'text-anchor': 'end', 'font-size': 16, fill: C.muted }); K.text(X(pm * i / 4), y0 + h + 22, MK.f(pm * i / 4, 0), { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted }); }
      K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 });
      K.text(x0 + w, y0 + h + 46, 'p′ (kN/m²)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 + 6, y0 - 8, 'q (kN/m²)', { 'font-size': 18, fill: C.muted });
      var qe = c.cc + pm * c.sn; K.poly([[X(0), Y(c.cc)], [X(pm), Y(qe)]], { open: true, fill: 'none', stroke: C.text, 'stroke-width': 3 });
      K.line(x0, Y(st.su), x0 + w, Y(st.su), { stroke: C.blue, 'stroke-width': 3, 'stroke-dasharray': '9 6' });
      K.line(X(c.p0), Y(c.q0), X(c.pD), Y(c.qD), { stroke: C.orange, 'stroke-width': 3 }); K.circle(X(c.pD), Y(c.qD), 7, { fill: C.orange });
      K.line(X(c.p0), Y(c.q0), X(c.p0), Y(c.suA), { stroke: C.green, 'stroke-width': 3 }); K.circle(X(c.p0), Y(c.suA), 7, { fill: C.green });
      K.circle(X(c.p0), Y(c.q0), 7, { fill: C.text });
      [['giới hạn Mohr–Coulomb', C.text, 0], ['Drained', C.orange, 1], ['Undrained A', C.green, 2], ['Undrained B: q = su', C.blue, 3]].forEach(function (t) {
        var lx = 76 + (t[2] % 2) * 280, ly = 398 + Math.floor(t[2] / 2) * 28; K.line(lx, ly - 6, lx + 26, ly - 6, { stroke: t[1], 'stroke-width': 4 }); K.text(lx + 34, ly, t[0], { 'font-size': 18, fill: t[1] === C.text ? C.text : t[1] });
      });
      out('K0', MK.f(c.K0, 3)); out('p0', MK.f(c.p0, 2) + ' kN/m²'); out('A', MK.f(c.suA, 2) + ' kN/m²'); out('AB', MK.f(c.suA / st.su, 2)); out('D', MK.f(c.qD, 2) + ' kN/m²');
      out('Eu', MK.f(c.Eu, 0) + ' kN/m²'); out('Kw', MK.f(c.kw, 1) + ' lần'); out('Bs', MK.f(c.B, 3));
    }
    draw(); el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
