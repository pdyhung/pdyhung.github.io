/* Hoạt hình ch07 bài 2: điểm tới hạn và định lý giá trị cực trị. f(x) = x³/3 − x */
GeoAnim.register('ch07_diem_toi_han', {
  bbox: [-4.4, 4, 4.4, -3.4], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x * x / 3 - x; };
    var df = function (x) { return x * x - 1; };
    var g = S.graph(f, -2.7, 2.7, { color: K.blue, width: 3.5 });
    var gl = S.tex([-4.2, 3.4], 'f(x) = \\dfrac{x^3}{3} - x', { color: K.blue, size: 0.95, anchor: 'left' });
    var xv = S.value(-2.2);
    var P = S.point(function () { return [xv.s.v, f(xv.s.v)]; }, { color: K.orange, r: 6, label: 'P', labelDir: [-0.4, 0.45] });
    var tang = S.line(P, function () { return [xv.s.v + 1, f(xv.s.v) + df(xv.s.v)]; }, { color: K.orange, width: 2.5 });
    var sl = S.tex([2.0, 3.3], function () { return "f'(" + S.fmt(xv.s.v, 2) + ") = " + S.fmt(df(xv.s.v), 2); }, { color: K.orange, size: 0.9, anchor: 'left' });
    var c1 = S.point([-1, f(-1)], { color: K.yellow, r: 7, label: 'c_1', labelDir: [-0.55, 0.4] });
    var c2 = S.point([1, f(1)], { color: K.yellow, r: 7, label: 'c_2', labelDir: [0.3, -0.55] });
    var def = S.tex([-4.2, 2.5], "f'(c) = 0 \\ \\text{ hoặc } \\ f'(c) \\text{ không tồn tại}", { color: K.yellow, size: 0.85, anchor: 'left' });
    var ab = function (x) { return Math.abs(x); };
    var h = S.graph(ab, -2.7, 2.7, { color: K.teal, width: 3.5 });
    var hl = S.tex([-4.2, 3.4], 'h(x) = |x|', { color: K.teal, size: 0.95, anchor: 'left' });
    var O = S.point([0, 0], { color: K.yellow, r: 7, label: 'O', labelDir: [0.35, -0.5] });
    var hs = S.tex([-4.2, 2.4], "h'(0)\\ \\text{không tồn tại: tiếp tuyến trái và phải khác nhau}", { color: K.yellow, size: 0.75, anchor: 'left' });
    var lo = -1.5, hi = 2.5;
    var vl = S.segment([lo, 0], [lo, f(lo)], { color: K.purple, width: 2, dash: 6 });
    var vr = S.segment([hi, 0], [hi, f(hi)], { color: K.purple, width: 2, dash: 6 });
    var vals = [[lo, 'a'], [-1, ''], [1, ''], [hi, 'b']];
    var pa = S.point([lo, f(lo)], { color: K.purple, r: 6 }), pb = S.point([hi, f(hi)], { color: K.purple, r: 6 });
    var pmax = S.point([hi, f(hi)], { color: K.red, r: 8, label: 'max', labelDir: [-0.65, 0.45] });
    var pmin = S.point([1, f(1)], { color: K.green, r: 8, label: 'min', labelDir: [0.7, -0.6] });
    var ev = S.tex([-4.2, -2.6], "\\text{Max} = f(" + S.fmt(hi, 1) + ") = " + S.fmt(f(hi), 2) + ",\\quad \\text{Min} = f(1) = " + S.fmt(f(1), 2), { color: K.white, size: 0.85, anchor: 'left' });

    S.step('Xét hàm số $f(x) = \\dfrac{x^3}{3} - x$. Ta muốn tìm những điểm mà đồ thị có thể đổi hướng.',
      [S.create(g, { dur: 1.6 }), S.write(gl, { delay: 1 })]);
    S.step('Cho điểm $P$ chạy dọc đồ thị cùng tiếp tuyến của nó. Đo hệ số góc $f\'(x) = x^2 - 1$ ngay trong lúc chạy.',
      [S.create([P, tang], { dur: 0.6 }), S.write(sl, { delay: 0.5 }), S.set(xv, { v: -1.05, dur: 3, ease: 'inOut', delay: 0.8 })]);
    S.step('Qua $x = -1$ tiếp tuyến <b>nằm ngang</b>: $f\'(-1) = 0$. Điểm này là một điểm đáng chú ý.',
      [S.set(xv, { v: -1, dur: 0.6 }), S.create(c1, { delay: 0.4 }), S.indicate(tang, { delay: 0.5 })]);
    S.step('Tiếp tục cho $P$ chạy tới $x = 1$: tiếp tuyến lại nằm ngang, $f\'(1) = 0$.',
      [S.set(xv, { v: 1, dur: 3, ease: 'inOut' }), S.create(c2, { delay: 3 })]);
    S.step('Điểm $c$ thuộc tập xác định mà $f\'(c) = 0$ hoặc $f\'(c)$ <b>không tồn tại</b> được gọi là <b>điểm tới hạn</b>.',
      [S.fadeOut([P, tang, sl]), S.write(def, { delay: 0.5 })]);
    S.step('Trường hợp thứ hai: $h(x) = |x|$ không có đạo hàm tại $0$ (đồ thị nhọn), nên $0$ cũng là điểm tới hạn.',
      [S.fadeOut([g, gl, c1, c2, def], { dur: 0.6 }), S.create(h, { dur: 1.2, delay: 0.7 }), S.write(hl, { delay: 1.2 }), S.create(O, { delay: 1.8 }), S.write(hs, { delay: 2 })]);
    S.step('Quay lại $f$ trên đoạn $[-1{,}5;\\,2{,}5]$. Hàm liên tục trên đoạn đóng thì <b>đạt</b> giá trị lớn nhất và nhỏ nhất (định lý giá trị cực trị).',
      [S.fadeOut([h, hl, O, hs], { dur: 0.6 }), S.fadeIn(g, { delay: 0.6 }), S.fadeIn(gl, { delay: 0.6 }), S.create([vl, vr], { delay: 1 }), S.create([pa, pb], { delay: 1.3 })]);
    S.step('Chúng chỉ có thể xảy ra tại <b>đầu mút</b> hoặc <b>điểm tới hạn</b>: ở đây giá trị lớn nhất tại $x = 2{,}5$ (đầu mút), nhỏ nhất tại $x = 1$ (điểm tới hạn).',
      [S.create([pmax, pmin]), S.write(ev, { delay: 1.4 })], { wait: 1.5 });
  }
});
