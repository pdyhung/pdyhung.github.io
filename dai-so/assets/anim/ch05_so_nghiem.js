/* Hoạt hình ch05 bài 4: cắt nhau / song song / trùng nhau, rồi bài toán lời văn bằng hệ */
GeoAnim.register('ch05_so_nghiem', {
  bbox: [-4, 8, 12, -2], axes: 'numbers',
  build: function (S, K) {
    var m = S.value(1), k = S.value(1);                  // đường 2: y = m x + k ; đường 1: 2x + y = 4
    var L1 = S.polyline([[-1, 6], [4.5, -5]], { color: K.blue, width: 3 });
    var L2 = S.polyline(function () { return [[-1, -m.s.v + k.s.v], [6, 6 * m.s.v + k.s.v]]; }, { color: K.green, width: 3 });
    var e1 = S.tex([9, 7.2], '2x + y = 4', { color: K.blue, size: 1.1 });
    var e2 = S.tex([9, 6.1], 'x - y = -1', { color: K.green, size: 1.1 });
    var X = (4 - 1) / 3, Y = X + 1;                      // 2x + y = 4 và y = x + 1  =>  (1; 2)
    var I = S.point(function () { return [(4 - k.s.v) / (2 + m.s.v), m.s.v * (4 - k.s.v) / (2 + m.s.v) + k.s.v]; }, { color: K.yellow, r: 7, visible: function () { return Math.abs(2 + m.s.v) > 0.03; } });
    var ratio = S.tex([9, 4.5], '\\dfrac{2}{1} \\ne \\dfrac{1}{-1}', { color: K.white, size: 1.05 });
    var verdict = S.tex([9, 2.8], function () {
      if (Math.abs(2 + m.s.v) > 0.03) return '\\text{một nghiệm}';
      if (Math.abs(k.s.v - 4) < 0.03) return '\\text{vô số nghiệm}';
      return '\\text{vô nghiệm}';
    }, { color: K.yellow, size: 1.2 });
    // bài toán lời văn: x + y = 10, x - y = 4
    var SX = (10 + 4) / 2, SY = 10 - SX;
    var W1 = S.polyline([[2, 8], [12, -2]], { color: K.blue, width: 3 });
    var W2 = S.polyline([[2, -2], [12, 8]], { color: K.green, width: 3 });
    var w1 = S.tex([-1.6, 6.8], 'x + y = 10', { color: K.blue, size: 1 });
    var w2 = S.tex([-1.6, 5.6], 'x - y = 4', { color: K.green, size: 1 });
    var WI = S.point([SX, SY], { color: K.yellow, r: 7 });
    var Wl = S.tex([SX + 1.6, SY - 1.1], '(' + SX + ';\\,' + SY + ')', { color: K.yellow, size: 1.05 });
    var w3 = S.tex([-1.6, 4, ], SX + ' + ' + SY + ' = ' + (SX + SY) + '\\ \\checkmark', { color: K.blue, size: 0.95 });
    var w4 = S.tex([-1.6, 3], SX + ' - ' + SY + ' = ' + (SX - SY) + '\\ \\checkmark', { color: K.green, size: 0.95 });
    var fin = S.tex([-1.6, 1.8], '0,\\ 1 \\text{ hoặc vô số}', { color: K.yellow, size: 0.95 });

    S.step('Bắt đầu với $2x + y = 4$: một đường thẳng. Ta thêm phương trình thứ hai và xem hai đường nằm cạnh nhau thế nào.',
      [S.create(L1, { dur: 1.4 }), S.write(e1, { delay: 0.5 })]);
    S.step('Với $x - y = -1$: hai đường <b>cắt nhau</b> tại đúng một điểm, nên hệ có <b>một nghiệm</b>. Hai hệ số góc khác nhau.',
      [S.create(L2, { dur: 1.4 }), S.write(e2, { delay: 0.5 }), S.create(I, { delay: 1.4 }), S.write(ratio, { delay: 1.6 }), S.write(verdict, { delay: 1.8 })]);
    S.step('Đổi phương trình thứ hai thành $4x + 2y = 2$: các hệ số tỉ lệ ($\\frac{2}{4} = \\frac{1}{2}$) nhưng vế phải thì không. Hai đường <b>song song</b>.',
      [S.set(m, { v: -2, dur: 2, ease: 'inOut' }), S.set(k, { v: 1, dur: 2 }), S.retex(e2, '4x + 2y = 2', { delay: 1 }),
       S.retex(ratio, '\\dfrac{2}{4} = \\dfrac{1}{2} \\ne \\dfrac{4}{2}', { delay: 1 })], { wait: 1 });
    S.step('Chỉ cần dịch lên: $4x + 2y = 8$ chính là phương trình thứ nhất nhân với $2$. Hai đường <b>trùng nhau</b>, mọi điểm đều là nghiệm.',
      [S.set(k, { v: 4, dur: 2.2, ease: 'inOut' }), S.retex(e2, '4x + 2y = 8', { delay: 1.2 }),
       S.retex(ratio, '\\dfrac{2}{4} = \\dfrac{1}{2} = \\dfrac{4}{8}', { delay: 1.2 })], { wait: 1 });
    S.step('<b>Bài toán lời văn:</b> hai số có tổng bằng $10$ và hiệu bằng $4$. Gọi hai số là $x$, $y$: ta lập hệ $x + y = 10$, $x - y = 4$.',
      [S.fadeOut([L1, L2, e1, e2, ratio, verdict], { dur: 0.6 }), S.create(W1, { delay: 0.6 }), S.create(W2, { delay: 0.9 }),
       S.write(w1, { delay: 1 }), S.write(w2, { delay: 1.4 })]);
    S.step('Hai đường cắt nhau tại $(' + SX + '; ' + SY + ')$. Thử lại: tổng $' + SX + ' + ' + SY + ' = ' + (SX + SY) + '$, hiệu $' + SX + ' - ' + SY + ' = ' + (SX - SY) + '$. Hai số cần tìm là $' + SX + '$ và $' + SY + '$.',
      [S.create(WI), S.write(Wl, { delay: 0.5 }), S.write(w3, { delay: 1 }), S.write(w4, { delay: 1.6 })]);
    S.step('<b>Tóm tắt:</b> hệ bậc nhất hai ẩn chỉ có thể có $0$, $1$ hoặc vô số nghiệm, không bao giờ có đúng $2$ hay $3$ nghiệm.',
      [S.write(fin), S.indicate(fin, { delay: 0.8 })], { wait: 1.5 });
  }
});
