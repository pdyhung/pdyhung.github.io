/* Hoạt hình ch01 bài 4: giới hạn của tổng bằng tổng các giới hạn; phép thế trực tiếp */
GeoAnim.register('ch01_tinh_chat', {
  bbox: [-0.7, 5.4, 8.6, -0.8], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return 0.5 * x + 1; }, g = function (x) { return 0.25 * x * x; }, s = function (x) { return f(x) + g(x); };
    var gf = S.graph(f, 0, 3.1, { color: K.blue, width: 3 });
    var gg = S.graph(g, 0, 3.1, { color: K.green, width: 3 });
    var lf = S.tex([3.35, f(3.1)], 'f', { color: K.blue, size: 0.9 });
    var lgg = S.tex([3.35, g(3.1) - 0.15], 'g', { color: K.green, size: 0.9 });
    var t = S.value(0.5);
    var segF = S.segment(function () { return [t.s.v, 0]; }, function () { return [t.s.v, f(t.s.v)]; }, { color: K.blue, width: 5 });
    var segG0 = S.segment(function () { return [t.s.v + 0.08, 0]; }, function () { return [t.s.v + 0.08, g(t.s.v)]; }, { color: K.green, width: 5 });
    var segG = S.segment(function () { return [t.s.v, f(t.s.v)]; }, function () { return [t.s.v, s(t.s.v)]; }, { color: K.green, width: 5 });
    var top = S.point(function () { return [t.s.v, s(t.s.v)]; }, { color: K.yellow, r: 5 });
    var trace = S.path(function () { var p = []; for (var i = 0; i <= 50; i++) { var x = 0.5 + (t.s.v - 0.5) * i / 50; p.push([x, s(x)]); } return p; }, { color: K.yellow, width: 3 });
    var t1 = S.tex([6.3, 4.7], '\\lim_{x \\to 2} f(x) = 2', { color: K.blue, size: 0.9 });
    var t2 = S.tex([6.3, 3.8], '\\lim_{x \\to 2} g(x) = 1', { color: K.green, size: 0.9 });
    var t3 = S.tex([6.3, 2.6], '\\lim_{x \\to 2} [f(x) + g(x)] = 2 + 1 = 3', { color: K.yellow, size: 0.8 });
    var t4 = S.tex([6.3, 1.5], '\\lim(f\\cdot g) = \\lim f \\cdot \\lim g', { size: 0.8 });
    var t5 = S.tex([6.3, 0.7], '\\lim \\dfrac{f}{g} = \\dfrac{\\lim f}{\\lim g}\\ (\\lim g \\ne 0)', { size: 0.8 });
    var v2 = S.line([2, 0], [2, 1], { color: K.grey, dash: 6, width: 1.5 });

    S.step('Hai hàm số: $f(x) = \\dfrac{x}{2} + 1$ (xanh dương) và $g(x) = \\dfrac{x^2}{4}$ (xanh lá).',
      [S.create(gf), S.create(gg, { delay: 0.5 }), S.fadeIn([lf, lgg], { delay: 1.2 })]);
    S.step('Khi $x \\to 2$: $f(x) \\to 2$ và $g(x) \\to 1$.',
      [S.create(v2), S.write(t1, { delay: 0.4 }), S.write(t2, { delay: 1.2 })]);
    S.step('Tại mỗi $x$, chiều cao của $f + g$ là hai đoạn thẳng <b>chồng lên nhau</b>: đoạn $f(x)$ và đoạn $g(x)$.',
      [S.create(segF), S.create(segG0, { delay: 0.4 }), S.fadeOut(segG0, { delay: 1.4, dur: 0.3 }), S.fadeIn([segG, top], { delay: 1.4 })]);
    S.step('Cho $x$ chạy, đỉnh của chồng đoạn thẳng vẽ ra đồ thị $f + g$ (màu vàng).',
      [S.show(trace), S.set(t, { v: 3, dur: 3, ease: 'inOut' })]);
    S.step('Cho $x \\to 2$: chồng đoạn cao gần $2 + 1 = 3$. Giới hạn của tổng bằng tổng các giới hạn.',
      [S.set(t, { v: 2.001, dur: 2, ease: 'inOut' }), S.write(t3, { delay: 1.5 })]);
    S.step('Tương tự cho hiệu, tích, tích với hằng số; với thương thì cần giới hạn của mẫu khác $0$.',
      [S.write(t4), S.write(t5, { delay: 1 })]);
    S.step('Hệ quả: $f + g$ là đa thức và giới hạn của nó tại $2$ đúng bằng giá trị tại $2$. Với đa thức, ta chỉ cần <b>thế trực tiếp</b> $x = 2$.',
      [S.indicate(top, { dur: 1 }), S.indicate(t3, { delay: 0.5, dur: 1.2 })], { wait: 1.5 });
  }
});
