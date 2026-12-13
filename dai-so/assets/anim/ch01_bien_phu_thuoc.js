/* Hoạt hình ch01 bài 3: biến độc lập x, biến phụ thuộc y = 2x + 1; điểm trên đồ thị; ý nghĩa hệ số */
GeoAnim.register('ch01_bien_phu_thuoc', {
  bbox: [-3, 10.5, 11, -2], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return 2 * x + 1; };
    var xv = S.value(0);
    var graph = S.graph(f, -0.6, 4.6, { color: K.blue, width: 3 });
    var X = S.point(function () { return [xv.s.v, 0]; }, { color: K.green, r: 6 });
    var P = S.point(function () { return [xv.s.v, f(xv.s.v)]; }, { color: K.yellow, r: 6 });
    var Y = S.point(function () { return [0, f(xv.s.v)]; }, { color: K.orange, r: 5 });
    var dv = S.segment(function () { return [xv.s.v, 0]; }, function () { return [xv.s.v, f(xv.s.v)]; }, { color: K.yellow, dash: 6, width: 2 });
    var dh = S.segment(function () { return [0, f(xv.s.v)]; }, function () { return [xv.s.v, f(xv.s.v)]; }, { color: K.orange, dash: 6, width: 2 });
    var lx = S.text([6.3, 9.4], 'x: <b>độc lập</b> (ta chọn)', { color: K.green, anchor: 'left' });
    var ly = S.text([6.3, 8.3], 'y: <b>phụ thuộc</b> (tính ra)', { color: K.orange, anchor: 'left' });
    var fe = S.tex([8.2, 7.0], 'y = 2x + 1', { color: K.yellow, size: 1.4 });
    var cur = S.tex([8.2, 5.6], function () { var x = xv.s.v; return 'x = ' + S.fmt(x, 1) + '\\;\\Rightarrow\\; y = ' + S.fmt(f(x), 1); }, { color: K.text, size: 1.05 });
    var dots = [], dl = [], i;
    for (i = 0; i <= 4; i++) {
      dots.push(S.point([i, f(i)], { color: K.yellow, r: 5 }));
      dl.push(S.tex([8.2, 4.4 - i * 0.8], 'x = ' + i + ' \\to y = ' + f(i), { color: K.text, size: 0.95 }));
    }
    var A = S.point([3, 7], { color: K.green, r: 7, label: '(3;\\,7)', labelDir: [0.5, -0.5] });
    var okA = S.tex([8.2, 4.6], '2 \\cdot 3 + 1 = 7 \\ \\checkmark', { color: K.green, size: 1.15 });
    var B = S.point([2, 4], { color: K.red, r: 7, label: '(2;\\,4)', labelDir: [0.5, -0.5] });
    var gap = S.segment([2, 4], [2, 5], { color: K.red, dash: 5, width: 2 });
    var noB = S.tex([8.2, 3.2], '2 \\cdot 2 + 1 = 5 \\ne 4', { color: K.red, size: 1.15 });
    var b0 = S.point([0, 1], { color: K.orange, r: 7 });
    var t1 = S.polyline([[1, 3], [2, 3], [2, 5]], { color: K.pink, width: 3 });
    var tb = S.tex([8.2, 8.6], '\\text{hằng số } 1: \\ x = 0 \\Rightarrow y = 1', { color: K.orange, size: 0.95 });
    var ta = S.tex([8.2, 7.4], '\\text{hệ số } 2: \\ x \\uparrow 1 \\Rightarrow y \\uparrow 2', { color: K.pink, size: 0.95 });
    var sum = S.tex([8.2, 9.4], 'y = ax + b', { color: K.yellow, size: 1.5 });
    var all = [P, X, Y, dv, dh, cur, lx, ly, fe];

    S.step('Đại lượng nào ta <b>tự chọn</b>? Gọi nó là <b>biến độc lập</b> $x$, đặt trên trục ngang.',
      [S.fadeIn([X, lx]), S.set(xv, { v: 3, dur: 2, delay: 0.5, ease: 'inOut' }), S.set(xv, { v: 1, dur: 1.5, delay: 2.6, ease: 'inOut' })]);
    S.step('Từ $x$, quy tắc $y = 2x + 1$ tính ra $y$: đó là <b>biến phụ thuộc</b>, đặt trên trục đứng.',
      [S.write(fe), S.fadeIn([P, Y, dv, dh, ly, cur], { delay: 0.8 })]);
    S.step('Cho $x$ chạy: điểm $(x;\\ y)$ vạch ra một đường thẳng — đồ thị của quy tắc.',
      [S.create(graph, { dur: 2.5, delay: 0.3 }), S.set(xv, { v: 4, dur: 2.5, delay: 0.3, ease: 'linear' })]);
    S.step('Lập bảng giá trị: $x = 0, 1, 2, 3, 4$ cho $y = 1, 3, 5, 7, 9$ (tính bằng quy tắc). Các điểm đều nằm trên đồ thị.',
      [S.fadeOut(cur, { dur: 0.3 }), S.lag(S.fadeIn(dots, { scale: 0.3 }), 0.25), S.lag(S.write(dl), 0.25, 0.3)]);
    S.step('Điểm $(3;\\ 7)$ có nằm trên đồ thị? Thay $x = 3$: $2 \\cdot 3 + 1 = 7$. Đúng, nên nằm trên.',
      [S.fadeOut(dl, { dur: 0.4 }), S.fadeOut([P, X, Y, dv, dh], { dur: 0.4 }), S.fadeIn(A, { delay: 0.5 }), S.write(okA, { delay: 0.8 })]);
    S.step('Điểm $(2;\\ 4)$ thì sao? Thay $x = 2$ được $y = 5 \\ne 4$, nên điểm này <b>không</b> nằm trên đồ thị.',
      [S.fadeIn(B, { delay: 0.2 }), S.create(gap, { delay: 0.8 }), S.write(noB, { delay: 1 })]);
    S.step('Ý nghĩa hệ số: số $1$ là giá trị $y$ khi $x = 0$; số $2$ cho biết $x$ tăng $1$ thì $y$ tăng $2$.',
      [S.fadeOut([A, okA, B, gap, noB, fe, lx, ly], { dur: 0.4 }), S.fadeIn(b0, { delay: 0.5 }), S.create(t1, { delay: 1 }), S.write([tb, ta], { delay: 1 })]);
    S.step('<b>Tóm lại:</b> trong $y = ax + b$, $x$ độc lập, $y$ phụ thuộc; $b$ là phần cố định, $a$ là mức tăng của $y$ khi $x$ tăng $1$.',
      [S.write(sum), S.indicate([tb, ta])], { wait: 1.5 });
  }
});
