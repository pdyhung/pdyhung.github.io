/* ch15_nen_dap.js — Nền đắp trên sét yếu: lún và áp lực nước dư theo thời gian (CH15.Ustaged, PK.consU), có bấc thấm (Barron–Hansbo) */
(function () {
  'use strict';
  GeoWidget.register('ch15_nen_dap', function (ui, el) {
    var st = { h: 3, g: 18, H: 8, Eo: 1500, k: 2, two: '1', s: 0, tc: 60, t: 180 }, g = ui.group('Nền đắp và lớp sét yếu');
    CH15.inputs(ui, st, g, [['h', 'Chiều cao đắp h (m)', 0.5, 10, 0.5], ['g', 'γ đất đắp (kN/m³)', 14, 24, 0.5], ['H', 'Bề dày sét H (m)', 2, 30, 1], ['Eo', 'E_oed của sét (kN/m²)', 300, 20000, 100], ['k', 'Hệ số thấm k (×10⁻⁴ m/ngày)', 0.01, 100, 0.1], ['tc', 'Thời gian đắp (ngày, 0 = đắp tức thì)', 0, 400, 10], ['s', 'Bước bấc thấm s (m, 0 = không có)', 0, 3, 0.1], ['t', 'Thời điểm xem t (ngày)', 1, 3000, 10]], draw);
    ui.select({ label: 'Thoát nước', value: st.two, options: [['1', 'Hai mặt (có lớp cát trên và dưới)'], ['0', 'Một mặt (đáy là nền không thấm)']], onChange: function (v) { st.two = v; draw(); } });
    var out = ui.readout([['ds', 'Tải do đắp Δσ = γ·h'], ['sf', 'Lún cuối cùng s∞'], ['cv', 'c_v = k·E_oed/γw'], ['U', 'Độ cố kết U(t)'], ['s', 'Lún tại t'], ['u', 'u dư trung bình tại t'], ['t90', 'Ngày để đạt U = 90 %'], ['ck', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 440, draw);
    function opt() { return { H: st.H, k: st.k * 1e-4, Eoed: st.Eo, two: st.two === '1', s: st.s, tc: st.tc }; }
    function calc(t) { var o = opt(), U = CH15.Ustaged(t, o), ds = st.g * st.h, sf = ds * st.H / st.Eo, L = CH15.load(t, st.tc); return { U: U, s: U * sf, u: ds * (L - U), L: L, ds: ds, sf: sf }; }
    function draw() {
      var C = K.C(); K.clear(); var o = opt(), cv = CH15.cv(o.k, st.Eo), Hd = o.two ? st.H / 2 : st.H, i, t90 = 0, tm, r = calc(st.t), r1 = calc(1e9);
      for (i = 1; i < 6000 && !t90; i++) if (CH15.Ustaged(i * 2, o) >= 0.9) t90 = i * 2;
      tm = Math.max(st.t * 1.2, t90 * 1.4 || 100, st.tc * 1.5); var x0 = 80, w = 490;
      function X(t) { return x0 + w * t / tm; }
      [[40, 'Lún s (mm), chiều dương hướng xuống', function (t) { return calc(t).s * 1000; }, r1.sf * 1000, C.blue, function (v) { return MK.f(v, 0); }], [250, 'Áp lực nước dư u (kN/m²)', function (t) { return calc(t).u; }, Math.max(r.ds, 1), C.red, function (v) { return MK.f(v, 0); }]].forEach(function (p) {
        var y0 = p[0], h = 130, mx = p[3] * 1.05, P = [], pt;
        K.text(x0, y0 - 12, p[1], { 'font-size': 18 });
        K.line(x0, y0, x0 + w, y0, { stroke: C.border }); K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
        var xuong = p[0] === 40; K.text(x0 - 8, y0 + 6, xuong ? '0' : p[5](mx), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 - 8, y0 + h + 6, xuong ? p[5](mx) : '0', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
        for (i = 0; i <= 120; i++) { var t = tm * i / 120; P.push([X(t), p[0] === 40 ? y0 + h * p[2](t) / mx : y0 + h - h * p[2](t) / mx]); }
        K.poly(P, { open: true, fill: 'none', stroke: p[4], 'stroke-width': 3 });
        pt = p[0] === 40 ? y0 + h * p[2](st.t) / mx : y0 + h - h * p[2](st.t) / mx; K.line(X(st.t), y0, X(st.t), y0 + h, { stroke: C.orange, 'stroke-dasharray': '4 4' }); K.circle(X(st.t), pt, 7, { fill: C.orange });
      });
      K.text(x0 + w, 40 + 130 + 28, 't (ngày)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });      [0, 0.5, 1].forEach(function (a) { K.text(x0 + w * a, 250 + 130 + 28, MK.f(tm * a, 0) + (a === 1 ? ' ngày' : ''), { 'text-anchor': a === 0 ? 'start' : (a === 1 ? 'end' : 'middle'), 'font-size': 18, fill: C.muted }); });
      K.text(x0, 40 + 130 + 28, 'tải đắp: ' + (st.tc > 0 ? 'tăng đều trong ' + MK.f(st.tc, 0) + ' ngày' : 'đặt tức thì'), { 'font-size': 18, fill: C.muted });
      out('ds', MK.f(r.ds, 1) + ' kN/m²'); out('sf', MK.f(r.sf * 1000, 0) + ' mm'); out('cv', MK.f(cv, 4) + ' m²/ngày'); out('U', MK.f(100 * r.U, 1) + ' %'); out('s', MK.f(r.s * 1000, 0) + ' mm'); out('u', MK.f(Math.max(0, r.u), 1) + ' kN/m²');
      out('t90', t90 ? MK.f(t90, 0) + ' ngày' : '> 12 000 ngày'); out('ck', CH15.clampMsg(st) + ' · H_dr = ' + MK.f(Hd, 1) + ' m');
    }
    draw(); el.__debug = function () { return { st: st, r: calc(st.t) }; };
  });
})();
