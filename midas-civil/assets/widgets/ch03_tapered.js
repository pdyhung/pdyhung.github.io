/* ch03_tapered.js — Dầm công xôn mặt cắt thay đổi: chia thành N phần tử (Convert Tapered Section) so với nghiệm tích phân */
(function () {
  'use strict';
  GeoWidget.register('ch03_tapered', function (ui, el) {
    var st = { L: 6, b: 0.6, hmax: 1.2, hmin: 0.5, n: 1, P: 100, N: 6, E: 33000 };
    function add(label, key, min, max, step, g) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = key === 'N' ? Math.max(1, Math.round(v)) : v; draw(); } }, g); }
    var g = ui.group('Công xôn (ngàm ở x = 0, tải P ở đầu mút)');
    add('Chiều dài L (m)', 'L', 1, 40, 0.5, g);
    add('Bề rộng b (m)', 'b', 0.1, 3, 0.05, g);
    add('Cao tại ngàm h_max (m)', 'hmax', 0.2, 5, 0.05, g);
    add('Cao tại đầu mút h_min (m)', 'hmin', 0.2, 5, 0.05, g);
    add('Số mũ n (1 = tuyến tính, 2 = parabol)', 'n', 1, 4, 0.5, g);
    add('Số phần tử N', 'N', 1, 40, 1, g);
    add('Lực P (kN, hướng xuống)', 'P', 1, 5000, 10, g);
    add('E (MPa)', 'E', 10000, 300000, 1000, g);
    var out = ui.readout([['Ir', 'I tại ngàm (m⁴)'], ['It', 'I tại đầu mút (m⁴)'], ['fem', 'Võng đầu mút, N phần tử'], ['ex', 'Võng đầu mút, tích phân'], ['er', 'Sai lệch'], ['pm', 'Dầm đều h_max'], ['pn', 'Dầm đều h_min']]);
    var K = MK.svg(ui, 600, 280, draw);
    function hOf(p, x) { var s = (p.L - x) / p.L; return p.hmin + (p.hmax - p.hmin) * Math.pow(s, p.n); }
    function Iof(p, x) { return p.b * Math.pow(hOf(p, x), 3) / 12; }
    function exact(p) {
      var M = 2000, hh = p.L / M, s = 0, i, x, f;
      for (i = 0; i <= M; i++) { x = i * hh; f = Math.pow(p.L - x, 2) / Iof(p, x); s += f * (i === 0 || i === M ? 1 : (i % 2 ? 4 : 2)); }
      return p.P * s * hh / 3 / (p.E * 1000) * 1000;
    }
    function fem(p) {
      var nodes = [], elems = [], i;
      for (i = 0; i <= p.N; i++) nodes.push([p.L * i / p.N, 0]);
      for (i = 0; i < p.N; i++) { var xm = p.L * (i + 0.5) / p.N; elems.push({ n: [i, i + 1], E: p.E * 1000, A: p.b * hOf(p, xm), I: Iof(p, xm), loads: [] }); }
      var s = MK.fem.solve({ nodes: nodes, elems: elems, sup: [{ node: 0, ux: 1, uz: 1, ry: 1 }], nodal: [{ node: p.N, Fx: 0, Fz: -p.P, My: 0 }] });
      return -s.d[p.N][1] * 1000;
    }
    function prism(p, h) { return p.P * Math.pow(p.L, 3) / (3 * p.E * 1000 * p.b * Math.pow(h, 3) / 12) * 1000; }
    function draw() {
      var C = K.C(); K.clear();
      var f = fem(st), e = exact(st); st.res = { fem: f, ex: e, pm: prism(st, st.hmax), pn: prism(st, st.hmin) };
      out('Ir', MK.f(Iof(st, 0), 5)); out('It', MK.f(Iof(st, st.L), 5));
      out('fem', MK.f(f, 2) + ' mm'); out('ex', MK.f(e, 2) + ' mm'); out('er', MK.f((f - e) / e * 100, 2) + ' %');
      out('pm', MK.f(st.res.pm, 2) + ' mm'); out('pn', MK.f(st.res.pn, 2) + ' mm');
      var x0 = 40, w = 520, yc = 120, hs = 100 / Math.max(st.hmax, st.hmin), i;
      var top = [], bot = [];
      for (i = 0; i <= 60; i++) { var x = st.L * i / 60, h = hOf(st, x); top.push([x0 + w * x / st.L, yc - h * hs / 2]); bot.push([x0 + w * x / st.L, yc + h * hs / 2]); }
      K.poly(top.concat(bot.reverse()), { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 3 });
      for (i = 0; i <= st.N; i++) { var xx = x0 + w * i / st.N, hh = hOf(st, st.L * i / st.N); if (st.N <= 24 || i % 2 === 0) K.line(xx, yc - hh * hs / 2, xx, yc + hh * hs / 2, { stroke: C.muted, 'stroke-width': 1 }); }
      K.line(x0, yc - 70, x0, yc + 70, { stroke: C.text, 'stroke-width': 6 });
      K.arrow(x0 + w, yc - 90, x0 + w, yc - hOf(st, st.L) * hs / 2 - 4, C.red, 3);
      K.text(x0 + w - 6, yc - 96, 'P = ' + MK.f(st.P, 0) + ' kN', { 'text-anchor': 'end', fill: C.red, 'font-size': 20 });
      K.text(x0 + 10, yc + 100, 'h_max = ' + MK.f(st.hmax, 2) + ' m', { fill: C.muted, 'font-size': 18 });
      K.text(x0 + w, yc + 100, 'h_min = ' + MK.f(st.hmin, 2) + ' m', { 'text-anchor': 'end', fill: C.muted, 'font-size': 18 });
      K.dim(x0, x0 + w, 255, 'L = ' + MK.f(st.L, 1) + ' m, N = ' + st.N + ' phần tử', C.muted);
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
