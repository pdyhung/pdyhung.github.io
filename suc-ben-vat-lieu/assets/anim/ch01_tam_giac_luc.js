/* Hoạt hình ch01 bài 3: cân bằng nút B của giá treo, tam giác lực đồng dạng tam giác ABC */
GeoAnim.register('ch01_tam_giac_luc', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var A = [-7.5, -2], B = [-2.7, -2], Cc = [-7.5, 1.6];
    var ab = S.segment(A, B, { color: K.blue, width: 6 }), bc = S.segment(B, Cc, { color: K.orange, width: 4 });
    var wall = S.segment([-7.5, -3.5], [-7.5, 3.2], { color: K.grey, width: 3 });
    var pA = S.point(A, { color: K.white, label: 'A', labelDir: [0.3, -0.45] }), pB = S.point(B, { color: K.white, label: 'B', labelDir: [0.3, 0.4] }), pC = S.point(Cc, { color: K.white, label: 'C', labelDir: [0.35, 0.3] });
    var k = 2 / 30;
    var fP = S.arrow(B, [B[0], B[1] - 30 * k], { color: K.red, width: 4 });
    var fAB = S.arrow(B, [B[0] + 40 * k, B[1]], { color: K.blue, width: 4 });
    var fBC = S.arrow(B, [B[0] - 0.8 * 50 * k, B[1] + 0.6 * 50 * k], { color: K.orange, width: 4 });
    var lP = S.tex([B[0] + 0.45, B[1] - 1.6], 'P', { color: K.red }), lAB = S.tex([B[0] + 1.4, B[1] + 0.45], 'F_{AB}', { color: K.blue, size: 0.85 }), lBC = S.tex([B[0] - 1.9, B[1] + 0.9], 'F_{BC}', { color: K.orange, size: 0.85 });
    var O = [3, 2.6];
    var tP = S.arrow(O, [O[0], O[1] - 2], { color: K.red, width: 4 });
    var tAB = S.arrow([O[0], O[1] - 2], [O[0] + 2.667, O[1] - 2], { color: K.blue, width: 4 });
    var tBC = S.arrow([O[0] + 2.667, O[1] - 2], O, { color: K.orange, width: 4 });
    var mP = S.tex([O[0] - 0.5, O[1] - 1], '30', { color: K.red, size: 0.85 }), mAB = S.tex([O[0] + 1.33, O[1] - 2.5], '40', { color: K.blue, size: 0.85 }), mBC = S.tex([O[0] + 1.75, O[1] - 0.6], '50', { color: K.orange, size: 0.85 });
    var r = S.tex([3.5, -2.2], '\\dfrac{F_{AB}}{AB} = \\dfrac{F_{BC}}{BC} = \\dfrac{P}{AC}', { color: K.white, size: 0.95 });
    var r2 = S.tex([3.5, -3.6], '\\dfrac{F_{AB}}{1{,}6} = \\dfrac{F_{BC}}{2{,}0} = \\dfrac{30}{1{,}2} = 25\\ \\text{kN/m}', { color: K.yellow, size: 0.85 });
    S.step('Giá treo: thanh ngang $AB$, thanh giằng $BC$, tải $P = 30$ kN treo tại chốt $B$.',
      [S.create(wall), S.create([ab, bc], { delay: 0.4 }), S.create([pA, pB, pC], { delay: 1 })], { wait: 0.3 });
    S.step('Tách riêng chốt $B$. Có ba lực: tải $P$ hướng xuống, lực của thanh $AB$ dọc theo $AB$, lực của thanh $BC$ dọc theo $BC$.',
      [S.create(fP), S.write(lP, { delay: 0.5 }), S.create(fAB, { delay: 1 }), S.write(lAB, { delay: 1.4 }), S.create(fBC, { delay: 1.8 }), S.write(lBC, { delay: 2.2 })]);
    S.step('Chốt cân bằng thì ba lực nối đuôi nhau phải tạo thành một <b>tam giác khép kín</b>.',
      [S.create(tP), S.create(tAB, { delay: 0.9 }), S.create(tBC, { delay: 1.8 })], { wait: 0.4 });
    S.step('Các cạnh tam giác lực song song với $AC$, $AB$, $BC$: hai tam giác <b>đồng dạng</b>. Tỉ số lực trên chiều dài như nhau.',
      [S.indicate([tP, tAB, tBC]), S.indicate([ab, bc], { delay: 0.3 }), S.write(r, { delay: 1 })]);
    S.step('Với $AB = 1{,}6$ m, $AC = 1{,}2$ m, $BC = 2{,}0$ m: $F_{AB} = 40$ kN (nén), $F_{BC} = 50$ kN (kéo).',
      [S.write(r2), S.write([mP, mAB, mBC], { delay: 1.2 })], { wait: 1 });
  }
});
