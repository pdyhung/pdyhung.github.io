/* Hoạt hình ch03 b5: sức kháng uốn mặt cắt bản 1 m, khối ứng suất chữ nhật tương đương */
GeoAnim.register('ch03_thiet_ke_thep_uon_ban', {
  bbox: [-1.2, 6.4, 13.6, -2.4],
  build: function (S, K) {
    var h = 200, cv = 25, db = 16, s = 200, fc = 30, fy = 400, Mu = 52.3, sc = 40;
    var d = h - cv - db / 2, As = Math.PI * db * db / 4 * 1000 / s;
    var a = As * fy / (0.85 * fc * 1000), b1 = Math.min(0.85, Math.max(0.65, 0.85 - 0.05 * (fc - 28) / 7)), c = a / b1;
    var et = 0.003 * (d - c) / c, Mn = As * fy * (d - a / 2) / 1e6, pMn = 0.9 * Mn;
    var yTop = h / sc, yS = (h - d) / sc, yA = (h - c) / sc, yB = (h - a) / sc;
    var sec = S.polygon([[0, 0], [2, 0], [2, yTop], [0, yTop]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2.5 });
    var bar = S.point([1, yS], { color: K.orange, r: 7 });
    var ld = S.tex([-0.6, (yTop + yS) / 2], 'd', { color: K.green, size: 0.95 });
    var dd = S.segment([-0.25, yTop], [-0.25, yS], { color: K.green, width: 2 });
    var lh = S.text([1, -0.6], '$h = 200$, $b = 1000$', { color: K.blue, size: 0.8 });
    var lAs = S.tex([1, -1.4], 'D16@200:\\ A_s = ' + S.fmt(As, 1), { color: K.orange, size: 0.8 });
    var sx = 4.2;
    var ax = S.line([sx, -0.3], [sx, yTop + 0.3], { color: K.muted, width: 1.5 });
    var st = S.polyline([[sx - 0.3, yTop], [sx, yA], [sx + 100 * et, yS]], { color: K.purple, width: 3 });
    var lc = S.tex([sx - 0.4, yTop + 0.4], '\\varepsilon_c = 0{,}003', { color: K.purple, size: 0.8, anchor: 'right' });
    var lt = S.tex([sx + 100 * et - 0.3, yS - 0.6], '\\varepsilon_t = ' + S.fmt(et, 4), { color: K.purple, size: 0.85 });
    var na = S.segment([sx - 0.6, yA], [sx + 1.5, yA], { color: K.teal, width: 2, dash: 6 });
    var lcc = S.tex([sx + 1.7, yA - 0.1], 'c = ' + S.fmt(c, 1), { color: K.teal, size: 0.85, anchor: 'left' });
    var px = 9.0;
    var blk = S.polygon([[px - 1.4, yTop], [px, yTop], [px, yB], [px - 1.4, yB]], { color: K.red, fill: K.red, fillOpacity: 0.4, width: 2.5 });
    var la = S.tex([px - 0.6, yTop + 0.75], 'a = \\dfrac{A_s f_y}{0{,}85f\'_c b} = ' + S.fmt(a, 1), { color: K.red, size: 0.85 });
    var Ca = S.arrow([px + 1.6, (yTop + yB) / 2 - 0.1], [px + 0.1, (yTop + yB) / 2 - 0.1], { color: K.red, width: 4 });
    var Ta = S.arrow([px - 1.7, yS], [px - 0.2, yS], { color: K.orange, width: 4 });
    var lC = S.tex([px + 1.9, (yTop + yB) / 2 - 0.1], 'C', { color: K.red, size: 0.95, anchor: 'left' });
    var lT = S.tex([px - 1.95, yS], 'T', { color: K.orange, size: 0.95, anchor: 'right' });
    var arm = S.segment([px - 0.7, yB / 2 + yTop / 2 - 0.0], [px - 0.7, yS], { color: K.yellow, width: 2 });
    var f1 = S.tex([7.5, -1.3], 'M_n = A_s f_y\\,(d - a/2) = ' + S.fmt(Mn, 1) + '\\ \\text{kN}\\cdot\\text{m/m}', { color: K.yellow, size: 0.95 });
    var f2 = S.tex([7.5, -2.0], '\\varphi M_n = 0{,}9\\cdot ' + S.fmt(Mn, 1) + ' = ' + S.fmt(pMn, 1) + ' \\ge M_u = ' + S.fmt(Mu, 1), { color: K.green, size: 1 });
    S.step('Dải bản rộng $b = 1000$ mm, dày $h = 200$ mm, thép D16 cách $200$ mm đặt phía dưới: $A_s = ' + S.fmt(As, 1) + '$ mm²/m.',
      [S.create(sec), S.fadeIn(bar, { scale: 0.3, delay: 0.8 }), S.write([lh, lAs], { delay: 1.2 })]);
    S.step('Chiều cao hữu hiệu $d = h - c_v - d_b/2 = ' + d + '$ mm, tính từ thớ trên cùng tới tâm thép.',
      [S.create(dd), S.write(ld, { delay: 0.4 })]);
    S.step('Bê tông bị ép ở thớ trên với $\\varepsilon_c = 0{,}003$. Biến dạng phân bố <b>tuyến tính</b> qua trục trung hòa $c = ' + S.fmt(c, 1) + '$ mm.',
      [S.create([ax, st], { dur: 1.4 }), S.write([lc, lt], { delay: 1 }), S.create(na, { delay: 1 }), S.write(lcc, { delay: 1.4 })]);
    S.step('$\\varepsilon_t = ' + S.fmt(et, 4) + ' > 0{,}005$: mặt cắt do thép chi phối, dẻo, nên $\\varphi = 0{,}9$.',
      [S.indicate(lt, { color: K.green })]);
    S.step('Bê tông chịu nén thay bằng <b>khối chữ nhật</b> cao $a = ' + S.fmt(a, 1) + '$ mm với ứng suất $0{,}85f\'_c$.',
      [S.create(blk), S.write(la, { delay: 0.8 })]);
    S.step('Cân bằng lực: nén $C$ bằng kéo $T = A_s f_y$. Cặp lực này cách nhau tay đòn $d - a/2$.',
      [S.create([Ca, Ta], { dur: 1 }), S.write([lC, lT], { delay: 0.8 }), S.create(arm, { delay: 1 })]);
    S.step('Sức kháng uốn danh định $M_n = ' + S.fmt(Mn, 1) + '$ kN·m/m.', [S.write(f1, { dur: 1.4 })]);
    S.step('<b>Kiểm tra:</b> $\\varphi M_n = ' + S.fmt(pMn, 1) + ' \\ge M_u = ' + S.fmt(Mu, 1) + '$ kN·m/m: mặt cắt đạt.',
      [S.write(f2, { dur: 1.4 }), S.indicate(f2, { delay: 1.6 })], { wait: 1.5 });
  }
});
