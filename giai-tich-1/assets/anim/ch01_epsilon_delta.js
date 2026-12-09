/* Hoạt hình ch01 bài 3: định nghĩa ε–δ với f(x) = x²/2 + 1/2, a = 2, L = 5/2 */
GeoAnim.register('ch01_epsilon_delta', {
  bbox: [-0.9, 6.2, 9.4, -0.8], axes: true,
  build: function (S, K) {
    var f = function (x) { return 0.5 * x * x + 0.5; };
    var a = 2, L = f(a);
    var dmax = function (e) { return Math.min(Math.sqrt(4 + 2 * e) - 2, 2 - Math.sqrt(Math.max(0, 4 - 2 * e))); };
    var e = S.value(1), dk = S.value(1);   // dk: tỉ lệ δ / δ lớn nhất
    var dl = function () { return dmax(e.s.v) * dk.s.v; };
    var X0 = -0.6, X1 = 4.1;
    var graph = S.graph(f, 0, 3.15, { color: K.white, width: 3 });
    var A = S.point([a, L], { color: K.white, r: 5 });
    var la = S.tex([a, -0.4], 'a', { color: K.blue, size: 0.9 });
    var lL = S.tex([-0.45, L], 'L', { color: K.yellow, size: 0.9 });
    var guide = S.polyline([[a, 0], [a, L], [0, L]], { color: K.grey, dash: 6, width: 1.5 });
    var epsB = S.polygon(function () { return [[X0, L - e.s.v], [X1, L - e.s.v], [X1, L + e.s.v], [X0, L + e.s.v]]; }, { color: K.yellow, width: 0, fill: K.yellow, fillOpacity: 0.18 });
    var delB = S.polygon(function () { var d = dl(); return [[a - d, -0.6], [a + d, -0.6], [a + d, 6], [a - d, 6]]; }, { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.2 });
    var piece = S.path(function () { var d = dl(), p = []; for (var i = 0; i <= 60; i++) { var x = a - d + 2 * d * i / 60; p.push([x, f(x)]); } return p; }, { color: K.green, width: 5 });
    var te = S.tex([6.8, 5.3], function () { return '\\varepsilon = ' + S.fmt(e.s.v, 2); }, { color: K.yellow, size: 1 });
    var td = S.tex([6.8, 4.3], function () { return '\\delta \\approx ' + S.fmt(dl(), 3); }, { color: K.blue, size: 1 });
    var def1 = S.tex([6.6, 2.7], '0 < |x - a| < \\delta', { color: K.blue, size: 0.9 });
    var def2 = S.tex([6.6, 1.9], '\\Downarrow', { size: 0.9 });
    var def3 = S.tex([6.6, 1.1], '|f(x) - L| < \\varepsilon', { color: K.yellow, size: 0.9 });

    S.step('Ta đã biết $\\lim\\limits_{x \\to 2} f(x) = L$ nghĩa là $f(x)$ “gần” $L$ khi $x$ “gần” $2$. Nhưng “gần” là gần bao nhiêu?',
      [S.create(graph), S.create(guide, { delay: 0.8 }), S.fadeIn([A, la, lL], { delay: 1 })]);
    S.step('Người thách đố đưa ra một sai số $\\varepsilon > 0$: dải ngang màu vàng gồm các tung độ cách $L$ chưa tới $\\varepsilon$.',
      [S.fadeIn(epsB), S.write(te, { delay: 0.5 })]);
    S.step('Ta phải tìm $\\delta > 0$: dải dọc màu xanh gồm các $x$ cách $a$ chưa tới $\\delta$, sao cho phần đồ thị trong dải dọc nằm gọn trong dải ngang.',
      [S.fadeIn(delB), S.create(piece, { delay: 0.5 }), S.write(td, { delay: 0.8 })]);
    S.step('Thử thách khó hơn: $\\varepsilon$ nhỏ lại còn $0{,}4$. Dải dọc cũng phải hẹp lại theo.',
      [S.set(e, { v: 0.4, dur: 2.5, ease: 'inOut' })]);
    S.step('Nhỏ hơn nữa: $\\varepsilon = 0{,}1$. Vẫn luôn tìm được một $\\delta$ phù hợp. Giá trị $\\delta$ <b>phụ thuộc</b> $\\varepsilon$.',
      [S.set(e, { v: 0.1, dur: 2.5, ease: 'inOut' })]);
    S.step('Với mỗi $\\varepsilon$, mọi $x$ thỏa $0 < |x - a| < \\delta$ đều cho $|f(x) - L| < \\varepsilon$.',
      [S.write(def1), S.write(def2, { delay: 0.8 }), S.write(def3, { delay: 1.3 })]);
    S.step('<b>Định nghĩa:</b> $\\lim\\limits_{x \\to a} f(x) = L$ nếu với mọi $\\varepsilon > 0$ đều tồn tại $\\delta > 0$ như vậy. Thắng được mọi thử thách $\\varepsilon$ thì giới hạn bằng $L$.',
      [S.indicate([def1, def3], { dur: 1.2 })], { wait: 1.5 });
  }
});
