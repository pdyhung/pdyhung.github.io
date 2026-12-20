/* ch04_goi_lo_xo.js — Dầm hai nhịp, gối giữa là lò xo đàn hồi (Point Spring): k nhập trực tiếp hoặc tính từ trụ E·A/H */
(function () {
  'use strict';
  GeoWidget.register('ch04_goi_lo_xo', function (ui, el) {
    var st = { L: 20, q: 20, EI: 3456000, k: 20000, mode: 'k', rigid: false, A: 1.5, H: 8, Ec: 30000 };
    var N = 8, res = null;
    var g = ui.group('Dầm hai nhịp bằng nhau');
    ui.number({ label: 'Nhịp mỗi bên L (m)', value: st.L, min: 2, max: 80, step: 1, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Tải rải đều q (kN/m)', value: st.q, min: 0, max: 200, step: 1, onChange: function (v) { st.q = v; draw(); } }, g);
    ui.number({ label: 'Độ cứng EI dầm (kN·m²)', value: st.EI, min: 1e4, max: 1e9, step: 1e5, onChange: function (v) { st.EI = v; draw(); } }, g);
    var g2 = ui.group('Gối giữa (Point Spring, SDz)');
    ui.select({ label: 'Cách cho độ cứng', value: st.mode, options: [['k', 'Nhập k trực tiếp'], ['pier', 'Trụ chịu nén: k = E·A/H']], onChange: function (v) { st.mode = v; draw(); } });
    ui.number({ label: 'k (kN/m)', value: st.k, min: 1, max: 1e10, step: 1000, onChange: function (v) { st.k = v; draw(); } }, g2);
    ui.number({ label: 'Trụ: diện tích A (m²)', value: st.A, min: 0.1, max: 30, step: 0.1, onChange: function (v) { st.A = v; draw(); } }, g2);
    ui.number({ label: 'Trụ: chiều cao H (m)', value: st.H, min: 1, max: 100, step: 0.5, onChange: function (v) { st.H = v; draw(); } }, g2);
    ui.number({ label: 'Trụ: E (MPa)', value: st.Ec, min: 1000, max: 300000, step: 1000, onChange: function (v) { st.Ec = v; draw(); } }, g2);
    ui.checkbox('Coi gối giữa là cứng (k = ∞)', st.rigid, function (v) { st.rigid = v; draw(); }, g2);
    var out = ui.readout([['k', 'k đang dùng'], ['R', 'Phản lực gối giữa'], ['Re', 'Phản lực mỗi gối đầu'], ['d', 'Lún gối giữa'], ['M', 'M tại gối giữa'], ['Mp', 'M dương lớn nhất'], ['cmp', 'So với gối cứng (R giữa)']]);
    var K = MK.svg(ui, 600, 410, draw);

    function kUsed() { return st.mode === 'pier' ? st.Ec * 1000 * st.A / st.H : st.k; }
    function solve(k, noMid) {
      var m = MK.fem.beam([st.L, st.L], { seg: N, E: 3e7, A: 0.15, I: st.EI / 3e7, left: 'pin', right: 'roller' });
      m.elems.forEach(function (e) { e.loads.push({ t: 'dist', dir: 'gz', w1: -st.q }); });
      var mid = m.supNodes[1];
      m.sup = m.sup.filter(function (s) { return s.node !== mid; });
      if (!noMid) m.sup.push(k === Infinity ? { node: mid, uz: 1 } : { node: mid, kz: k });
      return { s: MK.fem.solve(m), mid: mid };
    }
    function draw() {
      var C = K.C(); K.clear();
      var k = st.rigid ? Infinity : kUsed(), r = res = solve(k), s = r.s, mid = r.mid, rig = solve(Infinity).s.R[mid][1];
      var x0 = 60, w = 480, y = 80, xm = x0 + w / 2;
      var Rm = k === Infinity ? s.R[mid][1] : -s.d[mid][1] * k;
      var dm = k === Infinity ? 0 : -s.d[mid][1];
      /* hình dạng biến dạng phóng đại */
      var dmax = 1e-9; s.d.forEach(function (d) { dmax = Math.max(dmax, Math.abs(d[1])); });
      var amp = 34 / dmax, pts = [];
      for (var i = 0; i <= 2 * N; i++) pts.push([x0 + w * i / (2 * N), y - s.d[i][1] * amp]);
      K.poly(pts, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 5 });
      K.line(x0, y, x0 + w, y, { stroke: C.muted, 'stroke-dasharray': '4 4' });
      K.line(x0, y - 44, x0 + w, y - 44, { stroke: C.red }); for (var j = 0; j <= 14; j++) K.arrow(x0 + w * j / 14, y - 44, x0 + w * j / 14, y - 26, C.red, 1.5);
      K.text(x0 + w / 2, y - 52, 'q = ' + MK.f(st.q, 1) + ' kN/m', { 'text-anchor': 'middle', fill: C.red, 'font-size': 20 });
      [x0, x0 + w].forEach(function (x) { K.poly([[x, y + 3], [x - 14, y + 28], [x + 14, y + 28]], { fill: C.fillBlue, stroke: C.text, 'stroke-width': 2 }); });
      var ym = y - s.d[mid][1] * amp;
      if (k === Infinity) K.poly([[xm, ym + 3], [xm - 14, ym + 28], [xm + 14, ym + 28]], { fill: C.fillBlue, stroke: C.text, 'stroke-width': 2 });
      else { var zz = [[xm, ym + 3]]; for (var z = 0; z < 5; z++) zz.push([xm + (z % 2 ? -9 : 9), ym + 8 + z * 6]); zz.push([xm, ym + 40]); K.poly(zz, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3 }); K.line(xm - 16, ym + 40, xm + 16, ym + 40, { stroke: C.text, 'stroke-width': 2 }); }
      /* biểu đồ M */
      var mp = [], mxa = 1e-9, sag = 0;
      for (var e = 0; e < 2 * N; e++) s.diag(e, 4).forEach(function (p) { var gx = e * st.L / N + p.x; mp.push([gx, p.M]); mxa = Math.max(mxa, Math.abs(p.M)); sag = Math.max(sag, p.M); });
      var base = 275, sc = 62 / mxa, Mmid = s.at(N, 0).M;
      K.text(x0, 172, 'Biểu đồ M (vẽ về phía thớ căng)', { fill: C.muted, 'font-size': 18 });
      K.line(x0, base, x0 + w, base, { stroke: C.muted });
      var pl = [[x0, base]]; mp.forEach(function (p) { pl.push([x0 + w * p[0] / (2 * st.L), base + p[1] * sc]); }); pl.push([x0 + w, base]);
      K.poly(pl, { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2 });
      K.text(xm, base + Math.min(Mmid, 0) * sc - 8, MK.f(Mmid, 1), { 'text-anchor': 'middle', fill: C.blue, 'font-size': 20 });
      K.text(x0 + w / 4, base + sag * sc + 24, MK.f(sag, 1), { 'text-anchor': 'middle', fill: C.blue, 'font-size': 20 });
      K.text(x0 + w / 2, 398, 'Độ võng vẽ phóng đại để dễ nhìn', { 'text-anchor': 'middle', fill: C.muted, 'font-size': 17 });
      out('k', k === Infinity ? '∞ (gối cứng)' : MK.f(k, 0) + ' kN/m');
      out('R', MK.f(Rm, 2) + ' kN'); out('Re', MK.f(s.R[0][1], 2) + ' kN');
      out('d', MK.f(dm * 1000, 2) + ' mm'); out('M', MK.f(Mmid, 2) + ' kN·m'); out('Mp', MK.f(sag, 2) + ' kN·m');
      out('cmp', rig ? MK.f(100 * Rm / rig, 1) + ' %  (cứng = ' + MK.f(rig, 0) + ')' : '—');
    }
    draw();
    el.__debug = function () { return { st: st, k: kUsed() }; };
  });
})();
