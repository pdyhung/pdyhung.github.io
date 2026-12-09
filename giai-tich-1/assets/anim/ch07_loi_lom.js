/* Hoạt hình ch07 bài 6: lồi, lõm và điểm uốn. f(x) = (x³ − 3x²)/6, f″(x) = x − 1 */
GeoAnim.register('ch07_loi_lom', {
  bbox: [-4.6, 4.2, 6.2, -4.2], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return (x * x * x - 3 * x * x) / 6; };
    var df = function (x) { return (x * x - 2 * x) / 2; };
    var g = S.graph(f, -2.2, 4.2, { color: K.blue, width: 3.5 });
    var gl = S.tex([-4.4, 3.2], 'f(x) = \\dfrac{x^3 - 3x^2}{6}', { color: K.blue, size: 0.9, anchor: 'left' });
    var xv = S.value(2);
    var P = S.point(function () { return [xv.s.v, f(xv.s.v)]; }, { color: K.orange, r: 6 });
    var tang = S.line(P, function () { return [xv.s.v + 1, f(xv.s.v) + df(xv.s.v)]; }, { color: K.orange, width: 2.5 });
    var sl = S.tex([-4.4, 2.6], function () { return "f'(" + S.fmt(xv.s.v, 1) + ") = " + S.fmt(df(xv.s.v), 2); }, { color: K.orange, size: 0.9, anchor: 'left' });
    var t1 = S.text([-4.4, 1.8], 'Bên phải: tiếp tuyến nằm dưới đồ thị, độ dốc tăng', { color: K.blue, size: 0.78, anchor: 'left' });
    var t2 = S.text([-4.4, 1.8], 'Bên trái: tiếp tuyến nằm trên đồ thị, độ dốc giảm', { color: K.orange, size: 0.78, anchor: 'left' });
    var fd = S.tex([-4.4, 0.9], "f''(x) = x - 1", { color: K.white, size: 0.95, anchor: 'left' });
    var gc = S.graph(f, 1, 4.2, { color: K.blue, width: 5 });
    var gv = S.graph(f, -2.2, 1, { color: K.orange, width: 5 });
    var tc = S.text([3.6, -2.3], 'lõm ($f\'\'>0$)', { color: K.blue, size: 0.85 });
    var tv = S.text([-3.0, -1.0], 'lồi ($f\'\'<0$)', { color: K.orange, size: 0.85 });
    var U = S.point([1, f(1)], { color: K.red, r: 8, label: 'U', labelDir: [0.4, 0.5] });
    var ut = S.tex([1.2, -3.4], "U(1;\\ " + S.fmt(f(1), 2) + ")\\ \\text{là điểm uốn}", { color: K.red, size: 0.75, anchor: 'left' });
    var tu = S.line(U, [2, f(1) + df(1)], { color: K.yellow, width: 2.5 });

    S.step('Xét $f(x) = \\dfrac{x^3 - 3x^2}{6}$. Ta nhìn hình dạng "cong" của đồ thị qua vị trí của tiếp tuyến.',
      [S.create(g, { dur: 1.6 }), S.write(gl, { delay: 1 })]);
    S.step('Vẽ tiếp tuyến tại $P$ với $x = 2$. Cho $P$ trượt sang phải, tiếp tuyến luôn <b>nằm dưới</b> đồ thị và độ dốc $f\'$ <b>tăng dần</b>.',
      [S.create([P, tang], { dur: 0.6 }), S.write(sl, { delay: 0.4 }), S.set(xv, { v: 3.8, dur: 3, ease: 'inOut', delay: 0.8 }), S.fadeIn(t1, { delay: 1.5 })]);
    S.step('Bên trái hơn thì ngược lại: cho $P$ trượt tới $x = -1{,}8$, tiếp tuyến <b>nằm trên</b> đồ thị và độ dốc $f\'$ <b>giảm dần</b> khi $x$ tăng.',
      [S.fadeOut(t1), S.set(xv, { v: -1.8, dur: 4, ease: 'inOut', delay: 0.4 }), S.fadeIn(t2, { delay: 1.2 })]);
    S.step('Độ dốc $f\'$ tăng hay giảm do dấu của <b>đạo hàm của $f\'$</b>, tức đạo hàm cấp hai $f\'\'(x) = x - 1$.',
      [S.fadeOut([t2, sl]), S.write(fd)]);
    S.step('Với $x > 1$ ta có $f\'\' > 0$: đồ thị <b>lõm</b> (cong lên, màu xanh). Với $x < 1$ ta có $f\'\' < 0$: đồ thị <b>lồi</b> (cong xuống, màu cam).',
      [S.fadeOut([P, tang]), S.create(gc, { dur: 1.2 }), S.create(gv, { dur: 1.2, delay: 0.6 }), S.fadeIn([tc, tv], { delay: 1.2 })]);
    S.step('Tại $x = 1$, $f\'\'$ <b>đổi dấu</b>: đồ thị chuyển từ lồi sang lõm. Điểm đó là <b>điểm uốn</b> $U$.',
      [S.create(U), S.write(ut, { delay: 0.6 })]);
    S.step('Tại điểm uốn, tiếp tuyến <b>xuyên qua</b> đồ thị: một phía nằm trên, một phía nằm dưới.',
      [S.create(tu, { dur: 1 }), S.indicate(tu, { delay: 1 })]);
    S.step('<b>Ghi nhớ:</b> $f\'\'>0$ thì đồ thị lõm; $f\'\'<0$ thì đồ thị lồi; điểm uốn là nơi $f\'\'$ đổi dấu (khi đó $f\'\'=0$ hoặc không tồn tại).',
      [S.indicate([ut, U], { dur: 1.2 })], { wait: 1.5 });
  }
});
