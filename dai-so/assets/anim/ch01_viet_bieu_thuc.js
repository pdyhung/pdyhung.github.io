/* Hoạt hình ch01 bài 2: dịch lời thành biểu thức; 2(x+3) và 2x+6 tương đương (mô hình diện tích) */
GeoAnim.register('ch01_viet_bieu_thuc', {
  bbox: [-1.5, 7.6, 16.5, -3.4],
  build: function (S, K) {
    var xv = S.value(4);
    function bar(y, a, b, c) { // thanh từ a đến b (hàm), cao 0.8
      return S.polygon(function () { var l = a(), r = b(); return [[l, y], [r, y], [r, y + 0.8], [l, y + 0.8]]; }, { color: c, fill: c, fillOpacity: 0.45, width: 2 });
    }
    var zero = function () { return 0; }, X = function () { return xv.s.v; }, X3 = function () { return xv.s.v + 3; };
    var lan = bar(6, zero, X, K.blue);
    var minhA = bar(4.6, zero, X, K.blue), minhB = bar(4.6, X, X3, K.orange);
    var hoaA1 = bar(2.9, zero, X, K.blue), hoaB1 = bar(2.9, X, X3, K.orange);
    var hoaA2 = bar(1.9, zero, X, K.blue), hoaB2 = bar(1.9, X, X3, K.orange);
    var tl = S.text(function () { return [-1.2, 6.4]; }, 'Lan', { color: K.blue, anchor: 'left' });
    var tm = S.text([-1.2, 5.0], 'Minh', { color: K.orange, anchor: 'left' });
    var th = S.text([-1.2, 2.9], 'Hoa', { color: K.yellow, anchor: 'left' });
    var xl = S.tex(function () { return [xv.s.v / 2, 7.15]; }, 'x', { color: K.blue, size: 1.1 });
    var xm = S.tex(function () { return [xv.s.v + 1.5, 5.75]; }, '3', { color: K.orange, size: 1.1 });
    var sLan = S.tex([13.5, 6.4], 'x', { color: K.blue, size: 1.3 });
    var sMinh = S.tex([13.5, 5.0], 'x + 3', { color: K.orange, size: 1.3 });
    var sHoa = S.tex([13.5, 2.9], '2(x + 3)', { color: K.yellow, size: 1.3 });
    var cut = S.segment(function () { return [xv.s.v, 1.7]; }, function () { return [xv.s.v, 3.9]; }, { color: K.white, dash: 6, width: 2 });
    var e2x = S.tex(function () { return [xv.s.v / 2, 0.9]; }, '2x', { color: K.blue, size: 1.2 });
    var e6 = S.tex(function () { return [xv.s.v + 1.5, 0.9]; }, '2 \\cdot 3 = 6', { color: K.orange, size: 1.1 });
    var eq = S.tex([8, -0.7], '2(x + 3) = 2x + 6', { color: K.yellow, size: 1.5 });
    var v1 = S.tex([8, -1.8], function () { var x = xv.s.v; return '2(x+3) = ' + S.fmt(2 * (x + 3), 1) + '\\quad 2x + 6 = ' + S.fmt(2 * x + 6, 1); }, { color: K.text, size: 1.0 });
    var bad = S.tex([8, -2.8], function () { var x = 1; return 'x = 1:\\ (x+2)^2 = ' + (x + 2) * (x + 2) + ',\\quad x^2 + 4 = ' + (x * x + 4) + '\\ \\Rightarrow\\ \\text{khác}'; }, { color: K.red, size: 1.0 });

    S.step('Lan có $x$ quyển truyện. Ta vẽ số truyện của Lan bằng một thanh dài $x$.',
      [S.create(lan), S.fadeIn([tl, xl, sLan], { delay: 0.6 })]);
    S.step('Minh có <b>nhiều hơn Lan 3 quyển</b>: thanh của Lan nối thêm đoạn $3$, được $x + 3$.',
      [S.create([minhA, minhB]), S.fadeIn([tm, xm, sMinh], { delay: 0.6 })]);
    S.step('Hoa có <b>gấp đôi</b> số truyện của Minh: hai thanh $x + 3$, tức $2(x + 3)$. Ngoặc vì gấp đôi cả tổng.',
      [S.create([hoaA1, hoaB1, hoaA2, hoaB2]), S.fadeIn([th, sHoa], { delay: 0.6 })]);
    S.step('Nhìn theo cột: hai thanh xanh là $2x$, hai đoạn cam là $2 \\cdot 3 = 6$. Cùng một lượng truyện, viết theo hai cách.',
      [S.create(cut), S.write([e2x, e6], { delay: 0.5 })]);
    S.step('Vậy $2(x + 3) = 2x + 6$ — đó là <b>tính chất phân phối</b>. Hai biểu thức này <b>tương đương</b>.',
      [S.write(eq), S.indicate(eq, { delay: 1 })]);
    S.step('Đổi $x$: các thanh co giãn, nhưng hai biểu thức <b>luôn</b> cho cùng giá trị với mọi $x$.',
      [S.fadeIn(v1), S.set(xv, { v: 1.5, dur: 2, ease: 'inOut' }), S.set(xv, { v: 6, dur: 2.5, delay: 2.2, ease: 'inOut' })]);
    S.step('Còn $(x+2)^2$ và $x^2 + 4$? Chỉ cần <b>một</b> giá trị làm chúng khác nhau, như $x = 1$, là chúng <b>không</b> tương đương.',
      [S.write(bad)]);
    S.step('<b>Tóm lại:</b> dịch lời thành biểu thức (chú ý ngoặc); hai biểu thức tương đương khi bằng nhau với mọi giá trị của biến.',
      [S.indicate(eq)], { wait: 1.5 });
  }
});
