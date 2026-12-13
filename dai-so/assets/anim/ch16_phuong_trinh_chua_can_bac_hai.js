/* Hoạt hình ch16 bài 1: giải căn(3x+4) = x — giao điểm, bình phương, thử lại */
GeoAnim.register('ch16_phuong_trinh_chua_can_bac_hai', {
  bbox: [-3, 7.4, 11, -2.2], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return Math.sqrt(3 * x + 4); };
    // nghiệm của (x)^2 = 3x + 4: x^2 - 3x - 4 = 0
    var D = 9 + 16, xa = (3 + Math.sqrt(D)) / 2, xb = (3 - Math.sqrt(D)) / 2; // 4 và -1
    var g1 = S.graph(f, -4 / 3, 7, { color: K.blue, width: 3 });
    var g2 = S.graph(function (x) { return x; }, -1.9, 7, { color: K.orange, width: 3 });
    var low = S.graph(function (x) { return -f(x); }, -4 / 3, -0.2, { color: K.red, width: 2.5, dash: 8 });
    var t0 = S.tex([-2.8, 6.6], '\\text{Điều kiện: } 3x + 4 \\ge 0 \\Rightarrow x \\ge -\\tfrac{4}{3}', { color: K.blue, size: 0.85, anchor: 'left' });
    var st = S.point([-4 / 3, 0], { color: K.blue, r: 5 });
    var tf = S.tex([-2.8, 5.7], '\\sqrt{3x+4} = x', { color: K.white, size: 1.1, anchor: 'left' });
    var P = S.point([xa, xa], { color: K.yellow, r: 6, label: '(4;\\,4)', labelDir: [0.9, -0.5] });
    var drop = S.segment([xa, xa], [xa, 0], { color: K.yellow, dash: 6, width: 2 });
    var sq = S.tex([-2.8, 4.8], '3x + 4 = x^2 \\iff (x-4)(x+1) = 0', { color: K.green, size: 0.9, anchor: 'left' });
    var cA = S.point([xa, 0], { color: K.green, r: 6, label: 'x=4', labelDir: [0, -0.7] });
    var cB = S.point([xb, 0], { color: K.green, r: 6, label: 'x=-1', labelDir: [-0.9, 0.55] });
    var pB1 = S.point([xb, f(xb)], { color: K.blue, r: 5 });
    var pB2 = S.point([xb, xb], { color: K.orange, r: 5 });
    var gap = S.segment([xb, f(xb)], [xb, xb], { color: K.red, dash: 5, width: 2.5 });
    var chk1 = S.tex([-2.8, 3.9], function () { return '\\text{Thử } x=4:\\ \\sqrt{' + S.fmt(3 * xa + 4, 0) + '} = ' + S.fmt(f(xa), 0) + ' = x \\;\\checkmark'; }, { color: K.green, size: 0.85, anchor: 'left' });
    var chk2 = S.tex([-2.8, 3.1], function () { return '\\text{Thử } x=-1:\\ \\sqrt{' + S.fmt(3 * xb + 4, 0) + '} = ' + S.fmt(f(xb), 0) + ' \\ne -1'; }, { color: K.red, size: 0.85, anchor: 'left' });
    var pL = S.point([xb, -f(xb)], { color: K.red, r: 6 });
    var why = S.tex([3.4, -1.4], '-\\sqrt{3x+4} = x', { color: K.red, size: 0.9, anchor: 'left' });
    var fin = S.tex([-2.8, 6.6], '\\sqrt{A} = B \\iff B \\ge 0,\\ A = B^2', { color: K.yellow, size: 1.1, anchor: 'left' });

    S.step('Ta giải $\\sqrt{3x+4} = x$. Vẽ vế trái trước: căn chỉ có nghĩa khi $3x + 4 \\ge 0$, nên đồ thị bắt đầu tại $x = -\\tfrac{4}{3}$.',
      [S.create(g1, { dur: 1.6 }), S.create(st, { delay: 0.2 }), S.write(t0, { delay: 0.6 }), S.write(tf, { delay: 1.2 })]);
    S.step('Vẽ thêm vế phải $y = x$. Nghiệm của phương trình là <b>hoành độ giao điểm</b> hai đồ thị: ở đây là $x = 4$.',
      [S.fadeOut(t0, { dur: 0.4 }), S.create(g2, { dur: 1.2 }), S.create(P, { delay: 1.2 }), S.create(drop, { delay: 1.4 })]);
    S.step('Bây giờ làm bằng đại số: bình phương hai vế để mất căn, được $3x + 4 = x^2$, tức $(x-4)(x+1) = 0$.',
      [S.write(sq, { dur: 1.6 }), S.create([cA, cB], { delay: 1.2 })]);
    S.step('Ta được hai giá trị $x = 4$ và $x = -1$. Nhưng đồ thị chỉ cắt nhau một lần, vậy phải <b>thử lại</b>. Với $x = 4$: hai vế cùng bằng $4$.',
      [S.write(chk1, { dur: 1.2 }), S.indicate(P, { delay: 0.8 })]);
    S.step('Với $x = -1$: vế trái là $1$ còn vế phải là $-1$, hai điểm trên đồ thị không trùng nhau. Vậy $x = -1$ bị loại.',
      [S.create([pB1, pB2], { dur: 0.6 }), S.create(gap, { delay: 0.5 }), S.write(chk2, { delay: 0.8 })]);
    S.step('Vì sao $-1$ lọt vào? Bình phương còn “nhận” cả $-\\sqrt{3x+4} = x$: nhánh đỏ nét đứt cắt đường $y=x$ tại $x = -1$. Đó là <b>nghiệm ngoại lai</b>.',
      [S.fadeOut([chk1, sq], { dur: 0.4 }), S.create(low, { dur: 1.2 }), S.create(pL, { delay: 1.1 }), S.write(why, { delay: 1.3 })]);
    S.step('Chỉ nhận nghiệm khi vế phải $x \\ge 0$: nghiệm của phương trình là <b>$x = 4$</b>. Quy tắc: $\\sqrt{A} = B \\iff B \\ge 0$ và $A = B^2$.',
      [S.fadeOut([chk2, tf], { dur: 0.4 }), S.write(fin, { delay: 0.4 }), S.indicate(P, { delay: 1.2 })], { wait: 1.5 });
  }
});
