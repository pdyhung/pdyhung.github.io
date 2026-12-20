/* ch08_nen_e_p.js — Bảng p–e → a, mv, Eoed theo từng khoảng áp lực; E theo TCVN 4200 = (1+e0)/a·β·mk (số liệu sét mềm lớp 2 Đồ án 1) */
(function () {
  'use strict';
  GeoWidget.register('ch08_nen_e_p', function (ui, el) {
    var BETA = { cat: ['Cát', 0.8], catpha: ['Cát pha', 0.74], setpha: ['Sét pha', 0.62], set: ['Sét', 0.4] };
    var st = { p: [25, 50, 100, 200, 400, 800], e: [1.585, 1.553, 1.51, 1.429, 1.325, 1.2], e0: 1.615, loai: 'setpha', mk: 3, k: 2 }, GR = ui.group('Bảng nén: áp lực p (kN/m²) và hệ số rỗng e');
    function bad(n, msg) { n.classList.add('invalid'); n.title = msg; }
    function okk(n) { n.classList.remove('invalid'); n.title = ''; }
    st.p.forEach(function (_, i) {
      var np = ui.number({ label: 'p' + (i + 1), value: st.p[i], min: 1, max: 5000, step: 5, onChange: function (v) {
        var t = st.p.slice(); t[i] = v; for (var k = 1; k < t.length; k++) if (t[k] <= t[k - 1]) { bad(np, 'p phải tăng dần'); np.value = st.p[i]; return; }
        okk(np); st.p[i] = v; draw();
      } }, GR);
      var ne = ui.number({ label: 'e' + (i + 1), value: st.e[i], min: 0.05, max: 5, step: 0.001, onChange: function (v) {
        var t = st.e.slice(); t[i] = v; for (var k = 1; k < t.length; k++) if (t[k] >= t[k - 1]) { bad(ne, 'e phải giảm dần khi p tăng'); ne.value = st.e[i]; return; }
        okk(ne); st.e[i] = v; draw();
      } }, GR);
    });
    var g2 = ui.group('Khoảng tính và hệ số TCVN');
    var selI = ui.select({ label: 'Khoảng áp lực', value: '2', options: [0, 1, 2, 3, 4].map(function (i) { return [String(i), 'khoảng ' + (i + 1) + '–' + (i + 2)]; }), onChange: function (v) { st.k = +v; draw(); } });
    ui.number({ label: 'e0 của mẫu nguyên trạng', value: st.e0, min: 0.1, max: 5, step: 0.001, onChange: function (v) { st.e0 = v; draw(); } }, g2);
    ui.select({ label: 'Loại đất (β)', value: 'setpha', options: Object.keys(BETA).map(function (k) { return [k, BETA[k][0] + ' (β = ' + MK.f(BETA[k][1], 2) + ')']; }), onChange: function (v) { st.loai = v; draw(); } });
    ui.number({ label: 'Hệ số mk', value: st.mk, min: 0.5, max: 10, step: 0.1, onChange: function (v) { st.mk = v; draw(); } }, g2);
    var out = ui.readout([['a', 'a = Δe/Δp'], ['mv', 'mv = a/(1+e1)'], ['eo', 'Eoed = (1+e1)/a'], ['E', 'E (TCVN 4200)'], ['cc', 'Cc trên khoảng này']]);
    var K = MK.svg(ui, 600, 492, draw);
    function eoed(i) { var a = (st.e[i] - st.e[i + 1]) / (st.p[i + 1] - st.p[i]); return (1 + st.e[i]) / a; }
    function draw() {
      var C = K.C(); K.clear(); var i, k = st.k, p = st.p, e = st.e, n = p.length;
      var x0 = 80, w = 490, y0 = 40, h = 215, pm = p[n - 1], emax = e[0] + 0.03, emin = e[n - 1] - 0.03;
      var X = function (v) { return x0 + w * v / pm; }, Y = function (v) { return y0 + h * (emax - v) / (emax - emin); };
      K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 });
      for (i = 0; i < 4; i++) { var ev = emax - (emax - emin) * i / 3; K.line(x0 - 5, Y(ev), x0, Y(ev)); K.text(x0 - 10, Y(ev) + 6, MK.f(ev, 2), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); }
      K.text(x0 + 6, y0 - 12, 'e', { 'font-size': 20, fill: C.muted }); K.text(x0 + w, y0 + h + 50, 'p (kN/m²)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      var lastX = -99;
      for (i = 0; i < n; i++) { K.line(X(p[i]), y0 + h, X(p[i]), y0 + h + 5); if (X(p[i]) - lastX >= 40) { K.text(X(p[i]), y0 + h + 24, MK.f(p[i], 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); lastX = X(p[i]); } }
      K.poly(p.map(function (v, j) { return [X(v), Y(e[j])]; }), { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.line(X(p[k]), Y(e[k]), X(p[k + 1]), Y(e[k + 1]), { stroke: C.red, 'stroke-width': 6 });
      K.line(X(p[k]), Y(e[k]), X(p[k + 1]), Y(e[k]), { stroke: C.muted, 'stroke-dasharray': '4 4' }); K.line(X(p[k + 1]), Y(e[k]), X(p[k + 1]), Y(e[k + 1]), { stroke: C.muted, 'stroke-dasharray': '4 4' });
      p.forEach(function (v, j) { K.circle(X(v), Y(e[j]), 5, { fill: j === k || j === k + 1 ? C.red : C.blue }); });
      K.text(X(p[k + 1]) - 10, Y(e[k]) - 12, 'Δe', { 'text-anchor': 'end', 'font-size': 18, fill: C.red });
      var by = 458, bh = 105, bm = Math.max.apply(null, [0, 1, 2, 3, 4].map(eoed)), bw = 70;
      K.text(x0, by - bh - 28, 'Eoed theo từng khoảng (MPa)', { 'font-size': 18, fill: C.muted });
      K.line(x0, by, x0 + w, by, { 'stroke-width': 2 });
      for (i = 0; i < 5; i++) {
        var v = eoed(i), bx = x0 + 10 + i * 96, bhh = bh * v / bm;
        K.el('rect', { x: bx, y: by - bhh, width: bw, height: bhh, fill: i === k ? C.red : C.blue, opacity: i === k ? 1 : 0.55 });
        K.text(bx + bw / 2, by - bhh - 6, MK.f(v / 1000, 2), { 'text-anchor': 'middle', 'font-size': 18 });
        K.text(bx + bw / 2, by + 22, p[i] + '–' + p[i + 1], { 'text-anchor': 'middle', 'font-size': 17, fill: C.muted });
      }
      var a = (e[k] - e[k + 1]) / (p[k + 1] - p[k]), Eo = (1 + e[k]) / a, E = (1 + st.e0) / a * BETA[st.loai][1] * st.mk;
      out('a', MK.f(a * 1e4, 2) + '·10⁻⁴ kN⁻¹m²'); out('mv', MK.f(a / (1 + e[k]) * 1e4, 2) + '·10⁻⁴ kN⁻¹m²');
      out('eo', MK.f(Eo, 0) + ' kN/m² (' + MK.f(Eo / 1000, 2) + ' MPa)'); out('E', MK.f(E, 0) + ' kN/m² (' + MK.f(E / 1000, 2) + ' MPa)');
      out('cc', MK.f((e[k] - e[k + 1]) / Math.log10(p[k + 1] / p[k]), 3));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
