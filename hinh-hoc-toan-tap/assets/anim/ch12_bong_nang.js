/* Hoạt hình ch12 bài 6: đo chiều cao cây bằng bóng nắng (hai tam giác vuông đồng dạng) */
GeoAnim.register('ch12_bong_nang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var u = 0.75, y0 = -3.6, xT = -6.5, xS = 1.6; // cây ở xT, cọc ở xS; 1 m = 0,75 đơn vị
    var sh = S.value(1), grow = S.value(1);   // sh: độ dài bóng (nắng thấp/cao); grow: hệ số phóng tam giác cọc
    var hS = 1.5, sS = 2, sT = 8, H = hS * sT / sS; // H = 6 m
    var ground = S.segment([-8, y0], [8, y0], { color: K.grey, width: 3 });
    var stk0 = S.point([xS, y0], { color: K.green, r: 3 });
    var stk1 = S.point([xS, y0 + hS * u], { color: K.green, label: '', r: 4 });
    var stick = S.segment(stk0, stk1, { color: K.green, width: 6 });
    var tipS = S.point(function () { return [xS + sS * u * sh.s.v, y0]; }, { color: K.green, r: 4 });
    var shS = S.segment(stk0, tipS, { color: K.green, width: 5, dash: 0 });
    var hyS = S.segment(stk1, tipS, { color: K.yellow, width: 3, dash: 7 });
    var tr0 = S.point([xT, y0], { color: K.teal, r: 3 });
    var topT = S.point([xT, y0 + H * u], { color: K.teal, r: 4, label: 'H = ?', labelDir: [0, 0.5] });
    var tree = S.segment(tr0, topT, { color: K.teal, width: 7 });
    var tipT = S.point(function () { return [xT + sT * u * sh.s.v, y0]; }, { color: K.teal, r: 4 });
    var shT = S.segment(tr0, tipT, { color: K.teal, width: 5 });
    var hyT = S.segment(topT, tipT, { color: K.yellow, width: 3, dash: 7 });
    // tam giác cọc phóng to, đỉnh góc nắng đặt tại mút bóng cây
    var cp = function (k) { var T = [xT + sT * u * sh.s.v, y0]; return [T[0] - sS * u * sh.s.v * k, T[1]]; };
    var cop = S.polygon([function () { return [xT + sT * u * sh.s.v, y0]; }, function () { return cp(grow.s.v); }, function () { var q = cp(grow.s.v); return [q[0], q[1] + hS * u * grow.s.v]; }].map(function (g) { return S.point(g, {}); }),
      { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 3 });
    var ang = S.angle(topT, tipT, tr0, { r: 0.8, color: K.red, fill: K.red, fillOpacity: 0.4 });
    var angS = S.angle(stk1, tipS, stk0, { r: 0.5, color: K.red, fill: K.red, fillOpacity: 0.4 });
    var px = 5.2, f = function (x) { return S.fmt(x, 2); };
    var lh = S.text([xS - 0.9, y0 + 1.3], 'cọc $1{,}5$ m', { color: K.green, size: 0.9 });
    var ls = S.text([xS + 0.9, y0 - 0.5], '$2$ m', { color: K.green, size: 0.9 });
    var lt = S.text([xT + 2.3, y0 - 0.5], 'bóng cây $8$ m', { color: K.teal, size: 0.9 });
    var q1 = S.tex([px, 3.5], function () { return '\\dfrac{h}{s} = \\dfrac{1{,}5}{' + f(sS * sh.s.v) + '} = ' + f(hS / (sS * sh.s.v)); }, { color: K.green });
    var q2 = S.tex([px, 1.7], function () { return '\\dfrac{H}{S} = \\dfrac{6}{' + f(sT * sh.s.v) + '} = ' + f(H / (sT * sh.s.v)); }, { color: K.teal });
    var q3 = S.tex([px, 0.2], '\\dfrac{H}{S} = \\dfrac{h}{s}', { color: K.yellow, size: 1.3 });
    var q4 = S.tex([px, 1.4], '\\dfrac{H}{8} = \\dfrac{1{,}5}{2}', { color: K.white });
    var q5 = S.tex([px, -0.4], 'H = \\dfrac{8 \\cdot 1{,}5}{2} = ' + S.fmt(H, 0) + '\\ \\text{m}', { color: K.yellow, size: 1.2 });
    var gp = S.tex([px, -1.6], '\\text{Gương: } H = \\dfrac{e \\cdot d_1}{d_2}', { color: K.muted, size: 0.9 });

    S.step('Làm sao biết cây cao bao nhiêu mà không leo lên? Dùng một cái cọc: cọc cao $1{,}5$ m có bóng $2$ m.',
      [S.create(ground), S.create([stk0, stk1]), S.create(stick, { delay: 0.3 }), S.create(tipS, { delay: 0.8 }), S.create(shS, { delay: 0.8 }), S.write([lh, ls], { delay: 1.4 })]);
    S.step('Cùng lúc đó cây có bóng dài $8$ m. Chiều cao cây $H$ chưa biết.',
      [S.create([tr0, topT]), S.create(tree, { delay: 0.3 }), S.create(tipT, { delay: 0.9 }), S.create(shT, { delay: 0.9 }), S.write(lt, { delay: 1.5 })]);
    S.step('Tia nắng <b>song song</b> nhau, nên nối ngọn với mút bóng ta được hai tam giác vuông có cùng góc nắng.',
      [S.create([hyT, hyS], { delay: 0.2 }), S.create([ang, angS], { delay: 1 })]);
    S.step('Hai tam giác có hai góc bằng nhau nên <b>đồng dạng</b> (g.g). Phóng tam giác cọc lên: bóng $2$ m thành $8$ m, tức gấp $4$ lần...',
      [S.fadeOut([lh, ls], { dur: 0.4 }), S.set(grow, { v: 1 }, { dur: 0.01 }), S.show(cop), S.set(grow, { v: 4 }, { dur: 3, delay: 0.6 })]);
    S.step('...thì cọc cũng cao gấp $4$ lần: $1{,}5 \\cdot 4 = 6$ m, vừa khít ngọn cây. Cây cao $6$ m.',
      [S.write(q4), S.write(q5, { delay: 0.8 }), S.indicate(topT, { delay: 1 })], { wait: 0.6 });
    S.step('Đổi giờ trong ngày: bóng dài ra, ngắn lại, nhưng tỉ số $\\dfrac{\\text{cao}}{\\text{bóng}}$ của cọc và của cây <b>luôn bằng nhau</b>.',
      [S.fadeOut([q4, q5, cop, ang, angS], { dur: 0.5 }), S.write(q1, { delay: 0.6 }), S.write(q2, { delay: 1 }),
       S.set(sh, { v: 0.6 }, { dur: 2.2, delay: 1.4 }), S.set(sh, { v: 1.2 }, { dur: 2.8, delay: 3.7 }), S.set(sh, { v: 1 }, { dur: 1.4, delay: 6.6 })], { wait: 0.4 });
    S.step('<b>Cách đo:</b> cùng thời điểm, $\\dfrac{H}{S} = \\dfrac{h}{s}$ nên $H = \\dfrac{S \\cdot h}{s}$. Với gương phẳng cũng dùng hai tam giác đồng dạng.',
      [S.write(q3), S.write(gp, { delay: 0.8 }), S.indicate(q3, { delay: 0.6, dur: 1.2 })], { wait: 1.5 });
  }
});
