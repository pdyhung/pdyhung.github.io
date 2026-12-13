/* Hoạt hình ch10 bài 2: giải bằng khai căn — đường nằm ngang y = m cắt parabol y = a(x-h)^2 + k */
GeoAnim.register('ch10_khai_can', {
  bbox: [-5.5, 9, 8.5, -2.5], axes: 'numbers',
  build: function (S, K) {
    var h = S.value(0), k = S.value(0), m = S.value(-1);
    var par = S.path(function () {
      var p = []; for (var i = 0; i <= 200; i++) { var x = -5.5 + 14 * i / 200; p.push([x, (x - h.s.v) * (x - h.s.v) + k.s.v]); } return p;
    }, { color: K.blue, width: 3 });
    var ln = S.line(function () { return [-5.5, m.s.v]; }, function () { return [8.5, m.s.v]; }, { color: K.yellow, width: 2.5 });
    var ok = function () { return m.s.v - k.s.v >= -1e-9; };
    var rt = function () { return Math.sqrt(Math.max(0, m.s.v - k.s.v)); };
    var PA = S.point(function () { return [h.s.v - rt(), m.s.v]; }, { color: K.green, r: 6, visible: ok });
    var PB = S.point(function () { return [h.s.v + rt(), m.s.v]; }, { color: K.green, r: 6, visible: function () { return ok() && rt() > 1e-6; } });
    var info = S.tex([4.8, 7.6], function () {
      if (!ok()) return '\\text{vô nghiệm}';
      if (rt() < 1e-6) return 'x=' + S.fmt(h.s.v, 0) + '\\ (\\text{1 nghiệm})';
      return 'x=' + S.fmt(h.s.v, 0) + '\\pm' + S.fmt(rt(), 0).replace('{,}', ',');
    }, { color: K.green, size: 1 });
    var eq1 = S.tex([4.8, 8.4], function () { return '(x-' + S.fmt(h.s.v, 0) + ')^2' + (k.s.v ? (k.s.v < 0 ? '-' : '+') + S.fmt(Math.abs(k.s.v), 0) : '') + '=' + S.fmt(m.s.v, 0); }, { color: K.blue, size: 0.95 });
    var f1 = S.tex([-2.6, 7.6], '(x-1)^2-2=7', { color: K.blue, size: 0.9 });
    var f2 = S.tex([-2.6, 6.7], '(x-1)^2=9', { color: K.orange, size: 0.9 });
    var f3 = S.tex([-2.6, 5.8], 'x-1=\\pm3', { color: K.orange, size: 0.9 });
    var f4 = S.tex([-2.6, 4.9], 'x=4\\ \\text{hoặc}\\ x=-2', { color: K.green, size: 0.9 });

    S.step('Vẽ parabol $y = x^2$ và một đường nằm ngang $y = m$. Nghiệm của $x^2 = m$ chính là hoành độ các giao điểm.',
      [S.create(par, { dur: 1.6 }), S.create(ln, { delay: 1 }), S.write(eq1, { delay: 1.2 })]);
    S.step('Khi $m < 0$, đường nằm ngang ở dưới parabol: không cắt, nên phương trình <b>vô nghiệm</b>.',
      [S.fadeIn(info)]);
    S.step('Nâng đường lên đúng $m = 0$: chạm đỉnh tại một điểm, phương trình có <b>một nghiệm</b> $x = 0$.',
      [S.set(m, { v: 0, dur: 2, ease: 'inOut' }), S.fadeIn([PA, PB], { delay: 1.8, dur: 0.3 })]);
    S.step('Nâng tiếp lên $m = 4$: hai giao điểm đối xứng $x = \\pm\\sqrt{4} = \\pm 2$. Với $m > 0$ luôn có <b>hai nghiệm</b> $\\pm\\sqrt{m}$.',
      [S.set(m, { v: 4, dur: 3, ease: 'inOut' })]);
    S.step('Trượt parabol sang phải $1$ đơn vị và xuống $2$ đơn vị: $y = (x-1)^2 - 2$. Bây giờ ta giải $(x-1)^2 - 2 = 7$.',
      [S.set(h, { v: 1, dur: 2, ease: 'inOut' }), S.set(k, { v: -2, dur: 2, ease: 'inOut' }), S.set(m, { v: 7, dur: 2, ease: 'inOut' })]);
    S.step('Cô lập bình phương: $(x-1)^2 = 9$. Khai căn hai vế: $x - 1 = \\pm 3$.',
      [S.write(f1), S.write(f2, { delay: 1 }), S.write(f3, { delay: 2 })]);
    S.step('Suy ra $x = 4$ hoặc $x = -2$: đúng hai giao điểm trên đồ thị. Cô lập bình phương, rồi khai căn hai vế, nhớ cả dấu $\\pm$.',
      [S.write(f4), S.indicate([PA, PB], { delay: 0.8 })], { wait: 1.5 });
  }
});
