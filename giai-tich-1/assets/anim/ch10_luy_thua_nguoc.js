/* Hoạt hình ch10 bài 5: nguyên hàm của f(x) = x là x²/2 + C; quy tắc lũy thừa ngược; điều kiện ban đầu */
GeoAnim.register('ch10_luy_thua_nguoc', {
  bbox: [-6.5, 5.5, 6.5, -3.5], axes: 'numbers',
  build: function (S, K) {
    var P = function (c) { return function (x) { return x * x / 2 + c; }; };
    var tangent = function (c, color) { var x0 = 1, y0 = P(c)(x0); return S.segment([x0 - 1, y0 - 1], [x0 + 1, y0 + 1], { color: color, width: 3 }); };
    var f = S.graph(function (x) { return x; }, -3, 3, { color: K.blue, width: 3 });
    var lf = S.tex([3.2, 3.2], 'f(x) = x', { color: K.blue, size: 0.9, anchor: 'left' });
    var g0 = S.graph(P(0), -2.4, 2.4, { color: K.purple, width: 3.5 });
    var g2 = S.graph(P(2), -2.4, 2.4, { color: K.green, width: 3 });
    var gm = S.graph(P(-2), -2.4, 2.4, { color: K.red, width: 3 });
    var l0 = S.tex([3.2, 2.2], "F_0(x) = \\dfrac{x^2}{2}", { color: K.purple, size: 0.9, anchor: 'left' });
    var chk = S.tex([3.2, 1.0], "F_0'(x) = x\\ \\checkmark", { color: K.purple, size: 0.9, anchor: 'left' });
    var t0 = tangent(0, K.orange), t2 = tangent(2, K.orange), tm = tangent(-2, K.orange);
    var d0 = S.point([1, P(0)(1)], { color: K.purple, r: 5 }), d2 = S.point([1, P(2)(1)], { color: K.green, r: 5 }), dm = S.point([1, P(-2)(1)], { color: K.red, r: 5 });
    var sl = S.tex([3.2, -0.4], '\\text{cùng hệ số góc } f(1) = 1', { color: K.orange, size: 0.85, anchor: 'left' });
    var fam = S.tex([3.1, 4.5], '\\int x\\,dx = \\dfrac{x^2}{2} + C', { color: K.yellow, size: 0.85, anchor: 'left' });
    var pw = S.tex([-6.4, -3.0], '\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C\\quad (n \\ne -1)', { color: K.yellow, size: 0.75, anchor: 'left' });
    var g1 = S.graph(P(1), -2.4, 2.4, { color: K.yellow, width: 4 });
    var pt = S.point([2, 3], { color: K.yellow, r: 6, label: '(2;3)', labelDir: [0.3, 0.45] });
    var ivp = S.tex([3.2, -1.5], 'F(2) = 3 \\Rightarrow 2 + C = 3 \\Rightarrow C = 1', { color: K.yellow, size: 0.85, anchor: 'left' });
    S.step('Bài toán: tìm hàm $F$ sao cho $F\'(x) = x$. Đây là đạo hàm ngược, ta gọi $F$ là <b>nguyên hàm</b> của $f(x) = x$.',
      [S.create(f, { dur: 1.2 }), S.fadeIn(lf, { delay: 0.8 })]);
    S.step('Đạo hàm của $x^n$ hạ bậc đi một, nên ta thử một hàm bậc $2$: $F_0(x) = \\dfrac{x^2}{2}$. Kiểm tra: $F_0\'(x) = x$.',
      [S.create(g0, { dur: 1.4 }), S.write(l0, { delay: 0.6 }), S.write(chk, { delay: 1.5 })]);
    S.step('Tại $x = 1$, tiếp tuyến của parabol có hệ số góc $f(1) = 1$.',
      [S.fadeIn(d0), S.create(t0, { delay: 0.4 })]);
    S.step('Tịnh tiến parabol lên $2$ đơn vị: $F_0(x) + 2$. Tiếp tuyến tại $x = 1$ <b>song song</b> với tiếp tuyến cũ, vì hằng số bị triệt tiêu khi lấy đạo hàm.',
      [S.create(g2, { dur: 1.2 }), S.fadeIn(d2, { delay: 0.8 }), S.create(t2, { delay: 1 }), S.write(sl, { delay: 1.2 })]);
    S.step('Xuống $2$ đơn vị cũng vậy. Mọi parabol $\\dfrac{x^2}{2} + C$ đều có đạo hàm $x$, nên ta có cả một <b>họ nguyên hàm</b>.',
      [S.create(gm, { dur: 1.2 }), S.fadeIn(dm, { delay: 0.8 }), S.create(tm, { delay: 1 }), S.write(fam, { delay: 1.3 })]);
    S.step('Tổng quát, <b>quy tắc lũy thừa ngược</b>: tăng số mũ lên $1$ rồi chia cho số mũ mới. Quy tắc này đúng với mọi $n \\ne -1$.',
      [S.fadeOut([t0, t2, tm, sl, chk, d0, d2, dm, f, lf], { dur: 0.4 }), S.write(pw, { delay: 0.4 })]);
    S.step('Để chọn <b>một</b> nguyên hàm, cần thêm điều kiện, ví dụ đồ thị đi qua $(2;3)$: $2 + C = 3$ nên $C = 1$.',
      [S.fadeOut([g2, gm, g0, l0], { dur: 0.4 }), S.create(g1, { delay: 0.4, dur: 1.2 }), S.fadeIn(pt, { delay: 1.2 }), S.write(ivp, { delay: 1.6 })], { wait: 1.5 });
  }
});
