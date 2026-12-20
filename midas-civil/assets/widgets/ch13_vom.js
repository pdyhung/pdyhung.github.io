/* ch13_vom.js — Vòm parabol có thanh căng (dầm cầu làm thanh căng) và thanh treo: lực đẩy ngang H = qL²/(8f) */
(function () {
  'use strict';
  var tied = CH13.tied;
  GeoWidget.register('ch13_vom', function (ui, el) {
    var st = { L: 80, f: 16, q: 100, p: 40 };
    var g = ui.group('Vòm có thanh căng, 10 khoang thanh treo');
    [['L', 'Nhịp vòm L (m)', 20, 200, 1], ['f', 'Mũi tên vòm f (m)', 4, 60, 0.5], ['q', 'Tĩnh tải đều q (kN/m)', 10, 400, 1], ['p', 'Hoạt tải p phủ nửa nhịp trái (kN/m)', 0, 200, 1]].forEach(function (pp) {
      ui.number({ label: pp[1], value: st[pp[0]], min: pp[2], max: pp[3], step: pp[4], onChange: function (v) { st[pp[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['fl', 'Tỉ số f/L'], ['H', 'Lực đẩy ngang H = qL²/8f'], ['Hf', 'Lực kéo thanh căng (giải FEM)'], ['V', 'Phản lực đứng mỗi gối qL/2'], ['Ns', 'Lực nén vòm tại chân'], ['Td', 'Lực thanh treo (tĩnh tải) q·s'], ['Mp', '|M| lớn nhất của vòm do hoạt tải nửa nhịp'], ['Tm', 'Thanh treo ít chịu kéo nhất (tĩnh + hoạt)']]);
    var K = MK.svg(ui, 600, 300, draw);
    function draw() {
      var C = K.C(); K.clear();
      var L = st.L, f = st.f, q = st.q, n = 10, s = L / n;
      var H = q * L * L / (8 * f), V = q * L / 2;
      var sol = MK.fem.solve(tied({ L: L, f: f, n: n, q: q, nq: n })), Hf = sol.at(0, 0).N;
      var sl = MK.fem.solve(tied({ L: L, f: f, n: n, q: st.p, nq: n / 2 })), mm = tied({ L: L, f: f, n: n, q: q, nq: n });
      var Mp = 0; for (var e = n; e < 2 * n; e++) { var ee = mm.elems[e], len = Math.hypot(mm.nodes[ee.n[1]][0] - mm.nodes[ee.n[0]][0], mm.nodes[ee.n[1]][1] - mm.nodes[ee.n[0]][1]); Mp = Math.max(Mp, Math.abs(sl.at(e, 0).M), Math.abs(sl.at(e, len).M)); }
      var Tmin = 1e9, Tmax = 0; mm.hang.forEach(function (h) { var t = sol.at(h, 0).N + sl.at(h, 0).N; Tmin = Math.min(Tmin, t); });
      var sc = Math.min(500 / L, 150 / f), x0 = 50, y0 = 230;
      function X(x) { return x0 + x * sc; } function Y(z) { return y0 - z * sc; }
      var pts = []; for (var i = 0; i <= 40; i++) { var x = L * i / 40; pts.push([X(x), Y(4 * f * x * (L - x) / (L * L))]); }
      for (i = 1; i < n; i++) { var xx = i * s; K.line(X(xx), y0, X(xx), Y(4 * f * xx * (L - xx) / (L * L)), { stroke: C.muted, 'stroke-width': 1.5 }); }
      K.poly(pts, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 5 });
      K.line(X(0), y0, X(L), y0, { stroke: C.text, 'stroke-width': 6 });
      K.poly([[X(0), y0 + 3], [X(0) - 11, y0 + 24], [X(0) + 11, y0 + 24]], { fill: 'none', stroke: C.text });
      K.circle(X(L), y0 + 12, 8, { fill: 'none', stroke: C.text });
      K.arrow(X(L) + 8, y0 - 14, X(L) + 50, y0 - 14, C.orange, 3); K.text(X(L) + 14, y0 - 22, 'H', { fill: C.orange, 'font-size': 22 });
      K.dim(X(0), X(L), y0 + 52, 'L = ' + MK.f(L, 0) + ' m', C.muted);
      K.line(X(L / 2) + 26, Y(f), X(L / 2) + 26, y0, { stroke: C.muted, 'stroke-dasharray': '4 4' });
      K.text(X(L / 2) + 32, Y(f / 2), 'f = ' + MK.f(f, 1) + ' m', { fill: C.muted, 'font-size': 20 });
      if (st.p > 0) { K.line(X(0), y0 - 12, X(L / 2), y0 - 12, { stroke: C.red, 'stroke-width': 3 }); K.text(X(L / 4), y0 - 20, 'p', { fill: C.red, 'text-anchor': 'middle', 'font-size': 20 }); }
      out('fl', '1/' + MK.f(L / f, 1)); out('H', MK.f(H, 0) + ' kN'); out('Hf', MK.f(Hf, 0) + ' kN');
      out('V', MK.f(V, 0) + ' kN'); out('Ns', MK.f(Math.sqrt(H * H + V * V), 0) + ' kN');
      out('Td', MK.f(q * s, 0) + ' kN'); out('Mp', MK.f(Mp, 0) + ' kN·m'); out('Tm', MK.f(Tmin, 0) + ' kN' + (Tmin < 0 ? ' (chùng!)' : ''));
      st.res = { H: H, Hf: Hf, V: V, Ns: Math.sqrt(H * H + V * V), Td: q * s, Mp: Mp, Tmin: Tmin };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
