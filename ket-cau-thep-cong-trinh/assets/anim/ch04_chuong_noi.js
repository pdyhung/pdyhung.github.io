/* Hoạt hình ch04 bài 4: chuông nổi trong bể nước, cân bằng pA = G, chênh mực nước Δh = p/γw, đốt thứ hai được kéo lên → áp lực tăng theo bậc */
GeoAnim.register('ch04_chuong_noi', {
  bbox: [-8.4, 4.7, 8.4, -4.7],
  build: function (S, K) {
    var yW = -1.6, xl = -6.9, xr = -1.7, yB = -4.2;
    function bellPts(dy) { var p = [[-6.0, -3.9 + dy], [-6.0, -1.2 + dy]]; for (var i = 0; i <= 24; i++) { var t = -1 + 2 * i / 24; p.push([-4.3 + 1.7 * t, -1.2 + dy + 0.45 * (1 - t * t)]); } p.push([-2.6, -1.2 + dy], [-2.6, -3.9 + dy]); return p; }
    function liftL(dy) { return [[-6.4, -4.0 + dy], [-6.4, -1.3 + dy], [-6.15, -1.3 + dy]]; }
    function liftR(dy) { return [[-2.2, -4.0 + dy], [-2.2, -1.3 + dy], [-2.45, -1.3 + dy]]; }
    var water = S.polygon([[xl, yB], [xr, yB], [xr, yW], [xl, yW]], { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.22 });
    var tank = S.polyline([[xl, -0.9], [xl, yB], [xr, yB], [xr, -0.9]], { color: K.white, width: 3 });
    var gas = S.polygon([[-6.0, -1.6], [-2.6, -1.6], [-2.6, -1.4], [-2.6, -1.4], [-2.6, -1.2], [-6.0, -1.2], [-6.0, -1.4], [-6.0, -1.4]], { color: K.green, width: 0, fill: K.green, fillOpacity: 0.3 });
    var bell = S.polyline(bellPts(0), { color: K.white, width: 4 });
    var l2a = S.polyline(liftL(0), { color: K.grey, width: 3.5 }), l2b = S.polyline(liftR(0), { color: K.grey, width: 3.5 });
    var pipe = S.arrow([-4.3, yB - 0.3], [-4.3, -2.6], { color: K.green, width: 3 });
    var lb = S.tex([-4.3, 0.15], '\\text{chuông}', { color: K.white, size: 0.75 });
    var lw = S.tex([-1.0, yW], '\\text{nước}', { color: K.blue, size: 0.7 });
    var G1 = S.arrow([-4.3, 2.9], [-4.3, 1.75], { color: K.red, width: 4 });
    var lG1 = S.tex([-3.6, 2.6], 'G_1', { color: K.red, size: 0.85 });
    var PA = S.arrow([-5.3, -1.75], [-5.3, -0.2], { color: K.green, width: 4 });
    var lPA = S.tex([-4.55, -0.6], 'p A_1', { color: K.green, size: 0.8 });
    var wIn = S.segment([-6.0, -1.85], [-2.6, -1.85], { color: K.blue, width: 2.5 });
    var dhA = S.segment([-1.35, yW], [-1.35, -1.85], { color: K.yellow, width: 2 });
    var dhL = S.tex([-0.6, -1.72], '\\Delta h', { color: K.yellow, size: 0.75 });
    var f1 = S.tex([4.2, 4.1], 'p = \\dfrac{G_1}{A_1}', { color: K.green, size: 0.95 });
    var f2 = S.tex([4.2, 3.0], '\\Delta h = \\dfrac{p}{\\gamma_w}', { color: K.yellow, size: 0.85 });
    // biểu đồ p – V
    var ax = S.polyline([[1.0, 1.9], [1.0, -3.6], [7.8, -3.6]], { color: K.grey, width: 2 });
    var lV = S.tex([7.5, -4.1], 'V', { color: K.grey, size: 0.8 }), lp = S.tex([0.6, 1.9], 'p', { color: K.grey, size: 0.8 });
    var st1 = S.segment([1.0, -1.4], [4.2, -1.4], { color: K.green, width: 4 });
    var jump = S.segment([4.2, -1.4], [4.2, 0.6], { color: K.grey, width: 2, dash: 5 });
    var st2 = S.segment([4.2, 0.6], [7.6, 0.6], { color: K.orange, width: 4 });
    var dot = S.point([1.0, -1.4], { color: K.yellow, r: 6 });
    var lp1 = S.tex([2.6, -0.9], 'p_1', { color: K.green, size: 0.8 }), lp2 = S.tex([5.9, 1.1], 'p_2 > p_1', { color: K.orange, size: 0.8 });

    S.step('Bể chứa khí ống lồng gồm một bể nước, một chuông úp ngược (có mái) và một đốt hình trụ bao ngoài chuông. Khi chưa có khí, chuông và đốt tì trên giá đỡ ở đáy bể.',
      [S.fadeIn(water), S.create(tank), S.create([l2a, l2b], { delay: 0.4 }), S.create(bell, { delay: 0.7, dur: 1.3 }), S.write([lb, lw], { delay: 1.4 })]);
    S.step('Bơm khí vào dưới chuông. Chuông nổi lên, khí chiếm chỗ của nước; mép dưới chuông vẫn ngập nước nên khí không thoát ra được.',
      [S.create(pipe), S.fadeIn(gas, { delay: 0.3 }), S.transform(bell, bellPts(2.4), { delay: 0.4, dur: 2 }), S.transform(gas, [[-6.0, -1.85], [-2.6, -1.85], [-2.6, 0], [-2.6, 0], [-2.6, 1.2], [-6.0, 1.2], [-6.0, 0], [-6.0, 0]], { delay: 0.4, dur: 2 }), S.move(lb, [-4.3, 2.55], { delay: 0.4, dur: 2 })]);
    S.step('Chuông đứng cân bằng khi áp lực khí nhân tiết diện đỡ được trọng lượng chuông: $p A_1 = G_1$. Áp lực bằng $G_1/A_1$, không phụ thuộc lượng khí trong chuông.',
      [S.fadeOut(lb, { dur: 0.4 }), S.create(G1), S.write(lG1, { delay: 0.3 }), S.create(PA, { delay: 0.5 }), S.write(lPA, { delay: 0.8 }), S.write(f1, { delay: 1.2 }),
        S.create(ax, { delay: 1.4 }), S.write([lV, lp], { delay: 1.6 }), S.create(st1, { delay: 1.8, dur: 1.4 }), S.fadeIn(dot, { delay: 1.8 }), S.move(dot, [4.2, -1.4], { delay: 1.8, dur: 1.4 }), S.write(lp1, { delay: 2.6 })]);
    S.step('Vì khí có áp lực dư, mặt nước bên trong chuông bị đẩy xuống thấp hơn mặt nước bên ngoài một đoạn $\\Delta h = p/\\gamma_w$. Nước phải đủ sâu hơn $\\Delta h$ để giữ kín.',
      [S.create(wIn), S.create(dhA, { delay: 0.4 }), S.write(dhL, { delay: 0.6 }), S.write(f2, { delay: 1 })]);
    S.step('Khi chuông lên hết hành trình, máng nước ở mép dưới chuông móc vào gờ trên của đốt thứ hai và kéo đốt này lên theo. Khí bây giờ đỡ cả hai, trên tiết diện lớn hơn $A_2$.',
      [S.fadeOut([G1, lG1, PA, lPA, dhA, dhL, wIn], { dur: 0.6 }), S.transform(bell, bellPts(4.7), { delay: 0.5, dur: 2 }), S.transform(l2a, liftL(2.3), { delay: 0.5, dur: 2 }), S.transform(l2b, liftR(2.3), { delay: 0.5, dur: 2 }),
        S.transform(gas, [[-6.4, -1.95], [-2.2, -1.95], [-2.2, 1.0], [-2.6, 1.0], [-2.6, 3.5], [-6.0, 3.5], [-6.0, 1.0], [-6.4, 1.0]], { delay: 0.5, dur: 2 }),
        S.retex(f1, 'p_2 = \\dfrac{G_1 + G_2}{A_2}', { delay: 2.4 }), S.set(f1, { color: K.orange }, { delay: 2.4, dur: 0.3 })]);
    S.step('Áp lực nhảy lên một bậc rồi lại giữ không đổi trong suốt hành trình của đốt thứ hai. Đồ thị áp lực theo thể tích khí có dạng bậc thang; đối trọng đặt trên chuông dùng để điều chỉnh các bậc.',
      [S.create(jump), S.move(dot, [4.2, 0.6], { delay: 0.3, dur: 0.6 }), S.create(st2, { delay: 0.9, dur: 1.4 }), S.move(dot, [7.6, 0.6], { delay: 0.9, dur: 1.4 }), S.write(lp2, { delay: 1.6 })], { wait: 1 });
  }
});
