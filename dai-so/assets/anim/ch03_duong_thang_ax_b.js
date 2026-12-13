/* Hoạt hình ch03 bài 2: đường nằm ngang, thẳng đứng và y = ax + b (a, b chạy) */
GeoAnim.register('ch03_duong_thang_ax_b', {
  bbox: [-6, 6, 12, -4], axes: 'numbers',
  build: function (S, K) {
  var fm = function (x) { return String(Math.round(x * 100) / 100).replace('.', '{,}'); };
    var h = S.line([-7, 3], [13, 3], { color: K.blue, width: 3 });
    var hp = [-2, 0, 5].map(function (x) { return S.point([x, 3], { color: K.blue, r: 5, label: '(' + x + ';3)', labelDir: [0, 0.6] }); });
    var ht = S.tex([9.8, 4.2], 'y = 3', { color: K.blue, size: 1.1 });
    var hs = S.tex([9, -2.6], '\\Delta y = 0 \\Rightarrow m = 0', { color: K.blue, size: 0.95 });
    var v = S.line([-1, -5], [-1, 7], { color: K.orange, width: 3 });
    var vp = [-2, 1, 4].map(function (y) { return S.point([-1, y], { color: K.orange, r: 5, label: '(-1;' + y + ')', labelDir: [0.1, 0.1].map(function (z, i) { return i ? 0 : 1.5; }) }); });
    var vt = S.tex([3.2, 4.2], 'x = -1', { color: K.orange, size: 1.1 });
    var vs = S.tex([9, -1.4], '\\Delta x = 0 \\Rightarrow \\text{không có } m', { color: K.orange, size: 0.95 });
    var a = S.value(1), b = S.value(0);
    var col = function () { return a.s.v > 0.01 ? K.green : (a.s.v < -0.01 ? K.red : K.blue); };
    var L = S.line(function () { return [-10, -10 * a.s.v + b.s.v]; }, function () { return [14, 14 * a.s.v + b.s.v]; }, { color: col, width: 3 });
    var B0 = S.point(function () { return [0, b.s.v]; }, { color: K.purple, r: 6 });
    var T1 = S.point(function () { return [1, b.s.v]; }, { r: 0.1, color: K.white });
    var T2 = S.point(function () { return [1, b.s.v + a.s.v]; }, { r: 0.1, color: K.white });
    var run = S.segment(B0, T1, { color: K.orange, width: 3 });
    var rise = S.segment(T1, T2, { color: K.pink, width: 3 });
    var eqf = S.tex([9.2, 4.6], function () {
      var t = '', A = a.s.v, Bv = b.s.v;
      if (Math.abs(A) > 1e-9) t = (Math.abs(A - 1) < 1e-9 ? '' : Math.abs(A + 1) < 1e-9 ? '-' : fm(A)) + 'x';
      if (Math.abs(Bv) > 1e-9 || t === '') t += t === '' ? fm(Bv) : (Bv < 0 ? ' - ' + fm(-Bv) : ' + ' + fm(Bv));
      return 'y = ' + t;
    }, { color: K.yellow, size: 1.2 });
    var bl = S.tex([9.2, -1.6], function () { return 'b = ' + fm(b.s.v) + '\\ (\\text{tung độ gốc})'; }, { color: K.purple, size: 0.9 });
    var al = S.tex([9.2, -2.8], function () { return 'a = ' + fm(a.s.v) + '\\ (\\text{hệ số góc})'; }, { color: K.pink, size: 0.9 });
    var kind = S.tex([9.2, 3.2], function () { return a.s.v > 0.01 ? '\\text{đồng biến (đi lên)}' : (a.s.v < -0.01 ? '\\text{nghịch biến (đi xuống)}' : '\\text{hằng}'); }, { color: col, size: 0.9 });
    var hand = S.point([2, -2], { color: K.yellow, r: 6, label: '(2;-2)', labelDir: [0.3, 0.8] });
    var hr = S.segment([0, 1], [2, 1], { color: K.orange, width: 3 });
    var hd = S.segment([2, 1], [2, -2], { color: K.pink, width: 3 });
    var ht2 = S.tex([1, 1.6], '\\text{sang }2', { color: K.orange, size: 0.8 });
    var hd2 = S.tex([3.4, -0.5], '\\text{xuống }3', { color: K.pink, size: 0.8 });

    S.step('Đường <b>nằm ngang</b> $y = 3$: mọi điểm đều có tung độ $3$. Đi ngang thì $\\Delta y = 0$, nên hệ số góc bằng $0$.',
      [S.create(h, { dur: 1.2 }), S.fadeIn(hp, { delay: 1, dur: 0.5 }), S.write(ht, { delay: 1 }), S.write(hs, { delay: 1.8 })]);
    S.step('Đường <b>thẳng đứng</b> $x = -1$: mọi điểm đều có hoành độ $-1$. Vì $\\Delta x = 0$ nên không chia được: không có hệ số góc.',
      [S.fadeOut([h, ht, hs].concat(hp), { dur: 0.5 }), S.create(v, { dur: 1.2, delay: 0.5 }), S.fadeIn(vp, { delay: 1.5, dur: 0.5 }), S.write(vt, { delay: 1.5 }), S.write(vs, { delay: 2 })]);
    S.step('Dạng hệ số góc $y = ax + b$. Bắt đầu với $a = 1$, $b = 0$; điểm tím $(0;b)$ là nơi đường cắt trục tung.',
      [S.fadeOut([v, vt, vs].concat(vp), { dur: 0.5 }), S.fadeIn([L, B0, T1, T2, run, rise, eqf, bl, al, kind], { delay: 0.6 })]);
    S.step('Đổi $b$: đường thẳng <b>tịnh tiến</b> lên xuống, cắt trục tung tại $(0;b)$ nhưng độ dốc không đổi.',
      [S.set(b, { v: 2, dur: 1.5, ease: 'inOut' }), S.set(b, { v: -1, dur: 1.8, delay: 2, ease: 'inOut' })]);
    S.step('Đổi $a$: đường thẳng <b>xoay</b> quanh $(0;b)$. Chạy 1 ô thì lên $a$ ô. $a > 0$: đồng biến (xanh lá); $a < 0$: nghịch biến (đỏ).',
      [S.set(a, { v: 2.5, dur: 1.3, ease: 'inOut' }), S.set(a, { v: 0, dur: 1.2, delay: 1.6, ease: 'inOut' }), S.set(a, { v: -1.5, dur: 1.3, delay: 3.2, ease: 'inOut' })]);
    S.step('Vẽ $y = -\\tfrac{3}{2}x + 1$: đánh dấu $(0;1)$, rồi <b>sang phải 2 ô, xuống 3 ô</b> được điểm thứ hai $(2;-2)$, nối lại.',
      [S.set(b, { v: 1, dur: 1 }), S.fadeOut([T1, T2, run, rise], { dur: 0.4 }), S.fadeIn([hr, hd, ht2, hd2, hand], { delay: 1.2 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> $y = k$ nằm ngang ($m = 0$); $x = h$ thẳng đứng; $y = ax + b$ có hệ số góc $a$ và cắt trục tung tại $(0;b)$.',
      [S.indicate(eqf, { dur: 1.2 }), S.indicate(L, { delay: 0.4 })], { wait: 1.5 });
  }
});
