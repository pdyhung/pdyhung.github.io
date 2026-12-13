/* Hoạt hình ch06 bài 1: khoảng cách và trung điểm trên mặt phẳng tọa độ */
GeoAnim.register('ch06_khoang_cach_trung_diem', {
  bbox: [-1.5, 11.5, 15.5, -0.5], axes: 'numbers',
  build: function (S, K) {
    var A = [1, 2];
    var bx = S.value(7), by = S.value(10);
    var pA = S.point(A, { color: K.white, label: 'A', labelDir: [-0.55, -0.55] });
    var pB = S.point(function () { return [bx.s.v, by.s.v]; }, { color: K.yellow, label: 'B', labelDir: [0.1, 0.55] });
    var pC = S.point(function () { return [bx.s.v, 2]; }, { color: K.white, r: 4, label: 'C', labelDir: [0.45, -0.55] });
    var fly = S.segment(pA, pB, { color: K.yellow, width: 3.5 });
    var stair = S.polyline(function () { return [A, [bx.s.v, 2], [bx.s.v, by.s.v]]; }, { color: K.orange, width: 2.5, dash: 8 });
    var legX = S.segment(pA, pC, { color: K.blue, width: 4 });
    var legY = S.segment(pC, pB, { color: K.green, width: 4 });
    var ang = S.angle(A, pC, pB, { right: true, r: 0.5, color: K.white, width: 2 });
    var dxT = S.tex(function () { return [(1 + bx.s.v) / 2, 1.2]; }, function () { return '\\Delta x = ' + S.fmt(bx.s.v - 1, 1); }, { color: K.blue, size: 0.85 });
    var dyT = S.tex(function () { return [bx.s.v + 1.9, (2 + by.s.v) / 2]; }, function () { return '\\Delta y = ' + S.fmt(by.s.v - 2, 1); }, { color: K.green, size: 0.85 });
    var dist = S.tex([9.2, 3.6], function () {
      var dx = bx.s.v - 1, dy = by.s.v - 2;
      return 'AB = \\sqrt{' + S.fmt(dx, 1) + '^2 + ' + S.fmt(dy, 1) + '^2} = ' + S.fmt(Math.sqrt(dx * dx + dy * dy), 2);
    }, { color: K.yellow, size: 0.95, anchor: 'left' });
    var f1 = S.tex([8.6, 2.3], 'AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}', { color: K.yellow, size: 0.8, anchor: 'left' });
    var walk = S.tex([9.2, 5.2], '6 + 8 = 14\\ \\text{ô}', { color: K.orange, size: 0.95, anchor: 'left' });
    var fl = S.tex([9.2, 4.4], '\\sqrt{6^2 + 8^2} = \\sqrt{' + (36 + 64) + '} = ' + Math.sqrt(100) + '\\ \\text{ô}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var pM = S.point(function () { return [(1 + bx.s.v) / 2, (2 + by.s.v) / 2]; }, { color: K.green, r: 6, label: 'M', labelDir: [-0.6, 0.45] });
    var tk1 = S.ticks(pA, pM, 1, { color: K.green }), tk2 = S.ticks(pM, pB, 1, { color: K.green });
    var mx = S.segment(function () { return [(1 + bx.s.v) / 2, 0]; }, pM, { color: K.green, dash: 5, width: 1.8 });
    var my = S.segment(function () { return [0, (2 + by.s.v) / 2]; }, pM, { color: K.green, dash: 5, width: 1.8 });
    var mT = S.tex([9.2, 1.0], function () { return 'M\\left(' + S.fmt((1 + bx.s.v) / 2, 1) + ';\\ ' + S.fmt((2 + by.s.v) / 2, 1) + '\\right)'; }, { color: K.green, size: 0.95, anchor: 'left' });
    var mF = S.tex([8.4, 7.2], 'M\\left(\\dfrac{x_A + x_B}{2};\\ \\dfrac{y_A + y_B}{2}\\right)', { color: K.green, size: 0.8, anchor: 'left' });
    var rev = S.tex([8.4, 6.0], 'x_B = 2x_M - x_A = 2\\cdot 4 - 1 = 7', { color: K.yellow, size: 0.75, anchor: 'left' });
    var rev2 = S.tex([8.4, 5.1], 'y_B = 2y_M - y_A = 2\\cdot 6 - 2 = 10', { color: K.yellow, size: 0.75, anchor: 'left' });

    S.step('An ở nhà $A(1; 2)$, trường ở $B(7; 10)$. Đi theo phố (ngang rồi dọc) phải qua $6 + 8 = 14$ ô.',
      [S.create([pA, pB]), S.create(stair, { delay: 0.6, dur: 1.5 }), S.write(walk, { delay: 1.8 })]);
    S.step('Chiếc flycam bay <b>thẳng</b> từ $A$ đến $B$. Đoạn $AB$ là cạnh huyền của một tam giác vuông.',
      [S.create(fly, { dur: 1.5 }), S.fadeOut(stair, { delay: 1.2 }), S.fadeIn([pC], { delay: 1.2 }), S.create([legX, legY], { delay: 1.2 }), S.create(ang, { delay: 2 })]);
    S.step('Hai cạnh góc vuông dài $\\Delta x = 6$ và $\\Delta y = 8$, nên theo Pythagore, $AB = \\sqrt{6^2 + 8^2} = 10$ ô.',
      [S.write([dxT, dyT]), S.write(fl, { delay: 0.8 }), S.indicate(fly, { delay: 1.5 })]);
    S.step('Kéo $B$ đi nơi khác: hai cạnh góc vuông và độ dài $AB$ luôn cập nhật theo đúng cách tính này.',
      [S.write(dist, { delay: 0.2 }), S.fadeOut(walk), S.set(bx, { v: 10, dur: 2 }), S.set(by, { v: 6, dur: 2, delay: 2.2 })], { wait: 1 });
    S.step('Tổng quát: $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$. Đây chính là công thức khoảng cách.',
      [S.fadeOut([fl, dist]), S.write(f1, { delay: 0.4 }), S.indicate(f1, { delay: 1.2 })]);
    S.step('Đưa $B$ về $(7; 10)$. <b>Trung điểm</b> $M$ cách đều hai đầu: $MA = MB$.',
      [S.set(bx, { v: 7, dur: 1.5 }), S.set(by, { v: 10, dur: 1.5 }), S.fadeIn([pM, tk1, tk2], { delay: 1.6 })], { wait: 0.5 });
    S.step('Hình chiếu của $M$ lên hai trục là trung điểm các hình chiếu: tọa độ $M$ là <b>trung bình cộng</b>: $M(4; 6)$.',
      [S.fadeOut([f1, dxT, dyT]), S.create([mx, my]), S.write(mF, { delay: 0.5 }), S.write(mT, { delay: 1.2 })]);
    S.step('Ngược lại, biết $A$ và trung điểm $M$ thì đầu mút còn lại là $x_B = 2x_M - x_A$, $y_B = 2y_M - y_A$, tức $B(7; 10)$.',
      [S.write([rev, rev2], { dur: 1.2 }), S.indicate(pB, { delay: 1.2 })], { wait: 1.5 });
  }
});
