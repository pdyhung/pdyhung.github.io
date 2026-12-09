/* Hoạt hình ch09 bài 2: chứng minh Pythagore bằng ghép hình trong hình vuông cạnh a+b, rồi định lý đảo */
GeoAnim.register('ch09_chung_minh_pythagore', {
  bbox: [-1.5, 8.6, 14.5, -1.4],
  build: function (S, K) {
    var a = 3, b = 4, c = Math.sqrt(a * a + b * b), s = a + b;
    var sq = S.polygon([[0, 0], [s, 0], [s, s], [0, s]], { color: K.white, width: 3 });
    var lw = S.tex([s / 2, -0.7], 'a + b', { color: K.white, size: 0.95 });
    var lh = S.tex([-0.9, s / 2], 'a + b', { color: K.white, size: 0.95 });
    var op = { color: K.white, fill: K.white, fillOpacity: 0.22, width: 2.5 };
    var T1 = [[0, 0], [a, 0], [0, b]], T2 = [[s, 0], [s, a], [a, 0]], T3 = [[s, s], [b, s], [s, a]], T4 = [[0, s], [0, b], [b, s]];
    var tr = [S.polygon(T1, op), S.polygon(T2, op), S.polygon(T3, op), S.polygon(T4, op)];
    var gap = S.polygon([[a, 0], [s, a], [b, s], [0, b]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 3 });
    var gc = S.tex([s / 2, s / 2], 'c^2', { color: K.yellow, size: 1.3 });
    var eq1 = S.tex([10.5, 6.6], '(a+b)^2 = 4 \\cdot \\tfrac{ab}{2} + c^2', { size: 1.05, color: K.white });
    var eq1n = S.tex([10.5, 5.3], S.fmt(s * s) + ' = ' + S.fmt(2 * a * b) + ' + c^2', { size: 1.05, color: K.white });
    var eq1r = S.tex([10.5, 4.2], 'c^2 = ' + S.fmt(s * s - 2 * a * b), { size: 1.1, color: K.yellow });
    // cách 2
    var R = [[[0, b], [b, b], [0, s]], [[b, b], [b, s], [0, s]], [[b, 0], [s, 0], [s, b]], [[b, 0], [b, b], [s, b]]];
    var sqb = S.polygon([[0, 0], [b, 0], [b, b], [0, b]], { color: K.green, fill: K.green, fillOpacity: 0.3, width: 3 });
    var sqa = S.polygon([[b, b], [s, b], [s, s], [b, s]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var gb = S.tex([b / 2, b / 2], 'b^2', { color: K.green, size: 1.2 });
    var ga = S.tex([b + a / 2, b + a / 2], 'a^2', { color: K.blue, size: 1.2 });
    var eq2 = S.tex([10.5, 2.6], 'a^2 + b^2 = ' + S.fmt(a * a) + ' + ' + S.fmt(b * b) + ' = ' + S.fmt(a * a + b * b), { size: 1.05, color: K.white });
    var eq3 = S.tex([10.5, 1.2], 'c^2 = a^2 + b^2', { size: 1.5, color: K.yellow });
    // định lý đảo: bản lề
    var th = S.value(90);
    var rad = function () { return th.s.v * Math.PI / 180; };
    var Cc = S.point([2.2, 1], { color: K.white, r: 4, label: 'C', labelDir: [-0.35, -0.35] });
    var Bh = S.point([2.2 + a, 1], { color: K.blue, label: 'B', labelDir: [0.35, -0.3] });
    var Ah = S.point(function () { return [2.2 + b * Math.cos(rad()), 1 + b * Math.sin(rad())]; }, { color: K.green, label: 'A', labelDir: [0, 0.45] });
    var hs1 = S.segment(Cc, Bh, { color: K.blue, width: 4 }), hs2 = S.segment(Cc, Ah, { color: K.green, width: 4 });
    var hs3 = S.segment(Ah, Bh, { color: K.yellow, width: 4 });
    var hang = S.angle(Bh, Cc, Ah, { r: 0.6, color: K.white, fill: K.white, fillOpacity: 0.2 });
    var hl = S.tex([10.5, 6.2], function () { return '\\widehat{C} = ' + Math.round(th.s.v) + '^\\circ'; }, { color: K.white, size: 1.15 });
    var hc = S.tex([10.5, 4.8], function () { return 'AB^2 = ' + S.fmt(a * a + b * b - 2 * a * b * Math.cos(rad()), 1); }, { color: K.yellow, size: 1.15 });
    var hq = S.tex([10.5, 3.4], 'a^2 + b^2 = ' + S.fmt(a * a + b * b), { color: K.white, size: 1.15 });
    var hv = S.tex([10.5, 2.0], function () {
      var d = a * a + b * b - 2 * a * b * Math.cos(rad()) - (a * a + b * b);
      return Math.abs(d) < 0.05 ? '\\text{vuông}' : (d < 0 ? '\\text{nhọn: } c^2 < a^2+b^2' : '\\text{tù: } c^2 > a^2+b^2');
    }, { color: K.yellow, size: 1.15 });

    S.step('Lấy <b>bốn tam giác vuông bằng nhau</b> với hai cạnh góc vuông $a = 3$, $b = 4$. Ta xếp chúng vào một hình vuông cạnh $a + b$.',
      [S.create(sq, { dur: 1.4 }), S.lag([S.write(lw), S.write(lh)], 0.3)]);
    S.step('Cách 1: đặt bốn tam giác ở bốn góc, mỗi tam giác quay một kiểu.',
      S.lag(tr.map(function (t) { return S.fadeIn(t, { scale: 0.3, dur: 0.8 }); }), 0.35));
    S.step('Phần trống ở giữa là một <b>hình vuông nghiêng</b> cạnh $c$ (bốn góc đều $90^\\circ$ vì hai góc nhọn phụ nhau). Diện tích của nó là $c^2$.',
      [S.create(gap, { dur: 1.2 }), S.write(gc, { delay: 0.9 })]);
    S.step('Diện tích hình vuông lớn tính hai cách: $(a+b)^2 = 4 \\cdot \\tfrac{ab}{2} + c^2$, tức $49 = 24 + c^2$, nên $c^2 = 25$.',
      [S.write(eq1), S.write(eq1n, { delay: 1.2 }), S.write(eq1r, { delay: 2.4 })]);
    S.step('Cách 2: <b>dời</b> các tam giác thành hai hình chữ nhật $3 \\times 4$ ở hai góc đối diện. Cùng bốn tam giác ấy!',
      [S.fadeOut([gap, gc], { dur: 0.5 })].concat(tr.map(function (t, i) { return S.transform(t, R[i], { dur: 2, delay: 0.3 }); })), { wait: 0.6 });
    S.step('Phần trống bây giờ gồm hai hình vuông: cạnh $b$ (xanh lá) và cạnh $a$ (xanh dương), diện tích $a^2 + b^2 = 9 + 16 = 25$.',
      [S.create(sqb), S.create(sqa, { delay: 0.5 }), S.write(gb, { delay: 1 }), S.write(ga, { delay: 1.3 }), S.write(eq2, { delay: 1.6 })]);
    S.step('Cùng hình vuông lớn, cùng bốn tam giác, nên hai phần trống phải bằng nhau: $c^2 = a^2 + b^2$.',
      [S.write(eq3), S.indicate(eq3, { delay: 1.2 })], { wait: 0.6 });
    S.step('<b>Định lý đảo.</b> Giữ hai cạnh $a = 3$, $b = 4$ và cho góc $C$ mở dần. Khi $\\widehat{C} = 90^\\circ$ thì $AB^2 = a^2 + b^2$.',
      [S.fadeOut([sq, lw, lh, sqa, sqb, ga, gb, eq1, eq1n, eq1r, eq2, eq3].concat(tr), { dur: 0.6 }),
       S.create([hs1, hs2, hs3], { delay: 0.7 }), S.fadeIn([Cc, Bh, Ah], { delay: 0.7 }), S.create(hang, { delay: 1.3 }),
       S.write(hl, { delay: 1.5 }), S.write(hc, { delay: 1.7 }), S.write(hq, { delay: 1.9 }), S.write(hv, { delay: 2.1 })]);
    S.step('Mở góc nhỏ hơn $90^\\circ$ thì $AB^2 < a^2 + b^2$: tam giác nhọn. Mở lớn hơn thì $AB^2 > a^2 + b^2$: tam giác tù.',
      [S.set(th, { v: 60 }, { dur: 2 }), S.set(th, { v: 125 }, { dur: 3, delay: 2.6 }), S.set(th, { v: 90 }, { dur: 2, delay: 6.2 })], { wait: 0.6 });
    S.step('<b>Tổng kết:</b> $c^2 = a^2 + b^2$ khi và chỉ khi tam giác vuông; nhỏ hơn thì nhọn, lớn hơn thì tù.',
      [S.indicate(hv, { dur: 1.2 }), S.indicate(hq, { delay: 0.4, dur: 1.2 })], { wait: 1.5 });
  }
});
