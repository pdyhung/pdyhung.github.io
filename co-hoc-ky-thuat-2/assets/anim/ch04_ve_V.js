/* Chương 4 bài 4: vẽ dần biểu đồ V — tải đều 4 kN/m trên 3 m, lực 6 kN tại 4,5 m. */
GeoAnim.register('ch04_ve_V', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var X = function (x) { return -6 + x * 2; }, yb = 2.6, y0 = -1.5, k = 0.24, Y = function (v) { return y0 + k * v; };
    var dam = CH04.aBeam(S, K, [X(0), yb], [X(6), yb]);
    var goi = CH04.aShape(S, CO.shape.pin([X(0), yb - 0.12], 0.6).concat(CO.shape.roller([X(6), yb - 0.12], 0.6)), { color: K.grey });
    var q = CH04.aDist(S, K, X(0), X(3), yb, 0.9, 8), tq = S.tex([X(1.5), yb + 1.45], '4\\text{ kN/m}', { color: K.blue });
    var fP = S.arrow([X(4.5), yb + 1.6], [X(4.5), yb + 0.14], { color: K.blue, width: 5 }), tP = S.tex([X(4.5), yb + 1.95], '6\\text{ kN}', { color: K.blue });
    var rA = S.arrow([X(0), yb - 1.9], [X(0), yb - 0.75], { color: K.orange, width: 5 }), tA = S.tex([X(0) + 0.9, yb - 1.45], '10{,}5', { color: K.orange });
    var rB = S.arrow([X(6), yb - 1.9], [X(6), yb - 0.75], { color: K.orange, width: 5 }), tB = S.tex([X(6) - 0.8, yb - 1.45], '7{,}5', { color: K.orange });
    var truc = [S.segment([X(0), y0], [X(6) + 0.3, y0], { color: K.grey, width: 2 }), S.tex([X(6) + 0.7, y0], 'V', { color: K.green })];
    var seg = function (a, b) { return S.segment(a, b, { color: K.green, width: 5 }); };
    var s1 = seg([X(0), Y(0)], [X(0), Y(10.5)]), s2 = seg([X(0), Y(10.5)], [X(3), Y(-1.5)]), s3 = seg([X(3), Y(-1.5)], [X(4.5), Y(-1.5)]), s4 = seg([X(4.5), Y(-1.5)], [X(4.5), Y(-7.5)]), s5 = seg([X(4.5), Y(-7.5)], [X(6), Y(-7.5)]), s6 = seg([X(6), Y(-7.5)], [X(6), Y(0)]);
    var n1 = S.tex([X(0) - 0.6, Y(10.5)], '10{,}5', { color: K.green }), n2 = S.tex([X(3) + 0.1, Y(-1.5) - 0.45], '-1{,}5', { color: K.green }), n3 = S.tex([X(5.25), Y(-7.5) - 0.45], '-7{,}5', { color: K.green });
    var z = S.point([X(2.625), y0], { color: K.yellow, r: 7 }), tz = S.tex([X(2.625) + 0.3, y0 + 0.65], 'x_0 = 2{,}625', { color: K.yellow });
    var vung = [S.polygon([[X(0), y0], [X(0), Y(10.5)], [X(2.625), y0]], { color: K.green, width: 0, fill: K.green, fillOpacity: 0.3 }), S.polygon([[X(2.625), y0], [X(3), Y(-1.5)], [X(4.5), Y(-1.5)], [X(4.5), Y(-7.5)], [X(6), Y(-7.5)], [X(6), y0]], { color: K.red, width: 0, fill: K.red, fillOpacity: 0.3 })];

    S.step('Dầm $6$ m: tải đều $4$ kN/m trên $3$ m đầu, lực $6$ kN cách $A$ $4{,}5$ m. Phản lực $10{,}5$ và $7{,}5$ kN.', [S.create(dam), S.create(goi), S.create(q), S.write(tq), S.create(fP), S.write(tP), S.create([rA, rB], { delay: 1 }), S.fadeIn([tA, tB], { delay: 1 })]);
    S.step('Bắt đầu từ $0$. Gối $A$ đẩy <b>lên</b> $10{,}5$ kN nên $V$ nhảy lên $10{,}5$.', [S.create(truc), S.indicate(rA), S.create(s1, { delay: 0.5 }), S.fadeIn(n1, { delay: 1.2 })]);
    S.step('Qua tải đều, mỗi mét $V$ giảm $4$ kN: đường thẳng dốc xuống tới $10{,}5 - 12 = -1{,}5$.', [S.indicate(q), S.create(s2, { dur: 2, ease: 'linear' }), S.fadeIn(n2, { delay: 2 })]);
    S.step('Đoạn không có tải: $V$ đi <b>ngang</b>.', [S.create(s3, { dur: 1.2 })]);
    S.step('Gặp lực $6$ kN hướng xuống: nhảy xuống $6$, còn $-7{,}5$.', [S.indicate(fP), S.create(s4, { delay: 0.4 }), S.create(s5, { delay: 1.4 }), S.fadeIn(n3, { delay: 2 })]);
    S.step('Tới gối $B$, phản lực $7{,}5$ đưa $V$ về đúng $0$. Biểu đồ <b>khép</b>: bài làm khớp.', [S.indicate(rB), S.create(s6, { delay: 0.5 })]);
    S.step('Lực cắt triệt tiêu tại $x_0 = 10{,}5/4 = 2{,}625$ m: nơi đó mômen lớn nhất.', [S.create(z), S.write(tz)]);
    S.step('Phần dương (xanh) sẽ làm $M$ tăng, phần âm (đỏ) làm $M$ giảm.', [S.fadeIn(vung)]);
  }
});
