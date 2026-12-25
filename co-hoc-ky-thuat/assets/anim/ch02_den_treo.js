/* Hoạt hình ch02 bài 3: đèn treo đối xứng, góc dây giảm thì lực căng tăng. */
GeoAnim.register('ch02_den_treo', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var W = 100, D = Math.PI / 180, th = S.value(60), O = [-3, -0.6];
    var t = function () { return th.s.v * D; }, h = 3.2;
    var neo = function (s) { var x = h / Math.tan(t()), r = x > 4.4 ? 4.4 / x : 1; return [O[0] + s * x * r, O[1] + h * r]; };
    var day = [-1, 1].map(function (s) { return S.segment(O, function () { return neo(s); }, { color: K.white, width: 3 }); });
    var tran = [-1, 1].map(function (s) { return S.segment(function () { var p = neo(s); return [p[0] - 0.55, p[1]]; }, function () { var p = neo(s); return [p[0] + 0.55, p[1]]; }, { color: K.grey, width: 6 }); });
    var den = S.circle([O[0], O[1] - 1.2], 0.45, { color: K.yellow, fill: K.yellow, fillOpacity: 0.3 }), dv = S.segment(O, [O[0], O[1] - 0.75], { color: K.white });
    var T = function () { return W / (2 * Math.sin(t())); }, k = 2.6 / W;
    var f = [-1, 1].map(function (s) { return S.arrow(O, function () { var L = Math.min(3.9, k * T()); return CO.add(O, [s * L * Math.cos(t()), L * Math.sin(t())]); }, { color: K.orange, width: 6 }); });
    var fW = S.arrow([O[0], O[1] - 1.65], [O[0], O[1] - 3.25], { color: K.blue, width: 6 });
    var fy = S.arrow(O, function () { return CO.add(O, [0, Math.min(3.9, k * T()) * Math.sin(t())]); }, { color: K.teal, width: 4, dash: 6 });
    var lW = S.tex([O[0] + 1.3, O[1] - 2.7], 'W = 100\\text{ N}', { color: K.blue, size: 0.8 });
    var o1 = S.tex([4.6, 3], function () { return '\\theta = ' + S.fmt(th.s.v, 0) + '^\\circ'; }, { size: 1 });
    var o2 = S.tex([4.6, 1.5], 'T = \\dfrac{W}{2\\sin\\theta}', { color: K.orange, size: 0.95 });
    var o3 = S.tex([4.6, -0.3], function () { return 'T \\approx ' + S.fmt(T(), 0) + '\\text{ N}'; }, { color: K.yellow, size: 1.2 });
    var o4 = S.tex([4.6, -2], 'T\\sin\\theta = \\dfrac{W}{2} = 50\\text{ N}', { color: K.teal, size: 0.85 });
    S.step('Một chiếc đèn nặng $100$ N treo bằng hai dây đối xứng, mỗi dây chếch góc $\\theta$ so với phương ngang.', [S.create(day), S.create(tran), S.create(dv), S.create(den, { delay: 0.5 }), S.write(o1, { delay: 0.8 })]);
    S.step('Ba lực tại nút: trọng lượng xuống, hai lực căng dọc dây.', [S.create(fW), S.write(lW, { delay: 0.5 }), S.create(f, { delay: 0.8 })]);
    S.step('Chỉ <b>phần đứng</b> $T\\sin\\theta$ của mỗi dây đỡ đèn. Hai phần đứng cộng lại đúng bằng $W$.', [S.create(fy), S.write(o4, { delay: 0.6 })]);
    S.step('Từ đó $2T\\sin\\theta = W$.', [S.write(o2), S.write(o3, { delay: 0.8 })]);
    S.step('Hạ góc xuống $30^\\circ$. Phần đứng vẫn phải là $50$ N, nên lực dây tăng tới $100$ N.', [S.set(th, { v: 30 }, { dur: 2.5 }), S.indicate(o3, { delay: 2.5 })]);
    S.step('Hạ tiếp tới $15^\\circ$: mỗi dây chịu gần gấp đôi trọng lượng đèn.', [S.set(th, { v: 15 }, { dur: 2.5 }), S.indicate(o3, { delay: 2.5 })]);
    S.step('Gần nằm ngang thì lực tăng vọt. Vì thế đừng kéo dây quá thẳng.', [S.set(th, { v: 8 }, { dur: 2 }), S.indicate(o3, { delay: 2 })]);
    S.step('Ngược lại, dây thẳng đứng thì mỗi dây chỉ chịu đúng một nửa: $50$ N.', [S.set(th, { v: 89 }, { dur: 3 })], { wait: 1 });
  }
});
