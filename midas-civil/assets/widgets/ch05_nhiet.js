/* ch05_nhiet.js — Nhiệt độ đều và chênh lệch nhiệt: dầm tự do, bị cản, dầm hai nhịp (MK.fem) */
(function () {
  'use strict';
  GeoWidget.register('ch05_nhiet', function (ui, el) {
    var st = { sch: 'two', L: 33, al: 11.7, dTu: 20, dTg: 10, b: 1, h: 1.5, E: 30000, res: {} };
    var g = ui.group('Kết cấu và tải nhiệt');
    ui.select({ label: 'Sơ đồ', value: st.sch, options: [['ss', 'Giản đơn: biến dạng tự do'], ['fix', 'Hai đầu bị cản dọc và xoay'], ['two', 'Liên tục hai nhịp bằng nhau']], onChange: function (v) { st.sch = v; draw(); } }, g);
    [['L', 'Chiều dài một nhịp L (m)', 2, 100, 1], ['dTu', 'Nhiệt độ đều ΔTu (°C)', -60, 60, 1], ['dTg', 'Chênh lệch ΔTg = T trên − T dưới (°C)', -40, 40, 1], ['al', 'Hệ số giãn nở α (10⁻⁶ /°C)', 5, 20, 0.5], ['b', 'Bề rộng b (m)', 0.2, 5, 0.1], ['h', 'Chiều cao h (m)', 0.2, 4, 0.1], ['E', 'Mô đun E (MPa)', 5000, 210000, 1000]].forEach(function (q) {
      ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (v) { st[q[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['dL', 'Giãn dài tự do ΔL = αΔTu·L'], ['N', 'Lực dọc khi bị cản'], ['k', 'Độ cong tự do κ = αΔTg/h'], ['f', 'Độ vồng giữa nhịp (dầm giản đơn)'], ['M', 'M do chênh lệch nhiệt'], ['R', 'Phản lực gối giữa']]);
    var K = MK.svg(ui, 600, 380, draw);
    function calc() {
      var al = st.al * 1e-6, E = st.E * 1000, A = st.b * st.h, I = st.b * Math.pow(st.h, 3) / 12, kap = al * st.dTg / st.h, L = st.L;
      var r = { A: A, I: I, kap: kap, dL: al * st.dTu * L * 1000, N: 0, f: kap * L * L / 8 * 1000, M: 0, R: 0, x: [], Mx: [] };
      if (st.sch === 'fix') { r.N = -E * A * al * st.dTu; r.M = E * I * kap; }
      if (st.sch === 'two') {
        var m = MK.fem.beam([L, L], { E: E, A: A, I: I, seg: 10, left: 'pin', right: 'roller' }), eik = E * I * kap;
        m.nodal = [{ node: 0, My: eik }, { node: 20, My: -eik }];
        var s = MK.fem.solve(m), sh = -s.at(0, 0).M, le = L / 10;
        for (var k = 0; k < 20; k++) s.diag(k, 2).forEach(function (p) { r.x.push((k * le + p.x) / (2 * L)); r.Mx.push(p.M + sh); });
        r.M = s.at(9, le).M + sh; r.R = s.R[10][1]; r.Rend = s.R[0][1];
      }
      st.res = r;
    }
    function draw() {
      calc();
      var C = K.C(); K.clear(); var r = st.res, x0 = 40, w = 380, yb = 70, i;
      K.line(x0, yb, x0 + w, yb, { stroke: C.text, 'stroke-width': 6 });
      var sup = function (x, kind) { if (kind === 'wall') K.line(x, yb - 20, x, yb + 20, { stroke: C.text, 'stroke-width': 7 }); else K.poly([[x, yb + 3], [x - 12, yb + 24], [x + 12, yb + 24]], { fill: 'none', stroke: C.text, 'stroke-width': 2 }); };
      if (st.sch === 'fix') { sup(x0, 'wall'); sup(x0 + w, 'wall'); } else if (st.sch === 'ss') { sup(x0, 'tri'); sup(x0 + w, 'tri'); K.circle(x0 + w, yb + 29, 5, { fill: C.bg, stroke: C.text }); } else { sup(x0, 'tri'); sup(x0 + w / 2, 'tri'); sup(x0 + w, 'tri'); K.circle(x0 + w, yb + 29, 5, { fill: C.bg, stroke: C.text }); }
      for (i = 0; i < 5; i++) { var cc = st.dTu >= 0 ? C.red : C.blue; K.arrow(x0 + 40 + i * 75, yb - 18, x0 + 40 + i * 75 + (st.dTu >= 0 ? 30 : -30) + (st.dTu >= 0 ? 0 : 30), yb - 18, cc, 2); }
      K.text(x0, yb - 36, 'ΔTu = ' + MK.f(st.dTu, 0) + ' °C đều toàn mặt cắt', { fill: C.red, 'font-size': 18 });
      var sx = 500, sw = 44, sh2 = 90, sy = 30;
      K.poly([[sx, sy], [sx + sw, sy], [sx + sw, sy + sh2], [sx, sy + sh2]], { fill: C.concrete, stroke: C.text });
      var tm = Math.max(Math.abs(st.dTg), 1), tx = sx + sw + 4 + 32 * (st.dTg > 0 ? 1 : 0.0) , half = 32;
      K.poly([[sx - 6, sy], [sx - 6 - half * (st.dTg >= 0 ? 1 : 0.15), sy], [sx - 6, sy + sh2]], { fill: C.fillRed, stroke: C.red });
      K.text(sx - 6, sy + sh2 + 22, 'ΔTg = ' + MK.f(st.dTg, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.red });
      var by = 255, hf = 70;
      if (st.sch === 'ss') {
        K.text(x0, by - hf - 20, 'Dạng biến dạng tự do (phóng đại), M = 0', { 'font-size': 18, fill: C.muted });
        var pts = [], fv = r.kap * st.L * st.L / 8, mx = Math.max(Math.abs(fv), 1e-12);
        for (i = 0; i <= 30; i++) { var t = i / 30; pts.push([x0 + w * t, by - hf * 0.8 * (fv / mx) * 4 * t * (1 - t)]); }
        K.poly(pts, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 }); K.line(x0, by, x0 + w, by, { stroke: C.muted, 'stroke-dasharray': '5 4' });
      } else {
        K.text(x0, by - hf - 20, 'Biểu đồ M do chênh lệch nhiệt (vẽ về thớ căng)', { 'font-size': 18, fill: C.muted });
        K.line(x0, by, x0 + w, by, { stroke: C.muted });
        if (st.sch === 'fix') { var mm = Math.abs(r.M) < 1e-9 ? 0 : (r.M > 0 ? 1 : -1); K.poly([[x0, by], [x0, by + hf * mm * 0.8], [x0 + w, by + hf * mm * 0.8], [x0 + w, by]], { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2 }); }
        else { var mx2 = Math.max.apply(null, r.Mx.map(Math.abs).concat([1e-9])), p2 = [[x0, by]]; r.x.forEach(function (x, j) { p2.push([x0 + w * x, by + hf * 0.8 * r.Mx[j] / mx2]); }); p2.push([x0 + w, by]); K.poly(p2, { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2 }); }
      }
      K.text(x0, 352, 'Quy ước: ΔTg > 0 khi thớ trên nóng hơn; M > 0 căng thớ dưới', { 'font-size': 18, fill: C.muted });
      out('dL', MK.f(r.dL, 2) + ' mm'); out('N', st.sch === 'fix' ? MK.f(r.N, 0) + ' kN' : '0 (tự do dọc)');
      out('k', MK.f(r.kap * 1000, 4) + ' ×10⁻³ /m'); out('f', st.sch === 'ss' ? MK.f(r.f, 2) + ' mm (lên)' : '—');
      out('M', st.sch === 'ss' ? '0 (tĩnh định)' : MK.f(r.M, 1) + ' kN·m'); out('R', st.sch === 'two' ? MK.f(r.R, 1) + ' kN' : '—');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
