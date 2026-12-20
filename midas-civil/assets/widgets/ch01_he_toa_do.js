/* ch01_he_toa_do.js — Hệ tọa độ tổng thể GCS và hệ tọa độ phần tử ECS của phần tử dầm, góc Beta */
(function () {
  'use strict';
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { var L = Math.hypot(a[0], a[1], a[2]); return [a[0] / L, a[1] / L, a[2] / L]; }
  function rot(v, k, t) { /* quay v quanh trục đơn vị k góc t (Rodrigues) */
    var c = Math.cos(t), s = Math.sin(t), kv = cross(k, v), d = k[0] * v[0] + k[1] * v[1] + k[2] * v[2];
    return [0, 1, 2].map(function (i) { return v[i] * c + kv[i] * s + k[i] * d * (1 - c); });
  }
  /* Quy ước MIDAS: x từ nút i đến nút j. Phần tử không thẳng đứng: Beta = 0 thì trục z cục bộ nằm trong mặt phẳng đứng chứa x, hướng lên.
     Phần tử thẳng đứng: Beta đo từ trục X tổng thể đến trục z cục bộ. y = z × x. */
  function ecs(d, beta) {
    var x = norm(d), vert = Math.hypot(x[0], x[1]) < 1e-9, z;
    if (vert) z = [1, 0, 0];
    else { var y0 = norm(cross([0, 0, 1], x)); z = cross(x, y0); }
    z = rot(z, x, beta * Math.PI / 180);
    var y = cross(z, x);
    return { x: x, y: y, z: z, vert: vert };
  }
  GeoWidget.register('ch01_he_toa_do', function (ui, el) {
    var st = { dx: 6, dy: 0, dz: 0, beta: 0 };
    var g = ui.group('Phần tử i → j (m)');
    var ins = {};
    [['dx', 'ΔX = Xj − Xi'], ['dy', 'ΔY = Yj − Yi'], ['dz', 'ΔZ = Zj − Zi']].forEach(function (p) {
      ins[p[0]] = ui.number({ label: p[1], value: st[p[0]], min: -10, max: 10, step: 0.5, onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    var sb = ui.slider({ label: 'Góc Beta (°)', min: -180, max: 180, step: 5, value: 0, decimals: 0, onInput: function (v) { st.beta = v; draw(); } });
    var row = ui.row();
    function preset(a, b, c, be) { st.dx = a; st.dy = b; st.dz = c; st.beta = be; ins.dx.value = a; ins.dy.value = b; ins.dz.value = c; sb.set(be); draw(); }
    ui.button(row, 'Dầm dọc X', function () { preset(6, 0, 0, 0); }, 'chip');
    ui.button(row, 'Dầm dọc Y', function () { preset(0, 6, 0, 0); }, 'chip');
    ui.button(row, 'Cột', function () { preset(0, 0, 4, 0); }, 'chip');
    ui.button(row, 'Thanh xiên', function () { preset(4, 0, 3, 0); }, 'chip');
    var out = ui.readout([['L', 'Chiều dài phần tử'], ['x', 'Trục x cục bộ (theo X, Y, Z)'], ['y', 'Trục y cục bộ'], ['z', 'Trục z cục bộ'], ['rule', 'Quy tắc Beta đang dùng']]);
    var K = MK.svg(ui, 600, 470, draw);
    function P(v, o) { var c = Math.cos(Math.PI / 6), s = Math.sin(Math.PI / 6), sc = 40; o = o || [0, 0, 0];
      var X = v[0] + o[0], Y = v[1] + o[1], Z = v[2] + o[2]; return [330 + (X - Y) * c * sc, 270 - Z * sc + (X + Y) * s * sc * 0.6]; }
    function draw() {
      var C = K.C(); K.clear();
      var d = [st.dx, st.dy, st.dz], L = Math.hypot(st.dx, st.dy, st.dz);
      if (L < 1e-9) { K.text(300, 230, 'Nút i trùng nút j: không có phần tử', { 'text-anchor': 'middle', fill: C.red }); ['L', 'x', 'y', 'z', 'rule'].forEach(function (k) { out(k, '—'); }); return; }
      var o = [-st.dx / 2, -st.dy / 2, -st.dz / 2], O = P([0, 0, 0], [o[0] - 3, o[1] - 3, o[2]]);
      [['X', [3, 0, 0]], ['Y', [0, 3, 0]], ['Z', [0, 0, 3]]].forEach(function (a) { var q = P(a[1], [o[0] - 3, o[1] - 3, o[2]]); K.arrow(O[0], O[1], q[0], q[1], C.muted, 2); K.text(q[0] + 6, q[1] - 4, a[0], { fill: C.muted, 'font-size': 24, 'font-weight': 700 }); });
      K.text(O[0] - 10, O[1] + 30, 'GCS', { fill: C.muted, 'font-size': 20 });
      var a = P([0, 0, 0], o), b = P(d, o);
      K.line(a[0], a[1], b[0], b[1], { stroke: C.blue, 'stroke-width': 7, 'stroke-linecap': 'round' });
      K.circle(a[0], a[1], 6, { fill: C.text }); K.circle(b[0], b[1], 6, { fill: C.text });
      K.text(a[0] - 18, a[1] + 22, 'i', { fill: C.text, 'font-size': 20, 'font-weight': 700 }); K.text(b[0] + 8, b[1] + 22, 'j', { fill: C.text, 'font-size': 20, 'font-weight': 700 });
      var E = ecs(d, st.beta), m = [d[0] / 2 + o[0], d[1] / 2 + o[1], d[2] / 2 + o[2]], M = P([0, 0, 0], m);
      [['x', E.x, C.red], ['y', E.y, C.green], ['z', E.z, C.orange]].forEach(function (q) { var t = P([q[1][0] * 2.4, q[1][1] * 2.4, q[1][2] * 2.4], m); K.arrow(M[0], M[1], t[0], t[1], q[2], 3); K.text(t[0] + 6, t[1] - 6, q[0], { fill: q[2], 'font-size': 26, 'font-weight': 700 }); });
      var v = function (u) { return '(' + u.map(function (c) { return MK.f(c, 2); }).join('; ') + ')'; };
      out('L', MK.f(L, 3) + ' m'); out('x', v(E.x)); out('y', v(E.y)); out('z', v(E.z));
      out('rule', E.vert ? 'Phần tử thẳng đứng: Beta đo từ trục X tổng thể đến trục z' : 'Phần tử không thẳng đứng: Beta = 0 thì z nằm trong mặt phẳng đứng chứa x');
      st.E = E; st.L = L;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
