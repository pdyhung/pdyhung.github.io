/* ch03_he_so_do_cung.js — Hệ số tỷ lệ độ cứng mặt cắt (Section Stiffness Scale Factor): dầm liên tục 2 nhịp, vùng gối nứt */
(function () {
  'use strict';
  GeoWidget.register('ch03_he_so_do_cung', function (ui, el) {
    var st = { L: 30, q: 40, I: 0.5, E: 33000, a: 6, f: 0.5 };
    function add(label, key, min, max, step, g) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, g); }
    var g = ui.group('Dầm 2 nhịp bằng nhau');
    add('Mỗi nhịp L (m)', 'L', 4, 80, 1, g);
    add('Tải q (kN/m)', 'q', 1, 500, 1, g);
    add('I mặt cắt (m⁴)', 'I', 0.01, 20, 0.05, g);
    add('E (MPa)', 'E', 10000, 60000, 500, g);
    var g2 = ui.group('Vùng gối giữa bị giảm độ cứng');
    add('Hệ số Iyy (0,1 đến 1)', 'f', 0.1, 1, 0.05, g2);
    add('Chiều dài vùng mỗi bên gối a (m)', 'a', 0, 40, 0.5, g2);
    var out = ui.readout([['Ms', 'M gối giữa'], ['M0', 'M gối giữa khi f = 1'], ['Mp', 'M dương lớn nhất trong nhịp'], ['Mp0', 'M dương khi f = 1'], ['d', 'Võng giữa nhịp 1'], ['d0', 'Võng giữa nhịp 1 khi f = 1']]);
    var K = MK.svg(ui, 600, 330, draw);
    var SEG = 30;
    function run(p, f) {
      var m = MK.fem.beam([p.L, p.L], { seg: SEG, E: p.E * 1000, A: 1, I: p.I, left: 'pin', right: 'roller' });
      var a = Math.min(p.a, p.L);
      m.elems.forEach(function (e, k) {
        var xm = (k + 0.5) * p.L / SEG, d = Math.abs(xm - p.L);
        if (d < a) e.I = p.I * f;
        e.loads.push({ t: 'dist', dir: 'gz', w1: -p.q });
      });
      var s = MK.fem.solve(m), Ms = s.at(SEG - 1, p.L / SEG).M, Mp = 0, pts = [];
      m.elems.forEach(function (e, k) { var dg = s.diag(k, 4); dg.forEach(function (q, j) { var xx = k * p.L / SEG + q.x; pts.push([xx, q.M]); if (xx < p.L && q.M > Mp) Mp = q.M; }); });
      return { Ms: Ms, Mp: Mp, d: -s.d[SEG / 2][1] * 1000, pts: pts, el: m.elems };
    }
    function draw() {
      var C = K.C(); K.clear();
      var r = run(st, st.f), r0 = run(st, 1); st.res = { r: r, r0: r0 };
      out('Ms', MK.f(r.Ms, 1) + ' kN·m'); out('M0', MK.f(r0.Ms, 1) + ' kN·m'); out('Mp', MK.f(r.Mp, 1) + ' kN·m'); out('Mp0', MK.f(r0.Mp, 1) + ' kN·m');
      out('d', MK.f(r.d, 1) + ' mm'); out('d0', MK.f(r0.d, 1) + ' mm');
      var x0 = 40, w = 520, yb = 120, sc = 70 / Math.max(Math.abs(r0.Ms), Math.abs(r.Ms), 1), X = function (x) { return x0 + w * x / (2 * st.L); };
      var a = Math.min(st.a, st.L);
      K.poly([[X(st.L - a), yb - 12], [X(st.L + a), yb - 12], [X(st.L + a), yb + 12], [X(st.L - a), yb + 12]], { fill: C.fillRed, stroke: C.red, 'stroke-dasharray': '5 4' });
      K.line(x0, yb, x0 + w, yb, { stroke: C.text, 'stroke-width': 4 });
      [0, st.L, 2 * st.L].forEach(function (x) { K.poly([[X(x), yb + 6], [X(x) - 11, yb + 26], [X(x) + 11, yb + 26]], { fill: 'none', stroke: C.text, 'stroke-width': 2 }); });
      var base = 235;
      K.line(x0, base, x0 + w, base, { stroke: C.border });
      function mm(res, col, dash, wd) {
        var pts = res.pts.map(function (q) { return [X(q[0]), base + q[1] * sc]; });
        K.poly(pts, { open: true, fill: 'none', stroke: col, 'stroke-width': wd, 'stroke-dasharray': dash });
      }
      mm(r0, C.muted, '7 5', 3); mm(r, C.blue, null, 4);
      K.text(x0, 50, 'M: xám nét đứt f = 1, xanh f = ' + MK.f(st.f, 2) + ' (căng dưới vẽ xuống)', { fill: C.text, 'font-size': 18 });
      K.text(X(st.L), 310, 'M gối = ' + MK.f(r.Ms, 0) + ' kN·m', { 'text-anchor': 'middle', fill: C.blue, 'font-size': 20 });
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
