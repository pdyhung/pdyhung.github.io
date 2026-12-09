/* Hoạt hình ch07 bài 7: diện tích phần tô = hình lớn − phần không tô (tròn trong vuông, vuông trong tròn, vành khăn) */
GeoAnim.register('ch07_phan_to_mau', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var PI = Math.PI, a = 6, R = 3, cx = -4, cy = 0, k, tx = 0.4;
    function arcPts(c0, c1, rad, n) { var p = [], q; for (q = 0; q <= n; q++) { var t = c0 + (c1 - c0) * q / n; p.push([cx + rad * Math.cos(t), cy + rad * Math.sin(t)]); } return p; }
    var sq = S.polygon([[cx - 3, cy - 3], [cx + 3, cy - 3], [cx + 3, cy + 3], [cx - 3, cy + 3]], { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.15 });
    var ci = S.circle([cx, cy], R, { color: K.white, width: 3 });
    var corners = [], segs = [];
    for (k = 0; k < 4; k++) {
      var sx = [1, -1, -1, 1][k], sy = [1, 1, -1, -1][k];
      corners.push(S.polygon([[cx + sx * 3, cy + sy * 3]].concat(arcPts(k * PI / 2, (k + 1) * PI / 2, R, 12).reverse()), { color: K.yellow, fill: K.yellow, fillOpacity: 0.55, width: 2 }));
    }
    for (k = 0; k < 4; k++) segs.push(S.polygon(arcPts(PI / 4 + k * PI / 2, PI / 4 + (k + 1) * PI / 2, R, 12), { color: K.yellow, fill: K.yellow, fillOpacity: 0.55, width: 2 }));
    var insq = S.polygon([0, 1, 2, 3].map(function (i) { var t = PI / 4 + i * PI / 2; return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; }), { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.15 });
    var ci2 = S.circle([cx, cy], R, { color: K.white, width: 3 });
    var rin = 1.5;
    var ring = S.polygon(arcPts(0, 2 * PI, R, 48).concat(arcPts(2 * PI, 0, rin, 48)), { color: K.yellow, fill: K.yellow, fillOpacity: 0.55, width: 0 });
    var outer = S.circle([cx, cy], R, { color: K.yellow, width: 2 });
    var inner = S.circle([cx, cy], rin, { color: K.white, width: 3 });
    var lR = S.segment([cx, cy], [cx + R * Math.cos(PI / 6), cy + R * Math.sin(PI / 6)], { color: K.green, width: 3 });
    var lr = S.segment([cx, cy], [cx + rin * Math.cos(-PI / 3), cy + rin * Math.sin(-PI / 3)], { color: K.purple, width: 3 });
    var tR = S.tex([cx + 1.9, cy + 1.7], 'R', { color: K.green, size: 1.1 });
    var tr = S.tex([cx + 1.4, cy - 1.45], 'r', { color: K.purple, size: 1.1 });
    var A1 = S.tex([tx, 3.6], 'S_{\\square} = ' + a + '^2 = ' + (a * a), { size: 1.3, color: K.blue, anchor: 'left' });
    var A2 = S.tex([tx, 2.1], 'S_{\\bigcirc} = \\pi \\cdot 3^2 \\approx ' + S.fmt(9 * PI, 2), { size: 1.3, color: K.white, anchor: 'left' });
    var A3 = S.tex([tx, 0.3], 'S = ' + (a * a) + ' - 9\\pi \\approx ' + S.fmt(36 - 9 * PI, 2), { size: 1.5, color: K.yellow, anchor: 'left' });
    var B1 = S.tex([tx, 3.6], 'S_{\\square} = 2R^2 = 18', { size: 1.3, color: K.blue, anchor: 'left' });
    var B2 = S.tex([tx, 2.1], 'S_{\\bigcirc} = 9\\pi \\approx ' + S.fmt(9 * PI, 2), { size: 1.3, color: K.white, anchor: 'left' });
    var B3 = S.tex([tx, 0.3], 'S = 9\\pi - 18 \\approx ' + S.fmt(9 * PI - 18, 2), { size: 1.5, color: K.yellow, anchor: 'left' });
    var C1 = S.tex([tx, 2.6], 'S = \\pi R^2 - \\pi r^2', { size: 1.4, color: K.white, anchor: 'left' });
    var C2 = S.tex([tx, 0.9], '= \\pi (R^2 - r^2)', { size: 1.4, color: K.yellow, anchor: 'left' });
    var C3 = S.tex([tx, -0.7], '= \\pi (9 - 2{,}25) \\approx ' + S.fmt(PI * 6.75, 2), { size: 1.3, color: K.yellow, anchor: 'left' });
    var fin = S.text([tx, -2.8], 'Phần tô = Lớn − Nhỏ', { size: 1.2, color: K.yellow, anchor: 'left' });
    var g1 = [sq, ci].concat(corners, [A1, A2, A3]);
    var g2 = [insq, ci2].concat(segs, [B1, B2, B3]);

    S.step('Cho hình tròn <b>nội tiếp</b> hình vuông cạnh $' + a + '$. Cần tìm diện tích phần hình vuông nằm ngoài hình tròn.',
      [S.create(sq, { dur: 1.2 }), S.create(ci, { delay: 1 })]);
    S.step('Phần cần tìm là bốn mảnh ở các góc (tô vàng).', [S.lag(S.fadeIn(corners, { scale: 0.5 }), 0.3)]);
    S.step('Hình vuông có diện tích $' + a + '^2 = ' + (a * a) + '$, hình tròn bán kính $3$ có diện tích $9\\pi \\approx ' + S.fmt(9 * PI, 2) + '$.',
      [S.write(A1), S.write(A2, { delay: 0.9 })]);
    S.step('<b>Phần tô = hình lớn − phần không tô</b>: $' + (a * a) + ' - 9\\pi \\approx ' + S.fmt(36 - 9 * PI, 2) + '$.',
      [S.write(A3), S.indicate(corners, { delay: 0.5 })], { wait: 0.8 });
    S.step('Đảo lại: hình vuông <b>nội tiếp</b> hình tròn bán kính $R = 3$. Đường chéo hình vuông bằng đường kính $2R$.',
      [S.fadeOut(g1, { dur: 0.6 }), S.create(ci2, { delay: 0.7 }), S.create(insq, { delay: 1.1 })]);
    S.step('Phần tô là bốn hình viên phân. Diện tích hình vuông bằng nửa tích hai đường chéo: $\\frac{1}{2} \\cdot 2R \\cdot 2R = 2R^2 = 18$.',
      [S.lag(S.fadeIn(segs, { scale: 0.5 }), 0.3), S.write(B1, { delay: 1 }), S.write(B2, { delay: 1.8 })]);
    S.step('Phần tô $= 9\\pi - 18 \\approx ' + S.fmt(9 * PI - 18, 2) + '$: cũng là lấy hình lớn trừ hình nhỏ.',
      [S.write(B3), S.indicate(segs, { delay: 0.5 })], { wait: 0.8 });
    S.step('Hình <b>vành khăn</b>: hình tròn bán kính $R$ khoét đi hình tròn bán kính $r$ cùng tâm.',
      [S.fadeOut(g2, { dur: 0.6 }), S.fadeIn([ring, outer], { delay: 0.7 }), S.create(inner, { delay: 0.9 }), S.create([lR, lr], { delay: 1.4 }), S.write([tR, tr], { delay: 1.6 })]);
    S.step('Diện tích vành khăn $= \\pi R^2 - \\pi r^2 = \\pi (R^2 - r^2)$. Với $R = 3$, $r = 1{,}5$ ta được $\\approx ' + S.fmt(PI * 6.75, 2) + '$.',
      [S.write(C1), S.write(C2, { delay: 0.8 }), S.write(C3, { delay: 1.6 })], { wait: 0.8 });
    S.step('<b>Tóm lại:</b> diện tích phần tô bằng diện tích hình lớn trừ diện tích phần không tô (hoặc cộng các mảnh rời nhau).',
      [S.write(fin), S.indicate(C3, { dur: 1.2 })], { wait: 1.5 });
  }
});
