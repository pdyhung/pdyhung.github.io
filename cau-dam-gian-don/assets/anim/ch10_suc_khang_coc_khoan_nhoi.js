/* Hoạt hình ch10 b3: sức kháng cọc khoan nhồi D1,0 m — đoạn bỏ qua ma sát, sét (alpha), cát (beta), mũi */
GeoAnim.register('ch10_suc_khang_coc_khoan_nhoi', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = 1.0, P = Math.PI * D, Ap = Math.PI * D * D / 4;
    var Lc = 12, Ls = 8, Su = 80, N60 = 30;        // kPa
    var skipTop = 1.5, skipTip = 0;                // mũi trong cát: không bỏ qua đoạn sát mũi
    var alpha = 0.55;
    var QsC = alpha * Su * P * (Lc - skipTop);
    var z = Lc + Ls / 2, sv = (18 * z - 9.81 * z) / 1000;   // MPa, gamma = 18 kN/m3, có nước ngầm
    var beta = Math.min(1.2, Math.max(0.25, 1.5 - 0.245 * Math.sqrt(z)));
    var qsS = Math.min(beta * sv, 0.19) * 1000;
    var QsS = qsS * P * Ls;
    var qp = Math.min(0.057 * N60, 4.3) * 1000, Qp = qp * Ap;
    var QR = 0.65 * QsC + 0.55 * QsS + 0.5 * Qp;
    function r0(x) { return Math.round(x); }
    var ys = 0.26, y0 = 3.4, yc = y0 - Lc * ys, yt = yc - Ls * ys;
    var clay = S.polygon([[-8, y0], [8, y0], [8, yc], [-8, yc]], { color: K.muted, fill: K.muted, fillOpacity: 0.26, width: 0 });
    var sand = S.polygon([[-8, yc], [8, yc], [8, -4.8], [-8, -4.8]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 0 });
    var ground = S.segment([-8, y0], [8, y0], { color: K.white, width: 2 });
    var tC = S.text([-3.7, 1.3], 'Sét, S_u = 80 kPa (12 m)'.replace('S_u', '$S_u$'), { color: K.muted, anchor: 'left', size: 0.85 });
    var tS = S.text([-3.7, -2.2], 'Cát, N = 30 (8 m)', { color: K.yellow, anchor: 'left', size: 0.85 });
    var pile = S.polygon([[-5.5, y0 + 0.8], [-4.5, y0 + 0.8], [-4.5, yt], [-5.5, yt]], { color: K.white, fill: K.white, fillOpacity: 0.25, width: 2.5 });
    var load = S.arrow([-5, 4.95], [-5, y0 + 0.9], { color: K.red, width: 4 });
    var skipBand = S.polygon([[-5.5, y0], [-4.5, y0], [-4.5, y0 - skipTop * ys], [-5.5, y0 - skipTop * ys]], { color: K.red, fill: K.red, fillOpacity: 0.45, width: 0 });
    var tSkip = S.text([-3.7, y0 - 0.2], 'bỏ qua 1,5 m đầu', { color: K.red, anchor: 'left', size: 0.8 });
    var skC = [], skS = [], i, yy;
    for (i = 0; i < 3; i++) {
      yy = y0 - skipTop * ys - 0.9 - i * 1.0;
      skC.push(S.arrow([-6.1, yy - 0.6], [-6.1, yy], { color: K.green, width: 3 }));
      skC.push(S.arrow([-3.9, yy - 0.6], [-3.9, yy], { color: K.green, width: 3 }));
    }
    for (i = 0; i < 2; i++) {
      yy = yc - 0.2 - i * 0.9;
      skS.push(S.arrow([-6.1, yy - 0.6], [-6.1, yy], { color: K.teal, width: 3 }));
      skS.push(S.arrow([-3.9, yy - 0.6], [-3.9, yy], { color: K.teal, width: 3 }));
    }
    var tip = S.arrow([-5, yt - 0.9], [-5, yt - 0.05], { color: K.orange, width: 4 });
    var x0 = 0.4;
    var e1 = S.tex([x0, 3.0], 'Q_{s,\\text{sét}}=' + r0(QsC) + '\\ \\text{kN}', { color: K.green, anchor: 'left', size: 0.95 });
    var e2 = S.tex([x0, 1.9], 'Q_{s,\\text{cát}}=' + r0(QsS) + '\\ \\text{kN}', { color: K.teal, anchor: 'left', size: 0.95 });
    var e3 = S.tex([x0, 0.8], 'Q_p=' + r0(Qp) + '\\ \\text{kN}', { color: K.orange, anchor: 'left', size: 0.95 });
    var f1 = S.tex([x0, -0.7], '0{,}65\\cdot' + r0(QsC) + '=' + r0(0.65 * QsC), { color: K.green, anchor: 'left', size: 0.85 });
    var f2 = S.tex([x0, -1.4], '0{,}55\\cdot' + r0(QsS) + '=' + r0(0.55 * QsS), { color: K.teal, anchor: 'left', size: 0.85 });
    var f3 = S.tex([x0, -2.1], '0{,}50\\cdot' + r0(Qp) + '=' + r0(0.5 * Qp), { color: K.orange, anchor: 'left', size: 0.85 });
    var ln = S.segment([x0, -2.6], [x0 + 4.5, -2.6], { color: K.white, width: 2 });
    var tot = S.tex([x0, -3.4], 'Q_R\\approx' + r0(QR) + '\\ \\text{kN}', { color: K.yellow, anchor: 'left', size: 1.2 });
    S.step('Cọc khoan nhồi $D=1{,}0$ m: đất được lấy đi trước, bê tông đổ vào sau, nên đất quanh thân bị nới lỏng và công thức khác cọc đóng.', [S.fadeIn([clay, sand, ground, tC, tS]), S.create(pile, { delay: 0.5 }), S.create(load, { delay: 1 })]);
    S.step('Đầu cọc 1,5 m bị <b>bỏ qua ma sát</b> vì đất ở đó bị nới lỏng và co ngót theo mùa.', [S.fadeIn(skipBand), S.fadeIn(tSkip, { delay: 0.4 })]);
    S.step('Trong sét: $q_s=\\alpha S_u$ với $\\alpha=0{,}55$, $S_u=80$ kPa, nên $q_s=' + r0(alpha * Su) + '$ kPa trên đoạn $' + (Lc - skipTop) + '$ m còn lại.', [S.lag(skC.map(function (m) { return S.create(m); }), 0.2), S.write(e1, { delay: 1 })]);
    S.step('Trong cát: $q_s=\\beta\\sigma\'_v$ với $\\beta=1{,}5-0{,}245\\sqrt z=' + S.fmt(beta, 2) + '$, $\\sigma\'_v=' + S.fmt(sv, 3) + '$ MPa, nên $q_s=' + r0(qsS) + '$ kPa.', [S.lag(skS.map(function (m) { return S.create(m); }), 0.2), S.write(e2, { delay: 0.8 })]);
    S.step('Mũi trong cát: $q_p=0{,}057N_{60}=' + S.fmt(qp / 1000, 2) + '$ MPa (không vượt 4,3 MPa), $Q_p=q_pA_p$ với $A_p=' + S.fmt(Ap, 3) + '$ m².', [S.create(tip), S.write(e3, { delay: 0.8 })]);
    S.step('Nhân hệ số sức kháng: $0{,}65$ (thân trong sét), $0{,}55$ (thân trong cát), $0{,}50$ (mũi trong cát).', [S.write(f1), S.write(f2, { delay: 0.5 }), S.write(f3, { delay: 1 })], { wait: 1.5 });
    S.step('Tổng: $Q_R=\\varphi_{qs}Q_s+\\varphi_{qp}Q_p\\approx' + r0(QR) + '$ kN. Đem so với tải đầu cọc để quyết định chiều dài cọc.', [S.create(ln), S.write(tot, { delay: 0.5 }), S.indicate(tot, { delay: 1.5 })]);
  }
});
