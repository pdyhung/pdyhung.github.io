/* Giảm c–φ: c và tanφ cùng chia cho ΣMsf; tới ΣMsf = F thì mái trượt. Số liệu từ PK.bishopMin: H = 6 m, β = 45°, c′ = 8, φ′ = 20°, γ = 16,5 → F = 1,134 */
GeoAnim.register('ch10_giam_c_phi_anim', {
  bbox: [-3.2, 9.4, 12.8, -3.2],
  build: function (S, K) {
    var H = 6, Lm = 6, c0 = 8, ph = 20 * Math.PI / 180, xc = -0.37, yc = 8.83, R = 8.83, F = 1.134, m = S.value(1);
    function ys(x) { return x <= 0 ? 0 : (x >= Lm ? H : x * H / Lm); }
    var arc = []; for (var i = 0; i <= 80; i++) { var x = xc - R + 2 * R * i / 80, y = yc - Math.sqrt(Math.max(0, R * R - (x - xc) * (x - xc))); if (y < ys(x) - 1e-6 && x > -3 && x < 9.5) arc.push([x, y]); }
    var soil = S.polygon([[-3, 0], [0, 0], [Lm, H], [9.5, H], [9.5, -2.6], [-3, -2.6]], { color: K.orange, fill: K.orange, fillOpacity: 0.22, width: 3 });
    var slip = S.polyline(arc, { color: K.green, width: 4 }), slipR = S.polyline(arc, { color: K.red, width: 6 });
    var tb = S.tex([-1.3, 0.8], '\\beta = 45°', { color: K.yellow, size: 0.9 }), th = S.tex([10.7, 3], 'H = 6\\ \\text{m}', { color: K.yellow, size: 0.9 });
    var tc = S.tex([5.4, -1.0], function () { return "c' = " + S.fmt(c0 / m.s.v, 2) + '\\ \\text{kN/m}^2,\\quad \\varphi\' = ' + S.fmt(Math.atan(Math.tan(ph) / m.s.v) * 180 / Math.PI, 1) + '°'; }, { color: K.white, size: 0.95 });
    var tm = S.tex([5.4, 8.5], function () { return '\\Sigma M_{sf} = ' + S.fmt(m.s.v, 3); }, { color: K.yellow, size: 1.1 });
    var tdef = S.tex([5.4, 7.3], "c'_{red} = \\dfrac{c'}{\\Sigma M_{sf}},\\quad \\tan\\varphi'_{red} = \\dfrac{\\tan\\varphi'}{\\Sigma M_{sf}}", { color: K.teal, size: 0.95 });
    var ok = S.text([1.0, 5.2], 'còn ổn định', { color: K.green, size: 0.9, anchor: 'left' });
    var tr = S.text([1.0, 5.2], 'TRƯỢT', { color: K.red, size: 1.1, anchor: 'left' });
    var gx = 2.3, gy = -2.4, gw = 9.5, gh = 9.2;
    var ax = S.arrow([gx, 0], [gx + gw, 0], { color: K.grey, width: 2 }), ay = S.arrow([gx, 0], [gx, gh], { color: K.grey, width: 2 });
    var cp = [], j;
    function Y(v) { return 1.6 * (v - 1) / (F - 1) * 0 + 6.0 * (v - 0.9) / 0.3; }
    for (j = 0; j <= 80; j++) { var mm2 = 1 + (F - 1) * 0.9995 * (j / 80), dd = 0.35 * (mm2 - 1) / (F - mm2); cp.push([gx + Math.min(dd, 8.8), Y(mm2)]); }
    var curve = S.polyline(cp, { color: K.blue, width: 4 }), lF = S.segment([gx, Y(F)], [gx + 9, Y(F)], { color: K.yellow, dash: 8, width: 2 });
    var tF = S.tex([gx + 4.5, Y(F) + 0.8], '\\Sigma M_{sf} = F = ' + S.fmt(F, 3), { color: K.yellow, size: 1 }), tx = S.text([gx + 9.3, -0.8], 'chuyển vị (minh họa)', { color: K.muted, size: 0.8, anchor: 'right' }), ty = S.text([gx + 0.2, 9.0], '$\\Sigma M_{sf}$', { color: K.muted, size: 0.9, anchor: 'left' });
    var tb1 = S.tex([gx + 0.0, Y(1) - 0.7], '1{,}0', { color: K.muted, size: 0.8 });
    var fin = S.tex([5.4, -2.1], "F_{Bishop} = 1{,}134 = \\Sigma M_{sf}\\ \\text{khi trượt}", { color: K.green, size: 0.95 });
    S.step('Một mái dốc đào trong sét dẻo mềm: cao 6 m, dốc 45°, $c\' = 8$, $\\varphi\' = 20°$. Hỏi mái có an toàn không, và an toàn gấp mấy lần?', [S.fadeIn(soil), S.fadeIn([tb, th], { delay: 0.5 })]);
    S.step('Phản ứng của PLAXIS là giảm dần cường độ đất. Cả $c\'$ lẫn $\\tan\\varphi\'$ cùng chia cho một hệ số $\\Sigma M_{sf}$, bắt đầu từ 1.', [S.write(tdef), S.write(tm, { delay: 0.8 }), S.write(tc, { delay: 1.2 })]);
    S.step('Khi $\\Sigma M_{sf}$ còn nhỏ, đất vẫn đủ sức giữ mái. Cung trượt nguy hiểm nhất (xanh) chưa xảy ra.', [S.create(slip, { dur: 1.2 }), S.fadeIn(ok, { delay: 1 }), S.set(m, { v: 1.07 }, { dur: 1.5 })]);
    S.step('Tăng $\\Sigma M_{sf}$ lên 1,1, rồi 1,13: cường độ còn khoảng 88 % ban đầu. Mái vẫn đứng, chuyển vị bắt đầu tăng nhanh.', [S.set(m, { v: 1.13 }, { dur: 2 })]);
    S.step('Tới $\\Sigma M_{sf} = 1{,}134$ khối đất trượt dọc cung (đỏ): lực gây trượt bằng sức chống cắt còn lại.', [S.set(m, { v: F }, { dur: 1.2 }), S.fadeOut([slip, ok]), S.create(slipR, { delay: 0.8 }), S.fadeIn(tr, { delay: 1 })]);
    S.step('Trong PLAXIS, ta vẽ $\\Sigma M_{sf}$ theo chuyển vị của một điểm trên mái. Đường cong tiến tới một đường nằm ngang.', [S.fadeOut([soil, tb, th, slipR, tr, tc, tdef, tm]), S.create([ax, ay], { delay: 0.6 }), S.fadeIn([tx, ty, tb1], { delay: 0.8 }), S.create(curve, { delay: 1.2, dur: 2 })]);
    S.step('Giá trị mà đường cong dừng lại chính là hệ số an toàn. Phương pháp Bishop trên cùng mái cũng cho 1,134 vì cũng chia $c\'$ và $\\tan\\varphi\'$ cho cùng một hệ số.', [S.create(lF), S.write(tF, { delay: 0.5 }), S.write(fin, { delay: 1.1 }), S.indicate(tF, { delay: 1.6 })], { wait: 1.2 });
  }
});
