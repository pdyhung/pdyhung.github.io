/* Hoạt hình ch07 bài 1: Callout View đài móng và lưới thép lớp dưới */
GeoAnim.register('ch07_dai_mong_callout', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var Bx = 1600, By = 2000, Hd = 800, cv = 50, d = 16, s = 200, hk = 300;
    var nx = Math.ceil((By - 2 * cv) / s - 1e-9) + 1, ny = Math.ceil((Bx - 2 * cv) / s - 1e-9) + 1;
    var lx = Bx - 2 * cv + 2 * hk, ly = By - 2 * cv + 2 * hk;
    var kgm = 0.00617 * d * d, len = (nx * lx + ny * ly) / 1000, kg = len * kgm, V = Bx * By * Hd / 1e9, hl = kg / V;
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    // mặt bằng móng 1:100: lưới trục + 6 đài nhỏ (M1 ở góc trên trái)
    var axes = [], foot = [], i, j;
    for (i = 0; i < 3; i++) axes.push(S.segment([-6.8 + i * 3, -3.6], [-6.8 + i * 3, 3.9], { color: K.grey, dash: 8, width: 1.5 }));
    for (j = 0; j < 2; j++) axes.push(S.segment([-7.6, 2.4 - j * 4.4], [-0.6, 2.4 - j * 4.4], { color: K.grey, dash: 8, width: 1.5 }));
    var M1 = S.polygon(rect(-6.8 - 0.32, 2.4 - 0.4, -6.8 + 0.32, 2.4 + 0.4), { color: K.white, fill: K.white, fillOpacity: 0.2, width: 2.5 });
    for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) if (i + j > 0)
      foot.push(S.polygon(rect(-6.8 + i * 3 - 0.32, 2.4 - j * 4.4 - 0.4, -6.8 + i * 3 + 0.32, 2.4 - j * 4.4 + 0.4), { color: K.white, fill: K.white, fillOpacity: 0.2, width: 2.5 }));
    var tM1 = S.tex([-6.8, 3.2], 'M1', { color: K.white, size: 0.8 });
    var t100 = S.tex([-4, -4.4], '\\text{Mặt bằng móng, tỉ lệ } 1:100', { color: K.muted, size: 0.75 });
    var frame = S.polygon(rect(-7.6, 1.5, -6.0, 3.3), { color: K.yellow, width: 3, dash: 9 });
    var tCall = S.tex([-4.2, 3.9], '\\text{Callout View}', { color: K.yellow, size: 0.85 });
    // đài phóng to
    var k = 3.6 / 1000, cx = -3.6, w = Bx * k, h = By * k, ck = cv * k;
    var big = rect(cx - w / 2, -h / 2, cx + w / 2, h / 2), bigFrame = rect(-7.1, -4.15, -0.1, 4.15);
    var tScale = S.tex([-3.6, 4.65], '\\text{Callout: tỉ lệ } 1:20', { color: K.yellow, size: 0.8 });
    var tDim = S.tex([cx, -3.88], 'B_x \\times B_y = 1600 \\times 2000', { color: K.white, size: 0.7 });
    var cover = S.polygon(rect(cx - w / 2 + ck, -h / 2 + ck, cx + w / 2 - ck, h / 2 - ck), { color: K.orange, width: 2, dash: 7 });
    var tCov = S.tex([cx, 0], 'c = 50', { color: K.orange, size: 0.8 });
    var bx = [], by = [], y0 = -h / 2 + ck, y1 = h / 2 - ck, x0 = cx - w / 2 + ck, x1 = cx + w / 2 - ck;
    for (i = 0; i < nx; i++) bx.push(S.segment([x0, y0 + i * (y1 - y0) / (nx - 1)], [x1, y0 + i * (y1 - y0) / (nx - 1)], { color: K.blue, width: 3 }));
    for (i = 0; i < ny; i++) by.push(S.segment([x0 + i * (x1 - x0) / (ny - 1), y0 + 0.07], [x0 + i * (x1 - x0) / (ny - 1), y1 - 0.07], { color: K.green, width: 3 }));
    var px = 1.4;
    var f1 = S.tex([px, 3.6], 'n_x = \\left\\lceil \\dfrac{1900}{200} \\right\\rceil + 1 = ' + nx, { color: K.blue, size: 0.85, anchor: 'left' });
    var f2 = S.tex([px, 2.5], 'L_x = 1600 - 100 + 600 = ' + lx + '\\ \\text{mm}', { color: K.blue, size: 0.85, anchor: 'left' });
    var f3 = S.tex([px, 1.1], 'n_y = \\left\\lceil \\dfrac{1500}{200} \\right\\rceil + 1 = ' + ny, { color: K.green, size: 0.85, anchor: 'left' });
    var f4 = S.tex([px, 0], 'L_y = 2000 - 100 + 600 = ' + ly + '\\ \\text{mm}', { color: K.green, size: 0.85, anchor: 'left' });
    var f5 = S.tex([px, -1.4], '\\sum L = ' + S.fmt(len, 2) + '\\ \\text{m}', { size: 0.85, anchor: 'left' });
    var f6 = S.tex([px, -2.5], 'm = ' + S.fmt(len, 2) + ' \\cdot ' + S.fmt(kgm, 3) + ' \\approx ' + S.fmt(kg, 1) + '\\ \\text{kg}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var f7 = S.tex([px, -3.6], '\\dfrac{m}{V} \\approx ' + S.fmt(hl, 1) + '\\ \\text{kg/m}^3', { color: K.yellow, size: 0.9, anchor: 'left' });
    var fs = S.tex([px, 4.4], '\\text{Lưới thép lớp dưới}', { color: K.white, size: 0.85, anchor: 'left' });

    S.step('Mặt bằng móng vẽ ở tỉ lệ $1:100$: mỗi đài chỉ nhỏ như hạt gạo, không thể ghi nổi hàng chục thanh thép.',
      [S.lag(S.create(axes), 0.1), S.create(M1, { delay: 0.5 }), S.lag(S.create(foot), 0.1, 0.6), S.write(tM1, { delay: 0.8 }), S.write(t100, { delay: 1 })]);
    S.step('Ta khoanh riêng đài $M1$ bằng một <b>Callout View</b>: một khung chữ nhật trích từ view cha.',
      [S.create(frame), S.write(tCall, { delay: 0.5 })]);
    S.step('View con được phóng to sang tờ riêng với <b>tỉ lệ riêng</b> $1:20$; view cha vẫn giữ nguyên $1:100$.',
      [S.fadeOut(axes.concat(foot, [tM1, t100, tCall]), { dur: 0.6 }), S.transform(M1, big, { dur: 1.6, delay: 0.3 }), S.transform(frame, bigFrame, { dur: 1.6, delay: 0.3 }),
       S.write(tScale, { delay: 1.8 }), S.write(tDim, { delay: 2 })]);
    S.step('Trước khi đặt thép, gán <b>lớp bê tông bảo vệ</b> $c = 50$ mm: mọi thanh nằm trong đường nét đứt này.',
      [S.create(cover), S.write(tCov, { delay: 0.6 }), S.fadeIn(fs, { delay: 0.4 })]);
    S.step('Lớp dưới, các thanh song song trục $X$ trải trên cạnh $B_y$: số thanh $n_x = \\lceil 1900/200 \\rceil + 1 = ' + nx + '$.',
      [S.fadeOut(tCov, { dur: 0.3 }), S.lag(S.create(bx, { dur: 0.5 }), 0.12), S.write(f1, { delay: 1.4 }), S.write(f2, { delay: 2.2 })]);
    S.step('Các thanh song song trục $Y$ trải trên cạnh $B_x$: $n_y = ' + ny + '$ thanh, mỗi thanh dài $' + ly + '$ mm (đã tính hai đoạn bẻ $h_k = 300$).',
      [S.lag(S.create(by, { dur: 0.5 }), 0.12), S.write(f3, { delay: 1.2 }), S.write(f4, { delay: 2 })]);
    S.step('Tổng chiều dài $' + nx + ' \\cdot 2{,}1 + ' + ny + ' \\cdot 2{,}5 = ' + S.fmt(len, 2) + '$ m. Nhân với $0{,}00617\\,d^2 = ' + S.fmt(kgm, 3) + '$ kg/m ta được khối lượng.',
      [S.write(f5), S.write(f6, { delay: 1 })]);
    S.step('Chia cho thể tích đài $1{,}6 \\cdot 2 \\cdot 0{,}8 = ' + S.fmt(V, 2) + '$ m³ để có <b>hàm lượng thép</b>, dùng kiểm tra sơ bộ kết quả.',
      [S.write(f7), S.indicate(f7, { delay: 1 })]);
    S.step('<b>Tóm lại:</b> Callout trích chi tiết với tỉ lệ riêng; thép lớp dưới có $n = \\lceil (\\text{cạnh} - 2c)/s \\rceil + 1$ thanh mỗi phương, $m = n\\,L \\cdot 0{,}00617\\,d^2$.',
      [S.indicate([f1, f3], { dur: 1.2 }), S.indicate(f6, { delay: 0.6 })], { wait: 1.5 });
  }
});
