/* Sơ đồ ba pha: Vs = 1, Vv = e, mức nước theo Sr; cát mịn lớp 3 Đồ án 1 (Gs = 2,66; e = 0,747; Sr = 0,766) */
GeoAnim.register('ch08_ba_pha', {
  bbox: [-2.6, 8.4, 13.4, -4.0],
  build: function (S, K) {
    var Gs = 2.66, gsat = 19.5, e = (10 * Gs - gsat) / (gsat - 10), gu = 18.5, Sr = (gu * (1 + e) / 10 - Gs) / e, V = 1 + e, k = 6.4 / V, gw = 10;
    var x1 = 1, x2 = 3.6, ytop = 7.2, ys = ytop - e * k, ywl = S.value(Sr * e * k);
    var yA = function () { return ys + ywl.s.v; };
    var solid = S.polygon([[x1, ys], [x2, ys], [x2, 0.8], [x1, 0.8]], { color: K.orange, fill: K.orange, fillOpacity: 0.35 });
    var water = S.polygon(function () { return [[x1, yA()], [x2, yA()], [x2, ys], [x1, ys]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.35 });
    var air = S.polygon(function () { return [[x1, ytop], [x2, ytop], [x2, yA()], [x1, yA()]]; }, { color: K.grey, fill: K.grey, fillOpacity: 0.12, dash: 6 });
    var tS = S.text([x2 + 0.2, (ys + 0.8) / 2], 'hạt $V_s = 1$', { color: K.orange, anchor: 'left' });
    var tV = S.text([x2 + 0.2, (ytop + ys) / 2 + 0.8], 'rỗng $V_v = e = ' + S.fmt(e, 3) + '$', { color: K.teal, anchor: 'left' });
    var tW = S.text([x2 + 0.2, ys + 0.5], 'nước, $S_r = ' + S.fmt(Sr, 2) + '$', { color: K.blue, anchor: 'left' });
    var brace = S.segment([x1 - 0.4, ytop], [x1 - 0.4, 0.8], { color: K.grey, width: 2 }), tVol = S.text([x1 - 0.55, 4.0], '$V = 1 + e$', { color: K.grey, anchor: 'right' });
    var Ws = Gs * gw, Ww = Sr * e * gw, wb = 9.0, ww = 2.0;
    var hs = Gs / (Gs + e) * 6.4, hw = Sr * e / (Gs + e) * 6.4;
    var wsB = S.polygon([[wb, 0.8], [wb + ww, 0.8], [wb + ww, 0.8 + hs], [wb, 0.8 + hs]], { color: K.orange, fill: K.orange, fillOpacity: 0.35 });
    var wwB = S.polygon([[wb, 0.8 + hs], [wb + ww, 0.8 + hs], [wb + ww, 0.8 + hs + hw], [wb, 0.8 + hs + hw]], { color: K.blue, fill: K.blue, fillOpacity: 0.35 });
    var tWs = S.text([wb + ww + 0.2, 0.8 + hs / 2], '$W_s = ' + S.fmt(Ws, 1) + '$', { color: K.orange, anchor: 'left' });
    var tWw = S.text([wb + ww + 0.2, 0.8 + hs + hw / 2 + 0.2], '$W_w = ' + S.fmt(Ww, 1) + '$', { color: K.blue, anchor: 'left' });
    var tWt = S.text([wb + ww / 2, 7.7], 'trọng lượng (kN)', { color: K.muted });
    var gd = Ws / V, g = (Ws + Ww) / V, gs = (Ws + e * gw) / V;
    var f1 = S.tex([-2.4, -0.8], '\\gamma_d = \\dfrac{G_s\\gamma_w}{1+e} = ' + S.fmt(gd, 2) + '\\ \\mathrm{kN/m^3}', { color: K.orange, size: 0.9, anchor: 'left' });
    var f2 = S.tex([-2.4, -2.1], '\\gamma = \\dfrac{G_s+S_re}{1+e}\\gamma_w = ' + S.fmt(g, 1) + '\\ \\mathrm{kN/m^3}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var fs = S.tex([-2.4, -3.4], '\\gamma_{sat} = \\dfrac{G_s+e}{1+e}\\gamma_w = ' + S.fmt(gs, 1) + '\\ \\mathrm{kN/m^3}', { color: K.blue, size: 0.9, anchor: 'left' });
    S.step('Đất gồm <b>hạt</b> và <b>lỗ rỗng</b>. Để tính cho gọn, lấy thể tích hạt bằng 1 m³.', [S.create(solid), S.write(tS, { delay: 0.5 })]);
    S.step('Hệ số rỗng $e$ là thể tích lỗ rỗng khi thể tích hạt bằng 1. Ở lớp cát này $e = ' + S.fmt(e, 3) + '$.', [S.create(air), S.create(water), S.write(tV, { delay: 0.5 }), S.create(brace), S.write(tVol, { delay: 0.3 })]);
    S.step('Nước chiếm một phần lỗ rỗng: độ bão hòa $S_r = ' + S.fmt(Sr, 2) + '$. Phần còn lại là khí.', [S.write(tW)]);
    S.step('Cân từng pha: hạt nặng $G_s\\gamma_w$, nước nặng $S_r e\\gamma_w$, khí coi như không nặng.', [S.fadeIn(tWt), S.create(wsB, { delay: 0.2 }), S.create(wwB, { delay: 0.6 }), S.write(tWs, { delay: 0.8 }), S.write(tWw, { delay: 1.1 })]);
    S.step('Chia trọng lượng hạt cho tổng thể tích: dung trọng khô $\\gamma_d = ' + S.fmt(gd, 2) + '$ kN/m³.', [S.write(f1)]);
    S.step('Cộng cả nước: $\\gamma = ' + S.fmt(g, 1) + '$ kN/m³. Đây là <b>$\\gamma_{unsat}$</b> của lớp trên mực nước.', [S.write(f2), S.indicate(wwB)]);
    S.step('Dưới mực nước, nước lấp đầy mọi lỗ rỗng ($S_r = 1$): khí biến mất và $\\gamma_{sat} = ' + S.fmt(gs, 1) + '$ kN/m³.', [S.set(ywl, { v: e * k }, { dur: 2 }), S.write(fs, { delay: 1 })], { wait: 1 });
  }
});
