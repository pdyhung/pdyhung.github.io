/* Hoạt hình ch10 bài 6: biệt thức Delta = b^2 - 4ac quyết định số nghiệm — y = x^2 - 2x + c, kéo c */
GeoAnim.register('ch10_biet_thuc', {
  bbox: [-6, 8.5, 11, -4.5], axes: 'numbers',
  build: function (S, K) {
    var a = 1, b = -2;
    var c = S.value(-3);
    function disc() { return b * b - 4 * a * c.s.v; }
    function xv() { return -b / (2 * a); }
    function f(x) { return a * x * x + b * x + c.s.v; }
    var par = S.path(function () {
      var p = []; for (var i = 0; i <= 200; i++) { var x = -1.6 + 5.2 * i / 200; p.push([x, f(x)]); } return p;
    }, { color: K.blue, width: 3 });
    var rt = function (sg) { return function () { var d = Math.max(0, disc()); return [xv() + sg * Math.sqrt(d) / (2 * a), 0]; }; };
    var has = function () { return disc() > -1e-9; };
    var Z1 = S.point(rt(-1), { color: K.orange, r: 6, visible: has });
    var Z2 = S.point(rt(1), { color: K.orange, r: 6, visible: has });
    var V = S.point(function () { return [xv(), f(xv())]; }, { color: K.yellow, r: 6 });
    var ax = S.line([xv(), -4.5], [xv(), 8.5], { color: K.purple, dash: 8, width: 2 });
    var dist = S.arrow(function () { return [xv(), 0]; }, function () { return [Math.max(xv() + 0.001, rt(1)()[0]), 0]; }, { color: K.green, width: 3, visible: has });
    var dl = S.tex([xv() + 1.0, -0.85], '\\dfrac{\\sqrt{\\Delta}}{2a}', { color: K.green, size: 0.9, visible: has });
    var fm = S.tex([7.5, 7.4], 'x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a},\\ \\Delta=b^2-4ac', { color: K.white, size: 1.05 });
    var fn = S.tex([7.5, 5.7], 'y=x^2-2x+c', { color: K.blue, size: 1.05 });
    var rd = S.tex([7.5, 4.3], function () { return 'c=' + S.fmt(c.s.v, 2); }, { color: K.blue, size: 0.95 });
    var dd = S.tex([7.5, 3.0], function () { return '\\Delta=(-2)^2-4\\cdot1\\cdot c=' + S.fmt(disc(), 2); },
      { color: function () { var d = disc(); return d > 1e-9 ? K.green : (d > -1e-9 ? K.yellow : K.red); }, size: 1 });
    var nn = S.tex([7.5, 1.7], function () { var d = disc(); return d > 1e-9 ? '\\Delta>0:\\ 2\\ \\text{nghiệm}' : (d > -1e-9 ? '\\Delta=0:\\ \\text{nghiệm kép}' : '\\Delta<0:\\ \\text{vô nghiệm}'); },
      { color: function () { var d = disc(); return d > 1e-9 ? K.green : (d > -1e-9 ? K.yellow : K.red); }, size: 1.05 });
    var t1 = S.tex([7.5, 5.3], '\\Delta>0:\\ x_{1,2}=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}', { color: K.green, size: 0.85 });
    var t2 = S.tex([7.5, 3.6], '\\Delta=0:\\ x=-\\dfrac{b}{2a}', { color: K.yellow, size: 0.85 });
    var t3 = S.tex([7.5, 2.1], '\\Delta<0:\\ \\text{vô nghiệm}', { color: K.red, size: 0.85 });

    S.step('Xét $y = x^2 - 2x + c$ với $c = -3$. Nghiệm của $x^2 - 2x - 3 = 0$ là hoành độ giao điểm của parabol với $Ox$.',
      [S.create(par, { dur: 1.5 }), S.write(fn, { delay: 0.8 }), S.create([Z1, Z2], { delay: 1.4 }), S.fadeIn(rd, { delay: 1.4 })]);
    S.step('Đỉnh nằm trên trục đối xứng $x = -\\dfrac{b}{2a} = 1$. Hai nghiệm cách đều trục này một đoạn $\\dfrac{\\sqrt{\\Delta}}{2a}$, đúng như công thức nghiệm.',
      [S.create(ax), S.create(V, { delay: 0.5 }), S.create(dist, { delay: 0.9 }), S.write(dl, { delay: 1.2 }), S.write(fm, { delay: 1.6 }), S.fadeIn(dd, { delay: 2.4 })]);
    S.step('Với $a = 1$, $b = -2$, $c = -3$: $\\Delta = 4 + 12 = 16 > 0$, $\\sqrt{\\Delta} = 4$, hai nghiệm $1 \\pm 2$, tức $-1$ và $3$. Hai nghiệm phân biệt.',
      [S.fadeIn(nn, { delay: 0.3 }), S.indicate([Z1, Z2], { delay: 0.8 })]);
    S.step('Nâng parabol lên (tăng $c$): $\\Delta = 4 - 4c$ giảm dần, hai nghiệm <b>tiến lại gần nhau</b>.',
      [S.set(c, { v: 0.4, dur: 3, ease: 'inOut' })]);
    S.step('Khi $c = 1$: $\\Delta = 0$, hai nghiệm trùng nhau ở đỉnh. Parabol <b>tiếp xúc</b> trục hoành: nghiệm kép $x = -\\dfrac{b}{2a} = 1$.',
      [S.set(c, { v: 1, dur: 1.8, ease: 'inOut' }), S.indicate(V, { delay: 1.8 })]);
    S.step('Nâng tiếp, $c = 3$: $\\Delta = 4 - 12 = -8 < 0$. Parabol nằm hẳn trên $Ox$, không còn giao điểm: <b>vô nghiệm</b> (không lấy căn của số âm).',
      [S.set(c, { v: 3, dur: 2.6, ease: 'inOut' })]);
    S.step('Tóm lại, dấu của $\\Delta = b^2 - 4ac$ cho biết trước số nghiệm: dương thì hai nghiệm, bằng $0$ thì nghiệm kép, âm thì vô nghiệm.',
      [S.fadeOut([fn, rd, dd, nn], { dur: 0.5 }), S.write(t1, { delay: 0.6 }), S.write(t2, { delay: 1.4 }), S.write(t3, { delay: 2.2 })], { wait: 1.5 });
  }
});
