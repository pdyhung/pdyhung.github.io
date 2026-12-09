/* Hoạt hình ch10 bài 1: hàm tích lũy F(x) = ∫₀ˣ f(t) dt và F' = f, với f(t) = t/2 + 1 */
GeoAnim.register('ch10_ham_tich_luy', {
  bbox: [-2.5, 8.5, 13.5, -1.5], axes: 'numbers',
  build: function (S, K) {
    var f = function (t) { return 0.5 * t + 1; };
    var F = function (x) { return x * x / 4 + x; };
    var T = S.value(0);
    var gr = S.graph(f, 0, 8, { color: K.blue, width: 3 });
    var lf = S.tex([8.7, 5.1], 'f(t) = \\tfrac{1}{2}t + 1', { color: K.blue, size: 0.85, anchor: 'left' });
    var area = S.polygon(function () { var p = [[0, 0]], i, t; for (i = 0; i <= 40; i++) { t = T.s.v * i / 40; p.push([t, f(t)]); } p.push([T.s.v, 0]); return p; }, { color: K.green, width: 0, fill: K.green, fillOpacity: 0.4 });
    var path = S.polyline(function () { var p = [], i, t; for (i = 0; i <= 40; i++) { t = T.s.v * i / 40; p.push([t, F(t)]); } return p; }, { color: K.purple, width: 3.5 });
    var dot = S.point(function () { return [T.s.v, F(T.s.v)]; }, { color: K.purple, r: 6 });
    var guide = S.segment(function () { return [T.s.v, 0]; }, function () { return [T.s.v, F(T.s.v)]; }, { color: K.purple, dash: 6, width: 2 });
    var def = S.tex([8.7, 7.7], 'F(x) = \\int_0^x f(t)\\,dt', { color: K.green, size: 0.9, anchor: 'left' });
    var val = S.tex([8.7, 6.6], function () { return 'F(' + S.fmt(T.s.v, 1) + ') = ' + S.fmt(F(T.s.v), 2); }, { color: K.purple, size: 0.9, anchor: 'left' });
    var h = 0.8, x0 = 3;
    var strip = S.polygon([[x0, 0], [x0 + h, 0], [x0 + h, f(x0 + h)], [x0, f(x0)]], { color: K.yellow, width: 1.5, fill: K.yellow, fillOpacity: 0.55 });
    var t1 = S.tex([8.5, 3.6], 'F(x+h) - F(x) \\approx f(x)\\,h', { color: K.yellow, size: 0.72, anchor: 'left' });
    var q = (F(x0 + h) - F(x0)) / h;
    var t2 = S.tex([8.7, 2.6], '\\dfrac{\\Delta F}{h} = ' + S.fmt(q, 2) + ' \\approx ' + S.fmt(f(3), 1), { color: K.yellow, size: 0.85, anchor: 'left' });
    var tan = S.segment([x0 - 1, F(x0) - f(x0)], [x0 + 1, F(x0) + f(x0)], { color: K.orange, width: 3 });
    var t3 = S.tex([8.7, 1.4], "F'(3) = f(3) = " + S.fmt(f(3), 2), { color: K.orange, size: 0.9, anchor: 'left' });
    var thm = S.tex([8.7, -1.0], "F'(x) = f(x)", { color: K.yellow, size: 1.3, anchor: 'left' });
    S.step('Cho hàm số $f(t) = \\tfrac{1}{2}t + 1$. Ta sẽ xây một hàm mới từ diện tích dưới đồ thị của $f$.',
      [S.create(gr, { dur: 1.5 }), S.fadeIn(lf, { delay: 1 })]);
    S.step('Với mỗi $x$, gọi $F(x)$ là diện tích có dấu từ $0$ đến $x$ dưới đồ thị $f$. Đây là <b>hàm tích lũy</b>: $F(x) = \\int_0^x f(t)\\,dt$.',
      [S.write(def), S.show([area, guide]), S.show(dot), S.show(val), S.set(T, { v: 1.5, dur: 2.2 })]);
    S.step('Cho $x$ chạy tiếp tới $3$: diện tích lớn dần, điểm $(x;\\,F(x))$ vạch nên <b>đồ thị của $F$</b> (màu tím).',
      [S.show(path), S.set(T, { v: 3, dur: 2.5 })]);
    S.step('Tăng $x$ thêm một đoạn nhỏ $h$: diện tích tăng thêm một dải gần như hình chữ nhật cao $f(x)$, rộng $h$.',
      [S.create(strip, { dur: 0.8 }), S.write(t1, { delay: 0.6 })]);
    S.step('Chia cho $h$: tốc độ tăng của diện tích trên mỗi đơn vị $x$ xấp xỉ $f(x)$. Với $h = 0{,}8$ ta được $' + S.fmt(q, 3) + '$, gần $2{,}5$.',
      [S.write(t2)]);
    S.step('Khi $h \\to 0$, đây chính là hệ số góc tiếp tuyến của đồ thị $F$ tại $x = 3$: bằng $f(3) = 2{,}5$.',
      [S.fadeOut(strip, { dur: 0.4 }), S.create(tan), S.write(t3, { delay: 0.5 })]);
    S.step('<b>Định lý cơ bản của giải tích (phần 1):</b> đạo hàm của hàm tích lũy chính là hàm dưới dấu tích phân, $F\'(x) = f(x)$.',
      [S.write(thm), S.indicate(tan, { delay: 1 })]);
    S.step('Đạo hàm và tích phân là hai phép toán ngược nhau: cộng dồn diện tích rồi lấy tốc độ biến thiên thì ta trở về $f$.',
      [S.indicate(thm, { dur: 1.2 })], { wait: 1.5 });
  }
});
