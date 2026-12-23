/* Hoạt hình ch01 bài 3: î, ĵ → v = 3î + 4ĵ → độ dài 5 → chuẩn hóa → mọi vectơ đơn vị nằm trên đường tròn đơn vị. */
GeoAnim.register('ch01_don_vi', {
  bbox: [-4, 5.4, 10, -3.35], axes: true, grid: true,
  build: function (S, K) {
    var O = [0, 0], x = 3, y = 4, n = Math.hypot(x, y);
    var k = S.value(1), th = S.value(Math.atan2(y, x) * 180 / Math.PI);          // tỉ lệ thu nhỏ v; góc của û
    function U() { var t = th.s.v * Math.PI / 180; return [Math.cos(t), Math.sin(t)]; }
    var ih = S.arrow(O, [1, 0], { color: K.blue, width: 6 }), jh = S.arrow(O, [0, 1], { color: K.orange, width: 6 });
    var li = S.tex([0.6, -0.5], '\\hat\\imath', { color: K.blue }), lj = S.tex([-0.45, 0.6], '\\hat\\jmath', { color: K.orange });
    var ti = S.tex([7.2, 4.2], '\\hat\\imath = {\\color{#6aa8ff}' + LA.texV([1, 0]) + '},\\quad \\hat\\jmath = {\\color{#ff9b4a}' + LA.texV([0, 1]) + '}', { size: 0.9 });
    var is = [], js = [], i;
    for (i = 0; i < x; i++) is.push(S.arrow([i, 0], [i + 1, 0], { color: K.blue, width: 5 }));
    for (i = 0; i < y; i++) js.push(S.arrow([x, i], [x, i + 1], { color: K.orange, width: 5 }));
    var v = S.arrow(O, [x, y], { color: K.purple, width: 5 }), lv = S.tex([1.1, 2.4], '\\vec v', { color: K.purple });
    var tv = S.tex([7.2, 2.4], '\\vec v = ' + LA.texV([x, y]) + ' = {\\color{#6aa8ff}3\\hat\\imath} + {\\color{#ff9b4a}4\\hat\\jmath}', { size: 0.9 });
    var ra = S.angle(O, [x, 0], [x, y], { right: true, r: 0.35, color: K.white, width: 2 });
    var tn = S.tex([7.2, 0.7], '\\lVert \\vec v \\rVert = \\sqrt{3^2 + 4^2} = 5', { color: K.purple, size: 0.95 });
    var cir = S.circle(O, 1, { color: K.yellow, width: 2.5 }), t1 = S.tex([-1.7, 1.15], '\\text{bán kính } 1', { color: K.yellow, size: 0.65 });
    var sh = S.arrow(O, function () { return [k.s.v * x, k.s.v * y]; }, { color: K.green, width: 7 });
    var tk = S.tex([7.2, -0.9], function () { var s = k.s.v; return '\\text{độ dài} = ' + S.fmt(s * n, 2); }, { color: K.green, size: 0.9 });
    var tu = S.tex([7.2, -2.3], '\\hat u = \\tfrac{1}{5}\\vec v = ' + LA.texV([x / n, y / n], 1), { color: K.green, size: 0.95 });
    var ur = S.arrow(O, U, { color: K.green, width: 7 });
    var tr = S.tex([7.2, 2.6], function () { var u = U(); return '\\hat u = ' + LA.texV(u, 2); }, { color: K.green, size: 1.05 });
    var tl = S.tex([7.2, 1], '\\lVert \\hat u \\rVert = 1 \\text{ (không đổi)}', { color: K.yellow, size: 0.85 });
    var fin = S.tex([7.2, -1.2], '\\hat u = \\frac{\\vec v}{\\lVert \\vec v \\rVert}', { color: K.yellow, size: 1.25 });

    S.step('Hai bước đi mẫu dài đúng $1$: $\\hat\\imath$ sang phải và $\\hat\\jmath$ lên trên. Chúng là những <b>vectơ đơn vị</b>.', [S.create(ih), S.write(li, { delay: 0.4 }), S.create(jh, { delay: 0.9 }), S.write(lj, { delay: 1.3 }), S.write(ti, { delay: 1.6 })]);
    S.step('Vectơ $\\vec v$ có hai thành phần $3$ và $4$: đi $3$ lần $\\hat\\imath$, rồi $4$ lần $\\hat\\jmath$.',
      [S.lag(is.map(function (m) { return S.create(m, { dur: 0.45 }); }), 0.4), S.lag(js.map(function (m) { return S.create(m, { dur: 0.45 }); }), 0.4, 1.4), S.create(v, { delay: 3.2 }), S.write(lv, { delay: 3.6 }), S.write(tv, { delay: 2 })]);
    S.step('$\\vec v$ dài bao nhiêu? Nó là cạnh huyền của tam giác vuông, nên theo Pythagore <b>độ dài</b> bằng $5$.', [S.create(ra), S.write(tn, { delay: 0.6 }), S.indicate(v, { delay: 1.6 })]);
    S.step('Ta muốn một vectơ <b>cùng hướng</b> với $\\vec v$ nhưng dài đúng $1$, tức là có ngọn nằm trên đường tròn này.', [S.create(cir, { dur: 1.4 }), S.fadeIn(t1, { delay: 1 })]);
    S.step('Dài $5$ thì chia cho $5$: co $\\vec v$ lại cho tới khi độ dài bằng $1$.', [S.create(sh), S.write(tk, { delay: 0.4 }), S.set(k, { v: 1 / n }, { delay: 1.3, dur: 2 })], { wait: 0.5 });
    S.step('Đó là vectơ đơn vị $\\hat u$, với $0{,}6^2 + 0{,}8^2 = 1$. Việc này gọi là <b>chuẩn hóa</b>.', [S.write(tu), S.indicate(sh, { delay: 1 })]);
    S.step('Xoay $\\hat u$ theo mọi hướng: ngọn của nó chạy trên đường tròn đơn vị, độ dài luôn bằng $1$.',
      [S.fadeOut(is.concat(js, [ih, jh, li, lj, ti, v, lv, tv, ra, tn, tk, tu, sh]), { dur: 0.6 }), S.show(ur), S.write(tr, { delay: 0.6 }), S.write(tl, { delay: 1 }), S.set(th, { v: th.s.v + 360 }, { delay: 1.4, dur: 4.5, ease: 'inOut' })]);
    S.step('Tổng kết: muốn lấy <b>hướng</b> của một vectơ khác $\\vec 0$, hãy chia nó cho độ dài của chính nó.', [S.write(fin), S.indicate(fin, { delay: 1.4 })], { wait: 1 });
  }
});
