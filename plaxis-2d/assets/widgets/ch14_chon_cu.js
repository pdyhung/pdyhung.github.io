/* ch14_chon_cu.js — Chọn cừ theo mô men lớn nhất: nhập W (cm³/m), fy, hệ số n, giới hạn chuyển vị → M từ bộ giải Winkler (EI đổi theo W, I = 17,0·W như SP-IV), σ = M / W, chuyển vị */
(function () {
  'use strict';
  GeoWidget.register('ch14_chon_cu', function (ui, el) {
    var D = window.DA3W, rI = D.cu.I / D.cu.W, st = { W: D.cu.W, fy: D.fy, n: D.ns, wl: 22.5 }, u = {}, g = ui.group('Tiết diện cừ và tiêu chí');
    [['W', 'W thử (cm³/m)', 500, 8000, 50], ['fy', 'Giới hạn chảy fy (MPa)', 150, 500, 5], ['n', 'Hệ số an toàn n', 1, 3, 0.1], ['wl', 'Giới hạn chuyển vị (mm)', 5, 100, 2.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['i', 'I = 17,0·W'], ['m', 'M lớn nhất (bao)'], ['sg', 'σ = M / W'], ['sa', 'σ cho phép = fy / n'], ['ur', 'σ / σ cho phép'], ['w', 'Chuyển vị lớn nhất'], ['kl', 'Kết luận'], ['wm', 'W nhỏ nhất đạt cả hai'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 420, draw);
    function run(W) { var e = D.env(D.run({ EI: D.Es * W * rI * 1e-8 })); return { M: e.M, w: e.w * 1000, ok: e.ok }; }
    var Ws = [500, 750, 1000, 1500, 2000, 2270, 3000, 4000, 5000, 6500, 8000], cache = Ws.map(run);
    function interp(W, key) { var i = 0; while (i < Ws.length - 2 && W > Ws[i + 1]) i++; var t = (W - Ws[i]) / (Ws[i + 1] - Ws[i]); return cache[i][key] * (1 - t) + cache[i + 1][key] * t; }
    function draw() {
      var C = K.C(); K.clear();
      u.W = D.num(st.W, 500, 8000, D.cu.W); u.fy = D.num(st.fy, 150, 500, D.fy); u.n = D.num(st.n, 1, 3, D.ns); u.wl = D.num(st.wl, 5, 100, 22.5);
      var r = run(u.W), sg = r.M / (u.W * 1e-6) / 1000, sa = u.fy / u.n, i, x0 = 70, w = 500, y0 = 40, h = 280;
      function X(W) { return x0 + w * (W - 500) / 7500; } function Y(v) { return y0 + h - h * Math.min(v, 2.5) / 2.5; }
      K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0 + h, x0 + w, y0 + h);
      K.line(x0, Y(1), x0 + w, Y(1), { stroke: C.red, 'stroke-dasharray': '6 4' }); K.text(x0 + w, Y(1) - 6, 'giới hạn = 1', { 'text-anchor': 'end', 'font-size': 18, fill: C.red });
      [0, 0.5, 1, 1.5, 2].forEach(function (v) { K.text(x0 - 8, Y(v) + 6, MK.f(v, 1), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); });
      [1000, 2270, 4000, 6000, 8000].forEach(function (W) { K.text(X(W), y0 + h + 24, MK.f(W, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); });
      var A = [], B = []; for (i = 0; i <= 60; i++) { var W = 500 + 7500 * i / 60, M = interp(W, 'M'); A.push([X(W), Y(M / (W * 1e-6) / 1000 / sa)]); B.push([X(W), Y(interp(W, 'w') / u.wl)]); }
      K.poly(A, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 }); K.poly(B, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3 });
      K.circle(X(u.W), Y(sg / sa), 6, { fill: C.blue }); K.circle(X(u.W), Y(r.w / u.wl), 6, { fill: C.orange });
      K.text(x0 + 6, y0 + h + 52, '— σ / σ cho phép', { 'font-size': 18, fill: C.blue }); K.text(x0 + 250, y0 + h + 52, '— w / giới hạn chuyển vị', { 'font-size': 18, fill: C.orange }); K.text(x0 + w, y0 + 14, 'trục ngang: W (cm³/m)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      var wm = null; for (i = 0; i <= 150; i++) { var W2 = 500 + 7500 * i / 150; if (interp(W2, 'M') / (W2 * 1e-6) / 1000 <= sa && interp(W2, 'w') <= u.wl) { wm = W2; break; } }
      out('i', MK.f(u.W * rI, 0) + ' cm⁴/m'); out('m', r.ok ? MK.f(r.M, 1) + ' kNm/m' : 'không hội tụ'); out('sg', MK.f(sg, 1) + ' MPa'); out('sa', MK.f(sa, 0) + ' MPa'); out('ur', MK.f(sg / sa, 2)); out('w', MK.f(r.w, 1) + ' mm');
      out('kl', sg <= sa && r.w <= u.wl ? 'đạt cả cường độ và chuyển vị' : (sg > sa ? 'không đạt cường độ' : 'đạt cường độ nhưng chuyển vị vượt giới hạn'));
      out('wm', wm === null ? 'không có trong 500–8 000' : '≈ ' + MK.f(Math.round(wm / 50) * 50, 0) + ' cm³/m'); out('used', 'W = ' + MK.f(u.W, 0) + ', fy = ' + MK.f(u.fy, 0) + ', n = ' + MK.f(u.n, 1) + ', w giới hạn = ' + MK.f(u.wl, 1) + ' mm');
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
