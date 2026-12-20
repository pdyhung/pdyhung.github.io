/* ch02_co_ket.js — Cố kết một chiều: đường đẳng thời u/u0 theo độ sâu (PK.consU, PK.consUz) */
(function () {
  'use strict';
  GeoWidget.register('ch02_co_ket', function (ui, el) {
    var st = { k: 8.64, Eo: 9630, H: 4.5, two: '2', t: 5, du: 50 };
    var g = ui.group('Lớp sét, thoát nước và thời gian');
    [['k', 'Hệ số thấm k (×10⁻⁴ m/ngày)', 0.01, 1000, 0.1], ['Eo', 'E_oed (kN/m²)', 500, 100000, 100], ['H', 'Bề dày lớp sét H (m)', 0.5, 30, 0.5], ['du', 'Tải thêm Δσ = u0 (kN/m²)', 1, 500, 5], ['t', 'Thời gian t (ngày)', 0, 3650, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { if (isFinite(v)) st[a[0]] = Math.min(a[3], Math.max(a[2], v)); draw(); } }, g);
    });
    ui.select({ label: 'Thoát nước', value: st.two, options: [['2', 'Hai mặt (trên và dưới)'], ['1', 'Một mặt (trên)']], onChange: function (v) { st.two = v; draw(); } });
    var out = ui.readout([['cv', 'c_v = k·E_oed/γw'], ['hd', 'Chiều dài thoát nước H_dr'], ['tv', 'Tv = c_v·t / H_dr²'], ['U', 'Độ cố kết trung bình U'], ['um', 'u ở giữa lớp'], ['t90', 'Thời gian để U = 90 %']]);
    var K = MK.svg(ui, 600, 430, draw);
    function uz(Z, Tv) { return PK.consUz(Z, Tv); }
    function draw() {
      var C = K.C(); K.clear(); var cv = st.k * 1e-4 * st.Eo / PK.GW, dbl = st.two === '2', Hd = dbl ? st.H / 2 : st.H, Tv = cv * st.t / (Hd * Hd), x0 = 230, w = 330, y0 = 60, h = 290, i;
      K.el('rect', { x: 30, y: y0, width: 110, height: h, fill: PK.col(C, 1), stroke: C.border });
      K.text(85, y0 + h / 2 + 6, 'Sét ' + MK.f(st.H, 1) + ' m', { 'text-anchor': 'middle', 'font-size': 18 });
      K.arrow(85, y0 - 4, 85, y0 - 34, C.blue, 3); K.text(85, y0 - 40, 'nước thoát', { 'text-anchor': 'middle', 'font-size': 18, fill: C.blue });
      if (dbl) { K.arrow(85, y0 + h + 4, 85, y0 + h + 30, C.blue, 3); K.text(85, y0 + h + 52, 'nước thoát', { 'text-anchor': 'middle', 'font-size': 18, fill: C.blue }); }
      K.line(x0, y0, x0 + w, y0, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      K.text(x0, y0 - 12, '0', { 'font-size': 18, fill: C.muted }); K.text(x0 + w, y0 - 12, 'u/u0 = 1', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      function prof(T) { var P = []; for (i = 0; i <= 100; i++) { var f = i / 100, Z = dbl ? 2 * f : f, ZZ = dbl && Z > 1 ? 2 - Z : Z; P.push([x0 + w * uz(ZZ, T), y0 + h * f]); } return P; }
      [0.05, 0.2, 0.5].forEach(function (T) { K.poly(prof(T), { open: true, fill: 'none', stroke: C.muted, 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }); });
      K.text(x0, y0 + h + 28, 'nét đứt: Tv = 0,05; 0,2; 0,5', { 'font-size': 18, fill: C.muted });
      K.poly(prof(Tv), { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 4 });
      var mid = dbl ? 1 : 0.5, um = uz(mid, Tv);
      K.circle(x0 + w * um, y0 + h * 0.5, 7, { fill: C.orange });
      var U = PK.consU(Tv), t90 = 0.848 * Hd * Hd / cv;
      out('cv', MK.f(cv, 3) + ' m²/ngày'); out('hd', MK.f(Hd, 2) + ' m'); out('tv', MK.f(Tv, 3)); out('U', MK.f(U * 100, 1) + ' %'); out('um', MK.f(um * st.du, 1) + ' kN/m²'); out('t90', MK.f(t90, 2) + ' ngày');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
