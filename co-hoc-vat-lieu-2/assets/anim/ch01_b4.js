// Hoạt hình ch01 bài 4: cắt bình cầu theo mọi hướng, so với bình trụ.
GeoAnim.register('ch01_b4', {
  bbox: [-7.6, 4.7, 7.6, -4.7],
  build: function (S, K) {
    var c = [-3.7, 0.6], R = 2.2, D = Math.PI / 180, a = S.value(0);
    var P = function (x, y) { var C = Math.cos(a.s.v * D), s = Math.sin(a.s.v * D); return [c[0] + x * C - y * s, c[1] + x * s + y * C]; };
    var cung = function (d) { return function () { var p = [], i; for (i = 0; i <= 40; i++) { var g = i / 40 * Math.PI; p.push(P(R * Math.cos(g), d * R * Math.sin(g))); } return p; }; };
    var duoi = S.polygon(cung(-1), { color: K.white, width: 4, fill: K.purple, fillOpacity: 0.15 }), tren = S.polygon(cung(1), { color: K.white, width: 4, fill: K.purple, fillOpacity: 0.15 });
    var cat = S.segment(function () { return P(-R - 0.5, 0); }, function () { return P(R + 0.5, 0); }, { color: K.red, width: 4, dash: 9 });
    var khi = [-1.4, -0.7, 0, 0.7, 1.4].map(function (x) { return S.arrow(function () { return P(x, 1.05); }, function () { return P(x, 0.06); }, { color: K.purple, width: 4 }); });
    var keo = [-1, 1].map(function (d) { return S.arrow(function () { return P(d * R, 0.05); }, function () { return P(d * R, 1.55); }, { color: K.blue, width: 6 }); });
    var ts = S.tex(function () { return P(R + 0.55, 1.35); }, '\\sigma', { color: K.blue, size: 1.3 }), tp = S.tex(function () { return P(0, 1.5); }, 'p', { color: K.purple, size: 1.2 });
    var e1 = S.tex([3.6, 3.2], '\\sigma\\,\\pi D t = p\\,\\dfrac{\\pi D^2}{4}', { color: K.white, size: 1.2 }), kq = S.tex([3.6, 1.2], '\\sigma = \\dfrac{pD}{4t}', { color: K.yellow, size: 1.6 });
    var g = S.tex([-3.7, -3.6], function () { return '\\text{góc cắt } ' + S.fmt(a.s.v, 0) + '^\\circ:\\ \\ \\sigma = \\dfrac{pD}{4t}'; }, { color: K.yellow, size: 1.05 });
    var b1 = S.polygon([[1.2, -3.2], [2.6, -3.2], [2.6, -1.7], [1.2, -1.7]], { color: K.blue, fill: K.blue, fillOpacity: 0.5 }), b2 = S.polygon([[4.4, -3.2], [5.8, -3.2], [5.8, -0.2], [4.4, -0.2]], { color: K.green, fill: K.green, fillOpacity: 0.5 });
    var n1 = S.text([1.9, -3.7], 'bình cầu', { color: K.blue }), n2 = S.text([5.1, -3.7], 'bình trụ', { color: K.green }), v1 = S.tex([1.9, -1.2], '\\frac{pD}{4t}', { color: K.blue, size: 1.1 }), v2 = S.tex([5.1, 0.3], '\\frac{pD}{2t}', { color: K.green, size: 1.1 });
    S.step('Một bình cầu thành mỏng, bên trong có áp suất $p$.', [S.create([tren, duoi])]);
    S.step('Cắt bằng một mặt phẳng đi qua tâm, giữ lại một nửa.', [S.create(cat), S.fadeOut(tren, { delay: 1 })]);
    S.step('Khí đẩy lên hình tròn đường kính $D$. Vỏ kéo lại trên vành mỏng.', [S.create(khi), S.write(tp, { delay: 0.4 }), S.create(keo, { delay: 0.8 }), S.write(ts, { delay: 1.2 })]);
    S.step('Hai lực này giống hệt nhát cắt ngang của bình trụ.', [S.write(e1), S.write(kq, { delay: 1.2 })]);
    S.step('Bây giờ xoay nhát cắt. Quả cầu nhìn từ hướng nào cũng như nhau.', [S.write(g), S.set(a, { v: 60 }, { dur: 2.4, delay: 0.6 })]);
    S.step('Cứ xoay tiếp: ứng suất vẫn là $pD/4t$. Không có phương nào nặng hơn.', [S.set(a, { v: 180 }, { dur: 3.5 })]);
    S.step('Bình trụ cùng $D$, cùng $t$ thì có phương vòng nặng <b>gấp đôi</b>.', [S.fadeOut(e1), S.move(kq, [3.6, 3]), S.create(b1, { delay: 0.6 }), S.write([n1, v1], { delay: 0.8 }), S.create(b2, { delay: 1.4 }), S.write([n2, v2], { delay: 1.6 })]);
    S.step('Vì vậy hình cầu là dạng vỏ chịu áp suất tốt nhất.', [S.indicate(b1), S.indicate(kq, { delay: 0.6 })], { wait: 1.5 });
  }
});
