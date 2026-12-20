/* ch02_phan_tu.js — Chọn loại phần tử: Truss (chỉ lực dọc) và Beam (có mô men) trên cùng một khung tam giác; giải bằng MK.fem */
(function () {
  'use strict';
  GeoWidget.register('ch02_phan_tu', function (ui, el) {
    var st = { type: 'truss', sup: 'pin', rel: false, L: 8, h: 3, P: 100, q: 0, A: 900, I: 67500 };
    var f = MK.f;
    ui.select({ label: 'Loại phần tử (Element Type)', value: st.type, options: [['truss', 'Truss: chỉ có lực dọc'], ['beam', 'Beam: dọc, cắt, mô men']], onChange: function (v) { st.type = v; draw(); } });
    ui.select({ label: 'Gối hai chân', value: st.sup, options: [['pin', 'Khớp (Dx, Dz)'], ['fix', 'Ngàm (Dx, Dz, Ry)']], onChange: function (v) { st.sup = v; draw(); } });
    ui.checkbox('Beam: nhả mô men ở đỉnh (Beam End Release)', st.rel, function (v) { st.rel = v; draw(); });
    var g = ui.group('Kích thước và tải');
    [['L', 'Nhịp L (m)', 2, 40, 0.5], ['h', 'Chiều cao h (m)', 0.5, 20, 0.5], ['P', 'Lực P ở đỉnh (kN)', 0, 2000, 10], ['q', 'Tải đứng q trên thanh trái (kN/m, chỉ Beam)', 0, 200, 5], ['A', 'Diện tích A (cm²)', 5, 2000, 5], ['I', 'Mô men quán tính I (cm⁴)', 100, 1000000, 500]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['N', 'Lực dọc N thanh trái'], ['M', 'Mô men lớn nhất'], ['H', 'Phản lực ngang ở A'], ['Rz', 'Phản lực đứng ở A'], ['d', 'Võng đỉnh B'], ['dof', 'Bậc tự do mỗi nút (2D / 3D)']]);
    var K = MK.svg(ui, 600, 300, draw);
    function solve() {
      var E = 2.1e8, A = st.A / 1e4, I = st.I / 1e8, bm = st.type === 'beam';
      var e1 = { n: [0, 1], E: E, A: A, I: I, type: st.type, loads: (bm && st.q > 0) ? [{ t: 'dist', dir: 'gz', w1: -st.q }] : [] }, e2 = { n: [1, 2], E: E, A: A, I: I, type: st.type };
      if (bm && st.rel) { e1.rel = [false, true]; e2.rel = [true, false]; }
      var sup = [{ node: 0, ux: 1, uz: 1 }, { node: 2, ux: 1, uz: 1 }];
      if (st.sup === 'fix' && bm) { sup[0].ry = 1; sup[1].ry = 1; }
      var mdl = { nodes: [[0, 0], [st.L / 2, st.h], [st.L, 0]], elems: [e1, e2], sup: sup, nodal: [{ node: 1, Fz: -st.P }] };
      var s = MK.fem.solve(mdl), mm = 0;
      [0, 1].forEach(function (e) { s.diag(e, 20).forEach(function (q) { mm = Math.max(mm, Math.abs(q.M)); }); });
      return { s: s, mdl: mdl, N: s.at(0, 0).N, M: mm, H: s.R[0][0], Rz: s.R[0][1], d: s.d[1][1] * 1000 };
    }
    function draw() {
      var C = K.C(); K.clear();
      var r = solve(), m = r.mdl, sc = Math.min(440 / st.L, 130 / st.h);
      var ox = 80 + (440 - st.L * sc) / 2, oz = 250;
      function X(x) { return ox + x * sc; } function Z(z) { return oz - z * sc; }
      var md = 0; r.s.d.forEach(function (q) { md = Math.max(md, Math.abs(q[0]), Math.abs(q[1])); });
      var amp = md > 1e-12 ? 30 / (sc * md) : 0;
      var pts = m.nodes.map(function (p, i) { return [X(p[0] + r.s.d[i][0] * amp), Z(p[1] + r.s.d[i][1] * amp)]; });
      var col = r.N < 0 ? C.blue : C.red;
      K.poly(pts, { open: true, fill: 'none', stroke: C.muted, 'stroke-width': 3, 'stroke-dasharray': '7 5' });
      K.line(X(0), Z(0), X(st.L / 2), Z(st.h), { stroke: col, 'stroke-width': 6 });
      K.line(X(st.L / 2), Z(st.h), X(st.L), Z(0), { stroke: col, 'stroke-width': 6 });
      [0, st.L].forEach(function (x) {
        K.poly([[X(x), Z(0) + 2], [X(x) - 14, Z(0) + 26], [X(x) + 14, Z(0) + 26]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
        if (st.sup === 'fix' && st.type === 'beam') K.line(X(x) - 20, Z(0) + 32, X(x) + 20, Z(0) + 32, { stroke: C.text, 'stroke-width': 5 });
      });
      K.circle(X(st.L / 2), Z(st.h), 7, { fill: (st.type === 'truss' || st.rel) ? C.bg : C.text, stroke: C.text, 'stroke-width': 2 });
      K.arrow(X(st.L / 2), Z(st.h) - 62, X(st.L / 2), Z(st.h) - 10, C.orange, 3);
      K.text(X(st.L / 2) + 12, Z(st.h) - 48, 'P = ' + f(st.P, 0) + ' kN', { 'font-size': 20, fill: C.orange });
      K.text(300, 32, (st.type === 'truss' ? 'Truss' : 'Beam') + ': ' + (r.N < 0 ? 'thanh bị nén' : 'thanh bị kéo') + ' (nét đứt: hình võng phóng đại)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      out('N', f(r.N, 2) + ' kN');
      out('M', f(r.M, 2) + ' kN·m');
      out('H', f(r.H, 2) + ' kN');
      out('Rz', f(r.Rz, 2) + ' kN' + (st.type === 'truss' && st.q > 0 ? ' (q bị bỏ qua)' : ''));
      out('d', f(r.d, 3) + ' mm');
      out('dof', st.type === 'truss' ? '2 / 3' : '3 / 6');
      st.res = { N: r.N, M: r.M, H: r.H, Rz: r.Rz, d: r.d };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
