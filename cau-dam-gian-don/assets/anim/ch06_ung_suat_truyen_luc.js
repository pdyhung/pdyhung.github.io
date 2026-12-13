/* Hoạt hình ch06 b1: ứng suất giai đoạn truyền lực — P/A, Pe/S, Mg/S cộng lại thành ứng suất hai thớ */
GeoAnim.register('ch06_ung_suat_truyen_luc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A = 564700, yb = 818, Hg = 1650, I = 1.930e11, St = I / (Hg - yb), Sb = I / yb;
    var P = 48 * 98.7 * 1277.347313971725;                 // N, lực cáp sau mất mát tức thời (Chương 5)
    var Mg = 13.84 * 32.4 * 32.4 / 8;                       // kN.m, mô men do trọng lượng dầm giữa nhịp
    var e = 643, e0 = yb - (175 + 750 * Math.pow(1 - 0.6 / 33, 2));   // e giữa nhịp; e0 ở tim gối (cáp nâng cao hơn trọng tâm)
    var pA = P / A, peT = P * e / St, peB = P * e / Sb, mT = Mg * 1e6 / St, mB = Mg * 1e6 / Sb;
    var topM = pA - peT + mT, botM = pA + peB - mB;         // giữa nhịp
    var topG = pA - P * e0 / St, botG = pA + P * e0 / Sb;   // sát gối (Mg = 0), cáp nâng
    var topT = pA - peT, botT = pA + peB;                   // sát gối nếu cáp chạy thẳng
    var limC = 0.6 * 36, limT = 0.63 * Math.sqrt(36);
    var f = function (x) { return S.fmt(x, 2); };
    var Y0 = -2.6, ky = 0.004, kx = 0.0016, cx = -7.0, yT = Y0 + Hg * ky, yB = Y0, k = 0.09;
    var yU = function (mm) { return Y0 + mm * ky; };
    var hw = [[0, 325], [250, 325], [400, 100], [1400, 100], [1550, 400], [1650, 400]], pts = [], i;
    for (i = 0; i < hw.length; i++) pts.push([cx + hw[i][1] * kx, yU(hw[i][0])]);
    for (i = hw.length - 1; i >= 0; i--) pts.push([cx - hw[i][1] * kx, yU(hw[i][0])]);
    var ax = [-4.3, -1.4, 1.5, 5.0];
    // --- hình dầm nhìn dọc ---
    var beam = S.polygon([[-6.5, -1], [6.5, -1], [6.5, 1], [-6.5, 1]], { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3 });
    var cab = []; for (i = 0; i <= 40; i++) { var xx = -6.5 + 13 * i / 40; cab.push([xx, -0.7 + 1.0 * Math.pow(xx / 6.5, 2)]); }
    var cable = S.path(cab, { color: K.orange, width: 4 });
    var aL = S.arrow([-7.8, 0.3], [-6.6, 0.3], { color: K.orange, width: 4 }), aR = S.arrow([7.8, 0.3], [6.6, 0.3], { color: K.orange, width: 4 });
    var tL = S.tex([-7.2, 0.95], 'P_i', { color: K.orange }), tR = S.tex([7.2, 0.95], 'P_i', { color: K.orange });
    var note = S.text([0, 1.9], 'Dầm đơn I33, $f\'_{ci} = 36$ MPa', { color: K.muted });
    var eqP = S.tex([0, -2.6], 'P_i = 48\\cdot 98{,}7\\cdot 1277{,}3 = ' + S.fmt(P / 1000, 1) + '\\ \\text{kN}', { color: K.orange, size: 1.1 });
    // --- mặt cắt và biểu đồ ---
    var sec = S.polygon(pts, { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2.5 });
    var cg = S.segment([cx - 0.9, yU(yb)], [cx + 0.9, yU(yb)], { color: K.grey, dash: 6, width: 1.5 });
    var cp = S.point([cx, yU(175)], { color: K.orange, r: 6 });
    var eDim = S.segment([cx + 0.6, yU(yb)], [cx + 0.6, yU(175)], { color: K.orange, width: 2.5 });
    var eLab = S.tex([cx + 1.0, yU(500)], 'e', { color: K.orange, anchor: 'left' });
    var gT = S.segment([-7.9, yT], [7.9, yT], { color: K.grey, dash: 5, width: 1 }), gB = S.segment([-7.9, yB], [7.9, yB], { color: K.grey, dash: 5, width: 1 });
    var axes = ax.map(function (a) { return S.segment([a, yT], [a, yB], { color: K.muted, width: 1.5 }); });
    function dia(a, t, b, col, op) { return S.polygon([[a, yT], [a + t * k, yT], [a + b * k, yB], [a, yB]], { color: col, fill: col, fillOpacity: op || 0.4, width: 2.5 }); }
    function lab(a, t, b, col) {
      return [S.tex([a + t * k, yT + 0.35], f(t), { color: col, size: 0.85 }), S.tex([a + b * k, yB - 0.35], f(b), { color: col, size: 0.85 })];
    }
    var ttl = [S.tex([ax[0], -4.3], '\\dfrac{P_i}{A}', { color: K.orange }), S.tex([ax[1], -4.3], '\\mp\\dfrac{P_i e}{S}', { color: K.orange }),
      S.tex([ax[2], -4.3], '\\pm\\dfrac{M_g}{S}', { color: K.purple }), S.tex([ax[3], -4.3], 'f', { color: K.yellow })];
    var d1 = dia(ax[0], pA, pA, K.orange), l1 = lab(ax[0], pA, pA, K.orange);
    var d2 = dia(ax[1], -peT, peB, K.orange), l2 = lab(ax[1], -peT, peB, K.orange);
    var d3 = dia(ax[2], mT, -mB, K.purple), l3 = lab(ax[2], mT, -mB, K.purple);
    var d4 = dia(ax[3], topM, botM, K.yellow, 0.45), l4 = lab(ax[3], topM, botM, K.yellow);
    var limLC = S.segment([ax[3] + limC * k, yT + 0.1], [ax[3] + limC * k, yB - 0.1], { color: K.red, dash: 7, width: 2.5 });
    var limLT = S.segment([ax[3] - limT * k, yT + 0.1], [ax[3] - limT * k, yB - 0.1], { color: K.red, dash: 7, width: 2.5 });
    var limTxt = [S.tex([7.9, -3.5], '0{,}6f\'_{ci} = ' + f(limC), { color: K.red, size: 0.75, anchor: 'right' }),
      S.tex([ax[3] - limT * k - 0.1, -3.5], '-' + f(limT), { color: K.red, size: 0.75, anchor: 'right' })];
    var ok1 = S.text([ax[3], 4.75], 'Đạt: nén < 21,6 và không kéo quá 3,78', { color: K.green, size: 0.9 });
    var l5 = lab(ax[3], topT, botT, K.red), l6 = lab(ax[3], topG, botG, K.green);
    var tag1 = S.text([-7, -4.3], 'Giữa nhịp', { color: K.muted, size: 0.85 });
    var gSup = S.tex([-4.3, 4.6], '\\text{Sát gối: } M_g = 0', { color: K.purple, size: 0.95 });
    var stgt = S.text([ax[3], 4.75], 'Cáp thẳng: thớ trên bị kéo vượt giới hạn', { color: K.red, size: 0.9 });
    var ok2 = S.text([ax[3], 4.75], 'Cáp nâng lên: cả hai thớ đều nén, đạt', { color: K.green, size: 0.9 });

    S.step('Vừa <b>kích cáp</b> xong: dầm mới chỉ là dầm đơn, bê tông mới đạt $0{,}8f\'_c = 36$ MPa mà lực cáp lại lớn nhất.',
      [S.create(beam, { dur: 1.2 }), S.create(cable, { dur: 1.5, delay: 0.6 }), S.fadeIn(note, { delay: 1.5 })]);
    S.step('Hai đầu kích đẩy vào dầm lực $P_i$ — đã trừ mất mát ma sát, tụt neo và co ngắn đàn hồi.',
      [S.create([aL, aR]), S.write([tL, tR], { delay: 0.5 }), S.write(eqP, { delay: 1 })]);
    S.step('Ta xét mặt cắt giữa nhịp. Cáp nằm thấp hơn trọng tâm một đoạn <b>lệch tâm</b> $e = 818 - 175 = 643$ mm.',
      [S.fadeOut([beam, cable, aL, aR, tL, tR, note, eqP]), S.create(sec, { delay: 0.4 }), S.create(cg, { delay: 0.8 }), S.create(cp, { delay: 1 }), S.create(eDim, { delay: 1.2 }), S.write(eLab, { delay: 1.4 }), S.fadeIn([gT, gB, tag1], { delay: 1.2 })]);
    S.step('Phần 1: lực nén đều $P_i/A = ' + f(pA) + '$ MPa — mọi thớ cùng nén như nhau.',
      [S.fadeIn(axes[0]), S.create(d1, { delay: 0.3 }), S.write(ttl[0], { delay: 0.5 }), S.fadeIn(l1, { delay: 1 })]);
    S.step('Phần 2: lực cáp lệch tâm uốn dầm. Thớ dưới nén thêm, thớ trên <b>bị kéo</b> với $P_i e/S$ — $-' + f(peT) + '$ trên, $+' + f(peB) + '$ dưới.',
      [S.fadeIn(axes[1]), S.create(d2, { delay: 0.3 }), S.write(ttl[1], { delay: 0.5 }), S.fadeIn(l2, { delay: 1 })]);
    S.step('Phần 3: trọng lượng bản thân, $M_g = ' + S.fmt(Mg, 1) + '$ kN·m, gây tác dụng <b>ngược lại</b>: thớ trên nén, thớ dưới kéo.',
      [S.fadeIn(axes[2]), S.create(d3, { delay: 0.3 }), S.write(ttl[2], { delay: 0.5 }), S.fadeIn(l3, { delay: 1 })]);
    S.step('Cộng ba phần lại: thớ trên $' + f(topM) + '$ MPa, thớ dưới $' + f(botM) + '$ MPa — đều nén, và nhỏ hơn giới hạn nén $0{,}6f\'_{ci} = 21{,}6$ MPa.',
      [S.fadeIn(axes[3]), S.create(d4, { delay: 0.3 }), S.write(ttl[3], { delay: 0.5 }), S.fadeIn(l4, { delay: 1 }), S.create([limLC, limLT], { delay: 1.4 }), S.fadeIn(limTxt, { delay: 1.6 }), S.fadeIn(ok1, { delay: 2 })]);
    S.step('Nguy hiểm hơn là chỗ <b>sát gối</b>: $M_g \\approx 0$ nên không còn gì cân bằng lực cáp. Nếu cáp chạy thẳng, thớ trên bị kéo ' + f(-topT) + ' MPa, vượt $0{,}63\\sqrt{f\'_{ci}} = ' + f(limT) + '$ MPa.',
      [S.fadeOut([l4, ok1]), S.fadeIn(gSup, { delay: 0.3 }), S.transform(d4, [[ax[3], yT], [ax[3] + topT * k, yT], [ax[3] + botT * k, yB], [ax[3], yB]], { delay: 0.5, dur: 1.2 }), S.set(d4, { color: K.red, fill: K.red }, { delay: 0.5, dur: 1.2 }), S.fadeIn(l5, { delay: 1.5 }), S.fadeIn(stgt, { delay: 1.6 })]);
    S.step('Vì vậy cáp được <b>nâng lên</b> ở đầu dầm, gần trọng tâm hơn: $e = ' + S.fmt(e0, 0) + '$ mm. Thớ trên ' + f(topG) + ' MPa, thớ dưới ' + f(botG) + ' MPa — cả hai đều nén, đạt.',
      [S.fadeOut([l5, stgt]), S.transform(d4, [[ax[3], yT], [ax[3] + topG * k, yT], [ax[3] + botG * k, yB], [ax[3], yB]], { dur: 1.4 }), S.set(d4, { color: K.green, fill: K.green }, { dur: 1.4 }), S.fadeIn(l6, { delay: 1.2 }), S.fadeIn(ok2, { delay: 1.4 })]);
    S.step('<b>Tóm lại:</b> $f = \\dfrac{P_i}{A} \\mp \\dfrac{P_i e}{S} \\pm \\dfrac{M_g}{S}$. Mặt cắt giữa nhịp bất lợi ở thớ dưới (nén), còn sát gối bất lợi ở thớ trên (kéo) — nên cáp phải được nâng lên ở đầu dầm.',
      [S.indicate(d4, { dur: 1.2 })], { wait: 1.5 });
  }
});
