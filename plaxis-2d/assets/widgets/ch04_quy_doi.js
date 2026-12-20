/* ch04_quy_doi.js — Quy đổi tường cọc khoan nhồi, cọc cát tuyến và cừ thép về 1 m dài: EA, EI, d tương đương, w */
(function () {
  'use strict';
  GeoWidget.register('ch04_quy_doi', function (ui, el) {
    var st = { type: 'piles', t: 0.8, D: 1.0, s: 1.2, A: 242.5, I: 38600, E: 32500, gs: 19.2 };
    var C0 = {}, box = {};
    ui.select({ label: 'Loại tường', value: st.type, options: [['wall', 'Tường vây liền (barrette)'], ['piles', 'Cọc khoan nhồi (cách khoảng / cát tuyến)'], ['sheet', 'Cừ thép (Larsen)']], onChange: function (v) { st.type = v; if (v === 'sheet') st.E = 210000; else if (st.E > 100000) st.E = 32500; Ein.value = st.E; vis(); draw(); } });
    var g = ui.group('Số liệu');
    function num(key, label, min, max, step) { var n = ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, g); box[key] = n.parentNode; return n; }
    num('t', 'Bề dày tường t (m)', 0.2, 2, 0.05); num('D', 'Đường kính cọc D (m)', 0.3, 3, 0.05); num('s', 'Khoảng cách tim cọc s (m)', 0.3, 6, 0.05);
    num('A', 'Diện tích A của cừ (cm²/m)', 20, 600, 0.5); num('I', 'Mô men quán tính I của cừ (cm⁴/m)', 500, 200000, 100);
    var Ein = num('E', 'E vật liệu (MPa)', 5000, 260000, 500); num('gs', 'γ đất trung bình (kN/m³)', 10, 22, 0.1);
    function vis() { ['t'].forEach(function (k) { box[k].style.display = st.type === 'wall' ? '' : 'none'; }); ['D', 's'].forEach(function (k) { box[k].style.display = st.type === 'piles' ? '' : 'none'; }); ['A', 'I'].forEach(function (k) { box[k].style.display = st.type === 'sheet' ? '' : 'none'; }); }
    vis();
    var out = ui.readout([['EA', 'EA (1 m dài)'], ['EI', 'EI (1 m dài)'], ['d', 'd tương đương'], ['am', 'Bề dày vật liệu trung bình'], ['w', 'w = (γvl − γđ)·bề dày TB'], ['gc', 'Ghi chú']]);
    var K = MK.svg(ui, 600, 400, draw);
    function calc() {
      var E = st.E * 1000, s = Math.max(st.s, st.D), note = '', EA, EI, Am, gv = 25;
      if (st.type === 'wall') { EA = E * st.t; EI = E * Math.pow(st.t, 3) / 12; Am = st.t; }
      else if (st.type === 'piles') { EA = E * Math.PI * st.D * st.D / 4 / s; EI = E * Math.PI * Math.pow(st.D, 4) / 64 / s; Am = Math.PI * st.D * st.D / 4 / s; if (st.s < st.D) note = 'Cần s ≥ D, đang dùng s = D'; }
      else { EA = E * st.A * 1e-4; EI = E * st.I * 1e-8; Am = st.A * 1e-4; gv = 78.5; }
      return { EA: EA, EI: EI, d: Math.sqrt(12 * EI / EA), Am: Am, w: (gv - st.gs) * Am, gv: gv, s: s, note: note };
    }
    function draw() {
      var C = K.C(), c = calc(), i, x0 = 30, Lw = 3.6;
      var th = st.type === 'wall' ? st.t : st.type === 'piles' ? st.D : 0.17, mx = Math.max(th, c.d), sc = Math.min(150, 100 / mx), yc = 85, yq = 268;
      K.clear();
      K.text(x0, 24, 'Mặt bằng thật (nhìn từ trên xuống)', { 'font-size': 20, fill: C.muted });
      if (st.type === 'wall') K.poly([[x0, yc - st.t * sc / 2], [x0 + Lw * sc, yc - st.t * sc / 2], [x0 + Lw * sc, yc + st.t * sc / 2], [x0, yc + st.t * sc / 2]], { fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      else if (st.type === 'piles') {
        for (i = 0; x0 + (c.s * (i + 0.5)) * sc < x0 + Lw * sc + c.s * sc * 0.5; i++) { var cx = x0 + c.s * (i + 0.5) * sc; if (cx - st.D * sc / 2 > x0 + Lw * sc) break; K.circle(cx, yc, st.D * sc / 2, { fill: C.concrete, stroke: C.text, 'stroke-width': 2 }); }
        K.dim(x0 + c.s * 0.5 * sc, x0 + c.s * 1.5 * sc, yc + th * sc / 2 + 26, 's = ' + MK.f(c.s, 2) + ' m', C.blue);
      } else {
        var P = [], b = 0.4, hh = 0.17, k, q = [[0, 0], [0.07, 1], [0.2, 1], [0.27, 0], [0.4, 0]];
        for (k = 0; k * b < Lw; k++) q.forEach(function (p) { P.push([x0 + (k * b + p[0]) * sc, yc - hh * sc / 2 + p[1] * hh * sc]); });
        K.poly(P, { open: true, fill: 'none', stroke: C.steel, 'stroke-width': 4 });
        K.text(x0 + Lw * sc / 2, yc + 44, 'dạng cừ SP-IV (minh họa)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      }
      K.text(x0, 205, 'Tấm tương đương trong PLAXIS (cùng tỷ lệ)', { 'font-size': 20, fill: C.muted });
      K.poly([[x0, yq - c.d * sc / 2], [x0 + Lw * sc, yq - c.d * sc / 2], [x0 + Lw * sc, yq + c.d * sc / 2], [x0, yq + c.d * sc / 2]], { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
      K.text(x0 + Lw * sc + 8, yq + 6, 'd = ' + MK.f(c.d, 3) + ' m', { 'font-size': 18, fill: C.blue });
      var eq = st.type === 'wall' ? 'EA = E·t,  EI = E·t³/12' : st.type === 'piles' ? 'EA = E·πD²/(4s),  EI = E·πD⁴/(64s)' : 'EA = E·A,  EI = E·I  (A, I tính cho 1 m)';
      K.text(x0, 345, eq, { 'font-size': 20, fill: C.text }); K.text(x0, 376, 'd = √(12·EI/EA) chỉ là "bề dày giả" để PLAXIS dùng.', { 'font-size': 18, fill: C.muted });
      out('EA', MK.f(c.EA, 0) + ' kN/m'); out('EI', MK.f(c.EI, 0) + ' kNm²/m'); out('d', MK.f(c.d, 3) + ' m'); out('am', MK.f(c.Am, 4) + ' m');
      out('w', MK.f(c.w, 2) + ' kN/m/m'); out('gc', c.note || '—');
    }
    draw(); el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
