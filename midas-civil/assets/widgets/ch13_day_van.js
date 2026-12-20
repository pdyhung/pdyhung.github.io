/* ch13_day_van.js — Một dây văng: góc, thành phần lực, ứng suất, độ cứng đứng */
(function () {
  'use strict';
  GeoWidget.register('ch13_day_van', function (ui, el) {
    var st = { a: 80, h: 40, T: 3500, n: 48 };
    var g = ui.group('Dây văng số 4 (xa tháp nhất)');
    [['a', 'Khoảng cách ngang a từ tháp tới neo trên dầm (m)', 5, 200, 1], ['h', 'Cao độ neo trên tháp so với dầm h (m)', 3, 120, 1], ['T', 'Lực căng dây T (kN)', 100, 20000, 50], ['n', 'Số tao cáp 15,2 mm (140 mm² mỗi tao)', 7, 127, 1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = p[0] === 'n' ? Math.max(1, Math.round(v)) : v; draw(); } }, g);
    });
    var out = ui.readout([['L', 'Chiều dài dây L'], ['al', 'Góc nghiêng α với phương ngang'], ['Tv', 'Thành phần đứng T·sinα'], ['Th', 'Thành phần ngang T·cosα'], ['sg', 'Ứng suất σ = T/A'], ['rt', 'σ / fpu (fpu = 1860 MPa)'], ['kv', 'Độ cứng đứng EA·sin²α/L'], ['dl', 'Dãn dài đàn hồi ΔL = T·L/(EA)']]);
    var K = MK.svg(ui, 600, 340, draw);
    function draw() {
      var C = K.C(); K.clear();
      var a = st.a, h = st.h, L = Math.hypot(a, h), al = Math.atan2(h, a);
      var A = st.n * 140e-6, Ec = 1.97e8;
      var s = Math.min(440 / a, 190 / h), x0 = 110, y0 = 262;
      var xt = x0, xd = x0 + a * s, yt = y0 - h * s;
      K.line(xt - 10, y0 + 30, xt - 10, yt - 14, { stroke: C.concrete, 'stroke-width': 16 });
      K.line(xt + 10, y0 + 30, xt + 10, yt - 14, { stroke: C.concrete, 'stroke-width': 16 });
      K.line(xt - 50, y0, xd + 60, y0, { stroke: C.text, 'stroke-width': 8 });
      K.line(xt, yt, xd, y0, { stroke: C.orange, 'stroke-width': 4 });
      K.circle(xd, y0, 6, { fill: C.orange }); K.circle(xt, yt, 6, { fill: C.orange });
      var f = 90 / Math.max(st.T, 1);
      var tvL = Math.min(110, st.T * Math.sin(al) * f * 1.1), thL = Math.min(130, st.T * Math.cos(al) * f * 1.1);
      K.arrow(xd, y0, xd, y0 - tvL, C.blue, 3); K.text(xd + 8, y0 - tvL / 2, 'Tv', { fill: C.blue, 'font-size': 22 });
      K.arrow(xd, y0, xd - thL, y0, C.green, 3); K.text(xd - thL / 2, y0 + 26, 'Th', { fill: C.green, 'font-size': 22, 'text-anchor': 'middle' });
      K.text((xt + xd) / 2 + 14, (yt + y0) / 2 - 12, 'T', { fill: C.orange, 'font-size': 24 });
      K.text(xd - 74, y0 - 12, 'α', { fill: C.text, 'font-size': 22 });
      K.dim(xt, xd, y0 + 56, 'a = ' + MK.f(a, 0) + ' m', C.muted);
      K.text(xt + 22, (yt + y0) / 2, 'h = ' + MK.f(h, 0) + ' m', { fill: C.muted, 'font-size': 20 });
      var sg = st.T / A / 1000;
      out('L', MK.f(L, 2) + ' m'); out('al', MK.f(al * 180 / Math.PI, 1) + '°');
      out('Tv', MK.f(st.T * Math.sin(al), 0) + ' kN'); out('Th', MK.f(st.T * Math.cos(al), 0) + ' kN');
      out('sg', MK.f(sg, 0) + ' MPa'); out('rt', MK.f(sg / 1860, 2) + (sg / 1860 <= 0.45 ? ' ≤ 0,45 đạt' : ' > 0,45 vượt'));
      out('kv', MK.f(Ec * A * Math.pow(Math.sin(al), 2) / L, 0) + ' kN/m');
      out('dl', MK.f(st.T * L / (Ec * A) * 1000, 0) + ' mm');
      st.res = { L: L, al: al, A: A, sg: sg };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
