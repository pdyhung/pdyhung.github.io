/* Hoạt hình ch10 bài 3: nối chồng cốt dọc cột tại chân cột tầng trên, chiều dài nối theo TCVN và ACI, đai dày ở vùng nối */
GeoAnim.register('ch10_noi_chong', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var xL = -7.6, xR = -5.4, ys = -1.0, yt = -0.35;     // mép cột, sàn (mặt dưới ys, mặt trên yt)
    var colLo = S.polygon([[xL, -4.4], [xR, -4.4], [xR, ys], [xL, ys]], { color: K.white, width: 2, fill: K.grey, fillOpacity: 0.12 });
    var slab = S.polygon([[-8.4, ys], [-3.9, ys], [-3.9, yt], [-8.4, yt]], { color: K.white, width: 2, fill: K.grey, fillOpacity: 0.3 });
    var colUp = S.polygon([[xL, yt], [xR, yt], [xR, 4.4], [xL, 4.4]], { color: K.white, width: 2, fill: K.grey, fillOpacity: 0.12 });
    var bL = xL + 0.3, bR = xR - 0.3, crank = 0.18, lap = 2.6;
    // thanh cột dưới: thẳng đến dưới sàn rồi bẻ xiên vào trong, kéo dài lên trên sàn một đoạn lap
    var barLo1 = S.polyline([[bL, -4.4], [bL, yt - 0.25], [bL + crank, yt + 0.25], [bL + crank, yt + lap]], { color: K.blue, width: 3.5 });
    var barLo2 = S.polyline([[bR, -4.4], [bR, yt - 0.25], [bR - crank, yt + 0.25], [bR - crank, yt + lap]], { color: K.blue, width: 3.5 });
    var barUp1 = S.segment([bL, yt + 0.05], [bL, 4.4], { color: K.yellow, width: 3.5 });
    var barUp2 = S.segment([bR, yt + 0.05], [bR, 4.4], { color: K.yellow, width: 3.5 });
    var ties = [], y;
    for (y = -4.1; y < ys - 0.1; y += 0.75) ties.push(S.segment([xL + 0.15, y], [xR - 0.15, y], { color: K.orange, width: 2 }));
    var tiesLap = [];
    for (y = yt + 0.25; y < yt + lap; y += 0.4) tiesLap.push(S.segment([xL + 0.15, y], [xR - 0.15, y], { color: K.orange, width: 2 }));
    var tiesUp = [];
    for (y = yt + lap + 0.45; y < 4.3; y += 0.75) tiesUp.push(S.segment([xL + 0.15, y], [xR - 0.15, y], { color: K.orange, width: 2 }));
    var dim = S.segment([xR + 0.45, yt + 0.05], [xR + 0.45, yt + lap], { color: K.yellow, width: 2.5 });
    var dimT = S.tex([xR + 0.7, yt + lap / 2], 'l_l', { color: K.yellow, size: 0.95, anchor: 'left' });
    var lab1 = S.tex([-4.4, -3.2], '\\text{thanh cột dưới}', { color: K.blue, size: 0.65, anchor: 'left' });
    var lab2 = S.tex([-4.4, 3.4], '\\text{thanh cột trên}', { color: K.yellow, size: 0.65, anchor: 'left' });
    var lab3 = S.tex([-3.7, yt - 0.2], '\\text{bẻ xiên}', { color: K.blue, size: 0.65, anchor: 'left' });
    var labT = S.tex([-4.4, yt + lap - 0.2], '\\text{đai dày hơn}', { color: K.orange, size: 0.65, anchor: 'left' });
    var t0 = S.tex([3.8, 3.9], '\\text{TCVN 5574:2018}', { color: K.blue, size: 0.75 });
    var t1 = S.tex([3.8, 2.9], 'l_{0,an} = \\dfrac{R_s d}{4 R_{bond}},\\ \\ R_{bond} = 2{,}5 R_{bt}', { color: K.white, size: 0.72 });
    var t2 = S.tex([3.8, 1.6], 'l_{0,an} = \\dfrac{350 \\cdot 22}{4 \\cdot 2{,}625} = 733\\ \\text{mm}', { color: K.white, size: 0.68 });
    var t3 = S.tex([3.8, 0.5], '\\text{nối nén: } l_l = 0{,}9 \\cdot 733 = 660\\ \\text{mm}', { color: K.blue, size: 0.72 });
    var a0 = S.tex([3.8, -0.9], '\\text{ACI 318-19}', { color: K.orange, size: 0.75 });
    var a1 = S.tex([3.8, -1.9], '\\text{nối nén: } 0{,}071 f_y d_b = 0{,}071 \\cdot 420 \\cdot 22', { color: K.white, size: 0.68 });
    var a2 = S.tex([3.8, -2.9], '= 656\\ \\text{mm} \\ \\ (\\ge 300\\ \\text{mm})', { color: K.green, size: 0.72 });
    var a3 = S.tex([3.8, -4.0], '\\text{nếu có thể chịu kéo: } 1{,}3\\,l_d = 1335\\ \\text{mm}', { color: K.red, size: 0.68 });
    S.step('Cột tầng dưới, sàn và cột tầng trên. Cốt dọc cột dưới được đổ bê tông trước, chừa đầu thép nhô lên khỏi mặt sàn để nối với cột trên.',
      [S.create(colLo), S.create(slab, { delay: 0.3 }), S.create(colUp, { delay: 0.6 }), S.create([barLo1, barLo2], { delay: 0.9 }), S.write(lab1, { delay: 1.4 })], { wait: 0.3 });
    S.step('Ngay dưới mặt sàn, thanh cột dưới được bẻ xiên vào trong một đoạn bằng khoảng một đường kính thanh, để thanh cột trên đặt sát bên ngoài mà vẫn giữ đúng lớp bê tông bảo vệ.',
      [S.write(lab3), S.indicate([barLo1, barLo2], { delay: 0.4 })]);
    S.step('Thanh cột trên đặt cạnh thanh cột dưới. Lực truyền từ thanh này sang thanh kia qua bê tông bao quanh, trên suốt chiều dài nối chồng $l_l$.',
      [S.create([barUp1, barUp2]), S.write(lab2, { delay: 0.5 }), S.create(dim, { delay: 0.8 }), S.write(dimT, { delay: 1.1 })], { wait: 0.3 });
    S.step('Trong vùng nối, số thanh gấp đôi và bê tông bị ép mạnh, nên cốt đai đặt dày hơn để giữ hai thanh và chống tách bê tông.',
      [S.create(ties.concat(tiesUp)), S.create(tiesLap, { delay: 0.5 }), S.write(labT, { delay: 0.9 })]);
    S.step('Theo TCVN, chiều dài neo cơ sở bằng $R_s d/(4R_{bond})$. Thanh Φ22 bê tông B25 có $l_{0,an}$ khoảng 733 mm, nối chồng chịu nén lấy 0,9 lần, tức 660 mm.',
      [S.write(t0), S.write(t1, { delay: 0.4 }), S.write(t2, { delay: 1.4 }), S.write(t3, { delay: 2.4 })], { wait: 0.4 });
    S.step('Theo ACI, nối chồng chịu nén với thép Grade 420 bằng $0{,}071f_yd_b$, khoảng 656 mm. Nếu tổ hợp nào đó làm thanh chịu kéo, phải dùng nối chịu kéo loại B, dài gấp đôi.',
      [S.write(a0), S.write(a1, { delay: 0.4 }), S.write(a2, { delay: 1.4 }), S.write(a3, { delay: 2.4 }), S.indicate(dim, { delay: 3 })], { wait: 1.2 });
  }
});
