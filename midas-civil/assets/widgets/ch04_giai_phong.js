/* ch04_giai_phong.js — Beam End Release: dầm ngàm hai đầu, nhả mô men My ở đầu i, đầu j hoặc giữa nhịp (MK.fem, rel) */
(function () {
  'use strict';
  GeoWidget.register('ch04_giai_phong', function (ui, el) {
    var st = { L: 10, q: 12, EI: 93750, ri: false, rj: false, rm: false, k: 0 };
    var N = 8, res = null;
    var g = ui.group('Dầm ngàm hai đầu');
    ui.number({ label: 'Nhịp L (m)', value: st.L, min: 2, max: 60, step: 0.5, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Tải rải đều q (kN/m)', value: st.q, min: 0, max: 200, step: 1, onChange: function (v) { st.q = v; draw(); } }, g);
    ui.number({ label: 'Độ cứng EI (kN·m²)', value: st.EI, min: 1000, max: 1e8, step: 1000, onChange: function (v) { st.EI = v; draw(); } }, g);
    var g2 = ui.group('Beam End Release (nhả My)');
    ui.checkbox('Nhả đầu i của phần tử 1 (đầu trái)', st.ri, function (v) { st.ri = v; draw(); }, g2);
    ui.checkbox('Nhả đầu j của phần tử cuối (đầu phải)', st.rj, function (v) { st.rj = v; draw(); }, g2);
    ui.checkbox('Khớp giữa nhịp (nhả đầu j phần tử 4)', st.rm, function (v) { st.rm = v; draw(); }, g2);
    var out = ui.readout([['stab', 'Trạng thái'], ['deg', 'Bậc siêu tĩnh (r − 3 − khớp)'], ['Mi', 'M ở đầu trái'], ['Mj', 'M ở đầu phải'], ['Mm', 'M giữa nhịp'], ['Rv', 'Phản lực đứng trái | phải'], ['f', 'Độ võng giữa nhịp']]);
    var K = MK.svg(ui, 600, 370, draw);

    function solve() {
      var m = MK.fem.beam([st.L], { seg: N, E: 3e7, A: 0.15, I: st.EI / 3e7, left: 'fix', right: 'fix' });
      m.elems.forEach(function (e) { e.loads.push({ t: 'dist', dir: 'gz', w1: -st.q }); });
      m.elems[0].rel = [st.ri, false]; m.elems[N - 1].rel = [false, st.rj];
      if (st.rm) m.elems[N / 2 - 1].rel = [false, true];
      var s = MK.fem.solve(m), bad = false;
      s.d.forEach(function (d) { d.forEach(function (v) { if (!isFinite(v) || Math.abs(v) > 1e3) bad = true; }); });
      return { s: s, bad: bad };
    }
    function draw() {
      var C = K.C(); K.clear(); var r = res = solve(), s = r.s;
      var x0 = 70, w = 460, y = 80;
      K.line(x0, y, x0 + w, y, { stroke: C.blue, 'stroke-width': 6 });
      K.line(x0, y - 48, x0 + w, y - 48, { stroke: C.red }); for (var k = 0; k <= 12; k++) K.arrow(x0 + w * k / 12, y - 48, x0 + w * k / 12, y - 8, C.red, 1.5);
      K.text(x0 + w / 2, y - 56, 'q = ' + MK.f(st.q, 1) + ' kN/m', { 'text-anchor': 'middle', fill: C.red, 'font-size': 20 });
      [[x0, -1], [x0 + w, 1]].forEach(function (p) { K.line(p[0], y - 24, p[0], y + 24, { stroke: C.text, 'stroke-width': 4 }); for (var i = -2; i <= 2; i++) K.line(p[0], y + i * 10, p[0] - p[1] * 12, y + i * 10 + 9, { stroke: C.muted, 'stroke-width': 1.5 }); });
      var hs = [];
      if (st.ri) hs.push(x0 + 16); if (st.rj) hs.push(x0 + w - 16); if (st.rm) hs.push(x0 + w / 2);
      hs.forEach(function (x) { K.circle(x, y, 8, { fill: C.bg, stroke: C.orange, 'stroke-width': 3 }); });
      var neg = r.bad;
      var df = 0; s.d.forEach(function (d) { df = Math.max(df, Math.abs(d[1])); });
      var nrel = (st.ri ? 1 : 0) + (st.rj ? 1 : 0) + (st.rm ? 1 : 0), deg = 6 - 3 - nrel, bothEnds = st.ri && st.rj && st.rm;
      if (!neg) {
        var mp = [], mxa = 1e-9, sag = 0; for (var e = 0; e < N; e++) s.diag(e, 4).forEach(function (p) { mp.push([e * st.L / N + p.x, p.M]); mxa = Math.max(mxa, Math.abs(p.M)); sag = Math.max(sag, p.M); });
        var base = 262, sc = 62 / mxa;
        K.text(x0, 130, 'Biểu đồ M (vẽ về phía thớ căng)', { fill: C.muted, 'font-size': 18 });
        K.line(x0, base, x0 + w, base, { stroke: C.muted });
        var pl = [[x0, base]]; mp.forEach(function (p) { pl.push([x0 + w * p[0] / st.L, base + p[1] * sc]); }); pl.push([x0 + w, base]);
        K.poly(pl, { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2 });
        var Mi = s.at(0, 0).M, Mj = s.at(N - 1, st.L / N).M, Mm = s.at(N / 2, 0).M;
        if (Math.abs(Mi) > 1e-6) K.text(x0 + 6, base + Mi * sc - 8, MK.f(Mi, 1), { fill: C.blue, 'font-size': 20 });
        if (Math.abs(Mj) > 1e-6) K.text(x0 + w - 6, base + Mj * sc - 8, MK.f(Mj, 1), { 'text-anchor': 'end', fill: C.blue, 'font-size': 20 });
        K.text(x0 + w / 2, base + Math.max(Mm, 0) * sc + 24, MK.f(Mm, 1), { 'text-anchor': 'middle', fill: C.blue, 'font-size': 20 });
        out('stab', 'Ổn định'); out('deg', String(deg));
        out('Mi', MK.f(Mi, 2) + ' kN·m'); out('Mj', MK.f(Mj, 2) + ' kN·m'); out('Mm', MK.f(Mm, 2) + ' kN·m');
        out('Rv', MK.f(s.R[0][1], 1) + ' | ' + MK.f(s.R[N][1], 1) + ' kN');
        out('f', MK.f(Math.abs(s.d[N / 2][1]) * 1000, 2) + ' mm');
      } else {
        K.text(x0 + w / 2, 240, 'Biến hình: ba khớp thẳng hàng', { 'text-anchor': 'middle', fill: C.red, 'font-size': 24 });
        ['Mi', 'Mj', 'Mm', 'Rv', 'f'].forEach(function (k) { out(k, '—'); });
        out('stab', 'Cơ cấu (biến hình)'); out('deg', String(deg));
      }
    }
    draw();
    el.__debug = function () { return { st: st, bad: res.bad }; };
  });
})();
