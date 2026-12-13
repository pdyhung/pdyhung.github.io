/* Hoạt hình ch10 b1: móng cọc — tải đi xuống tầng cát chặt qua cọc, cấu tạo bệ */
GeoAnim.register('ch10_cac_loai_coc', {
  bbox: [-9.5, 5.2, 9.5, -8.3],
  build: function (S, K) {
    var D = 1.0, s = 3.0, e = 1.0, nx = 4;       // m
    var ku = 1.5;                                 // 1 đơn vị hình = 1,5 m theo phương ngang
    var smin = Math.max(2.5 * D, 0.75);
    var B = (nx - 1) * s + 2 * e;
    var px = [-1.5 * s / ku, -0.5 * s / ku, 0.5 * s / ku, 1.5 * s / ku];
    var hw = B / 2 / ku, pw = D / 2 / ku;
    var mud = S.polygon([[-9.5, 0], [9.5, 0], [9.5, -3], [-9.5, -3]], { color: K.muted, fill: K.muted, fillOpacity: 0.28, width: 0 });
    var sand = S.polygon([[-9.5, -6], [9.5, -6], [9.5, -7.8], [-9.5, -7.8]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.22, width: 0 });
    var mid = S.polygon([[-9.5, -3], [9.5, -3], [9.5, -6], [-9.5, -6]], { color: K.muted, fill: K.muted, fillOpacity: 0.12, width: 0 });
    var ground = S.segment([-9.5, 0], [9.5, 0], { color: K.white, width: 2 });
    var tMud = S.text([-9.2, -1.4], 'Bùn sét yếu, dày 15 m', { color: K.muted, anchor: 'left', size: 0.85 });
    var tSand = S.text([-9.2, -6.9], 'Cát chặt (sâu 30 m)', { color: K.yellow, anchor: 'left', size: 0.85 });
    var cap = S.polygon([[-hw, 0], [hw, 0], [hw, 0.8], [-hw, 0.8]], { color: K.white, fill: K.white, fillOpacity: 0.18, width: 2.5 });
    var col = S.polygon([[-1.1, 0.8], [1.1, 0.8], [1.1, 3.1], [-1.1, 3.1]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 2.5 });
    var load = S.arrow([0, 4.9], [0, 3.2], { color: K.red, width: 4 });
    var lload = S.tex([0.45, 4.2], 'N \\approx 16\\,000\\ \\text{kN}', { color: K.red, size: 0.9, anchor: 'left' });
    var settle = S.text([4.2, 0.9], 'Lún hàng chục cm!', { color: K.red, size: 0.9 });
    var piles = [], k;
    for (k = 0; k < 4; k++) piles.push(S.polygon([[px[k] - pw, 0], [px[k] + pw, 0], [px[k] + pw, -6.6], [px[k] - pw, -6.6]],
      { color: K.white, fill: K.white, fillOpacity: 0.2, width: 2 }));
    var skin = [], tip = [];
    for (k = 0; k < 4; k += 3) {
      skin.push(S.arrow([px[k] + (k ? pw + 0.3 : -pw - 0.3), -1.6], [px[k] + (k ? pw + 0.3 : -pw - 0.3), -0.6], { color: K.green, width: 3 }));
      skin.push(S.arrow([px[k] + (k ? pw + 0.3 : -pw - 0.3), -5.6], [px[k] + (k ? pw + 0.3 : -pw - 0.3), -4.6], { color: K.green, width: 3 }));
      tip.push(S.arrow([px[k], -7.6], [px[k], -6.7], { color: K.orange, width: 3.5 }));
    }
    var tSkin = S.text([6.2, -1.1], 'Ma sát thân', { color: K.green, size: 0.9 });
    var tTip = S.text([6.0, -7.2], 'Sức kháng mũi', { color: K.orange, size: 0.9 });
    var tD = S.text([5.9, 3.6], 'Cọc đóng / ép', { color: K.teal, size: 0.9 });
    var tB = S.text([5.9, 2.8], 'Cọc khoan nhồi', { color: K.orange, size: 0.9 });
    var tD2 = S.text([5.9, 3.6], '30×30 – 45×45 cm', { color: K.teal, size: 0.85 });
    var yd = -7.35;
    var dimB = S.segment([-hw, yd], [hw, yd], { color: K.yellow, width: 2.5 });
    var extB = [S.segment([-hw, 0], [-hw, yd + 0.2], { color: K.yellow, dash: 6, width: 1.5 }), S.segment([hw, 0], [hw, yd + 0.2], { color: K.yellow, dash: 6, width: 1.5 })];
    var dimS = S.segment([px[2], 1.5], [px[3], 1.5], { color: K.green, width: 2.5 });
    var extS = [S.segment([px[2], 0.9], [px[2], 1.7], { color: K.green, dash: 5, width: 1.5 }), S.segment([px[3], 0.9], [px[3], 1.7], { color: K.green, dash: 5, width: 1.5 })];
    var tS = S.tex([2, 2.2], 's = ' + S.fmt(s, 1) + '\\ \\text{m}', { color: K.green, size: 0.85 });
    var tBv = S.tex([0, -7.85], 'B = (n_x-1)s + 2e = ' + S.fmt(B, 0) + '\\ \\text{m}', { color: K.yellow, size: 0.85 });
    var rule = S.tex([6.0, 1.2], 's \\ge \\max(2{,}5D;\\,750\\ \\text{mm}) = ' + S.fmt(smin, 1) + '\\ \\text{m}', { color: K.green, size: 0.8 });
    var rule2 = S.tex([6.0, 0.4], 'e \\ge 225\\ \\text{mm}', { color: K.yellow, size: 0.8 });

    S.step('Trụ cầu truyền xuống khoảng <b>16 000 kN</b>, nhưng dưới bệ là lớp <b>bùn sét yếu dày 15 m</b>; lớp cát chặt nằm sâu tới 30 m.',
      [S.create([mud, mid, sand, ground], { dur: 1.2 }), S.create([cap, col], { delay: 0.6 }), S.write([tMud, tSand], { delay: 1 }), S.create(load, { delay: 1.4 }), S.write(lload, { delay: 1.6 })]);
    S.step('Đặt bệ thẳng lên bùn thì <b>lún hàng chục xentimét</b>. Phải đưa tải xuống tầng đất tốt.',
      [S.shift([cap, col, load, lload], [0, -0.45], { dur: 1.2 }), S.fadeIn(settle, { delay: 0.8 })]);
    S.step('Giải pháp: <b>cọc</b> dài 33 m cắm xuống lớp cát chặt, đầu cọc liên kết vào <b>bệ cọc</b>.',
      [S.fadeOut(settle), S.shift([cap, col, load, lload], [0, 0.45], { dur: 1 }), S.lag(S.create(piles, { dur: 1.4 }), 0.25, 0.6)]);
    S.step('Cọc truyền tải bằng hai cách: <b>ma sát thân cọc</b> và <b>sức kháng mũi</b>.',
      [S.lag(S.create(skin), 0.2), S.create(tip, { delay: 0.6 }), S.write([tSkin, tTip], { delay: 0.8 })]);
    S.step('Hai nhóm cọc thường gặp: <b>cọc đóng (ép)</b> đúc sẵn và <b>cọc khoan nhồi</b> đổ bê tông tại chỗ, lớn hơn nhiều.',
      [S.fadeOut([tSkin, tTip, skin, tip], { dur: 0.5 }), S.set([piles[0], piles[1]], { color: K.teal, fill: K.teal, fillOpacity: 0.5 }), S.set([piles[2], piles[3]], { color: K.orange, fill: K.orange, fillOpacity: 0.5 }),
        S.fadeIn(tD, { delay: 0.6 }), S.fadeIn(tB, { delay: 1 })]);
    S.step('Khoảng cách tim cọc không nhỏ hơn <b>$\\max(2{,}5D;\\ 750$ mm$)$</b>. Với $D = 1{,}0$ m chọn $s = 3$ m cho thoải mái.',
      [S.fadeOut([tD, tB], { dur: 0.4 }), S.create([dimS, extS[0], extS[1]], { delay: 0.4 }), S.write(tS, { delay: 0.9 }), S.write(rule, { delay: 1.3 })]);
    S.step('Mép cọc cách mép bệ khoảng hở $\\ge 225$ mm, đầu cọc ngàm vào bệ $\\ge 300$ mm. Từ lưới $4$ cọc, bệ rộng $B = (n_x-1)s + 2e$.',
      [S.write(rule2), S.create([dimB, extB[0], extB[1]], { delay: 0.5 }), S.write(tBv, { delay: 1.2 })]);
    S.step('<b>Tóm lại:</b> bệ nhận tải từ trụ, cọc đưa tải xuống cát chặt bằng ma sát và sức kháng mũi; $s \\ge 2{,}5D$, $B = (n_x-1)s + 2e = ' + S.fmt(B, 0) + '$ m.',
      [S.indicate([tBv, rule], { dur: 1.2 })], { wait: 1.5 });
  }
});
