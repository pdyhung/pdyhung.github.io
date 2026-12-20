/* ch10_co_ket_giai_doan.js — Giai đoạn Consolidation: độ cố kết U theo thời gian của lớp sét (PK.consU), gợi ý kiểu tính theo Tv */
(function () {
  'use strict';
  GeoWidget.register('ch10_co_ket_giai_doan', function (ui, el) {
    var st = { k: 0.864, Eo: 60577, H: 18, two: '1', du: 100, t: 30 }, g = ui.group('Lớp sét và giai đoạn');
    [['k', 'Hệ số thấm k (×10⁻⁴ m/ngày)', 0.01, 1000, 0.01], ['Eo', 'E_oed (kN/m²)', 500, 200000, 100], ['H', 'Bề dày lớp sét H (m)', 0.5, 40, 0.5], ['du', 'Áp lực nước dư ban đầu u0 (kN/m²)', 1, 500, 5], ['t', 'Time interval của giai đoạn (ngày)', 0.1, 3650, 1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { if (isFinite(v)) st[a[0]] = Math.min(a[3], Math.max(a[2], v)); draw(); } }, g);
    });
    ui.select({ label: 'Thoát nước', value: st.two, options: [['2', 'Hai mặt (trên và dưới)'], ['1', 'Một mặt (chỉ mặt trên)']], onChange: function (v) { st.two = v; draw(); } });
    var out = ui.readout([['cv', 'c_v = k·E_oed/γw'], ['hd', 'Chiều dài thoát nước H_dr'], ['tv', 'Tv = c_v·t / H_dr²'], ['U', 'Độ cố kết trung bình U'], ['ur', 'u dư trung bình còn lại'], ['t90', 'Thời gian để U = 90 %'], ['kt', 'Kiểu tính gợi ý']]);
    var K = MK.svg(ui, 600, 420, draw);
    function draw() {
      var C = K.C(); K.clear(); var cv = st.k * 1e-4 * st.Eo / PK.GW, Hd = st.two === '2' ? st.H / 2 : st.H, Tv = cv * st.t / (Hd * Hd), t90 = 0.848 * Hd * Hd / cv, i;
      var tm = Math.max(1.4 * t90, 1.15 * st.t), x0 = 80, y0 = 50, w = 490, h = 290;
      function X(t) { return x0 + w * t / tm; } function Y(U) { return y0 + h - h * U; }
      K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      K.text(x0, y0 - 14, 'U (%)', { 'font-size': 18, fill: C.muted }); K.text(x0 + w, y0 + h + 40, 't (ngày)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      for (i = 0; i <= 4; i++) { K.text(x0 - 8, Y(i / 4) + 6, MK.f(25 * i, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(X(tm * i / 4), y0 + h + 24, MK.f(tm * i / 4, tm < 20 ? 1 : 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); if (i) K.line(x0, Y(i / 4), x0 + w, Y(i / 4), { stroke: C.border }); }
      var P = []; for (i = 0; i <= 120; i++) { var t = tm * i / 120; P.push([X(t), Y(PK.consU(cv * t / (Hd * Hd)))]); }
      K.poly(P, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.line(X(t90), Y(0.9), X(t90), y0 + h, { stroke: C.green, 'stroke-dasharray': '6 5' }); K.line(x0, Y(0.9), X(t90), Y(0.9), { stroke: C.green, 'stroke-dasharray': '6 5' });
      K.text(X(t90) - 6, Y(0.9) + 24, 't90', { fill: C.green, 'font-size': 18, 'text-anchor': 'end' });
      var U = PK.consU(Tv);
      K.line(X(st.t), Y(U), X(st.t), y0 + h, { stroke: C.orange, 'stroke-dasharray': '3 4' }); K.circle(X(st.t), Y(U), 8, { fill: C.orange });
      K.text(Math.min(X(st.t) + 12, x0 + w - 10), Y(U) + (U > 0.5 ? 30 : -14), 'U = ' + MK.f(100 * U, 1) + ' %', { fill: C.orange, 'font-size': 18, 'text-anchor': X(st.t) > x0 + w - 130 ? 'end' : 'start' });
      out('cv', MK.f(cv, 3) + ' m²/ngày'); out('hd', MK.f(Hd, 2) + ' m'); out('tv', MK.f(Tv, 3)); out('U', MK.f(100 * U, 1) + ' %'); out('ur', MK.f((1 - U) * st.du, 1) + ' kN/m²'); out('t90', MK.f(t90, 1) + ' ngày');
      out('kt', Tv < 0.05 ? 'Plastic, Undrained (A) đủ dùng' : (Tv > 1 ? 'Gần như hết cố kết: Drained' : 'Consolidation với time interval'));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
