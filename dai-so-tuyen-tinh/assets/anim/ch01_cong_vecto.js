/* Hoạt hình ch01 bài 2: cộng nối đuôi, hình bình hành, cộng từng thành phần, nhân với một số, trừ. */
GeoAnim.register('ch01_cong_vecto', {
  bbox: [-4, 6, 11, -3.4], axes: true, grid: true,
  build: function (S, K) {
    var O = [0, 0], a = [4, 1], b = [1, 3], s = [a[0] + b[0], a[1] + b[1]], d = [a[0] - b[0], a[1] - b[1]];
    var va = S.arrow(O, a, { color: K.blue, width: 5 }), vb = S.arrow(a, s, { color: K.orange, width: 5 }), vs = S.arrow(O, s, { color: K.green, width: 5 });
    var la = S.tex([2.4, -0.4], '\\vec a', { color: K.blue }), lb = S.tex([5, 2.2], '\\vec b', { color: K.orange });
    var ls = S.tex([2.0, 2.4], '\\vec a + \\vec b', { color: K.green, size: 0.9 });
    var vb0 = S.arrow(O, b, { color: K.orange, width: 5 }), va1 = S.arrow(b, s, { color: K.blue, width: 5 });
    var lb0 = S.tex([-0.4, 1.8], '\\vec b', { color: K.orange }), la1 = S.tex([2.7, 4.1], '\\vec a', { color: K.blue });
    var para = S.polygon([O, a, s, b], { color: K.green, fill: K.green, fillOpacity: 0.14, width: 0 });
    var com = S.tex([8.3, 4.8], '\\vec a + \\vec b = \\vec b + \\vec a', { color: K.yellow, size: 0.95 });
    var sum = S.tex([8.3, 2.9], '{\\color{#6aa8ff}' + LA.texV(a) + '} + {\\color{#ff9b4a}' + LA.texV(b) + '} = {\\color{#5ad17a}' + LA.texV(s) + '}', { size: 0.95 });
    var c = S.value(1), u = [2, 1];
    var ln = S.line(O, u, { color: K.grey, width: 1.5, dash: 6 });
    var vc = S.arrow(O, function () { return [c.s.v * u[0], c.s.v * u[1]]; }, { color: K.green, width: 9 });
    var vu = S.arrow(O, u, { color: K.blue, width: 4 }), lu = S.tex([1.4, -0.4], '\\vec a', { color: K.blue });
    var tc = S.tex([7.6, -1.6], function () { return S.fmt(c.s.v, 1) + '{\\color{#6aa8ff}' + LA.texV(u) + '} = ' + LA.texV([c.s.v * u[0], c.s.v * u[1]], 1); }, { color: K.green, size: 1 });
    var a0 = S.arrow(O, a, { color: K.blue, width: 5 }), b0 = S.arrow(O, b, { color: K.orange, width: 5 }), l0 = S.tex([2.4, -0.4], '\\vec a', { color: K.blue }), l1 = S.tex([-0.4, 1.8], '\\vec b', { color: K.orange });
    var vd = S.arrow(b, a, { color: K.green, width: 5 }), ld = S.tex([3.4, 2.5], '\\vec a - \\vec b', { color: K.green, size: 0.9 });
    var dif = S.tex([8.3, 2.9], '{\\color{#6aa8ff}' + LA.texV(a) + '} - {\\color{#ff9b4a}' + LA.texV(b) + '} = {\\color{#5ad17a}' + LA.texV(d) + '}', { size: 0.95 });
    var chk = S.tex([8.3, 0.9], '\\vec b + (\\vec a - \\vec b) = \\vec a', { color: K.yellow, size: 0.85 });
    var fin = S.tex([8.1, -1.6], 'c\\vec a + d\\vec b', { color: K.yellow, size: 1.2 });

    S.step('Đi theo $\\vec a$, rồi từ chỗ vừa tới đi tiếp theo $\\vec b$. Ta <b>nối đuôi</b> hai mũi tên.', [S.create(va), S.write(la, { delay: 0.5 }), S.create(vb, { delay: 1.2 }), S.write(lb, { delay: 1.7 })]);
    S.step('Đi thẳng một mạch từ điểm đầu tới điểm cuối chính là vectơ tổng $\\vec a + \\vec b$.', [S.create(vs, { dur: 1.2 }), S.write(ls, { delay: 0.8 })]);
    S.step('Đổi thứ tự, đi $\\vec b$ trước rồi $\\vec a$: vẫn tới cùng một chỗ. Hai lối đi ghép thành <b>hình bình hành</b>.',
      [S.create(vb0), S.write(lb0, { delay: 0.4 }), S.create(va1, { delay: 1 }), S.write(la1, { delay: 1.4 }), S.fadeIn(para, { delay: 2 }), S.write(com, { delay: 2 })]);
    S.step('Bằng số: sang phải $4$ rồi thêm $1$ là $5$; lên $1$ rồi thêm $3$ là $4$. Ta cộng <b>từng thành phần</b>.', [S.write(sum), S.indicate(vs, { delay: 1.2 })]);
    S.step('Giờ nhân một vectơ với một số. Nhân với $2$: vectơ dài gấp đôi, hướng giữ nguyên.',
      [S.fadeOut([va, vb, vs, la, lb, ls, vb0, va1, lb0, la1, para, com, sum], { dur: 0.6 }), S.create(ln, { delay: 0.6 }), S.create(vu, { delay: 0.8 }), S.write(lu, { delay: 1 }), S.create(vc, { delay: 1.4 }), S.write(tc, { delay: 1.4 }), S.set(c, { v: 2 }, { delay: 2.4, dur: 1.2 })]);
    S.step('Nhân với $0{,}5$ thì co lại một nửa; nhân với $-1$ thì quay ngược đầu. Ngọn mũi tên luôn nằm trên một đường thẳng.',
      [S.set(c, { v: 0.5 }, { dur: 1.2 }), S.set(c, { v: -1 }, { delay: 1.8, dur: 1.6 })], { wait: 0.6 });
    S.step('Trừ thì sao? $\\vec a - \\vec b$ là đoạn đường phải đi từ <b>ngọn của $\\vec b$</b> tới <b>ngọn của $\\vec a$</b>.',
      [S.fadeOut([ln, vc, vu, lu, tc], { dur: 0.6 }), S.create([a0, b0], { delay: 0.6 }), S.write([l0, l1], { delay: 1 }), S.create(vd, { delay: 1.8 }), S.write(ld, { delay: 2.3 }), S.write(dif, { delay: 2.4 })]);
    S.step('Kiểm tra lại: đi $\\vec b$ rồi đi tiếp $\\vec a - \\vec b$ thì đúng là tới ngọn của $\\vec a$.', [S.write(chk), S.indicate(b0, { delay: 0.6 }), S.indicate(vd, { delay: 1.5 })]);
    S.step('Chỉ với hai phép toán, <b>cộng</b> và <b>nhân với một số</b>, ta sẽ xây dựng cả môn Đại số tuyến tính.', [S.write(fin), S.indicate(fin, { delay: 1.2 })], { wait: 1 });
  }
});
