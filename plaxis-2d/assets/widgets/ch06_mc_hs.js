/* ch06_mc_hs.js — So sánh định tính MC và HS: mô đun cát tuyến q/ε₁ theo mức biến dạng (nén ba trục ảo trong sách, PK.txHS / PK.txMC). KHÔNG phải kết quả PLAXIS. */
(function () {
  'use strict';
  GeoWidget.register('ch06_mc_hs', function (ui, el) {
    var st = { E50: 30000, Eur: 90000, m: 0.5, c: 1, phi: 30, s3: 100, Emc: 30000, ea: 0.5 }, g = ui.group('Đất (p_ref = 100 kN/m²) và mô hình MC');
    [['E50', 'E50ref (kN/m²)', 1000, 300000, 1000], ['Eur', 'Eurref (kN/m²)', 1000, 900000, 3000], ['m', 'Số mũ m', 0, 1, 0.05], ['c', "c' (kN/m²)", 0, 100, 1], ['phi', "φ' (độ)", 10, 45, 1], ['s3', "σ₃' (kN/m²)", 5, 800, 5], ['Emc', 'E của MC (kN/m²)', 1000, 900000, 1000], ['ea', 'Xem tại ε₁ (%)', 0.01, 10, 0.05]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    var out = ui.readout([['e50', 'E50 tại σ₃′'], ['eur', 'E_ur tại σ₃′'], ['hs', 'Cát tuyến HS tại ε₁'], ['mc', 'Cát tuyến MC tại ε₁'], ['tl', 'MC / HS tại ε₁'], ['es', 'ε₁ để MC và HS bằng nhau'], ['ur', 'E_ur / E của MC']]);
    var K = MK.svg(ui, 600, 384, draw);
    function draw() {
      var C = K.C(); K.clear(); var hs = PK.txHS({ E50ref: st.E50, Eurref: st.Eur, m: st.m, pref: 100, Rf: 0.9, c: st.c, phi: st.phi }, st.s3), mc = PK.txMC({ E: st.Emc, nu: 0.3, c: st.c, phi: st.phi, psi: 0 }, st.s3), i;
      var lo = Math.log10(0.01), hi = Math.log10(10), x0 = 84, y0 = 40, w = 490, h = 240, X = function (p) { return x0 + (Math.log10(p) - lo) / (hi - lo) * w; };
      var hsS = function (p) { return hs.q(p / 100) / (p / 100); }, mcS = function (p) { return Math.min(st.Emc, mc.qf / (p / 100)); };
      var top = Math.max(hs.Eur, st.Emc, hsS(0.01)) * 1.1, Y = function (e) { return y0 + h - e / top * h; };
      K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      K.text(x0 - 8, y0 - 14, 'mô đun cát tuyến q/ε₁ (kN/m²)', { 'font-size': 18, fill: C.muted }); K.text(x0 + w, y0 + h + 46, 'ε₁ (%, thang log)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      [0.01, 0.1, 1, 10].forEach(function (p) { K.line(X(p), y0 + h, X(p), y0 + h + 6, { 'stroke-width': 1.5 }); K.text(X(p), y0 + h + 26, MK.f(p, p < 1 ? (p < 0.1 ? 2 : 1) : 0), { 'font-size': 16, fill: C.muted, 'text-anchor': 'middle' }); });
      var A = [], B = [], star = null, prev = null; for (i = 0; i <= 120; i++) { var p = Math.pow(10, lo + (hi - lo) * i / 120), a = hsS(p), b = mcS(p); A.push([X(p), Y(a)]); B.push([X(p), Y(b)]); var d = a - b; if (star === null && prev !== null && prev * d <= 0 && prev !== 0) { var pp = Math.pow(10, lo + (hi - lo) * (i - 1) / 120); star = Math.pow(10, Math.log10(pp) + (Math.log10(p) - Math.log10(pp)) * prev / (prev - d)); } prev = d; }
      K.line(x0, Y(hs.Eur), x0 + w, Y(hs.Eur), { stroke: C.green, 'stroke-width': 3, 'stroke-dasharray': '8 5' }); K.text(x0 + w - 4, Y(hs.Eur) - 8, 'HS dỡ tải: E_ur', { fill: C.green, 'font-size': 18, 'text-anchor': 'end' });
      K.poly(B, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3.5 }); K.poly(A, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3.5 });
      var pv = st.ea; K.line(X(pv), y0 + h, X(pv), y0, { stroke: C.muted, 'stroke-dasharray': '5 5' }); K.circle(X(pv), Y(hsS(pv)), 6, { fill: C.blue }); K.circle(X(pv), Y(mcS(pv)), 6, { fill: C.orange });
      if (star) { K.circle(X(star), Y(hsS(star)), 7, { fill: 'none', stroke: C.red, 'stroke-width': 3 }); K.text(X(star) + 10, Y(hsS(star)) - 12, 'bằng nhau', { fill: C.red, 'font-size': 16 }); }
      K.text(x0 + 6, 360, 'xanh dương: HS gia tải · cam: MC · xanh lá: HS dỡ tải', { 'font-size': 16, fill: C.muted }); K.text(x0 + 6, 378, 'nén ba trục ảo trong sách, không phải kết quả PLAXIS', { 'font-size': 15, fill: C.muted });
      out('e50', MK.f(hs.E50, 0) + ' kN/m²'); out('eur', MK.f(hs.Eur, 0) + ' kN/m²'); out('hs', MK.f(hsS(pv), 0) + ' kN/m²'); out('mc', MK.f(mcS(pv), 0) + ' kN/m²'); out('tl', MK.f(mcS(pv) / hsS(pv), 2));
      out('es', star ? MK.f(star, 2) + ' %' : 'không cắt nhau'); out('ur', MK.f(hs.Eur / st.Emc, 2));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
