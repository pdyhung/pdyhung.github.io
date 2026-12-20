/* Dòng thấm ổn định quanh chân tường: đường dòng, đường thế, gradien thoát (số liệu đồ án 1: i thoát 0,289; γsat 19,5 → i cr 0,95) */
GeoAnim.register('ch09_dong_tham', {
  bbox: [-9, 2, 9, -8.4],
  build: function (S, K) {
    var yb = -1.6, toe = [0, -4.6], bot = -7.4, D = Math.PI / 180, ie = 0.288, ic = (19.5 - 10) / 10;
    var soil = S.polygon([[-8.5, 0], [8.5, 0], [8.5, bot], [-8.5, bot]], { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 2 });
    var pit = S.polygon([[-8.5, 0], [0, 0], [0, yb], [-8.5, yb]], { color: K.grey, fill: K.grey, fillOpacity: 0.55, width: 0 });
    var wall = S.segment([0, 0.3], toe, { color: K.white, width: 8 }), tw = S.text([0.4, -2.2], 'tường vây', { color: K.white, size: 0.89, anchor: 'left' });
    var imp = S.segment([-8.5, bot], [8.5, bot], { color: K.grey, width: 5 }), ti = S.text([-6.4, bot - 0.5], 'đáy lớp thấm (không thấm)', { color: K.grey, size: 0.84 });
    var wo = S.segment([0.4, 0.05], [8.5, 0.05], { color: K.blue, dash: 8, width: 3 }), wi = S.segment([-8.5, yb + 0.05], [-0.4, yb + 0.05], { color: K.blue, dash: 8, width: 3 });
    var tho = S.text([4.6, 0.6], 'mực nước ngoài', { color: K.blue, size: 0.89 }), thi = S.text([-5, yb + 0.55], 'nước trong hố', { color: K.blue, size: 0.89 });
    var dh = S.arrow([-0.9, 0.05], [-0.9, yb + 0.05], { color: K.yellow, width: 3 }), tdh = S.tex([-1.9, -0.8], '\\Delta h', { color: K.yellow, size: 1.16 });
    var fl = [1.1, 1.9, 2.7].map(function (r) { return S.arc(toe, r, 98, 442, { color: K.teal, width: 3 }); });
    var ar = S.arrow([2.6, -2.2], [2.5, -2.6], { color: K.teal, width: 3 }), ar2 = S.arrow([-2.5, -2.7], [-2.6, -2.3], { color: K.teal, width: 3 });
    var tfl = S.text([4.3, -3.4], 'đường dòng', { color: K.teal, size: 0.89, anchor: 'left' });
    var eq = [215, 245, 270, 295, 325].map(function (a) { return S.segment(toe, [toe[0] + Math.min(3.4, (toe[1] - bot) / Math.abs(Math.sin(a * D))) * Math.cos(a * D), toe[1] + Math.min(3.4, (toe[1] - bot) / Math.abs(Math.sin(a * D))) * Math.sin(a * D)], { color: K.purple, width: 2.5, dash: 7 }); });
    var teq = S.text([-8.2, -5.6], 'đường đẳng thế', { color: K.purple, size: 0.89, anchor: 'left' });
    var hot = S.arrow([-0.5, -3.7], [-0.5, -2.0], { color: K.red, width: 5 }), thot = S.tex([-2.4, -2.8], 'i_{thoát}', { color: K.red, size: 1.16 });
    var f1 = S.tex([4.8, -5.3], 'i_{thoát} \\approx \\dfrac{\\Delta h_{\\text{còn lại}}}{\\text{đường thấm}} = ' + S.fmt(ie, 3), { color: K.red, size: 0.95 });
    var f2 = S.tex([4.8, -6.7], "i_{cr} = \\dfrac{\\gamma'}{\\gamma_w} = " + S.fmt(ic, 2) + '\\quad F = \\dfrac{i_{cr}}{i_{thoát}} = ' + S.fmt(ic / ie, 1), { color: K.yellow, size: 1 });
    var dots = [-2.0, -3.4, -4.8].map(function (x) { return S.point([x, yb - 0.25], { color: K.yellow, r: 5 }); });
    S.step('Nền cát hai bên tường vây, dưới là lớp không thấm. Hố đào đã lấy đi phần đất trong hố.', [S.create(soil), S.fadeIn(pit, { delay: 0.4 }), S.create(wall, { delay: 0.6 }), S.create(imp, { delay: 0.8 }), S.fadeIn([tw, ti], { delay: 1 })]);
    S.step('Mực nước ngoài giữ nguyên, mực nước trong hố bị hạ thấp: hai bên tường chênh nhau cột nước $\\Delta h$.', [S.create([wo, wi]), S.fadeIn([tho, thi], { delay: 0.4 }), S.create(dh, { delay: 0.8 }), S.write(tdh, { delay: 1 })]);
    S.step('Tường không thấm, nên nước phải <b>đi vòng qua chân tường</b>. Mỗi lối đi là một đường dòng.', [S.create(fl[0]), S.create(fl[1], { delay: 0.5 }), S.create(fl[2], { delay: 1 }), S.fadeIn([ar, ar2, tfl], { delay: 1.6 })]);
    S.step('Vuông góc với đường dòng là các đường đẳng thế: cột áp giảm đều từ ngoài vào trong. Chúng tụ về chân tường.', [S.create(eq, { }), S.fadeIn(teq, { delay: 0.8 })]);
    S.step('Cột áp rơi nhiều trên đoạn ngắn thì gradien lớn: nước chui lên sát mặt trong của tường mạnh nhất.', [S.fadeOut([fl[1], fl[2], tfl, teq]), S.create(hot), S.write(thot, { delay: 0.4 })]);
    S.step('Gradien thoát trung bình dọc tường: tính từ chênh cột áp còn lại chia cho chiều dài đường thấm (số của đồ án 1).', [S.write(f1)]);
    S.step('Nếu $i_{thoát}$ tiến tới $i_{cr}$, lực thấm nâng hạt lên: cát sôi. Ở đây hệ số an toàn khoảng 3,3.', [S.fadeIn(dots), S.shift(dots, [0, 0.5], { dur: 1.6, delay: 0.3 }), S.write(f2, { delay: 0.6 })], { wait: 1.5 });
  }
});
