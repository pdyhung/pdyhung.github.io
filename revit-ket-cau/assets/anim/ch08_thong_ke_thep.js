/* Hoạt hình ch08 b2: chiều dài cắt thép có đoạn nối và khối lượng TKL */
GeoAnim.register('ch08_thong_ke_thep', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var LIM = 11700, L = 12400, d = 20, k = 35, Q = 2, N = 3;
    var nj = Math.floor(L / LIM), lap = nj * k * d, cd = L + lap;
    var TD = cd * Q * N / 1000, kgm = 7850 * Math.PI * Math.pow(d / 2000, 2), TKL = kgm * TD;
    var F = function (x, n) { return S.fmt(x, n); };
    function X(mm) { return mm / 1000 - 7; }
    var yA = 3.4, yB = 1.9, yC = 0.6;

    // trục thước (m)
    var ax = S.segment([X(0), 4.4], [X(14000), 4.4], { color: K.grey, width: 2 });
    var tk = [];
    for (var m = 0; m <= 14; m += 2) { tk.push(S.segment([X(m * 1000), 4.4], [X(m * 1000), 4.2], { color: K.grey, width: 2 })); tk.push(S.tex([X(m * 1000), 4.7], String(m), { color: K.muted, size: 0.6 })); }
    var unit = S.text([7.3, 4.7], 'm', { color: K.muted, size: 0.7 });

    var stock = S.segment([X(0), yA], [X(LIM), yA], { color: K.green, width: 9 });
    var stockL = S.tex([X(LIM / 2), yA + 0.6], '\\text{Thép nguyên cây: } 11\\,700\\text{ mm}', { color: K.green, size: 0.8 });
    var need = S.segment([X(0), yB], [X(L), yB], { color: K.blue, width: 9 });
    var needL = S.tex([X(L / 2), yB + 0.6], 'L = 12\\,400\\text{ mm (Bar Length)}', { color: K.blue, size: 0.8 });
    var over = S.segment([X(LIM), yB], [X(L), yB], { color: K.red, width: 9 });
    var overL = S.tex([X(L) + 0.2, yB - 0.65], '\\text{thiếu } ' + (L - LIM) + '\\text{ mm}', { color: K.red, size: 0.75 });
    var gate = S.segment([X(LIM), 4.4], [X(LIM), 0.1], { color: K.yellow, width: 1.5, dash: 6 });

    // hai thanh nối
    var b1 = S.segment([X(0), yC], [X(LIM), yC], { color: K.green, width: 9 });
    var b2 = S.segment([X(LIM - lap), yC - 0.55], [X(L), yC - 0.55], { color: K.orange, width: 9 });
    var lapB = S.polygon([[X(LIM - lap), yC - 0.9], [X(LIM), yC - 0.9], [X(LIM), yC + 0.35], [X(LIM - lap), yC + 0.35]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.18, width: 1.5, dash: 5 });
    var lapL = S.tex([X(LIM - lap / 2), yC - 1.55], 'k\\cdot d = ' + k + '\\cdot ' + d + ' = ' + lap + '\\text{ mm}', { color: K.yellow, size: 0.8 });
    var cdL = S.tex([0, -1.3], 'CD/CK = ' + L + ' + ' + nj + '\\cdot ' + k + '\\cdot ' + d + ' = ' + cd + '\\text{ mm}', { color: K.yellow, size: 1.2 });

    // công thức
    var fm = S.tex([0, -2.5], 'TD = CD/CK\\cdot Quantity\\cdot SoCK = ' + F(cd / 1000, 2) + '\\cdot ' + Q + '\\cdot ' + N + ' = ' + F(TD, 1) + '\\text{ m}', { color: K.white, size: 1 });
    var fm2 = S.tex([0, -3.8], 'TKL = 7850\\cdot TD\\cdot \\pi\\Big(\\tfrac{d}{2}\\Big)^2 = ' + F(kgm, 3) + '\\cdot ' + F(TD, 1) + ' \\approx ' + F(TKL, 1) + '\\text{ kg}', { color: K.yellow, size: 1 });

    // thanh dài 24 000
    var L2 = 24000, d2 = 25, nj2 = Math.floor(L2 / LIM), cd2 = L2 + nj2 * k * d2;
    var yD = -1.2, segs = [], joints = [];
    var cuts = [0, LIM, 2 * LIM, L2];
    var colsX = [K.green, K.orange, K.green];
    for (var i = 0; i < 3; i++) segs.push(S.segment([X(cuts[i] / 2 + (i ? 0 : 0)) , yD], [X(cuts[i] / 2), yD], { color: K.green }));
    var X2 = function (mm) { return mm / 2000 - 7; };
    var seg24 = [S.segment([X2(0), yD], [X2(LIM), yD], { color: K.green, width: 9 }),
      S.segment([X2(LIM), yD], [X2(2 * LIM), yD], { color: K.orange, width: 9 }),
      S.segment([X2(2 * LIM), yD], [X2(L2), yD], { color: K.teal, width: 9 })];
    var jt = [S.polygon([[X2(LIM) - 0.12, yD - 0.4], [X2(LIM) + 0.12, yD - 0.4], [X2(LIM) + 0.12, yD + 0.4], [X2(LIM) - 0.12, yD + 0.4]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.5 }),
      S.polygon([[X2(2 * LIM) - 0.12, yD - 0.4], [X2(2 * LIM) + 0.12, yD - 0.4], [X2(2 * LIM) + 0.12, yD + 0.4], [X2(2 * LIM) - 0.12, yD + 0.4]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.5 })];
    var l24 = S.tex([0, 0.4], 'L = 24\\,000\\text{ mm},\\ \\Phi 25:\\ \\lfloor 24000/11700\\rfloor = ' + nj2 + '\\text{ mối nối}', { color: K.teal, size: 0.9 });
    var l24b = S.tex([0, -2.4], 'CD/CK = 24000 + ' + nj2 + '\\cdot 35\\cdot 25 = ' + cd2 + '\\text{ mm}', { color: K.yellow, size: 1.1 });

    S.step('Thép ngoài thị trường dài nhiều nhất <b>11 700 mm</b>. Hãy thử chạy một thanh thép chủ qua ba nhịp dầm.',
      [S.create([ax, tk, unit]), S.create(stock, { delay: 0.5 }), S.write(stockL, { delay: 1.2 })]);
    S.step('Trong mô hình, thanh chạy suốt dầm có <b>Bar Length</b> $L = 12\\,400$ mm: vượt ngưỡng $11\\,700$ mm.',
      [S.create(need), S.create(gate, { delay: 0.5 }), S.create(over, { delay: 1 }), S.write([needL, overL], { delay: 1.2 })]);
    S.step('Phải dùng hai cây thép và <b>nối chồng</b>. Đoạn nối dài $k \\cdot d$, với $k = 35$ khi $d \\ge 10$ mm.',
      [S.fadeOut([stock, stockL, need, needL, over, overL], { dur: 0.5 }), S.create(b1, { delay: 0.5 }), S.create(b2, { delay: 1 }), S.create(lapB, { delay: 1.8 }), S.write(lapL, { delay: 2 })]);
    S.step('Chiều dài cắt thật cộng thêm đoạn nối: $CD/CK = L + \\lfloor L/11700 \\rfloor \\cdot k \\cdot d$ khi $L > 11700$.',
      [S.write(cdL)], { wait: 1 });
    S.step('Nhân với số thanh trong một cấu kiện ($Quantity = ' + Q + '$) và số cấu kiện giống nhau ($SoCK = ' + N + '$) được tổng chiều dài $TD$.',
      [S.fadeOut([gate, lapB, lapL, b1, b2], { dur: 0.5 }), S.move ? S.wait(0) : S.wait(0), S.write(fm, { delay: 0.7 })], { wait: 1 });
    S.step('Khối lượng: $TKL = 7850 \\cdot TD \\cdot \\pi (d/2)^2$. Với $\\Phi 20$ ta có ' + F(kgm, 3) + ' kg/m, nên $TKL \\approx ' + F(TKL, 1) + '$ kg.',
      [S.write(fm2)], { wait: 1.5 });
    S.step('Thanh dài $24\\,000$ mm, $\\Phi 25$: $\\lfloor 24000/11700 \\rfloor = ' + nj2 + '$ mối nối, cứ mỗi mối cộng thêm $35 \\cdot 25$ mm.',
      [S.fadeOut([cdL, fm, fm2, ax, tk, unit], { dur: 0.5 }), S.create(seg24, { delay: 0.5 }), S.fadeIn(jt, { delay: 1.5 }), S.write(l24, { delay: 1.2 }), S.write(l24b, { delay: 2.2 })]);
    S.step('<b>Tổng kết:</b> chỉ khi $L > 11\\,700$ mm mới có đoạn nối; thêm trường tính toán <i>CD/CK</i> để bảng cộng đúng thép nối.',
      [S.indicate([l24b], { dur: 1.2 })], { wait: 1.5 });
  }
});
