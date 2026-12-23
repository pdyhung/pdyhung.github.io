/* Hoạt hình ch07 bài 1: tổng và bội của biến đổi tuyến tính. */
GeoAnim.register('ch07_tong', {
  bbox: [-4.5, 5, 11.5, -4.6], axes: true, grid: true,
  build: function (S, K) {
    var O = [0, 0], x = [2, 1], Ax = [3, 1], Bx = [-1, 2], s = [2, 3];
    var vx = S.arrow(O, x, { color: K.purple, width: 5 }), lx = S.tex([1.9, 1.5], '\\vec x', { color: K.purple });
    var va = S.arrow(O, Ax, { color: K.blue, width: 5 }), la = S.tex([3.5, 1.3], 'A\\vec x', { color: K.blue });
    var vb = S.arrow(O, Bx, { color: K.orange, width: 5 }), lb = S.tex([-1.8, 1.9], 'B\\vec x', { color: K.orange });
    var vb2 = S.arrow(Ax, s, { color: K.orange, width: 4, dash: 6 });
    var vs = S.arrow(O, s, { color: K.green, width: 6 }), ls = S.tex([0.7, 3.6], '(A+B)\\vec x', { color: K.green });
    var mA = [S.tex([6, 4], 'A=' + LA.texM([[1, 1], [0, 1]]), { color: K.blue, size: 0.9 }), S.tex([9.4, 4], 'B=' + LA.texM([[0, -1], [1, 0]]), { color: K.orange, size: 0.9 })];
    var m1 = S.tex([7.8, 2], '{\\color{#6aa8ff}' + LA.texV(Ax) + '}+{\\color{#ff9b4a}' + LA.texV(Bx) + '}={\\color{#5ad17a}' + LA.texV(s) + '}', { size: 0.95 });
    var m2 = S.tex([7.8, 0], 'A+B=' + LA.texM([[1, 0], [1, 1]]), { color: K.yellow, size: 0.95 });
    var m3 = S.tex([7.8, -2], '(A+B)\\vec x=' + LA.texM([[1, 0], [1, 1]]) + LA.texV(x) + '=' + LA.texV(s), { color: K.green, size: 0.9 });
    var c = S.value(1);
    var cv = function () { return [c.s.v * Ax[0], c.s.v * Ax[1]]; };
    var line = S.line(O, Ax, { color: K.grey, width: 1.5, dash: 6 });
    var vc = S.arrow(O, cv, { color: K.green, width: 8 });
    var va3 = S.arrow(O, Ax, { color: K.blue, width: 3 });
    var tc = S.tex([7.6, -0.6], function () { return 'c=' + S.fmt(c.s.v, 1) + ':\\;(cA)\\vec x=' + LA.texV([c.s.v * 3, c.s.v], 1); }, { color: K.green });
    var fin = [S.tex([7.6, -2.4], '(A+B)\\vec x=A\\vec x+B\\vec x', { color: K.yellow, size: 0.95 }), S.tex([7.6, -3.6], '(cA)\\vec x=c(A\\vec x)', { color: K.yellow, size: 0.95 })];

    S.step('Cho một vectơ $\\vec x$ và hai phép biến đổi: $A$ (trượt ngang) và $B$ (quay $90^\\circ$).', [S.create(vx), S.write(lx, { delay: 0.4 }), S.write(mA[0], { delay: 0.8 }), S.write(mA[1], { delay: 1.1 })]);
    S.step('Cho $\\vec x$ đi qua từng phép biến đổi, ta được hai đầu ra $A\\vec x$ và $B\\vec x$.', [S.create(va), S.write(la, { delay: 0.5 }), S.create(vb, { delay: 1 }), S.write(lb, { delay: 1.5 })]);
    S.step('Phép <b>tổng</b> $A+B$ được định nghĩa là: cộng hai đầu ra. Ta nối đuôi hai mũi tên.', [S.create(vb2), S.create(vs, { delay: 1 }), S.write(ls, { delay: 1.6 }), S.write(m1, { delay: 1.6 })]);
    S.step('Cũng phép biến đổi ấy có ma trận là tổng từng phần tử của $A$ và $B$.', [S.write(m2), S.write(m3, { delay: 1.2 })]);
    S.step('Đến <b>bội</b> $cA$: lấy đầu ra $A\\vec x$ rồi nhân với $c$.', [S.fadeOut([vx, lx, vb, lb, vb2, vs, ls, la, mA[0], mA[1], m1, m2, m3], { dur: 0.6 }), S.show(va3), S.fadeOut(va, { delay: 0.6 }), S.create(line, { delay: 0.6 }), S.create(vc, { delay: 1 }), S.write(tc, { delay: 1 }), S.set(c, { v: 2 }, { delay: 2, dur: 1.4 })]);
    S.step('Cho $c$ giảm qua $0$ tới $-1$: mũi tên co về gốc rồi quay ngược, nhưng luôn nằm trên một đường thẳng.', [S.set(c, { v: -1 }, { dur: 3 })], { wait: 0.6 });
    S.step('Cộng và nhân với số của biến đổi chính là cộng và nhân với số của <b>ma trận</b>.', [S.write(fin[0]), S.write(fin[1], { delay: 0.8 }), S.indicate(fin, { delay: 1.8 })], { wait: 1 });
  }
});
