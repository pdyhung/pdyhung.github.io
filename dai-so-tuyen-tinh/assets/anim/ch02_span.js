/* Hoạt hình ch02 bài 2: span của một vectơ là đường thẳng, của hai vectơ không cùng phương là cả mặt phẳng. */
GeoAnim.register('ch02_span', {
  bbox: [-6, 5, 10, -5], axes: true, grid: true,
  build: function (S, K) {
    var O = [0, 0], u = [2, 1], w = [-4, -2], v = [-1, 2];
    var t = S.value(1);
    var vu = S.arrow(O, u, { color: K.blue, width: 5 }), lu = S.tex([2.2, 0.55], '\\vec u', { color: K.blue });
    var tip = S.arrow(O, function () { return [t.s.v * u[0], t.s.v * u[1]]; }, { color: K.green, width: 7 });
    var ln = S.segment([-6, -3], [6, 3], { color: K.green, width: 3 });
    var f = S.tex([7.8, 3.8], function () { return 't\\,\\vec u,\\quad t = ' + S.fmt(t.s.v, 1); }, { color: K.green, size: 1 });
    var s1 = S.tex([7.8, 2.2], '\\operatorname{span}(\\vec u)', { color: K.yellow, size: 1.05 });
    var vw = S.arrow(O, w, { color: K.purple, width: 4 }), lw = S.tex([-4, -1.3], '\\vec w = -2\\vec u', { color: K.purple });
    var vv = S.arrow(O, v, { color: K.orange, width: 5 }), lv = S.tex([-1.4, 2.2], '\\vec v', { color: K.orange });
    var lines = [];
    for (var k = -6; k <= 6; k++) if (k) {
      var c = [k * 0.9 * v[0], k * 0.9 * v[1]];
      /* cắt đường c + t·u theo khung [-6, 5.6] × [-5, 5] để không lấn vào phần chữ bên phải */
      var lo = Math.max((-6 - c[0]) / u[0], (-5 - c[1]) / u[1]), hi = Math.min((5.6 - c[0]) / u[0], (5 - c[1]) / u[1]);
      if (hi > lo) lines.push(S.segment([c[0] + lo * u[0], c[1] + lo * u[1]], [c[0] + hi * u[0], c[1] + hi * u[1]], { color: K.teal, width: 2 }));
    }
    var back = S.polygon([[-6, -5], [5.6, -5], [5.6, 5], [-6, 5]], { fill: K.teal, color: K.teal, width: 0, fillOpacity: 0.22 });
    var s2 = S.tex([7.8, 0.4], '\\operatorname{span}(\\vec u, \\vec v) = \\mathbb{R}^2', { color: K.yellow, size: 0.9 });
    var r3 = S.text([7.8, -2], 'Trong $\\mathbb{R}^3$:', { size: 0.9 });
    var r4 = S.tex([7.8, -3.4], '\\begin{gathered} \\text{điểm, đường,} \\\\ \\text{mặt, cả } \\mathbb{R}^3 \\end{gathered}', { color: K.pink, size: 0.9 });

    S.step('Bắt đầu với một vectơ $\\vec u$.', [S.create(vu), S.write(lu, { delay: 0.6 })]);
    S.step('Nhân $\\vec u$ với mọi số $t$: ngọn mũi tên chạy tới lui.', [S.show(tip), S.write(f), S.set(t, { v: 2.5 }, { delay: 0.4, dur: 1.4 }), S.set(t, { v: -2.5 }, { delay: 2.2, dur: 2.4 })]);
    S.step('Vết của nó là một <b>đường thẳng qua gốc</b>. Đó là không gian sinh bởi $\\vec u$.', [S.create(ln, { dur: 1.4 }), S.write(s1, { delay: 1 }), S.set(t, { v: 1 }, { dur: 1 })]);
    S.step('Thêm $\\vec w = -2\\vec u$ thì sao? Nó nằm sẵn trên đường ấy, nên <b>không mở ra thêm gì</b>.', [S.fadeOut([tip, f]), S.create(vw, { delay: 0.5 }), S.write(lw, { delay: 1 })]);
    S.step('Thay bằng $\\vec v$ <b>không cùng phương</b> với $\\vec u$.', [S.fadeOut([vw, lw]), S.create(vv, { delay: 0.5 }), S.write(lv, { delay: 1 })]);
    S.step('Dịch đường thẳng theo từng bội của $\\vec v$: các đường $t\\vec u + s\\vec v$ quét khắp mặt phẳng.', [S.lag(lines.map(function (l) { return S.create(l, { dur: 0.6 }); }), 0.18)]);
    S.step('Mọi điểm đều tới được: hai vectơ này <b>sinh ra</b> cả $\\mathbb{R}^2$.', [S.fadeIn(back), S.write(s2, { delay: 0.6 })]);
    S.step('Trong không gian ba chiều, span của vài vectơ có thể là điểm $O$, đường thẳng, mặt phẳng hoặc toàn bộ $\\mathbb{R}^3$.', [S.write(r3), S.write(r4, { delay: 0.6 })], { wait: 1.5 });
  }
});
