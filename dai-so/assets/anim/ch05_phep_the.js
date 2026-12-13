/* Hoạt hình ch05 bài 2: phép thế và hệ tương đương — nghiệm giữ nguyên khi biến đổi hệ */
GeoAnim.register('ch05_phep_the', {
  bbox: [-4, 8, 12, -2], axes: 'numbers',
  build: function (S, K) {
    var X = (1 + 5) / 3, Y = 5 - X;                      // x + y = 5, 2x - y = 1  =>  (2; 3)
    var L1 = S.polyline([[-1, 6], [6.5, -1.5]], { color: K.blue, width: 3 });
    var L2 = S.polyline([[-0.5, -2], [4.5, 8]], { color: K.green, width: 3 });
    var e1 = S.tex([9, 7.2], 'x + y = 5', { color: K.blue, size: 1.1 });
    var e2 = S.tex([9, 6.1], '2x - y = 1', { color: K.green, size: 1.1 });
    var I = S.point([X, Y], { color: K.yellow, r: 7 });
    var Il = S.tex([X + 1.7, Y + 0.2], '(' + X + ';\\,' + Y + ')', { color: K.yellow, size: 1.05 });
    var e3 = S.tex([9, 4.8], 'y = 5 - x', { color: K.blue, size: 1.05 });
    var e4 = S.tex([9, 3.7], '2x - (5 - x) = 1', { color: K.green, size: 1.05 });
    var e5 = S.tex([9, 2.6], '3x - 5 = 1', { color: K.green, size: 1.05 });
    var e6 = S.tex([9, 1.5], 'x = ' + X, { color: K.yellow, size: 1.15 });
    var e7 = S.tex([9, 0.4], 'y = 5 - ' + X + ' = ' + Y, { color: K.yellow, size: 1.05 });
    var dx = S.segment([X, 0], [X, Y], { color: K.yellow, dash: 6, width: 2 });
    var dy = S.segment([0, Y], [X, Y], { color: K.yellow, dash: 6, width: 2 });
    var fin = S.tex([9, -1.1], '\\text{cùng một nghiệm}', { color: K.yellow, size: 1 });

    S.step('Xét hệ $x + y = 5$ và $2x - y = 1$. Phương trình thứ nhất là một đường thẳng.',
      [S.create(L1, { dur: 1.4 }), S.write(e1, { delay: 0.5 })]);
    S.step('Phương trình thứ hai là đường thẳng thứ hai. Hai đường cắt nhau tại một điểm: đó là nghiệm cần tìm.',
      [S.create(L2, { dur: 1.4 }), S.write(e2, { delay: 0.5 }), S.create(I, { delay: 1.4 }), S.write(Il, { delay: 1.6 })]);
    S.step('<b>Phép thế, bước 1:</b> rút $y$ từ phương trình thứ nhất: $y = 5 - x$. Vẫn là đường thẳng cũ, chỉ viết khác đi.',
      [S.write(e3), S.indicate(L1, { delay: 0.5 })]);
    S.step('<b>Bước 2:</b> thế $y = 5 - x$ vào phương trình thứ hai, ta được phương trình chỉ còn ẩn $x$.',
      [S.write(e4), S.write(e5, { delay: 1 })]);
    S.step('Giải ra $x = ' + X + '$. Thế ngược vào $y = 5 - x$ được $y = ' + Y + '$.',
      [S.write(e6), S.write(e7, { delay: 0.9 }), S.create(dx, { delay: 1.2 }), S.create(dy, { delay: 1.6 })]);
    S.step('Ta vừa thay phương trình thứ hai bằng $x = ' + X + '$: một đường <b>thẳng đứng</b>. Nó vẫn đi qua đúng giao điểm cũ!',
      [S.transform(L2, [[X, -2], [X, 8]], { dur: 2 }), S.set(L2, { color: K.yellow, dur: 2 }), S.retex(e2, 'x = ' + X, { delay: 0.3 })]);
    S.step('<b>Hệ tương đương</b> là hệ có cùng tập nghiệm. Biến đổi đúng quy tắc thì đường thẳng có thể đổi, nhưng giao điểm không đổi.',
      [S.write(fin), S.indicate(I, { delay: 0.5 }), S.indicate(fin, { delay: 1 })], { wait: 1.5 });
  }
});
