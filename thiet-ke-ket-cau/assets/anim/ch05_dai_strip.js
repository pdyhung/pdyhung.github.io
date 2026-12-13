/* Hoạt hình ch05 bài 1: dải strip 1 m, biểu đồ moment, lấy moment tại mép dầm, tính thép */
GeoAnim.register('ch05_dai_strip', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function asr(M, b, h, a, Rb, Rs) {
      var h0 = (h - a) / 1000, am = M / (Rb * 1000 * b * h0 * h0), z = 0.5 * (1 + Math.sqrt(1 - 2 * am));
      var xi = 1 - Math.sqrt(1 - 2 * am), xiR = 0.8 / (1 + Rs / 200000 / 0.0035);
      return { h0: h0, am: am, z: z, xi: xi, aR: xiR * (1 - 0.5 * xiR), As: M / (Rs * 1000 * z * h0) * 1e4 / b };
    }

    var DL = 2.5 + 1.3, LL = 2, q = 1.1 * DL + 1.2 * LL, L = 4, e = 0.1;
    var Mg = q * L * L / 12, Mn = q * L * L / 24, Me = Mg - q * L * e / 2 + q * e * e / 2;
    var red = 100 * (Mg - Me) / Mg, d = asr(Me, 1, 100, 25, 11.5, 260);
    var As10 = Math.PI * 100 / 4 * 1000 / 150 / 100;
    var y0 = -2.0, A = 0.18, X = 3.2, R = 3.5;
    function M(u) { return q * L * L / 12 * (-1 + 6 * u - 6 * u * u); }
    function crv(n) { var p = [], i; for (i = 0; i <= n; i++) { var u = i / n; p.push([-X + 2 * X * u, y0 - M(u) * A]); } return p; }
    // mặt bằng
    var panel = S.polygon([[-X, 0.9], [X, 0.9], [X, 4.5], [-X, 4.5]], { color: K.muted, fill: K.blue, fillOpacity: 0.12, width: 6 });
    var pTxt = S.text([0, 4.1], 'Ô sàn có dầm bao quanh', { color: K.text, size: 0.8 });
    var dimL = S.arrow([-X, 0.55], [X, 0.55], { color: K.muted, width: 2 });
    var dimL2 = S.arrow([X, 0.55], [-X, 0.55], { color: K.muted, width: 2 });
    var dimLt = S.tex([0, 0.2], 'L = 4\\ \\text{m}', { color: K.text, size: 0.85 });
    var strip = S.polygon([[-X, 1.9], [X, 1.9], [X, 3.5], [-X, 3.5]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.25, width: 2.5 });
    var cl = S.segment([-X, 2.7], [X, 2.7], { color: K.yellow, dash: 8, width: 2 });
    var dimB = S.arrow([3.6, 2.7], [3.6, 3.5], { color: K.yellow, width: 2 }), dimB2 = S.arrow([3.6, 2.7], [3.6, 1.9], { color: K.yellow, width: 2 });
    var bTxt = S.tex([3.95, 2.7], '500 + 500 = 1\\ \\text{m}', { color: K.yellow, size: 0.8, anchor: 'left' });
    // sơ đồ dầm
    var base = S.segment([-X, y0], [X, y0], { color: K.muted, width: 3 });
    var bm1 = S.polygon([[-X - 0.16, y0 - 0.5], [-X + 0.16, y0 - 0.5], [-X + 0.16, y0], [-X - 0.16, y0]], { color: K.muted, fill: K.muted, fillOpacity: 0.4, width: 2 });
    var bm2 = S.polygon([[X - 0.16, y0 - 0.5], [X + 0.16, y0 - 0.5], [X + 0.16, y0], [X - 0.16, y0]], { color: K.muted, fill: K.muted, fillOpacity: 0.4, width: 2 });
    var loads = [], i;
    for (i = 0; i < 9; i++) loads.push(S.arrow([-2.8 + i * 0.7, y0 + 1.0], [-2.8 + i * 0.7, y0 + 0.12], { color: K.red, width: 2.5 }));
    var loadTop = S.segment([-2.8, y0 + 1.0], [2.8, y0 + 1.0], { color: K.red, width: 2.5 });
    var qT = S.tex([R, y0 + 1.0], 'q = 1{,}1\\,DL + 1{,}2\\,LL', { color: K.red, size: 0.8, anchor: 'left' });
    var qT2 = S.tex([R, y0 + 0.3], '= ' + S.fmt(q, 2) + '\\ \\text{kN/m}', { color: K.red, size: 0.9, anchor: 'left' });
    // biểu đồ moment
    var mp = S.polygon([[-X, y0]].concat(crv(40), [[X, y0]]), { color: K.purple, fill: K.purple, fillOpacity: 0.25, width: 3 });
    var lg = S.tex([-5.5, y0 + Mg * A + 0.1], 'M_g = ' + S.fmt(Mg, 2), { color: K.purple, size: 0.9 });
    var ln = S.tex([0, y0 - Mn * A - 0.4], 'M_n = ' + S.fmt(Mn, 2), { color: K.purple, size: 0.9 });
    var sgn1 = S.text([-5.5, y0 + Mg * A - 0.65], 'M âm: kéo thớ trên', { color: K.muted, size: 0.7 });
    var sgn2 = S.text([5.2, y0 - Mn * A], 'M dương: kéo thớ dưới', { color: K.muted, size: 0.7 });
    var eq1 = S.tex([R, -0.6], 'M_g = \\dfrac{qL^2}{12}', { color: K.purple, size: 0.85, anchor: 'left' });
    var eq2 = S.tex([R, -3.3], 'M_n = \\dfrac{qL^2}{24}', { color: K.purple, size: 0.85, anchor: 'left' });
    // mép dầm
    var xe = -X + 0.16, ye = y0 - M(0.1 / L) * A;
    var edgeLn = S.segment([xe, y0 - 0.5], [xe, ye], { color: K.yellow, dash: 6, width: 2 });
    var edgePt = S.point([xe, ye], { color: K.yellow, r: 6 });
    var axisPt = S.point([-X, y0 + Mg * A], { color: K.red, r: 6 });
    var edgeTx = S.text([xe + 0.5, y0 - 0.85], 'mép dầm', { color: K.yellow, size: 0.7 });
    var eq3 = S.tex([R, -1.5], 'M_e = M_g - \\dfrac{qLe}{2} + \\dfrac{qe^2}{2}', { color: K.yellow, size: 0.75, anchor: 'left' });
    var eq3b = S.tex([R, -2.35], '= ' + S.fmt(Me, 2) + '\\ \\ (-' + S.fmt(red, 1) + '\\%)', { color: K.yellow, size: 0.85, anchor: 'left' });
    // tính thép
    var t1 = S.tex([R, 0.0], '\\alpha_m = \\dfrac{M_e}{R_b b h_0^2} = ' + S.fmt(d.am, 3), { color: K.blue, size: 0.78, anchor: 'left' });
    var t2 = S.tex([R, -1.0], '\\zeta = ' + S.fmt(d.z, 3), { color: K.green, size: 0.85, anchor: 'left' });
    var t3 = S.tex([R, -2.0], 'A_s = \\dfrac{M_e}{R_s \\zeta h_0} = ' + S.fmt(d.As, 2) + '\\ \\text{cm}^2/\\text{m}', { color: K.yellow, size: 0.7, anchor: 'left' });
    var t4 = S.tex([R, -3.1], '\\phi 10 @150:\\ ' + S.fmt(As10, 2) + ' \\ge A_s', { color: K.orange, size: 0.78, anchor: 'left' });

    S.step('Một <b>ô sàn</b> nhà phố, có dầm bao quanh, nhịp $L = 4$ m. Làm sao tính thép cho cả một mặt phẳng rộng như vậy?',
      [S.create(panel, { dur: 1.2 }), S.fadeIn(pTxt, { delay: 0.8 }), S.create([dimL, dimL2], { delay: 1 }), S.write(dimLt, { delay: 1.2 })]);
    S.step('Ta chỉ cần một <b>dải strip</b> qua giữa ô, rộng 500 mm mỗi bên trục, tổng cộng $b = 1$ m. Moment tính trên mỗi mét bề rộng.',
      [S.create(strip, { dur: 1.2 }), S.create(cl, { delay: 0.8 }), S.create([dimB, dimB2], { delay: 1.2 }), S.write(bTxt, { delay: 1.4 })]);
    S.step('Tách dải ra: coi như một dầm ngàm hai đầu vào dầm biên, chịu tải $q = 1{,}1\\,DL + 1{,}2\\,LL = ' + S.fmt(q, 2) + '$ kN/m (tổ hợp ULS1).',
      [S.set([panel, pTxt, dimL, dimL2, dimLt], { opacity: 0.25 }), S.create([base, bm1, bm2], { delay: 0.3 }),
       S.lag(S.create(loads, { dur: 0.5 }), 0.08, 0.8), S.create(loadTop, { delay: 0.8 }), S.write(qT, { delay: 1.5 }), S.write(qT2, { delay: 1.9 })]);
    S.step('Vẽ <b>biểu đồ moment</b>: tại gối $M_g = qL^2/12 = ' + S.fmt(Mg, 2) + '$ (thớ trên kéo, cần thép lớp trên); giữa nhịp $M_n = qL^2/24 = ' + S.fmt(Mn, 2) + '$ (thớ dưới kéo).',
      [S.fadeOut([loads, loadTop, qT, qT2], { dur: 0.5 }), S.create(mp, { dur: 2, delay: 0.5 }), S.write(lg, { delay: 2 }), S.write(ln, { delay: 2.3 }),
       S.fadeIn([sgn1, sgn2], { delay: 2.5 }), S.write(eq1, { delay: 2.2 }), S.write(eq2, { delay: 2.6 })], { wait: 1 });
    S.step('Đỉnh moment nằm ở trục dầm, nhưng dầm rộng 200 mm nên mặt cắt nguy hiểm là <b>mép dầm</b>. Ở đó $M_e = ' + S.fmt(Me, 2) + '$, giảm $' + S.fmt(red, 1) + '$ %. Phần mềm cho đỉnh nhọn tại cột — đừng lấy số đó.',
      [S.fadeOut([eq1, eq2, sgn1, sgn2], { dur: 0.4 }), S.create(edgeLn, { delay: 0.3 }), S.create([edgePt, axisPt], { delay: 0.6 }), S.fadeIn(edgeTx, { delay: 0.8 }),
       S.retex(lg, 'M_{e} = ' + S.fmt(Me, 2), { delay: 1 }), S.set(lg, { color: K.yellow }, { delay: 1 }), S.write(eq3, { delay: 1.2 }), S.write(eq3b, { delay: 2 })], { wait: 1 });
    S.step('Tính thép trên dải $b = 1$ m, $h = 100$, $a = 25$ mm ($h_0 = 75$): $\\alpha_m = ' + S.fmt(d.am, 3) + ' < \\alpha_R = ' + S.fmt(d.aR, 3) + '$, $\\zeta = ' + S.fmt(d.z, 3) + '$, nên $A_s = ' + S.fmt(d.As, 2) + '$ cm²/m.',
      [S.fadeOut([eq3, eq3b], { dur: 0.4 }), S.write(t1, { delay: 0.4 }), S.write(t2, { delay: 1.2 }), S.write(t3, { delay: 2 })], { wait: 1 });
    S.step('Chọn $\\phi 10 @150$ có $A_{s,bt} = ' + S.fmt(As10, 2) + '$ cm²/m $\\ge A_s$: đạt. Thép tính theo mét bề rộng nên ghi luôn "φ… @ …".',
      [S.write(t4), S.indicate(t3, { delay: 0.5 })]);
    S.step('<b>Tóm lại:</b> vẽ strip rộng 1 m qua giữa ô, lấy $M$ tại <b>mép dầm</b> và giữa nhịp, rồi tính thép như một dầm $b = 1$ m.',
      [S.indicate(strip, { dur: 1.2 }), S.indicate(lg, { delay: 0.6 }), S.indicate(t4, { delay: 1.2 })], { wait: 1.5 });
  }
});
