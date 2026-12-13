/* Hoạt hình ch10 b2: sức kháng cọc đóng Q_R = φqp Qp + φqs Qs, cộng theo từng lớp đất */
GeoAnim.register('ch10_suc_khang_coc_dong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var a = 0.4, P = 4 * a, Ap = a * a;            // cọc vuông 0,4 m
    var Lc = 17, Ls = 5, N1 = 8, N2 = 30;
    var Su = 6 * N1, alpha = 0.9;                  // kPa
    var qsC = alpha * Su;                          // kPa
    var qsS = 0.0019 * N2 * 1000;                  // kPa (N1,60 = 30)
    var qp = Math.min(0.038 * N2 * (Ls / a), 0.4 * N2) * 1000;   // kPa
    var QsC = qsC * P * Lc, QsS = qsS * P * Ls, Qp = qp * Ap;
    var QR = 0.35 * QsC + 0.5 * QsS + 0.5 * Qp;
    function r0(x) { return Math.round(x); }
    var ys = 0.29, y0 = 3.6, yc = y0 - Lc * ys, yt = yc - Ls * ys;
    var clay = S.polygon([[-8, y0], [8, y0], [8, yc], [-8, yc]], { color: K.muted, fill: K.muted, fillOpacity: 0.26, width: 0 });
    var sand = S.polygon([[-8, yc], [8, yc], [8, -4.8], [-8, -4.8]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 0 });
    var ground = S.segment([-8, y0], [8, y0], { color: K.white, width: 2 });
    var tC = S.text([-3.9, 1.5], 'Sét mềm, N = 8 (17 m)', { color: K.muted, anchor: 'left', size: 0.85 });
    var tS = S.text([-3.9, -2.0], 'Cát chặt, N = 30 (5 m)', { color: K.yellow, anchor: 'left', size: 0.85 });
    var pile = S.polygon([[-5.25, y0 + 0.9], [-4.75, y0 + 0.9], [-4.75, yt], [-5.25, yt]], { color: K.white, fill: K.white, fillOpacity: 0.25, width: 2.5 });
    var load = S.arrow([-5, 4.95], [-5, y0 + 1.0], { color: K.red, width: 4 });
    var skC = [], skS = [], i;
    for (i = 0; i < 3; i++) {
      var yy = y0 - 1.0 - i * 1.5;
      skC.push(S.arrow([-5.65, yy - 0.7], [-5.65, yy], { color: K.green, width: 3 }));
      skC.push(S.arrow([-4.35, yy - 0.7], [-4.35, yy], { color: K.green, width: 3 }));
    }
    for (i = 0; i < 2; i++) {
      var y2 = yc - 0.25 - i * 0.6;
      skS.push(S.arrow([-5.65, y2 - 0.45], [-5.65, y2], { color: K.green, width: 3 }));
      skS.push(S.arrow([-4.35, y2 - 0.45], [-4.35, y2], { color: K.green, width: 3 }));
    }
    var tip = S.arrow([-5, yt - 0.9], [-5, yt - 0.05], { color: K.orange, width: 4 });
    var x0 = 0.3;
    var e1 = S.tex([x0, 3.0], 'Q_{s,\\text{sét}} = ' + r0(QsC) + '\\ \\text{kN}', { color: K.green, anchor: 'left', size: 0.95 });
    var e2 = S.tex([x0, 2.0], 'Q_{s,\\text{cát}} = ' + r0(QsS) + '\\ \\text{kN}', { color: K.green, anchor: 'left', size: 0.95 });
    var e3 = S.tex([x0, 1.0], 'Q_p = q_pA_p = ' + r0(Qp) + '\\ \\text{kN}', { color: K.orange, anchor: 'left', size: 0.95 });
    var f1 = S.tex([x0, -0.4], '0{,}35\\cdot' + r0(QsC) + '=' + r0(0.35 * QsC), { color: K.green, anchor: 'left', size: 0.85 });
    var f2 = S.tex([x0, -1.1], '0{,}50\\cdot' + r0(QsS) + '=' + r0(0.5 * QsS), { color: K.green, anchor: 'left', size: 0.85 });
    var f3 = S.tex([x0, -1.8], '0{,}50\\cdot' + r0(Qp) + '=' + r0(0.5 * Qp), { color: K.orange, anchor: 'left', size: 0.85 });
    var ln = S.segment([x0, -2.3], [x0 + 4.5, -2.3], { color: K.white, width: 2 });
    var tot = S.tex([x0, -3.1], 'Q_R \\approx ' + r0(QR) + '\\ \\text{kN}', { color: K.yellow, anchor: 'left', size: 1.2 });
    S.step('Cọc đóng vuông $0{,}4\\times0{,}4$ m đi qua <b>17 m sét mềm</b> ($N=8$) rồi cắm <b>5 m</b> vào cát chặt ($N=30$). Tải của cọc truyền xuống đất bằng hai đường.', [S.fadeIn([clay, sand, ground, tC, tS]), S.create(pile, { delay: 0.5 }), S.create(load, { delay: 1 })]);
    S.step('Đường thứ nhất: <b>ma sát thân</b>. Trong sét, $q_s=\\alpha S_u$ với $S_u\\approx6N=' + Su + '$ kPa, $\\alpha=0{,}9$ nên $q_s\\approx' + r0(qsC) + '$ kPa. Nhân chu vi $P=' + S.fmt(P, 1) + '$ m và chiều dài 17 m.', [S.lag(skC.map(function (m) { return S.create(m); }), 0.2), S.write(e1, { delay: 1.2 })]);
    S.step('Trong cát: $q_s=0{,}0019N_{1,60}=' + S.fmt(qsS / 1000, 3) + '$ MPa. Đoạn cọc trong cát chỉ dài 5 m nên đóng góp ma sát nhỏ hơn nhiều.', [S.lag(skS.map(function (m) { return S.create(m); }), 0.2), S.write(e2, { delay: 0.8 })]);
    S.step('Đường thứ hai: <b>sức kháng mũi</b>. $q_p=0{,}038N_{1,60}D_b/D$ bị chặn bởi $q_l=0{,}4N_{1,60}=' + S.fmt(0.4 * N2, 0) + '$ MPa, nên $Q_p=q_pA_p$.', [S.create(tip), S.write(e3, { delay: 0.8 })]);
    S.step('Nhân hệ số sức kháng: $\\varphi=0{,}35$ cho thân trong sét, $0{,}5$ cho thân trong cát và cho mũi. Mũi cọc vẫn đóng góp nhiều nhất.', [S.write(f1), S.write(f2, { delay: 0.5 }), S.write(f3, { delay: 1 })], { wait: 1.5 });
    S.step('Cộng lại: $Q_R=\\varphi_{qs}Q_s+\\varphi_{qp}Q_p\\approx' + r0(QR) + '$ kN. Đây là sức kháng tính toán, còn phải nhân hệ số nhóm và trừ trọng lượng cọc.', [S.create(ln), S.write(tot, { delay: 0.5 }), S.indicate(tot, { delay: 1.5 })]);
  }
});
