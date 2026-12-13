/* Hoạt hình ch07 bài 9: tốc độ thay đổi trung bình = hệ số góc của cát tuyến */
GeoAnim.register('ch07_toc_do_thay_doi', {
  bbox: [-2.5, 7.5, 9.5, -1.5], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x; };
    var a = 1;
    var tb = S.value(2.5);
    var g = S.graph(f, -0.3, 2.65, { color: K.blue, width: 3 });
    var ftex = S.tex([4.8, 6.8], 'f(x) = x^2', { color: K.blue, size: 1.1, anchor: 'left' });
    var A = S.point([a, f(a)], { color: K.yellow, r: 6, label: 'A', labelDir: [-0.45, 0.3] });
    var B = S.point(function () { return [tb.s.v, f(tb.s.v)]; }, { color: K.yellow, r: 6, label: 'B', labelDir: [0.35, -0.55] });
    var dx = S.segment([a, f(a)], function () { return [tb.s.v, f(a)]; }, { color: K.orange, width: 3 });
    var dy = S.segment(function () { return [tb.s.v, f(a)]; }, function () { return [tb.s.v, f(tb.s.v)]; }, { color: K.green, width: 3 });
    var ldx = S.tex(function () { return [(a + tb.s.v) / 2, f(a) - 0.6]; }, function () { return '\\Delta x = ' + S.fmt(tb.s.v - a, 2); }, { color: K.orange, size: 0.85 });
    var ldy = S.tex(function () { return [tb.s.v + 0.9, (f(a) + f(tb.s.v)) / 2]; }, function () { return '\\Delta y = ' + S.fmt(f(tb.s.v) - f(a), 2); }, { color: K.green, size: 0.85 });
    var sec = S.line([a, f(a)], function () { return [tb.s.v, f(tb.s.v)]; }, { color: K.yellow, width: 2.5 });
    var frm = S.tex([4.8, 5.4], '\\dfrac{\\Delta y}{\\Delta x} = \\dfrac{f(b) - f(a)}{b - a}', { color: K.white, size: 1, anchor: 'left' });
    var num = S.tex([4.8, 3.8], function () { var b = tb.s.v; return '= \\dfrac{' + S.fmt(f(b), 2) + ' - ' + S.fmt(f(a), 0) + '}{' + S.fmt(b, 2) + ' - ' + a + '} = ' + S.fmt((f(b) - f(a)) / (b - a), 2); }, { color: K.yellow, size: 1, anchor: 'left' });
    var fh = S.tex([4.8, 2.4], '\\dfrac{(a+h)^2 - a^2}{h} = 2a + h', { color: K.purple, size: 0.95, anchor: 'left' });
    var fh2 = S.tex([4.8, 1.2], 'a = 1:\\ 2 + h', { color: K.purple, size: 1, anchor: 'left' });
    var fin = S.tex([4.8, 5.0], '\\dfrac{\\Delta y}{\\Delta x} = \\text{hệ số góc}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var fin2 = S.tex([4.8, 3.8], '\\text{của cát tuyến } AB', { color: K.yellow, size: 0.95, anchor: 'left' });

    S.step('Xét hàm $f(x) = x^2$. Ta quan tâm hàm thay đổi trung bình nhanh thế nào khi $x$ đi từ $a = 1$ đến một giá trị $b$.',
      [S.create(g, { dur: 1.5 }), S.write(ftex, { delay: 0.6 }), S.fadeIn(A, { delay: 1.4 })]);
    S.step('Lấy điểm $B$ ứng với $b = 2{,}5$. Từ $A$ sang $B$, đầu vào tăng $\\Delta x$ (cam) và đầu ra tăng $\\Delta y$ (xanh lá).',
      [S.fadeIn(B), S.create(dx, { delay: 0.5 }), S.create(dy, { delay: 1 }), S.fadeIn([ldx, ldy], { delay: 1.4 })]);
    S.step('Tốc độ thay đổi trung bình là tỉ số $\\dfrac{\\Delta y}{\\Delta x}$: với $b = 2{,}5$ nó bằng $\\dfrac{6{,}25 - 1}{2{,}5 - 1} = 3{,}5$.',
      [S.write(frm), S.write(num, { delay: 1 })]);
    S.step('Nối $A$ với $B$ ta được <b>cát tuyến</b>. Tỉ số $\\dfrac{\\Delta y}{\\Delta x}$ chính là hệ số góc của cát tuyến.',
      [S.create(sec, { dur: 1.2 }), S.indicate(sec, { delay: 1.2 })]);
    S.step('Kéo $B$ về phía $A$ (đoạn ngắn dần): cát tuyến thoải dần, tốc độ trung bình giảm từ $3{,}5$ xuống $3$ rồi $2{,}5$...',
      [S.fadeOut([dx, dy, ldx, ldy], { dur: 0.5 }), S.set(tb, { v: 2, dur: 3, delay: 0.3, ease: 'inOut' }), S.set(tb, { v: 1.5, dur: 2, delay: 3.4, ease: 'inOut' })]);
    S.step('Với đa thức, ta tính tổng quát: trên $[a;\\ a + h]$ tốc độ trung bình của $x^2$ là $2a + h$. Với $a = 1$ đó là $2 + h$.',
      [S.write(fh), S.write(fh2, { delay: 1 }), S.set(tb, { v: 1.1, dur: 3, delay: 0.5, ease: 'inOut' })]);
    S.step('Tổng kết: tốc độ thay đổi trung bình $= \\dfrac{\\Delta y}{\\Delta x}$, là hệ số góc cát tuyến; đơn vị là đơn vị của $y$ trên đơn vị của $x$.',
      [S.fadeOut([frm, num, fh, fh2]), S.write(fin, { delay: 0.5 }), S.write(fin2, { delay: 1.1 }), S.indicate(sec, { delay: 1 })], { wait: 1.5 });
  }
});
