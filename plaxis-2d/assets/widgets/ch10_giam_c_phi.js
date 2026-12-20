/* ch10_giam_c_phi.js — Giảm c–φ trên mái dốc: c/ΣMsf, tanφ/ΣMsf; Bishop tìm F cùng ý nghĩa với ΣMsf (PK.bishopMin) */
(function () {
  'use strict';
  GeoWidget.register('ch10_giam_c_phi', function (ui, el) {
    var st = { H: 6, b: 45, c: 8, phi: 20, g: 16.5, m: 1.1 }, D = Math.PI / 180, g = ui.group('Mái dốc đồng nhất'), cF = { key: '', v: null };
    [['H', 'Chiều cao mái H (m)', 2, 15, 0.5], ['b', 'Góc dốc β (độ)', 15, 75, 1], ['c', 'Lực dính c′ (kN/m²)', 0, 60, 0.5], ['phi', 'Góc ma sát φ′ (độ)', 0, 40, 1], ['g', 'Trọng lượng riêng γ (kN/m³)', 14, 22, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { if (isFinite(v)) st[a[0]] = Math.min(a[3], Math.max(a[2], v)); draw(); } }, g);
    });
    var g2 = ui.group('Thử giảm cường độ'); ui.number({ label: 'ΣMsf thử (1–3)', value: st.m, min: 1, max: 3, step: 0.05, onChange: function (v) { if (isFinite(v)) st.m = Math.min(3, Math.max(1, v)); draw(); } }, g2);
    var out = ui.readout([['cr', 'c′ sau giảm = c′/ΣMsf'], ['pr', 'φ′ sau giảm = atan(tanφ′/ΣMsf)'], ['Fr', 'F của đất đã giảm (Bishop)'], ['F', 'F của đất thật = ΣMsf lúc trượt'], ['kq', 'Kết luận']]);
    function mk(m) { return { H: st.H, beta: st.b, c: st.c / m, phi: Math.atan(Math.tan(st.phi * D) / m) / D, g: st.g, ru: 0 }; }
    function full() { var key = [st.H, st.b, st.c, st.phi, st.g].join('|'); if (cF.key !== key) cF = { key: key, v: PK.bishopMin(mk(1)) }; return cF.v; }
    var K = MK.svg(ui, 600, 520, draw);
    function draw() {
      var C = K.C(); K.clear(); var H = st.H, Lm = H / Math.tan(st.b * D), F0 = full(), o = mk(st.m), R0 = PK.bishopMin(o), i;
      var xa = -1.5 * H, xb = Lm + 1.5 * H, s = Math.min(560 / (xb - xa), 250 / (1.9 * H)), X0 = 20 - xa * s, Y0 = 60 + H * s * 1.12;
      function X(x) { return X0 + x * s; } function Y(y) { return Y0 - y * s; }
      var bot = -0.7 * H;
      K.poly([[X(xa), Y(0)], [X(0), Y(0)], [X(Lm), Y(H)], [X(xb), Y(H)], [X(xb), Y(bot)], [X(xa), Y(bot)]], { fill: PK.col(C, 1), stroke: C.text, 'stroke-width': 2 });
      if (R0 && R0.F) {
        var P = [], N = 160; for (i = 0; i <= N; i++) { var x = R0.xc - R0.R + 2 * R0.R * i / N, yy = R0.yc - Math.sqrt(Math.max(0, R0.R * R0.R - (x - R0.xc) * (x - R0.xc))), ys = x <= 0 ? 0 : (x >= Lm ? H : x * H / Lm); if (yy < ys && x > xa && x < xb) P.push([X(x), Y(yy)]); }
        if (P.length > 1) K.poly(P, { open: true, fill: 'none', stroke: C.red, 'stroke-width': 4 });
      }
      K.text(X(xa) + 4, Y(0) - 10, 'H = ' + MK.f(H, 1) + ' m, β = ' + MK.f(st.b, 0) + '°', { 'font-size': 18 });
      K.text(X(xb) - 4, Y(bot) - 12, 'γ = ' + MK.f(st.g, 1) + ' kN/m³', { 'font-size': 18, 'text-anchor': 'end' });
      var cx0 = 90, cy0 = 360, cw = 470, ch = 110, fm = F0 && F0.F ? F0.F : 1.5, mx = Math.max(3, 1.15 * fm);
      function Xm(m) { return cx0 + cw * (m - 1) / (mx - 1); } function Yf(f) { return cy0 + ch - ch * Math.min(f, 1.6 * fm) / (1.6 * fm); }
      K.line(cx0, cy0 + ch, cx0 + cw, cy0 + ch, { 'stroke-width': 2 }); K.line(cx0, cy0, cx0, cy0 + ch, { 'stroke-width': 2 });
      K.text(cx0, cy0 - 12, 'F của đất đã giảm', { 'font-size': 18, fill: C.muted }); K.text(cx0 + cw, cy0 + ch + 40, 'ΣMsf', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      for (i = 1; i <= 3; i++) K.text(Xm(1 + (mx - 1) * (i - 1) / 2), cy0 + ch + 22, MK.f(1 + (mx - 1) * (i - 1) / 2, 1), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      K.text(cx0 - 8, Yf(F0 && F0.F ? F0.F : 1) + 6, F0 && F0.F ? MK.f(F0.F, 2) : '', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(cx0 - 8, Yf(1) + 6, '1', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      K.line(cx0, Yf(1), cx0 + cw, Yf(1), { stroke: C.red, 'stroke-dasharray': '6 5' }); K.text(cx0 + cw, Yf(1) - 6, 'F = 1', { fill: C.red, 'font-size': 18, 'text-anchor': 'end' });
      if (F0 && F0.F) {
        var Q = []; for (i = 0; i <= 60; i++) { var m = 1 + (mx - 1) * i / 60; Q.push([Xm(m), Yf(F0.F / m)]); }
        K.poly(Q, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
        K.circle(Xm(st.m), Yf(F0.F / st.m), 7, { fill: C.orange });
        K.circle(Xm(F0.F), Yf(1), 6, { fill: C.green });
      }
      out('cr', MK.f(o.c, 2) + ' kN/m² (đang dùng ΣMsf = ' + MK.f(st.m, 2) + ')'); out('pr', MK.f(o.phi, 2) + '°'); out('Fr', R0 && R0.F ? MK.f(R0.F, 3) : 'không có cung trượt'); out('F', F0 && F0.F ? MK.f(F0.F, 3) : '—');
      out('kq', !R0 || !R0.F ? '—' : (R0.F > 1.005 ? 'Còn ổn định (F > 1)' : (R0.F > 0.995 ? 'Đúng lúc trượt: F ≈ 1' : 'Đã trượt (F < 1)')));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
