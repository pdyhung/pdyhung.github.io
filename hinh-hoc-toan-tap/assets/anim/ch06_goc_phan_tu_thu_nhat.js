/* Hoạt hình ch06 bài 1: tọa độ điểm trong góc phần tư thứ nhất, khoảng cách trên đường ngang */
GeoAnim.register('ch06_goc_phan_tu_thu_nhat', {
  bbox: [-1.6, 7.4, 10.4, -0.6],
  grid: true, gridStep: 1, axes: 'numbers',
  build: function (S, K) {
    var O = S.point([0, 0], { color: K.white, r: 4 });
    var tOx = S.text([9.2, 0.55], 'trục hoành $Ox$', { color: K.blue, size: 0.85 });
    var tOy = S.text([0.3, 7.0], 'trục tung $Oy$', { color: K.green, size: 0.85, anchor: 'left' });
    var tO = S.text([-0.45, -0.35], '$O$', { color: K.white, size: 0.85 });
    var W = S.point([0, 0], { color: K.white, r: 5 });
    var M = S.point([3, 4], { color: K.yellow, label: 'M', labelDir: [0.4, 0.3] });
    var sx = S.segment([0, 0], [3, 0], { color: K.blue, width: 5 });
    var sy = S.segment([3, 0], [3, 4], { color: K.green, width: 5 });
    var lx = S.tex([1.5, 0.55], 'x = 3', { color: K.blue });
    var ly = S.tex([3.9, 2], 'y = 4', { color: K.green });
    var mt = S.tex([4.9, 4.6], 'M(3;\\,4)', { color: K.yellow, size: 1.1 });
    var N = S.point([4, 3], { color: K.orange, label: 'N', labelDir: [0.4, 0.3] });
    var nt = S.tex([6.2, 6.3], 'N(4;\\,3) \\neq M(3;\\,4)', { color: K.orange, size: 1.1 });
    var P = S.point([5, 0], { color: K.blue, label: 'P', labelDir: [0, 0.45] });
    var Q = S.point([0, 6], { color: K.green, label: 'Q', labelDir: [0.45, 0.2] });
    var pt = S.tex([6.8, 1.6], 'P(5;\\,0)\\ \\text{trên } Ox', { color: K.blue });
    var qt = S.tex([3.4, 6.0], 'Q(0;\\,6)\\ \\text{trên } Oy', { color: K.green, anchor: 'left' });
    var A = S.point([2, 1], { color: K.blue, label: 'A', labelDir: [-0.2, -0.5] });
    var B = S.point([7, 1], { color: K.blue, label: 'B', labelDir: [0.2, -0.5] });
    var AB = S.segment([2, 1], [7, 1], { color: K.yellow, width: 5 });
    var abt = S.tex([4.5, 1.8], 'AB = |7 - 2| = 5', { color: K.yellow, size: 1.1 });
    var tk = S.ticks([2, 1], [7, 1], 5, { color: K.white });
    var rO = S.point([0, 0], { color: K.white, r: 4 });
    var rA = S.point([6, 0], { color: K.blue, label: 'A', labelDir: [0.1, 0.5] });
    var rC = S.point([0, 3], { color: K.green, label: 'C', labelDir: [-0.45, 0.1] });
    var rB = S.point([6, 3], { color: K.yellow, label: 'B', labelDir: [0.4, 0.3] });
    var g1 = S.segment([6, 0], [6, 3], { color: K.grey, dash: 8 }), g2 = S.segment([0, 3], [6, 3], { color: K.grey, dash: 8 });
    var rect = S.polygon([[0, 0], [6, 0], [6, 3], [0, 3]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.2 });
    var rt = S.tex([8.2, 3.9], 'B(6;\\,3)', { color: K.yellow, size: 1.1 });
    var s1 = S.tex([5.2, 6.5], 'M(x;\\,y)', { color: K.yellow, size: 1.2 });
    var s2 = S.tex([5.2, 5.5], 'AB = |x_2 - x_1|\\ \\text{ hoặc }\\ |y_2 - y_1|', { color: K.white, size: 1 });

    S.step('Một mặt phẳng, hai trục vuông góc: trục hoành $Ox$ nằm ngang, trục tung $Oy$ thẳng đứng, giao nhau tại gốc $O$.',
      [S.create(O), S.write(tOx, { delay: 0.3 }), S.write(tOy, { delay: 0.8 }), S.write(tO, { delay: 1 })]);
    S.step('Muốn đến điểm $M$: xuất phát từ $O$, đi sang phải 3 đơn vị, rồi đi lên 4 đơn vị.',
      [S.fadeIn(W), S.move(W, [3, 0], { dur: 1.2, delay: 0.5 }), S.create(sx, { dur: 1.2, delay: 0.5 }), S.write(lx, { delay: 1.7 }),
       S.move(W, [3, 4], { dur: 1.4, delay: 2.2 }), S.create(sy, { dur: 1.4, delay: 2.2 }), S.write(ly, { delay: 3.6 }), S.create(M, { delay: 3.6 })]);
    S.step('Ta viết $M(3; 4)$: số đi trước là <b>hoành độ</b> (đi ngang), số đi sau là <b>tung độ</b> (đi lên).',
      [S.hide(W), S.write(mt), S.indicate(lx, { delay: 0.8 }), S.indicate(ly, { delay: 1.4 })]);
    S.step('Đảo thứ tự thành $(4; 3)$ ta được một điểm khác hẳn. Thứ tự hai số rất quan trọng!',
      [S.create(N), S.write(nt, { delay: 0.5 }), S.indicate(N, { delay: 1 })]);
    S.step('Điểm trên trục: $P(5; 0)$ có tung độ $0$ nên nằm trên $Ox$; $Q(0; 6)$ có hoành độ $0$ nên nằm trên $Oy$.',
      [S.fadeOut([M, sx, sy, lx, ly, mt, N, nt]), S.create(P, { delay: 0.8 }), S.write(pt, { delay: 1.2 }), S.create(Q, { delay: 2 }), S.write(qt, { delay: 2.4 })]);
    S.step('Hai điểm cùng hàng ngang, như $A(2; 1)$ và $B(7; 1)$: đếm số ô giữa chúng, được $AB = |7 - 2| = 5$.',
      [S.fadeOut([P, Q, pt, qt]), S.create([A, B], { delay: 0.7 }), S.create(AB, { delay: 1.2 }), S.create(tk, { delay: 1.8 }), S.write(abt, { delay: 2.4 })]);
    S.step('Hình chữ nhật $OABC$ có $A(6; 0)$, $C(0; 3)$: đỉnh $B$ cùng hoành độ với $A$, cùng tung độ với $C$, nên $B(6; 3)$.',
      [S.fadeOut([A, B, AB, tk, abt]), S.create([rO, rA, rC], { delay: 0.8 }), S.create([g1, g2], { delay: 1.6 }), S.create(rB, { delay: 2.6 }), S.create(rect, { delay: 2.8 }), S.write(rt, { delay: 3 })]);
    S.step('Tóm lại: điểm $M(x; y)$ — hoành độ trước, tung độ sau; cùng hàng hoặc cùng cột thì khoảng cách là hiệu hai tọa độ, lấy giá trị tuyệt đối.',
      [S.fadeOut([rt, g1, g2]), S.write(s1, { delay: 0.5 }), S.write(s2, { delay: 1 }), S.indicate(s1, { delay: 2.2 }), S.indicate(s2, { delay: 2.8 })], { wait: 1.5 });
  }
});
