/* Hoạt hình ch13 bài 4: nhóm hạng tử x³−3x²−4x+12, tổng lập phương, đồng nhất thức Pythagore */
GeoAnim.register('ch13_bac_cao', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = function (x) { return (x - 3) * (x - 2) * (x + 2); };
    var t0 = S.tex([0, 3.8], 'x^3 - 3x^2 - 4x + 12', { color: K.white, size: 1.5 });
    var g1 = S.tex([0, 2.2], 'x^2(x-3)\\;-\\;4(x-3)', { color: K.blue, size: 1.4 });
    var g2 = S.tex([0, 0.7], '=\\ (x-3)(x^2-4)', { color: K.yellow, size: 1.4 });
    var g3 = S.tex([0, -0.8], '=\\ (x-3)(x-2)(x+2)', { color: K.green, size: 1.4 });
    // graph
    var X0 = 0, sx = 1.7, ky = 3.5;
    var gx = function (x) { return X0 + sx * x; };
    var xax = S.arrow([-7, -1.6], [7, -1.6], { color: K.grey, width: 1.5 });
    var oy = -1.6;
    var gr = S.graph(function (X) { return oy + P((X - X0) / sx) / ky; }, gx(-2.7), gx(3.6), { color: K.blue, width: 3 });
    var rts = [-2, 2, 3].map(function (r) { return S.point([gx(r), oy], { color: K.green, r: 6, label: String(r), labelDir: [0, -0.6] }); });
    var gtit = S.tex([0, 3.8], 'P(x) = (x-3)(x-2)(x+2)', { color: K.yellow, size: 1.3 });
    var gnote = S.text([0, 2.7], 'ba nhân tử $\\Rightarrow$ ba giao điểm với trục hoành', { color: K.text });
    // cubes
    var c1 = S.tex([0, 3.2], 'a^3 + b^3 = (a+b)(a^2 - ab + b^2)', { color: K.white, size: 1.25 });
    var c2 = S.tex([0, 1.7], 'x^3 + 8 = (x+2)(x^2 - 2x + 4)', { color: K.orange, size: 1.3 });
    var x3 = 3, L = x3 * x3 * x3 + 8, Rr = (x3 + 2) * (x3 * x3 - 2 * x3 + 4);
    var c3 = S.tex([0, 0.2], 'x=3:\\ ' + L + ' = 5\\cdot 7 = ' + Rr, { color: K.green, size: 1.2 });
    var c4 = S.tex([0, -1.4], 'x^2 - 2x + 4\\ \\text{không phân tích được trên } \\mathbb{R}', { color: K.muted, size: 0.95 });
    // Pythagoras
    var idt = S.tex([0, 3.9], '(x^2+y^2)^2 = (x^2-y^2)^2 + (2xy)^2', { color: K.yellow, size: 1.3 });
    function tri(ox, oy2, k, x, y) {
      var p = x * x - y * y, q = 2 * x * y, h = x * x + y * y;
      var A = [ox, oy2], B = [ox + q * k, oy2], C = [ox + q * k, oy2 + p * k];
      var poly = S.polygon([A, B, C], { color: K.blue, fill: K.blue, fillOpacity: 0.15, width: 2.5 });
      var l1 = S.tex([ox + q * k / 2, oy2 - 0.45], String(q), { color: K.green, size: 1 });
      var l2 = S.tex([ox + q * k + 0.5, oy2 + p * k / 2], String(p), { color: K.orange, size: 1 });
      var l3 = S.tex([ox + q * k / 2 - 0.5, oy2 + p * k / 2 + 0.35], String(h), { color: K.yellow, size: 1 });
      var cap = S.tex([ox + q * k / 2, oy2 + p * k + 0.6], 'x=' + x + ',\\ y=' + y, { color: K.white, size: 0.95 });
      return [poly, l1, l2, l3, cap];
    }
    var T1 = tri(-6, -3.4, 0.85, 2, 1);
    var T2 = tri(0.6, -3.4, 0.5, 3, 2);
    var sm = S.tex([0, -4.4], '3^2+4^2=5^2\\qquad 5^2+12^2=13^2', { color: K.text, size: 1 });

    S.step('Đa thức $x^3-3x^2-4x+12$ có bốn hạng tử. Cách đầu tiên: <b>nhóm hạng tử</b> hai-hai.',
      [S.write(t0)]);
    S.step('Nhóm $(x^3-3x^2)+(-4x+12)$ rồi rút nhân tử chung từng nhóm: $x^2(x-3)-4(x-3)$. Hai nhóm cùng có $(x-3)$!',
      [S.set(t0, { color: K.muted }), S.write(g1, { delay: 0.3 })]);
    S.step('Đặt $(x-3)$ làm nhân tử chung: $(x-3)(x^2-4)$.',
      [S.write(g2)]);
    S.step('$x^2-4$ là hiệu hai bình phương nên phân tích tiếp: $(x-2)(x+2)$. Luôn phân tích đến khi không thể nữa.',
      [S.write(g3), S.indicate(g3, { delay: 1.2 })]);
    S.step('Đồ thị xác nhận: ba nhân tử bậc nhất cho ba nghiệm $-2,\\ 2,\\ 3$. (Tung độ được thu nhỏ để vừa khung.)',
      [S.fadeOut([t0, g1, g2, g3], { dur: 0.6 }), S.create(xax, { delay: 0.5 }), S.create(gr, { delay: 0.6, dur: 2 }), S.lag(rts.map(function (r) { return S.create(r); }), 0.5, 2), S.write(gtit, { delay: 0.8 }), S.fadeIn(gnote, { delay: 2.5 })], { wait: 0.8 });
    S.step('Hai hằng đẳng thức bậc ba: tổng lập phương $a^3+b^3=(a+b)(a^2-ab+b^2)$. Với $x^3+8$ ($a=x$, $b=2$):',
      [S.fadeOut([gtit, gnote, xax, gr].concat(rts), { dur: 0.6 }), S.write(c1, { delay: 0.7 }), S.write(c2, { delay: 1.8 })], { wait: 0.8 });
    S.step('Thử $x=3$: hai vế đều bằng $' + L + '$. Nhân tử bậc hai $x^2-2x+4$ không phân tích được tiếp trên số thực.',
      [S.write(c3), S.fadeIn(c4, { delay: 1.2 })]);
    S.step('Đồng nhất thức đúng với mọi $x,y$: $(x^2+y^2)^2=(x^2-y^2)^2+(2xy)^2$. Nó sinh ra bộ ba Pythagore: $x=2,y=1$ cho $3,4,5$; $x=3,y=2$ cho $5,12,13$.',
      [S.fadeOut([c1, c2, c3, c4], { dur: 0.6 }), S.write(idt, { delay: 0.7 }), S.create(T1[0], { delay: 1.5 }), S.lag(T1.slice(1).map(function (o) { return S.fadeIn(o); }), 0.2, 2), S.create(T2[0], { delay: 3 }), S.lag(T2.slice(1).map(function (o) { return S.fadeIn(o); }), 0.2, 3.5), S.write(sm, { delay: 4.2 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> nhóm hạng tử, hằng đẳng thức, ẩn phụ; có nghiệm thì chia. Đồng nhất thức đúng mọi giá trị, sai chỉ cần một phản ví dụ.',
      [S.indicate(idt)], { wait: 1.2 });
  }
});
