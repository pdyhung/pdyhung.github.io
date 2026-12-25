/* Hoạt hình ch08 bài 4: sáu bước giải mái hiên L = 3 m, q = 2 kN/m, P = 1,5 kN, C cách A 2 m, D dưới A 1,5 m → F = 11,25; A = (−9; 0,75) kN. */
GeoAnim.register('ch08_tong_hop', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var m = 1.75, U = [-6.3, 0.9], w = function (x, y) { return [U[0] + m * x, U[1] + m * y]; }, a = [0.8, 0.6], kf = 0.14;
    var F = (2 * 3 * 1.5 + 1.5 * 3) / (0.6 * 2), Ax = -F * 0.8, Ay = 7.5 - 0.6 * F;
    var tuong = S.segment(w(-0.12, 1.2), w(-0.12, -2.1), { color: K.muted, width: 9 }), chong = S.segment(w(0, -1.5), w(2, 0), { color: K.grey, width: 9 }), mai = S.polygon([w(0, -0.07), w(3, -0.07), w(3, 0.07), w(0, 0.07)], { color: K.white, fill: K.grey, fillOpacity: 0.6, width: 2.5 });
    var pA = S.point(w(0, 0), { color: K.white, r: 5, label: 'A', labelDir: [0.35, -0.42] }), pB = S.point(w(3, 0), { color: K.white, r: 5, label: 'B', labelDir: [0.42, -0.1] }), pC = S.point(w(2, 0), { color: K.white, r: 5, label: 'C', labelDir: [0.35, -0.42] }), pD = S.point(w(0, -1.5), { color: K.white, r: 5, label: 'D', labelDir: [0.35, -0.42] });
    var q = CO.anim(S, CO.shape.dist(w(0, 0)[0], w(3, 0)[0], w(0, 0.1)[1], [1, 1], 0.75, 8), { color: K.blue, width: 2 }), tq = S.tex([w(1.5, 0)[0], w(0, 0.1)[1] + 1.1], '2\\text{ kN/m}', { color: K.blue, size: 0.75 });
    var mP = S.arrow(w(3, 0.95), w(3, 0.09), { color: K.blue, width: 6 }), tP = S.tex(w(3.05, 1.12), '1{,}5\\text{ kN}', { color: K.blue, size: 0.75 });
    var hl = S.arrow(w(1.5, 0.95), w(1.5, 0.09), { color: K.green, width: 7 }), thl = S.tex(w(1.5, 1.12), '6\\text{ kN}', { color: K.green, size: 0.8 });
    var c0 = w(2, -0.08), mF = S.arrow([c0[0] - 1.9 * a[0], c0[1] - 1.9 * a[1]], c0, { color: K.orange, width: 7 }), tF = S.tex([c0[0] - 2.25 * a[0], c0[1] - 2.25 * a[1]], 'F', { color: K.orange });
    var mAx = S.arrow(w(-0.7, 0), w(0, 0), { color: K.orange, width: 6 }), tAx = S.tex(w(-0.7, 0.2), 'A_x', { color: K.orange, size: 0.8 }), mAy = S.arrow(w(0, -0.75), w(0, 0), { color: K.orange, width: 6 }), tAy = S.tex(w(-0.25, -0.7), 'A_y', { color: K.orange, size: 0.8 });
    var mAx2 = S.arrow(w(0, 0), w(-0.85, 0), { color: K.orange, width: 6 });
    var vA = S.circle(w(0, 0), 0.45, { color: K.yellow, width: 3 });
    var X = 4.3, T = function (y, s, c, z) { return S.tex([X, y], s, { color: c, size: z || 0.85 }); }, B = function (y, s) { return S.text([X, y], s, { color: K.yellow, size: 0.9 }); };
    var b = [B(4.3, '1. Chọn vật: mái $AB$'), B(3.45, '2. Vẽ FBD'), B(2.6, '3. Gọn tải'), B(1.75, '4. Đếm: 3 ẩn, 3 phương trình'), B(0.9, '5. Giải'), B(-2.95, '6. Kiểm tra')];
    var e1 = T(0.05, '\\sum M_A = 0:\\ 0{,}6F\\cdot 2 = 6\\cdot 1{,}5 + 1{,}5\\cdot 3', K.white, 0.75), e2 = T(-0.7, 'F = ' + S.fmt(F, 2) + '\\text{ kN (nén)}', K.orange), e3 = T(-1.45, 'A_x = -0{,}8F = ' + S.fmt(Ax, 2) + '\\text{ kN}', K.orange), e4 = T(-2.2, 'A_y = 7{,}5 - 0{,}6F = ' + S.fmt(Ay, 2) + '\\text{ kN}', K.orange);
    var e5 = T(-3.75, '\\sum M_B:\\ -0{,}75\\cdot 3 + 6\\cdot 1{,}5 - 6{,}75\\cdot 1 = 0', K.green, 0.75);
    S.step('Mái hiên dài $3$ m, một thanh chống xiên, tải đều và một biển hiệu. Ta đi đủ sáu bước.', [S.create(tuong), S.create(mai, { delay: 0.4 }), S.create(chong, { delay: 0.8 }), S.create([pA, pB, pC, pD], { delay: 1.2 }), S.create(q, { delay: 1.6 }), S.fadeIn(tq, { delay: 2 }), S.create(mP, { delay: 2 }), S.fadeIn(tP, { delay: 2.3 })]);
    S.step('<b>Bước 1.</b> Chọn mái $AB$ làm vật. Bỏ tường và thanh chống ra khỏi hình.', [S.write(b[0]), S.fadeOut([tuong, chong, pD], { delay: 0.6 })]);
    S.step('<b>Bước 2.</b> Chỗ nào vừa cắt rời, chỗ đó có phản lực. Thanh chống là thanh hai lực nên $F$ nằm dọc $DC$.', [S.write(b[1]), S.create([mAx, mAy], { delay: 0.5 }), S.fadeIn([tAx, tAy], { delay: 0.9 }), S.create(mF, { delay: 1.3 }), S.fadeIn(tF, { delay: 1.7 })], { wait: 0.8 });
    S.step('<b>Bước 3.</b> Tải đều gom thành $2\\cdot 3 = 6$ kN đặt giữa mái.', [S.write(b[2]), S.fadeOut([].concat(q, [tq])), S.create(hl, { delay: 0.8 }), S.fadeIn(thl, { delay: 1.2 })]);
    S.step('<b>Bước 4.</b> Ba ẩn $F$, $A_x$, $A_y$. Vật rắn phẳng có đúng ba phương trình: giải được.', [S.write(b[3]), S.indicate([mF, mAx, mAy], { delay: 0.8 })]);
    S.step('<b>Bước 5.</b> Lấy mômen quanh $A$, nơi hai ẩn gặp nhau. Chỉ còn $F$.', [S.write(b[4]), S.create(vA), S.write(e1, { delay: 0.7 }), S.write(e2, { delay: 2 })], { wait: 0.6 });
    S.step('Tổng lực cho $A_x$, $A_y$. Dấu âm: $A_x$ thật ra hướng về phía tường.', [S.fadeOut(vA), S.write(e3), S.write(e4, { delay: 1 }), S.fadeOut(mAx, { delay: 2 }), S.create(mAx2, { delay: 2.4 })], { wait: 0.6 });
    S.step('<b>Bước 6.</b> Thử lại bằng phương trình chưa dùng: mômen quanh $B$ bằng $0$. Xong!', [S.write(b[5]), S.write(e5, { delay: 0.8 }), S.indicate(e5, { delay: 2.4 })], { wait: 1.5 });
  }
});
