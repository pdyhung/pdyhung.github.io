/* ch13_thoi_gian_tv.js — Lớp á sét của Đồ án 2: cv = k·Eoed/γw, Tv = cv·t/Hdr², độ cố kết U (PK.consU); Drained hay Undrained (A) trong thời gian thi công */
(function () {
  'use strict';
  GeoWidget.register('ch13_thoi_gian_tv', function (ui, el) {
    var D = window.DA2W, l = D.layers[3], st = { k: +(l.k * 1e4).toFixed(2), E: l.E, nu: l.nu, h: l.h, f: '2', t: 14 }, u = {}, g = ui.group('Lớp á sét và thời gian');
    [['k', 'k (×10⁻⁴ m/ngày)', 0.01, 10000, 0.1], ['E', "E′ (kN/m²)", 1000, 200000, 1000], ['nu', "ν′", 0.1, 0.45, 0.01], ['h', 'Bề dày lớp h (m)', 1, 40, 0.5], ['t', 'Thời gian t (ngày)', 0.5, 400, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    ui.select({ label: 'Mặt thoát nước', value: '2', options: [['2', 'Hai mặt (trên và dưới là cát)'], ['1', 'Một mặt (tính an toàn)']], onChange: function (v) { st.f = v; draw(); } });
    var out = ui.readout([['eo', 'Eoed'], ['cv', 'cv'], ['hd', 'Hdr'], ['tv', 'Tv tại thời điểm t'], ['U', 'Độ cố kết U'], ['t1', 'Thời gian để Tv = 0,05 · Tv = 1'], ['kl', 'Kết luận'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 420, draw);
    function draw() {
      var C = K.C(); K.clear();
      u.k = D.num(st.k, 0.01, 10000, 8.64); u.E = D.num(st.E, 1000, 200000, 20000); u.nu = D.num(st.nu, 0.1, 0.45, 0.3); u.h = D.num(st.h, 1, 40, 10); u.t = D.num(st.t, 0.5, 400, 14); u.f = st.f === '1' ? 1 : 2;
      var cv = D.cv(u.k * 1e-4, u.E, u.nu), Hd = u.f === 2 ? u.h / 2 : u.h, Tv = cv * u.t / (Hd * Hd), U = PK.consU(Tv), tA = 0.05 * Hd * Hd / cv, tB = Hd * Hd / cv;
      var tmax = Math.max(1.15 * tB, 1.3 * u.t), x0 = 70, y0 = 40, w = 490, h = 290, i, X = function (t) { return x0 + w * t / tmax; }, Y = function (v) { return y0 + h * (1 - v); };
      K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 });
      for (i = 0; i <= 4; i++) { K.line(x0, Y(i / 4), x0 + w, Y(i / 4), { stroke: C.border }); K.text(x0 - 8, Y(i / 4) + 6, String(i * 25), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(X(tmax * i / 4), y0 + h + 24, MK.f(tmax * i / 4, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); }
      K.text(x0 - 8, y0 - 14, 'U (%)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 + w, y0 + h + 48, 't (ngày)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      [[1, C.orange], [2, C.blue]].forEach(function (a) {
        var Hh = a[0] === 2 ? u.h / 2 : u.h, P = []; for (i = 0; i <= 80; i++) { var t = tmax * i / 80; P.push([X(t), Y(PK.consU(cv * t / (Hh * Hh)))]); }
        K.poly(P, { open: true, fill: 'none', stroke: a[1], 'stroke-width': a[0] === u.f ? 4 : 2, 'stroke-dasharray': a[0] === u.f ? '' : '6 5' });
      });
      K.line(x0, Y(0.5), x0 + w, Y(0.5), { stroke: C.muted, 'stroke-dasharray': '3 5' });
      K.line(X(u.t), y0, X(u.t), y0 + h, { stroke: C.muted, 'stroke-dasharray': '6 5' }); K.circle(X(u.t), Y(U), 7, { fill: C.red });
      K.text(x0 + w - 4, y0 + h - 46, 'hai mặt thoát nước', { 'text-anchor': 'end', 'font-size': 18, fill: C.blue }); K.text(x0 + w - 4, y0 + h - 20, 'một mặt thoát nước', { 'text-anchor': 'end', 'font-size': 18, fill: C.orange });
      out('eo', MK.f(D.eoed(u.E, u.nu), 0) + ' kN/m²'); out('cv', MK.f(cv, 3) + ' m²/ngày'); out('hd', MK.f(Hd, 1) + ' m'); out('tv', MK.f(Tv, 3)); out('U', MK.f(U * 100, 0) + ' %');
      out('t1', MK.f(tA, 1) + ' ngày · ' + MK.f(tB, 1) + ' ngày (' + MK.f(tB / 7, 1) + ' tuần)');
      out('kl', Tv < 0.05 ? 'Undrained (A)' : (Tv >= 1 ? 'Drained' : 'trung gian: chạy cả hai và so sánh'));
      out('used', 'k = ' + MK.f(u.k, 2) + '×10⁻⁴; E′ = ' + MK.f(u.E, 0) + '; ν′ = ' + MK.f(u.nu, 2) + '; h = ' + MK.f(u.h, 1) + ' m; t = ' + MK.f(u.t, 1) + ' ngày');
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
