/* Hoạt hình ch01 bài 1: độ dịch chuyển (vectơ, có dấu) và quãng đường (vô hướng) trên trục Ox */
GeoAnim.register('ch01_vecto_mot_chieu', {
  bbox: [-3.5, 4.6, 10.5, -3.6],
  build: function (S, K) {
    var x0 = 2, x1 = 7, x2 = -1;
    var d1 = x1 - x0, d2 = x2 - x1, d = x2 - x0, s = Math.abs(d1) + Math.abs(d2);
    var axis = S.arrow([-3, 0], [10, 0], { color: K.white, width: 2.5 });
    var ox = S.tex([10.1, -0.55], 'x\\ (\\text{m})', { color: K.white, size: 0.85 });
    var nums = [], ticks = [], i;
    for (i = -2; i <= 9; i++) {
      ticks.push(S.segment([i, -0.12], [i, 0.12], { color: K.grey, width: 1.5 }));
      nums.push(S.tex([i, -0.55], String(i), { color: K.muted, size: 0.8 }));
    }
    var plus = S.arrow([6.2, 1.0], [8.4, 1.0], { color: K.white, width: 2 });
    var plusT = S.tex([7.3, 1.5], '\\text{chiều dương}', { color: K.white, size: 0.8 });
    var t = S.value(x0);
    var P = S.point(function () { return [t.s.v, 0]; }, { color: K.orange, r: 8 });
    var a0 = S.tex([x0, 0.75], 'x_0 = 2', { color: K.orange, size: 0.9 });
    var a1 = S.tex([x1, 0.75], 'x_1 = 7', { color: K.orange, size: 0.9 });
    var a2 = S.tex([x2, 0.75], 'x_2 = -1', { color: K.orange, size: 0.9 });
    var v1 = S.arrow([x0, 1.7], [x1, 1.7], { color: K.blue, width: 4 });
    var v2 = S.arrow([x1, 2.5], [x2, 2.5], { color: K.green, width: 4 });
    var l1 = S.tex([4.5, 2.1], '\\Delta x_1 = +5', { color: K.blue, size: 0.9 });
    var l2 = S.tex([3, 2.9], '\\Delta x_2 = -8', { color: K.green, size: 0.9 });
    var v3 = S.arrow([x0, -1.5], [x2, -1.5], { color: K.yellow, width: 4.5 });
    var l3 = S.tex([0.5, -2.1], '\\Delta x = x_2 - x_0 = -3', { color: K.yellow, size: 1 });
    var br = S.tex([4.2, -2.1], 's = |{+5}| + |{-8}| = 13\\ \\text{m}', { color: K.red, size: 1 });
    var ck = S.tex([4.2, -3.0], '\\Delta x = (+5) + (-8)', { color: K.yellow, size: 0.9 });
    var cmp = S.tex([4.5, 3.8], '\\Delta x\\ \\text{(vectơ, có dấu)}\\ \\ \\ s\\ \\text{(vô hướng, } \\ge 0)', { color: K.white, size: 0.9 });

    S.step('Một vật chuyển động trên đường thẳng. Ta chọn <b>trục $Ox$</b>, gốc $O$ và <b>chiều dương</b> hướng sang phải.',
      [S.create(axis), S.lag(S.fadeIn(ticks.concat(nums), { dur: 0.4 }), 0.04, 0.6), S.write(ox, { delay: 1 }), S.create(plus, { delay: 1.4 }), S.write(plusT, { delay: 1.6 })]);
    S.step('Vật xuất phát tại $x_0 = 2$ m.', [S.create(P), S.write(a0, { delay: 0.4 })]);
    S.step('Vật đi sang phải đến $x_1 = 7$ m. Độ dịch chuyển chặng đầu $\\Delta x_1 = 7 - 2 = +5$ m: dương vì <b>cùng chiều dương</b>.',
      [S.set(t, { v: x1, dur: 2, ease: 'inOut' }), S.create(v1, { delay: 0.2, dur: 2 }), S.write(a1, { delay: 1.8 }), S.write(l1, { delay: 2 })]);
    S.step('Rồi vật quay đầu về $x_2 = -1$ m. Chặng này $\\Delta x_2 = -1 - 7 = -8$ m: âm vì <b>ngược chiều dương</b>.',
      [S.set(t, { v: x2, dur: 3, ease: 'inOut' }), S.create(v2, { delay: 0.2, dur: 3 }), S.write(a2, { delay: 2.8 }), S.write(l2, { delay: 3 })]);
    S.step('Độ dịch chuyển của cả chuyến chỉ phụ thuộc vị trí đầu và cuối: $\\Delta x = x_2 - x_0 = -1 - 2 = -3$ m, tức vật dời $3$ m theo chiều âm.',
      [S.create(v3, { dur: 1.5 }), S.write(l3, { delay: 1.2 })]);
    S.step('Kiểm tra: các vectơ cùng phương cộng đại số, $(+5) + (-8) = -3$. Còn <b>quãng đường</b> cộng độ dài các chặng: $s = 5 + 8 = 13$ m.',
      [S.write(ck), S.write(br, { delay: 1 })]);
    S.step('Hai đại lượng khác nhau: độ dịch chuyển có hướng và có thể âm; quãng đường chỉ có độ lớn, luôn $s \\ge |\\Delta x|$ ($13 \\ge 3$).',
      [S.fadeOut([ck], { dur: 0.4 }), S.write(cmp, { delay: 0.5 }), S.indicate(l3, { delay: 1.5 }), S.indicate(br, { delay: 2 })]);
    S.step('<b>Tổng kết:</b> $\\Delta x = x_2 - x_1$ là vectơ (số có dấu); $s$ là tổng độ dài các chặng. Dấu chỉ hướng, không chỉ độ lớn.',
      [S.indicate(l3), S.indicate(br, { delay: 0.5 })], { wait: 1.5 });
  }
});
