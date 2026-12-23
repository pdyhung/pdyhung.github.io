/* Hoạt hình ch01 bài 1: vectơ là "lệnh di chuyển"; dời chỗ không đổi; vectơ vị trí; mặt phẳng R²; R³ và Rⁿ. */
GeoAnim.register('ch01_vecto', {
  bbox: [-8, 5, 8, -5], axes: true, grid: true,
  build: function (S, K) {
    var ax = S.value(-6), ay = S.value(-3), vx = S.value(3), vy = S.value(2);   // gốc và thành phần của vectơ
    function A() { return [ax.s.v, ay.s.v]; }
    function H() { return [ax.s.v + vx.s.v, ay.s.v]; }
    function B() { return [ax.s.v + vx.s.v, ay.s.v + vy.s.v]; }
    var v = S.arrow(A, B, { color: K.blue, width: 5 });
    var lx = S.segment(A, H, { color: K.orange, width: 3, dash: 8 }), ly = S.segment(H, B, { color: K.green, width: 3, dash: 8 });
    var tx = S.tex(function () { return [ax.s.v + vx.s.v / 2, ay.s.v + (vy.s.v >= 0 ? -0.5 : 0.5)]; }, function () { return S.fmt(vx.s.v, 1); }, { color: K.orange, size: 0.9 });
    var ty = S.tex(function () { return [ax.s.v + vx.s.v + (vx.s.v >= 0 ? 0.5 : -0.5), ay.s.v + vy.s.v / 2]; }, function () { return S.fmt(vy.s.v, 1); }, { color: K.green, size: 0.9 });
    var col = S.tex([5.6, 3.5], function () { return '\\vec v = \\begin{bmatrix} {\\color{#ff9b4a}' + S.fmt(vx.s.v, 1) + '} \\\\ {\\color{#5ad17a}' + S.fmt(vy.s.v, 1) + '} \\end{bmatrix}'; }, { color: K.blue, size: 1.1 });
    var tip = S.point(B, { color: K.yellow, r: 6 });
    var dots = [], i, j;
    for (i = -7; i <= 7; i++) for (j = -4; j <= 4; j++) if (!(i >= 4 && j >= 2) && !(i <= -5 && i >= -6 && j >= 3))   /* chừa chỗ cho công thức và nhãn R² */
       dots.push(S.point([i, j], { color: K.yellow, r: 3 }));
    var r2 = S.tex([-5.6, 3.6], '\\mathbb{R}^2', { color: K.yellow, size: 1.6 });

    // Hình chiếu xiên của (2; 4; 3) trong R³
    var O3 = [-4.6, -1.6];
    function pr(x, y, z) { return [O3[0] + y - 0.55 * x, O3[1] + z - 0.5 * x]; }
    var ax3 = [S.arrow(O3, pr(4, 0, 0), { color: K.grey, width: 2 }), S.arrow(O3, pr(0, 5.6, 0), { color: K.grey, width: 2 }), S.arrow(O3, pr(0, 0, 4.6), { color: K.grey, width: 2 }),
      S.tex([pr(4, 0, 0)[0] - 0.3, pr(4, 0, 0)[1] - 0.3], 'x', { color: K.grey }), S.tex(pr(0, 6, 0), 'y', { color: K.grey }), S.tex(pr(0, 0, 5), 'z', { color: K.grey })];
    var w = [S.segment(O3, pr(2, 0, 0), { color: K.orange, width: 4 }), S.segment(pr(2, 0, 0), pr(2, 4, 0), { color: K.green, width: 4 }), S.segment(pr(2, 4, 0), pr(2, 4, 3), { color: K.pink, width: 4 })];
    var v3 = S.arrow(O3, pr(2, 4, 3), { color: K.blue, width: 5 });
    var c3 = S.tex([3.6, 1.6], '\\begin{bmatrix} {\\color{#ff9b4a}2} \\\\ {\\color{#5ad17a}4} \\\\ {\\color{#ff8ad8}3} \\end{bmatrix} \\in \\mathbb{R}^3', { size: 1.1 });
    var cn = S.tex([3.6, -2.2], '\\begin{bmatrix} v_1 \\\\ v_2 \\\\ \\vdots \\\\ v_n \\end{bmatrix} \\in \\mathbb{R}^n', { size: 1.1, color: K.yellow });

    S.step('Một <b>vectơ</b> giống như một lệnh di chuyển: “sang phải $3$, lên trên $2$”. Nó có độ dài và có hướng.',
      [S.create(lx, { dur: 0.9 }), S.write(tx, { delay: 0.3 }), S.create(ly, { delay: 0.9, dur: 0.9 }), S.write(ty, { delay: 1.1 }), S.create(v, { delay: 1.8, dur: 1 })]);
    S.step('Ghi hai con số ấy thành một cột: đó là hai <b>thành phần</b> của $\\vec v$.', [S.write(col), S.indicate([tx, ty], { delay: 0.8 })]);
    S.step('Dời mũi tên đi đâu cũng được: hai thành phần không đổi, nên vẫn là <b>cùng một vectơ</b>.',
      [S.set(ax, { v: 1 }, { dur: 1.4 }), S.set(ay, { v: -4 }, { dur: 1.4 }), S.set(ax, { v: -7 }, { delay: 1.7, dur: 1.4 }), S.set(ay, { v: 2 }, { delay: 1.7, dur: 1.4 })], { wait: 0.5 });
    S.step('Thường ta đặt gốc mũi tên tại $O$. Khi đó ngọn của nó là điểm $(3;\\ 2)$: đúng bằng hai thành phần.',
      [S.set(ax, { v: 0 }, { dur: 1.3 }), S.set(ay, { v: 0 }, { dur: 1.3 }), S.create(tip, { delay: 1.4 })]);
    S.step('Đổi hai thành phần, vectơ đổi theo. Số âm nghĩa là sang trái hoặc xuống dưới.',
      [S.set(vx, { v: -4 }, { dur: 1.3 }), S.set(vy, { v: 3 }, { dur: 1.3 }), S.set(vx, { v: 2 }, { delay: 1.8, dur: 1.3 }), S.set(vy, { v: -3 }, { delay: 1.8, dur: 1.3 })], { wait: 0.6 });
    S.step('Mỗi cặp số thực ứng với đúng một điểm. Tập <b>tất cả</b> các cặp như thế phủ kín mặt phẳng, ký hiệu $\\mathbb{R}^2$.',
      [S.lag(dots.map(function (d) { return S.create(d, { dur: 0.3 }); }), 0.012), S.write(r2, { delay: 1 })]);
    S.step('Thêm một thành phần nữa, ta có vectơ trong không gian $\\mathbb{R}^3$: đi theo $x$, rồi $y$, rồi $z$.',
      [S.fadeOut(dots.concat([v, lx, ly, tx, ty, col, tip, r2]), { dur: 0.6 }), S.create(ax3, { delay: 0.6 }),
        S.create(w[0], { delay: 1.4, dur: 0.6 }), S.create(w[1], { delay: 2, dur: 0.6 }), S.create(w[2], { delay: 2.6, dur: 0.6 }), S.create(v3, { delay: 3.2 }), S.write(c3, { delay: 1.4 })]);
    S.step('Với $n$ thành phần, ta không vẽ được nữa nhưng vẫn viết và tính được: đó là vectơ trong $\\mathbb{R}^n$.',
      [S.write(cn), S.indicate(cn, { delay: 1.4 })], { wait: 1 });
  }
});
