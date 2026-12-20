/* Hoạt hình ch02 bài 1: từ sơ đồ dầm có đầu thừa tới sơ đồ vật thể tự do và ba phương trình cân bằng */
GeoAnim.register('ch02_vat_the_tu_do', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var s = 1.5, x0 = -6.2, y0 = 1.2;
    function P(x, y) { return [x0 + s * x, y0 + s * (y || 0)]; }
    var A = P(0), Bp = P(6), Cp = P(8);
    var beam = S.polygon([[A[0], y0 - 0.14], [Cp[0], y0 - 0.14], [Cp[0], y0 + 0.14], [A[0], y0 + 0.14]], { color: K.white, fill: K.blue, fillOpacity: 0.25, width: 2 });
    var supA = S.polygon([[A[0], y0 - 0.14], [A[0] - 0.4, y0 - 0.85], [A[0] + 0.4, y0 - 0.85]], { color: K.white, width: 2 });
    var gA = S.segment([A[0] - 0.65, y0 - 0.85], [A[0] + 0.65, y0 - 0.85], { color: K.grey, width: 2 });
    var supB = S.polygon([[Bp[0], y0 - 0.14], [Bp[0] - 0.4, y0 - 0.75], [Bp[0] + 0.4, y0 - 0.75]], { color: K.white, width: 2 });
    var cB1 = S.circle([Bp[0] - 0.2, y0 - 0.88], 0.12, { color: K.white, width: 2 }), cB2 = S.circle([Bp[0] + 0.2, y0 - 0.88], 0.12, { color: K.white, width: 2 });
    var gB = S.segment([Bp[0] - 0.65, y0 - 1.02], [Bp[0] + 0.65, y0 - 1.02], { color: K.grey, width: 2 });
    var lA = S.tex([A[0] - 0.45, y0 + 0.5], 'A', { color: K.white, size: 0.85 }), lB = S.tex([Bp[0] - 0.4, y0 + 0.5], 'B', { color: K.white, size: 0.85 }), lC = S.tex([Cp[0] + 0.4, y0 + 0.5], 'C', { color: K.white, size: 0.85 });
    // lực nghiêng 50 kN tại x = 3 m: thành phần 30 kN sang phải, 40 kN hướng xuống
    var Pt = P(3), u = [0.6, -0.8], L = 2.4;
    var Pa = S.arrow([Pt[0] - u[0] * L, Pt[1] + 0.14 - u[1] * L], [Pt[0], Pt[1] + 0.16], { color: K.red, width: 3.5 });
    var lP = S.tex([Pt[0] - u[0] * L - 0.5, Pt[1] - u[1] * L + 0.2], '50\\ \\text{kN}', { color: K.red, size: 0.8 });
    var Px = S.arrow([Pt[0] - 1.44, Pt[1] + 0.16 + 1.92], [Pt[0], Pt[1] + 0.16 + 1.92], { color: K.orange, width: 2.5, dash: 6 });
    var Py = S.arrow([Pt[0], Pt[1] + 0.16 + 1.92], [Pt[0], Pt[1] + 0.2], { color: K.orange, width: 2.5, dash: 6 });
    var lPx = S.tex([Pt[0] - 0.7, Pt[1] + 2.45], '30', { color: K.orange, size: 0.75 }), lPy = S.tex([Pt[0] + 0.45, Pt[1] + 1.1], '40', { color: K.orange, size: 0.75 });
    // tải phân bố 12 kN/m trên BC
    var wl = [];
    for (var i = 0; i <= 4; i++) { var x = Bp[0] + (Cp[0] - Bp[0]) * i / 4; wl.push(S.arrow([x, y0 + 1.05], [x, y0 + 0.18], { color: K.red, width: 2 })); }
    var wtop = S.segment([Bp[0], y0 + 1.05], [Cp[0], y0 + 1.05], { color: K.red, width: 2 });
    var lw = S.tex([(Bp[0] + Cp[0]) / 2, y0 + 1.4], '12\\ \\text{kN/m}', { color: K.red, size: 0.75 });
    var Wr = S.arrow([P(7)[0], y0 + 2.1], [P(7)[0], y0 + 0.18], { color: K.yellow, width: 3.5 });
    var lWr = S.tex([P(7)[0] + 0.55, y0 + 2.2], '24', { color: K.yellow, size: 0.8 });
    // phản lực
    var Ax = S.arrow([A[0] - 1.8, y0], [A[0] - 0.15, y0], { color: K.green, width: 3 });
    var Ax2 = S.arrow([A[0] - 0.15, y0], [A[0] - 1.8, y0], { color: K.green, width: 3 });
    var Ay = S.arrow([A[0], y0 - 2.0], [A[0], y0 - 0.2], { color: K.green, width: 3 });
    var By = S.arrow([Bp[0], y0 - 2.0], [Bp[0], y0 - 0.2], { color: K.green, width: 3 });
    var lAx = S.tex([A[0] - 1.1, y0 + 0.42], 'A_x', { color: K.green, size: 0.8 }), lAy = S.tex([A[0] + 0.55, y0 - 1.6], 'A_y', { color: K.green, size: 0.8 }), lBy = S.tex([Bp[0] + 0.55, y0 - 1.6], 'B_y', { color: K.green, size: 0.8 });
    var dims = S.tex([0, -1.5], '\\text{AB} = 6\\ \\text{m}, \\quad \\text{BC} = 2\\ \\text{m}, \\quad \\text{lực nghiêng đặt cách A } 3\\ \\text{m}', { color: K.grey, size: 0.7 });
    var e1 = S.tex([0, -2.4], '\\textstyle\\sum M_A = 0:\\ 6B_y - 40\\cdot 3 - 24\\cdot 7 = 0 \\Rightarrow B_y = 48\\ \\text{kN}', { color: K.white, size: 0.8 });
    var e2 = S.tex([0, -3.25], '\\textstyle\\sum F_y = 0:\\ A_y + 48 - 40 - 24 = 0 \\Rightarrow A_y = 16\\ \\text{kN}', { color: K.white, size: 0.8 });
    var e3 = S.tex([0, -4.1], '\\textstyle\\sum F_x = 0:\\ A_x + 30 = 0 \\Rightarrow A_x = -30\\ \\text{kN}\\ (\\text{hướng sang trái})', { color: K.white, size: 0.8 });
    var e4 = S.tex([0, -2.4], '\\textstyle\\text{Kiểm tra } \\sum M_B = -6\\cdot 16 + 40\\cdot 3 - 24\\cdot 1 = 0\\ \\checkmark', { color: K.yellow, size: 0.8 });
    S.step('Dầm $ABC$ có gối cố định tại $A$, gối di động tại $B$ và đầu thừa $BC$. Tải gồm một lực nghiêng 50 kN và tải phân bố 12 kN/m trên đầu thừa.',
      [S.create(beam), S.create([supA, gA, supB, cB1, cB2, gB], { delay: 0.4 }), S.write([lA, lB, lC], { delay: 0.8 }), S.create(Pa, { delay: 1.1 }), S.write(lP, { delay: 1.4 }),
        S.create(wl.concat([wtop]), { delay: 1.6 }), S.write(lw, { delay: 2 }), S.write(dims, { delay: 2.2 })], { wait: 0.4 });
    S.step('Vẽ <b>sơ đồ vật thể tự do</b>: bỏ các gối, thay bằng phản lực. Gối cố định cho hai thành phần $A_x$, $A_y$; gối di động chỉ cho $B_y$ vuông góc mặt lăn. Chiều giả định tùy chọn.',
      [S.fadeOut([supA, gA, supB, cB1, cB2, gB]), S.create([Ax, Ay, By], { delay: 0.5 }), S.write([lAx, lAy, lBy], { delay: 0.9 })]);
    S.step('Phân tích lực nghiêng thành hai thành phần theo hai trục: 30 kN nằm ngang và 40 kN thẳng đứng.',
      [S.fadeOut([Pa, lP], { delay: 0.6 }), S.create([Px, Py]), S.write([lPx, lPy], { delay: 0.5 })]);
    S.step('Thay tải phân bố bằng hợp lực $12 \\cdot 2 = 24$ kN, đặt ở trọng tâm đoạn $BC$, cách $A$ 7 m.',
      [S.fadeOut(wl.concat([wtop, lw]), { delay: 0.4 }), S.create(Wr), S.write(lWr, { delay: 0.4 })]);
    S.step('Lấy mômen quanh $A$: $A_x$ và $A_y$ đi qua $A$ nên vắng mặt, phương trình chỉ còn $B_y$.',
      [S.indicate(By), S.write(e1, { delay: 0.4 })], { wait: 0.5 });
    S.step('Chiếu lên phương đứng tìm $A_y$, chiếu lên phương ngang tìm $A_x$. Kết quả $A_x$ âm: phản lực ngang thực tế hướng sang trái.',
      [S.write(e2), S.write(e3, { delay: 1.4 }), S.fadeOut(Ax, { delay: 2.6 }), S.create(Ax2, { delay: 2.8 })], { wait: 0.5 });
    S.step('Cuối cùng kiểm tra bằng một phương trình chưa dùng, mômen quanh $B$: bằng 0, kết quả đúng.',
      [S.fadeOut([e1]), S.write(e4, { delay: 0.4 })], { wait: 1.2 });
  }
});
