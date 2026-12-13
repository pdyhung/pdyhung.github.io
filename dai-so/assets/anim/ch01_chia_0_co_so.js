/* Hoạt hình ch01 bài 5: chia cho 0 (đồ thị 1/x) và hệ nhị phân 13 = 1101 */
GeoAnim.register('ch01_chia_0_co_so', {
  bbox: [-7, 6, 7, -5], axes: true,
  build: function (S, K) {
    var g1 = S.graph(function (x) { return 1 / x; }, 0.2, 7, { color: K.blue, width: 3 });
    var g2 = S.graph(function (x) { return 1 / x; }, -7, -0.2, { color: K.green, width: 3 });
    var tp = S.value(3), tn = S.value(-3);
    var P = S.point(function () { return [tp.s.v, 1 / tp.s.v]; }, { color: K.blue, r: 6 });
    var N = S.point(function () { return [tn.s.v, 1 / tn.s.v]; }, { color: K.green, r: 6 });
    var vp = S.tex([4.0, 4.6], function () { return 'x = ' + S.fmt(tp.s.v, 2) + ':\\ \\tfrac{1}{x} = ' + S.fmt(1 / tp.s.v, 1); }, { color: K.blue, size: 1.0 });
    var vn = S.tex([-4.0, -3.6], function () { return 'x = ' + S.fmt(tn.s.v, 2) + ':\\ \\tfrac{1}{x} = ' + S.fmt(1 / tn.s.v, 1); }, { color: K.green, size: 1.0 });
    var a1 = S.tex([0, 4.5], '12 : 3 = 4 \\ \\text{vì}\\ 4 \\cdot 3 = 12', { color: K.text, size: 1.3 });
    var a2 = S.tex([0, 3.2], '12 : 0 = q \\ \\Rightarrow\\ q \\cdot 0 = 12 \\ ?', { color: K.red, size: 1.3 });
    var a3 = S.tex([0, 1.9], 'q \\cdot 0 = 0 \\ne 12 \\ \\Rightarrow\\ \\text{không xác định}', { color: K.yellow, size: 1.2 });
    var z1 = S.tex([0, 4.2], '0 : 0 = q \\ \\Rightarrow\\ q \\cdot 0 = 0', { color: K.text, size: 1.3 });
    var z2 = S.tex([0, 2.9], '\\text{mọi } q \\text{ đều đúng} \\Rightarrow \\text{vô định}', { color: K.yellow, size: 1.3 });
    // nhị phân
    var bits = [1, 1, 0, 1], val = [8, 4, 2, 1], boxes = [], bt = [], vt = [], i, cx;
    for (i = 0; i < 4; i++) {
      cx = -3.6 + i * 1.6;
      boxes.push(S.polygon([[cx - 0.65, 1.3], [cx + 0.65, 1.3], [cx + 0.65, 2.6], [cx - 0.65, 2.6]], { color: bits[i] ? K.yellow : K.muted, fill: bits[i] ? K.yellow : K.muted, fillOpacity: bits[i] ? 0.3 : 0.08, width: 2.5 }));
      bt.push(S.tex([cx, 1.95], String(bits[i]), { color: bits[i] ? K.yellow : K.muted, size: 1.5 }));
      vt.push(S.tex([cx, 0.8], '2^' + (3 - i) + '=' + val[i], { color: K.blue, size: 0.9 }));
    }
    var sumv = bits.reduce(function (s, b, j) { return s + b * val[j]; }, 0);
    var title = S.tex([0, 3.9], '1101_2', { color: K.yellow, size: 1.6 });
    var sm = S.tex([0, -0.3], '8 + 4 + 0 + 1 = ' + sumv, { color: K.text, size: 1.3 });
    var dv = [], n = 13, rem = [], d;
    while (n > 0) { rem.push(n % 2); dv.push(S.tex([4.2, 2.9 - dv.length * 0.8], n + ' : 2 = ' + Math.floor(n / 2) + '\\ \\text{dư}\\ ' + (n % 2), { color: K.green, size: 0.95 })); n = Math.floor(n / 2); }
    var rd = S.tex([4.2, -1.0], '\\text{đọc từ dưới lên: } ' + rem.slice().reverse().join('') + '_2', { color: K.yellow, size: 1.0 });
    var fin = S.tex([0, -2.6], '1101\\,0110_2 = \\mathrm{D6}_{16} = ' + parseInt('11010110', 2), { color: K.orange, size: 1.2 });
    var undo1 = [a1, a2, a3];

    S.step('Chia $12$ cái bánh cho $3$ bạn: mỗi bạn $4$ cái, vì $4 \\cdot 3 = 12$. Phép chia là phép ngược của phép nhân.',
      [S.write(a1)]);
    S.step('Chia cho $0$ bạn thì sao? Cần số $q$ để $q \\cdot 0 = 12$. Nhưng nhân với $0$ luôn ra $0$, nên <b>không có</b> $q$ nào: phép chia <b>không xác định</b>.',
      [S.write(a2), S.write(a3, { delay: 1.5 })]);
    S.step('Nhìn bằng đồ thị $y = \\tfrac{1}{x}$: cho $x > 0$ tiến dần về $0$, $\\tfrac{1}{x}$ lớn lên không giới hạn.',
      [S.fadeOut(undo1, { dur: 0.4 }), S.create(g1, { delay: 0.4 }), S.fadeIn([P, vp], { delay: 1.2 }), S.set(tp, { v: 0.2, dur: 3, delay: 1.4, ease: 'inOut' })]);
    S.step('Cho $x < 0$ tiến về $0$ thì $\\tfrac{1}{x}$ âm và nhỏ đi không giới hạn. Hai phía khác nhau, nên không thể gán giá trị cho $\\tfrac{1}{0}$.',
      [S.create(g2), S.fadeIn([N, vn], { delay: 0.8 }), S.set(tn, { v: -0.2, dur: 3, delay: 1, ease: 'inOut' })]);
    S.step('Còn $0 : 0$? Mọi số $q$ đều thỏa $q \\cdot 0 = 0$, không chọn được một kết quả: gọi là <b>vô định</b>.',
      [S.fadeOut([g1, g2, P, N, vp, vn], { dur: 0.5 }), S.write(z1, { delay: 0.5 }), S.write(z2, { delay: 1.8 })]);
    S.step('Chuyển sang hệ đếm: nhị phân chỉ dùng chữ số $0$, $1$; mỗi vị trí có giá trị $2^k$. Số $1101_2$ gồm $8, 4, 0, 1$.',
      [S.fadeOut([z1, z2], { dur: 0.5 }), S.fadeIn(boxes, { delay: 0.6 }), S.write(bt, { delay: 0.8 }), S.fadeIn(vt, { delay: 1.2 }), S.write(title, { delay: 1.2 })]);
    S.step('Cộng các giá trị: $8 + 4 + 0 + 1 = ' + sumv + '$. Vậy $1101_2 = ' + sumv + '$.',
      [S.write(sm), S.indicate(boxes[0], { delay: 0.6 }), S.indicate(boxes[1], { delay: 0.9 }), S.indicate(boxes[3], { delay: 1.2 })]);
    S.step('Đổi ngược: chia $13$ liên tiếp cho $2$, ghi số dư, đọc <b>từ dưới lên</b> được $1101_2$. Gom 4 bit thành 1 chữ số hex: $1101\\,0110_2 = \\mathrm{D6}_{16}$.',
      [S.lag(S.write(dv), 0.5), S.write(rd, { delay: 2.2 }), S.write(fin, { delay: 3 })], { wait: 1.5 });
  }
});
