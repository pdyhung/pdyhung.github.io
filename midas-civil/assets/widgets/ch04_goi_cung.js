/* ch04_goi_cung.js — Gối cứng: chọn kiểu gối hai đầu dầm, xem mã 6 bậc tự do, phản lực, biểu đồ M (MK.fem) */
(function () {
  'use strict';
  GeoWidget.register('ch04_goi_cung', function (ui, el) {
    var st = { L: 8, q: 10, P: 0, EI: 93750, a: 'pin', b: 'roller' };
    var OPT = [['fix', 'Ngàm (Fix)'], ['pin', 'Khớp cố định (Pin)'], ['roller', 'Gối di động (Roller)'], ['free', 'Tự do (Free)']];
    var CODE = { fix: '111111', pin: '111100', roller: '011100', free: '000000' };
    var N = 10, res = null;
    var g = ui.group('Dầm một nhịp');
    ui.number({ label: 'Nhịp L (m)', value: st.L, min: 1, max: 60, step: 0.5, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Tải rải đều q (kN/m)', value: st.q, min: 0, max: 200, step: 1, onChange: function (v) { st.q = v; draw(); } }, g);
    ui.number({ label: 'Lực tập trung P giữa nhịp (kN)', value: st.P, min: 0, max: 1000, step: 5, onChange: function (v) { st.P = v; draw(); } }, g);
    ui.number({ label: 'Độ cứng EI (kN·m²)', value: st.EI, min: 1000, max: 1e8, step: 1000, onChange: function (v) { st.EI = v; draw(); } }, g);
    ui.select({ label: 'Gối bên trái (nút 1)', value: st.a, options: OPT, onChange: function (v) { st.a = v; draw(); } });
    ui.select({ label: 'Gối bên phải (nút 11)', value: st.b, options: OPT, onChange: function (v) { st.b = v; draw(); } });
    var out = ui.readout([['code', 'Mã DOF trái | phải'], ['stab', 'Trạng thái'], ['R1', 'Phản lực đứng, trái'], ['R2', 'Phản lực đứng, phải'], ['M1', 'M tại đầu trái'], ['M2', 'M tại đầu phải'], ['Mp', 'M dương lớn nhất'], ['f', 'Độ võng lớn nhất']]);
    var K = MK.svg(ui, 600, 360, draw);

    function sup(node, t) {
      if (t === 'fix') return { node: node, ux: 1, uz: 1, ry: 1 };
      if (t === 'pin') return { node: node, ux: 1, uz: 1 };
      if (t === 'roller') return { node: node, uz: 1 };
      return null;
    }
    function solve() {
      var m = MK.fem.beam([st.L], { seg: N, E: 3e7, A: 0.15, I: st.EI / 3e7 });
      m.elems.forEach(function (e) { e.loads.push({ t: 'dist', dir: 'gz', w1: -st.q }); });
      m.nodal = st.P ? [{ node: N / 2, Fz: -st.P }] : [];
      m.sup = [sup(0, st.a), sup(N, st.b)].filter(Boolean);
      var s = MK.fem.solve(m), bad = !m.sup.length;
      s.d.forEach(function (d) { d.forEach(function (v) { if (!isFinite(v) || Math.abs(v) > 1e3) bad = true; }); });
      return { s: s, bad: bad, m: m };
    }
    function drawSup(t, x, y, C) {
      if (t === 'fix') {
        var dir = x < 300 ? -1 : 1;
        K.line(x, y - 26, x, y + 26, { stroke: C.text, 'stroke-width': 4 });
        for (var i = -2; i <= 2; i++) K.line(x, y + i * 11, x + dir * 14, y + i * 11 + 10, { stroke: C.muted, 'stroke-width': 1.5 });
      } else if (t === 'pin' || t === 'roller') {
        K.poly([[x, y + 3], [x - 15, y + 30], [x + 15, y + 30]], { fill: C.fillBlue, stroke: C.text, 'stroke-width': 2 });
        if (t === 'roller') { K.circle(x - 8, y + 36, 5, { fill: 'none', stroke: C.text, 'stroke-width': 2 }); K.circle(x + 8, y + 36, 5, { fill: 'none', stroke: C.text, 'stroke-width': 2 }); K.line(x - 20, y + 42, x + 20, y + 42, { stroke: C.text, 'stroke-width': 2 }); }
        else K.line(x - 20, y + 30, x + 20, y + 30, { stroke: C.text, 'stroke-width': 2 });
      }
    }
    function draw() {
      var C = K.C(); K.clear();
      var x0 = 70, w = 460, y = 95, r = (res = solve()), s = r.s;
      var ok = !r.bad;
      K.line(x0, y, x0 + w, y, { stroke: C.blue, 'stroke-width': 6 });
      if (st.q > 0) { K.line(x0, y - 48, x0 + w, y - 48, { stroke: C.red }); for (var k = 0; k <= 12; k++) K.arrow(x0 + w * k / 12, y - 48, x0 + w * k / 12, y - 8, C.red, 1.5); K.text(x0 + w / 2, y - 56, 'q = ' + MK.f(st.q, 1) + ' kN/m', { 'text-anchor': 'middle', fill: C.red, 'font-size': 20 }); }
      if (st.P > 0) K.arrow(x0 + w / 2, y - 80, x0 + w / 2, y - 6, C.orange, 3);
      drawSup(st.a, x0, y, C); drawSup(st.b, x0 + w, y, C);
      K.text(x0, y + 80, 'Nút 1', { 'text-anchor': 'middle', fill: C.muted, 'font-size': 18 }); K.text(x0 + w, y + 80, 'Nút 11', { 'text-anchor': 'middle', fill: C.muted, 'font-size': 18 });
      var sagMax = -1e18, hogMax = 1e18, Mi = 0, Mj = 0, f = 0, pts = [];
      if (ok) {
        for (var e = 0; e < N; e++) s.diag(e, 4).forEach(function (p) { pts.push([(e * st.L / N) + p.x, p.M]); sagMax = Math.max(sagMax, p.M); hogMax = Math.min(hogMax, p.M); });
        Mi = s.at(0, 0).M; Mj = s.at(N - 1, st.L / N).M;
        s.d.forEach(function (d) { f = Math.max(f, Math.abs(d[1])); });
        var mx = Math.max(Math.abs(sagMax), Math.abs(hogMax), 1e-9), base = 270, sc = 60 / mx;
        K.text(x0, 192, 'Biểu đồ M (vẽ về phía thớ căng)', { fill: C.muted, 'font-size': 18 });
        K.line(x0, base, x0 + w, base, { stroke: C.muted });
        var poly = [[x0, base]]; pts.forEach(function (p) { poly.push([x0 + w * p[0] / st.L, base + p[1] * sc]); }); poly.push([x0 + w, base]);
        K.poly(poly, { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2 });
        if (sagMax > 1e-6) K.text(x0 + w / 2, base + 5 + sagMax * sc + 22, MK.f(sagMax, 1), { 'text-anchor': 'middle', fill: C.blue, 'font-size': 20 });
        if (hogMax < -1e-6) K.text(x0 + 4, base + hogMax * sc - 8, MK.f(hogMax, 1), { fill: C.blue, 'font-size': 20 });
      } else K.text(x0 + w / 2, 260, 'Cơ cấu: hệ biến hình, không giải được', { 'text-anchor': 'middle', fill: C.red, 'font-size': 24 });
      out('code', CODE[st.a] + ' | ' + CODE[st.b]);
      out('stab', ok ? 'Ổn định' : 'Cơ cấu (thiếu liên kết)');
      out('R1', ok ? MK.f((s.R[0] && s.R[0][1]) || 0, 2) + ' kN' : '—');
      out('R2', ok ? MK.f((s.R[N] && s.R[N][1]) || 0, 2) + ' kN' : '—');
      out('M1', ok ? MK.f(Mi, 2) + ' kN·m' : '—'); out('M2', ok ? MK.f(Mj, 2) + ' kN·m' : '—');
      out('Mp', ok ? MK.f(Math.max(sagMax, 0), 2) + ' kN·m' : '—');
      out('f', ok ? MK.f(f * 1000, 2) + ' mm' : '—');
    }
    draw();
    el.__debug = function () { return { st: st, bad: res.bad, R: res.s.R }; };
  });
})();
