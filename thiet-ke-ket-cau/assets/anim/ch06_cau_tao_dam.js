/* Hoạt hình ch06 bài 1: cấu tạo dầm nhà phố — thép góc, thép tăng cường, đai 0,25L-0,5L-0,25L, a và số thanh một lớp */
GeoAnim.register('ch06_cau_tao_dam', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var X0 = -6, X1 = 6, Z = 3, i, x;
    // ---- dầm nhìn dọc ----
    var beam = S.polygon(rect(X0, -0.7, X1, 0.7), { color: K.grey, fill: K.grey, fillOpacity: 0.15, width: 2.5 });
    var colL = S.polygon(rect(-6.8, -3, X0, 3), { color: K.muted, fill: K.muted, fillOpacity: 0.25, width: 2 });
    var colR = S.polygon(rect(X1, -3, 6.8, 3), { color: K.muted, fill: K.muted, fillOpacity: 0.25, width: 2 });
    var title = S.text([0, 4.3], 'Dầm một nhịp, nhìn dọc theo dầm', { color: K.muted, size: 0.8 });
    var corners = [S.segment([X0 + 0.1, 0.5], [X1 - 0.1, 0.5], { color: K.blue, width: 4 }),
      S.segment([X0 + 0.1, -0.5], [X1 - 0.1, -0.5], { color: K.blue, width: 4 })];
    var lCorner = S.text([0, 2.4], '4 thép góc chạy suốt chiều dài dầm', { color: K.blue, size: 0.75 });
    var topExtra = [S.segment([X0 + 0.1, 0.32], [X0 + Z, 0.32], { color: K.orange, width: 4 }),
      S.segment([X1 - Z, 0.32], [X1 - 0.1, 0.32], { color: K.orange, width: 4 })];
    var lTop = S.text([-3.4, 1.4], 'tăng cường lớp trên, cắt tại $0{,}25L$', { color: K.orange, size: 0.75 });
    var botExtra = S.segment([X0 + Z, -0.32], [X1 - Z, -0.32], { color: K.green, width: 4 });
    var lBot = S.text([0, -3.2], 'tăng cường lớp dưới giữa nhịp, dừng cách gối $0{,}25L$', { color: K.green, size: 0.75 });
    var st = [];
    for (x = X0 + 0.2; x <= X0 + Z + 0.001; x += 0.3) st.push(x);
    for (x = X0 + Z + 0.45; x < X1 - Z - 0.1; x += 0.45) st.push(x);
    for (x = X1 - Z; x <= X1 - 0.19; x += 0.3) st.push(x);
    var stir = st.map(function (v) { return S.segment([v, -0.64], [v, 0.64], { color: K.purple, width: 2.5 }); });
    var dimY = -1.35;
    var dims = [S.segment([X0, dimY], [X0 + Z, dimY], { color: K.white, width: 2 }), S.segment([X0 + Z, dimY], [X1 - Z, dimY], { color: K.white, width: 2 }),
      S.segment([X1 - Z, dimY], [X1, dimY], { color: K.white, width: 2 }),
      S.segment([X0, dimY - 0.15], [X0, dimY + 0.15], { color: K.white, width: 2 }), S.segment([X0 + Z, dimY - 0.15], [X0 + Z, dimY + 0.15], { color: K.white, width: 2 }),
      S.segment([X1 - Z, dimY - 0.15], [X1 - Z, dimY + 0.15], { color: K.white, width: 2 }), S.segment([X1, dimY - 0.15], [X1, dimY + 0.15], { color: K.white, width: 2 })];
    var dl = [S.tex([X0 + Z / 2, -1.75], '0{,}25L', { size: 0.8 }), S.tex([0, -1.75], '0{,}5L', { size: 0.8 }), S.tex([X1 - Z / 2, -1.75], '0{,}25L', { size: 0.8 })];
    var ds = [S.tex([X0 + Z / 2, -2.3], '\\phi6a100', { color: K.purple, size: 0.8 }), S.tex([0, -2.3], '\\phi6a150', { color: K.purple, size: 0.8 }),
      S.tex([X1 - Z / 2, -2.3], '\\phi6a100', { color: K.purple, size: 0.8 })];
    var lStir = S.text([0, -3.9], 'đai 2 nhánh: dày ở hai đầu (lực cắt lớn), thưa ở giữa', { color: K.purple, size: 0.75 });
    var elev = [beam, colL, colR, title, corners, lCorner, topExtra, lTop, botExtra, lBot, stir, dims, dl, ds, lStir];

    // ---- mặt cắt ngang (1 đơn vị = 50 mm) ----
    var ox = -6, oy = -3.5, b = 200, h = 400, c = 20, dw = 8, d = 16, u = 1 / 50;
    var a = c + dw + d / 2, h0 = h - 40;
    var bin = b - 2 * (c + dw), nmax = Math.floor((bin + 25) / (d + 25)), gap5 = (bin - 5 * d) / 4;
    var secC = S.polygon(rect(ox, oy, ox + b * u, oy + h * u), { color: K.grey, fill: K.grey, fillOpacity: 0.15, width: 2.5 });
    var secS = S.polygon(rect(ox + c * u, oy + c * u, ox + (b - c) * u, oy + (h - c) * u), { color: K.purple, width: 3 });
    var r = d * u / 2, xa = ox + a * u, xb = ox + (b - a) * u, yb = oy + a * u, yt = oy + (h - a) * u;
    function bars(n, y, col) {
      var arr = [];
      for (var k = 0; k < n; k++) arr.push(S.circle([n === 1 ? xa : xa + k * (xb - xa) / (n - 1), y], r, { color: col, fill: col, fillOpacity: 0.9, width: 1.5 }));
      return arr;
    }
    var topB = bars(2, yt, K.blue), bot4 = bars(4, yb, K.blue), bot5 = bars(5, yb, K.red);
    var secT = S.text([ox + b * u / 2, 4.75], 'Mặt cắt $200 \\times 400$', { color: K.muted, size: 0.75 });
    var dA = S.arrow([ox + b * u + 0.5, oy], [ox + b * u + 0.5, yb], { color: K.yellow, width: 2 });
    var lA = S.tex([ox + b * u + 0.95, oy + 0.4], 'a', { color: K.yellow, size: 0.9 });
    var dH = S.arrow([ox + b * u + 1.4, oy + h * u], [ox + b * u + 1.4, yb], { color: K.green, width: 2 });
    var lH = S.tex([ox + b * u + 1.85, 0.5], 'h_0', { color: K.green, size: 0.9 });
    var fx = 0.6;
    var f1 = S.tex([fx, 3.6], 'a = c + d_w + \\dfrac{d}{2} = ' + c + '+' + dw + '+' + d / 2 + ' = ' + a, { size: 0.85, anchor: 'left' });
    var f2 = S.tex([fx, 2.5], '\\Rightarrow a \\approx 40\\ \\mathrm{mm},\\quad h_0 = ' + h + ' - 40 = ' + h0 + '\\ \\mathrm{mm}', { color: K.green, size: 0.85, anchor: 'left' });
    var f3 = S.tex([fx, 0.9], 'b_{lot} = ' + b + ' - 2(' + c + '+' + dw + ') = ' + bin + '\\ \\mathrm{mm}', { size: 0.85, anchor: 'left' });
    var f4 = S.tex([fx, -0.2], 'n \\le \\dfrac{' + bin + ' + 25}{' + d + ' + 25} = ' + S.fmt((bin + 25) / (d + 25), 2) + ' \\Rightarrow n = ' + nmax, { color: K.blue, size: 0.85, anchor: 'left' });
    var f5 = S.tex([fx, -1.5], '5\\phi16:\\ \\text{khe} = ' + gap5 + ' < 25\\ \\mathrm{mm}\\ \\times', { color: K.red, size: 0.85, anchor: 'left' });
    var sum = S.tex([fx, -3.1], '\\text{Đủ thép} \\ne \\text{nhét được}:\\ \\text{xếp hai lớp}', { color: K.yellow, size: 0.85, anchor: 'left' });

    S.step('Dầm nhà phố thường là dầm <b>một khung, một nhịp</b>, kê giữa hai cột. Hãy xem bên trong dầm có gì.',
      [S.create(colL), S.create(colR), S.create(beam, { delay: 0.3 }), S.write(title, { delay: 0.6 })]);
    S.step('Bốn <b>thép góc</b> (2 trên, 2 dưới) luôn chạy suốt chiều dài dầm, làm khung giữ đai.',
      [S.create(corners[0]), S.create(corners[1], { delay: 0.3 }), S.write(lCorner, { delay: 0.6 })]);
    S.step('Ở hai gối mô-men âm, thớ trên chịu kéo: thêm <b>thép tăng cường lớp trên</b>, cắt tại $0{,}25L$ tính từ gối.',
      [S.create(topExtra[0]), S.create(topExtra[1], { delay: 0.2 }), S.write(lTop, { delay: 0.6 })]);
    S.step('Giữa nhịp mô-men dương, thớ dưới chịu kéo: thêm <b>thép tăng cường lớp dưới</b>, dừng cách gối khoảng $0{,}25L$.',
      [S.create(botExtra), S.write(lBot, { delay: 0.6 })]);
    S.step('Lực cắt lớn nhất sát gối, nên <b>thép đai</b> chia ba vùng $0{,}25L - 0{,}5L - 0{,}25L$: dày ở hai đầu, thưa ở giữa.',
      [S.lag(stir.map(function (s) { return S.create(s, { dur: 0.4 }); }), 0.04), S.create(dims, { delay: 1.2 }), S.write(dl, { delay: 1.6 }), S.write(ds, { delay: 2 }), S.write(lStir, { delay: 2.4 })]);
    S.step('Cắt ngang dầm $200 \\times 400$: vòng đai ôm bên ngoài, thép dọc nằm ở bốn góc. Từ mặt dưới đến trọng tâm thép là khoảng cách <b>$a$</b>.',
      [S.fadeOut(elev, { dur: 0.7 }), S.create(secC, { delay: 0.8 }), S.create(secS, { delay: 1.1 }), S.fadeIn(topB, { delay: 1.5, scale: 0.2 }), S.fadeIn(bot4, { delay: 1.7, scale: 0.2 }),
        S.write(secT, { delay: 1.2 }), S.create(dA, { delay: 2 }), S.write(lA, { delay: 2.2 })], { wait: 0.8 });
    S.step('Với lớp bảo vệ $c = ' + c + '$, đai $\\phi' + dw + '$, thép $\\phi' + d + '$: $a = ' + a + '$, làm tròn <b>$a = 40$ mm</b>, nên chiều cao làm việc $h_0 = ' + h0 + '$ mm.',
      [S.create(dH), S.write(lH, { delay: 0.3 }), S.write(f1, { delay: 0.5 }), S.write(f2, { delay: 1.4 })]);
    S.step('Một lớp đặt được mấy thanh? Bề rộng lọt lòng đai là $' + bin + '$ mm; khe hở tịnh tối thiểu 25 mm, nên tối đa <b>' + nmax + '$\\phi16$</b> một lớp.',
      [S.write(f3), S.write(f4, { delay: 0.9 }), S.indicate(bot4, { delay: 1.5 })]);
    S.step('Nhét thử 5 thanh: khe hở chỉ còn ' + gap5 + ' mm, khó đổ bê tông. Vậy <b>đủ thép chưa chắc nhét được</b>: phải xếp hai lớp hoặc tăng tiết diện.',
      [S.fadeOut(bot4, { dur: 0.4 }), S.create(bot5, { delay: 0.5 }), S.write(f5, { delay: 0.8 }), S.write(sum, { delay: 1.6 }), S.indicate(sum, { delay: 2.2 })], { wait: 1.2 });
  }
});
