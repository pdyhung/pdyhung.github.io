/* ch03_vat_lieu.js — Đặc trưng vật liệu nhập vào MIDAS: E, ν, α, γ và ảnh hưởng của E tới độ võng dầm */
(function () {
  'use strict';
  GeoWidget.register('ch03_vat_lieu', function (ui, el) {
    var st = { kind: 'bt', fc: 30, rho: 2400, Es: 200000, gam: 25, al: 10, nu: 0.2, b: 0.3, h: 0.5, L: 10, q: 10, dT: 25 };
    var inp = {};
    var preset = { bt: { gam: 25, al: 10, nu: 0.2 }, ec2: { gam: 25, al: 10, nu: 0.2 }, thep: { gam: 78.5, al: 12, nu: 0.3, Es: 200000 }, user: {} };
    ui.select({ label: 'Loại vật liệu', value: st.kind, options: [['bt', 'Bê tông, E theo AASHTO / 22TCN 272'], ['ec2', 'Bê tông, E theo Eurocode 2'], ['thep', 'Thép kết cấu'], ['user', 'Tự nhập E (User)']],
      onChange: function (v) { st.kind = v; var p = preset[v]; for (var k in p) { st[k] = p[k]; inp[k].value = p[k]; } draw(); } });
    function add(label, key, min, max, step, g) {
      inp[key] = ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, g);
    }
    var g1 = ui.group('Vật liệu');
    add("f'c bê tông (MPa)", 'fc', 10, 100, 1, g1);
    add('Khối lượng thể tích ρ (kg/m³)', 'rho', 1500, 2600, 10, g1);
    add('E nhập tay / thép (MPa)', 'Es', 1000, 300000, 1000, g1);
    add('Trọng lượng riêng γ (kN/m³)', 'gam', 1, 100, 0.5, g1);
    add('Hệ số giãn nở α (×10⁻⁶ /°C)', 'al', 0, 30, 0.5, g1);
    add('Hệ số Poisson ν', 'nu', 0, 0.5, 0.01, g1);
    var g2 = ui.group('Dầm giản đơn để thử');
    add('b (m)', 'b', 0.1, 3, 0.05, g2);
    add('h (m)', 'h', 0.1, 3, 0.05, g2);
    add('Nhịp L (m)', 'L', 2, 60, 0.5, g2);
    add('Tải q (kN/m)', 'q', 0, 300, 1, g2);
    add('Chênh nhiệt ΔT (°C)', 'dT', 0, 60, 1, g2);
    var out = ui.readout([['E', 'E (MPa)'], ['Ek', 'E nhập MIDAS (kN/m²)'], ['EA', 'EA (kN)'], ['EI', 'EI (kN·m²)'], ['f', 'Độ võng giữa nhịp'], ['lf', 'Độ võng L/f'], ['dL', 'Giãn dài ΔL = αΔT·L'], ['n', 'n = 200000/E']]);
    var K = MK.svg(ui, 600, 230, draw);
    function modulus() {
      if (st.kind === 'bt') return 0.043 * Math.pow(st.rho, 1.5) * Math.sqrt(st.fc);
      if (st.kind === 'ec2') return 22000 * Math.pow((st.fc + 8) / 10, 0.3);
      return st.Es;
    }
    function solveBeam(E) {
      var A = st.b * st.h, I = st.b * Math.pow(st.h, 3) / 12;
      var m = MK.fem.beam([st.L], { seg: 10, E: E * 1000, A: A, I: I, left: 'pin', right: 'roller' });
      m.elems.forEach(function (e) { e.loads.push({ t: 'dist', dir: 'gz', w1: -st.q }); });
      var s = MK.fem.solve(m);
      return { f: -s.d[5][1] * 1000, A: A, I: I, d: s.d };
    }
    function draw() {
      var C = K.C(); K.clear();
      var E = modulus(), r = solveBeam(E);
      st.res = { E: E, f: r.f, EA: E * 1000 * r.A, EI: E * 1000 * r.I, dL: st.al * 1e-6 * st.dT * st.L * 1000 };
      out('E', MK.f(E, 0)); out('Ek', MK.f(E * 1000, 0));
      out('EA', MK.f(st.res.EA, 0)); out('EI', MK.f(st.res.EI, 0));
      out('f', MK.f(r.f, 2) + ' mm'); out('lf', r.f > 0 ? 'L/' + MK.f(st.L * 1000 / r.f, 0) : '—');
      out('dL', MK.f(st.res.dL, 2) + ' mm'); out('n', MK.f(200000 / E, 2));
      var x0 = 50, w = 500, y = 90, amp = 60;
      var mx = 0, i; for (i = 0; i < r.d.length; i++) mx = Math.max(mx, Math.abs(r.d[i][1]));
      K.line(x0, y, x0 + w, y, { stroke: C.muted, 'stroke-dasharray': '6 5', 'stroke-width': 2 });
      var pts = [];
      for (i = 0; i < r.d.length; i++) pts.push([x0 + w * i / 10, y - (mx > 0 ? r.d[i][1] / mx * amp : 0)]);
      K.poly(pts, { open: true, fill: 'none', stroke: st.kind === 'thep' ? C.steel : C.blue, 'stroke-width': 7, 'stroke-linejoin': 'round' });
      K.poly([[x0, y + 6], [x0 - 14, y + 30], [x0 + 14, y + 30]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      K.poly([[x0 + w, y + 6], [x0 + w - 14, y + 30], [x0 + w + 14, y + 30]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      K.text(x0 + w / 2, Math.max(20, y - amp - 36), 'Dạng võng (phóng đại)', { 'text-anchor': 'middle', fill: C.muted, 'font-size': 18 });
      K.text(x0 + w / 2, y + 90, 'f = ' + MK.f(r.f, 2) + ' mm', { 'text-anchor': 'middle', fill: C.red, 'font-size': 24 });
      K.text(x0 + w / 2, y + 122, 'E = ' + MK.f(E, 0) + ' MPa,  EI = ' + MK.f(st.res.EI, 0) + ' kN·m²', { 'text-anchor': 'middle', fill: C.text, 'font-size': 20 });
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
