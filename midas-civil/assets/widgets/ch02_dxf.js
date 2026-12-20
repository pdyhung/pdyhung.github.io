/* ch02_dxf.js — Nhập AutoCAD DXF (tỉ lệ, xoay quanh X, điểm chèn) và bắt điểm lưới Point Grid */
(function () {
  'use strict';
  GeoWidget.register('ch02_dxf', function (ui, el) {
    var st = { u: 0.001, rot: 90, ox: 0, oz: 0, gx: 2, gz: 2, px: 3.3, pz: 4.6 };
    var f = MK.f;
    var CAD = [[0, 0], [0, 5000], [8000, 5000], [8000, 0], [4000, 5000]];
    var LN = [[0, 1], [1, 4], [4, 2], [2, 3]];
    ui.select({ label: 'Đơn vị bản vẽ CAD (Scale)', value: String(st.u), options: [['0.001', 'mm → m (× 0,001)'], ['0.01', 'cm → m (× 0,01)'], ['1', 'm → m (× 1)']], onChange: function (v) { st.u = +v; draw(); } });
    var g = ui.group('Scale and Origin / Rotation');
    ui.number({ label: 'Rotation Angle quanh trục X (°)', value: st.rot, min: -180, max: 180, step: 15, onChange: function (v) { st.rot = v; draw(); } }, g);
    ui.number({ label: 'Điểm chèn X (m)', value: st.ox, min: -1000, max: 1000, step: 1, onChange: function (v) { st.ox = v; draw(); } }, g);
    ui.number({ label: 'Điểm chèn Z (m)', value: st.oz, min: -1000, max: 1000, step: 1, onChange: function (v) { st.oz = v; draw(); } }, g);
    var g2 = ui.group('Point Grid (dx, dz) và điểm bắt');
    ui.number({ label: 'Grid dx (m)', value: st.gx, min: 0.1, max: 50, step: 0.5, onChange: function (v) { st.gx = v; draw(); } }, g2);
    ui.number({ label: 'Grid dz (m)', value: st.gz, min: 0.1, max: 50, step: 0.5, onChange: function (v) { st.gz = v; draw(); } }, g2);
    ui.number({ label: 'Điểm nhấp X (m)', value: st.px, min: -100, max: 100, step: 0.1, onChange: function (v) { st.px = v; draw(); } }, g2);
    ui.number({ label: 'Điểm nhấp Z (m)', value: st.pz, min: -100, max: 100, step: 0.1, onChange: function (v) { st.pz = v; draw(); } }, g2);
    var out = ui.readout([['p2', 'Điểm 2 (X; Y; Z)'], ['p3', 'Điểm 3 (X; Y; Z)'], ['p5', 'Điểm 5 (X; Y; Z)'], ['ext', 'Bề rộng × cao (X × Z)'], ['sn', 'Bắt lưới tại (X; Z)'], ['er', 'Sai lệch so với điểm nhấp']]);
    var K = MK.svg(ui, 600, 250, draw);
    function tf(p) {
      var a = st.rot * Math.PI / 180, x = p[0] * st.u, y = p[1] * st.u;
      return [x + st.ox, y * Math.cos(a), y * Math.sin(a) + st.oz];
    }
    function panel(C, pts, x0, w, title, note) {
      var xs = pts.map(function (p) { return p[0]; }), zs = pts.map(function (p) { return p[1]; });
      var a = Math.min.apply(null, xs), b = Math.max.apply(null, xs), c = Math.min.apply(null, zs), d = Math.max.apply(null, zs);
      var sc = Math.min((w - 40) / Math.max(b - a, 1e-6), 120 / Math.max(d - c, 1e-6)); if (!isFinite(sc)) sc = 1;
      var ox = x0 + 20 + (w - 40 - (b - a) * sc) / 2, oz = 205 - (120 - (d - c) * sc) / 2;
      function X(x) { return ox + (x - a) * sc; } function Z(z) { return oz - (z - c) * sc; }
      K.text(x0 + w / 2, 34, title, { 'text-anchor': 'middle', 'font-size': 20, fill: C.text });
      K.text(x0 + w / 2, 60, note, { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      LN.forEach(function (l) { K.line(X(pts[l[0]][0]), Z(pts[l[0]][1]), X(pts[l[1]][0]), Z(pts[l[1]][1]), { stroke: C.blue, 'stroke-width': 4 }); });
      pts.forEach(function (p, i) { K.circle(X(p[0]), Z(p[1]), 6, { fill: C.text }); K.text(X(p[0]) + 12, Z(p[1]) - 10, String(i + 1), { 'font-size': 18, fill: C.orange }); });
    }
    function draw() {
      var C = K.C(); K.clear();
      var T = CAD.map(tf);
      panel(C, CAD, 10, 280, 'Bản vẽ CAD (X-Y, mm)', 'đường LINE');
      panel(C, T.map(function (p) { return [p[0], p[2]]; }), 310, 280, 'MIDAS (mặt X-Z, m)', 'sau Import');
      K.line(300, 70, 300, 215, { stroke: C.border, 'stroke-dasharray': '4 4' });
      var w = Math.max.apply(null, T.map(function (p) { return p[0]; })) - Math.min.apply(null, T.map(function (p) { return p[0]; }));
      var h = Math.max.apply(null, T.map(function (p) { return p[2]; })) - Math.min.apply(null, T.map(function (p) { return p[2]; }));
      function s(p) { return f(p[0], 2) + '; ' + f(p[1], 2) + '; ' + f(p[2], 2); }
      out('p2', s(T[1])); out('p3', s(T[2])); out('p5', s(T[4]));
      out('ext', f(w, 2) + ' × ' + f(h, 2) + ' m');
      var sx = Math.round(st.px / st.gx) * st.gx, sz = Math.round(st.pz / st.gz) * st.gz;
      out('sn', f(sx, 2) + '; ' + f(sz, 2));
      out('er', f(Math.hypot(sx - st.px, sz - st.pz), 3) + ' m');
      st.T = T; st.snap = [sx, sz];
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
