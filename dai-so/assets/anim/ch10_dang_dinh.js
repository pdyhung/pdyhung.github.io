/* Hoạt hình ch10 bài 3: dạng đỉnh y = a(x-h)^2 + k — h tịnh tiến ngang, k tịnh tiến dọc, a co giãn/lật */
GeoAnim.register('ch10_dang_dinh', {
  bbox: [-6, 7, 8, -4.5], axes: 'numbers',
  build: function (S, K) {
    var a = S.value(1), h = S.value(0), k = S.value(0);
    var f = function (x) { return a.s.v * (x - h.s.v) * (x - h.s.v) + k.s.v; };
    var base = S.graph(function (x) { return x * x; }, -2.6, 2.6, { color: K.muted, width: 2, dash: 6 });
    var par = S.path(function () {
      var p = []; for (var i = 0; i <= 240; i++) { var x = -6 + 14 * i / 240; p.push([x, f(x)]); } return p;
    }, { color: K.blue, width: 3 });
    var V = S.point(function () { return [h.s.v, k.s.v]; }, { color: K.yellow, r: 7 });
    var Vl = S.tex(function () { return [h.s.v + 1.2, k.s.v - 0.55]; }, function () { return '(' + S.fmt(h.s.v, 1) + ';\\,' + S.fmt(k.s.v, 1) + ')'; }, { color: K.yellow, size: 0.8 });
    var fm = S.tex([-3.0, 6.1], function () {
      var hh = Math.round(h.s.v * 10) / 10, kk = Math.round(k.s.v * 10) / 10;
      return 'y=' + S.fmt(a.s.v, 1) + '(x' + (hh >= 0 ? '-' : '+') + S.fmt(Math.abs(hh), 1) + ')^2' + (kk >= 0 ? '+' : '-') + S.fmt(Math.abs(kk), 1);
    }, { color: K.blue, size: 0.9 });
    var gen = S.tex([-3.0, 6.1], 'y=a(x-h)^2+k', { color: K.blue, size: 1.05 });
    var axl = S.line(function () { return [h.s.v, -4.5]; }, function () { return [h.s.v, 7]; }, { color: K.purple, dash: 8, width: 2 });
    var axt = S.tex([-3.0, 5.0], function () { return 'x=h=' + S.fmt(h.s.v, 0); }, { color: K.purple, size: 0.85 });
    var s3 = Math.sqrt(3), r1 = 2 - s3, r2 = 2 + s3;
    var Z1 = S.point([r1, 0], { color: K.orange, r: 6 }), Z2 = S.point([r2, 0], { color: K.orange, r: 6 });
    var zt = S.tex([-3.0, 3.9], 'x=2\\pm\\sqrt3\\approx' + S.fmt(r1, 2) + ';\\ ' + S.fmt(r2, 2), { color: K.orange, size: 0.8 });
    var sm = S.tex([-3.0, 2.9], 'a>0:\\ k\\ \\text{nhỏ nhất}', { color: K.yellow, size: 0.8 });

    S.step('Bắt đầu từ parabol quen thuộc $y = x^2$, đỉnh ở gốc tọa độ $O$.',
      [S.create(par, { dur: 1.5 }), S.create(V, { delay: 1 }), S.write(gen, { delay: 0.6 })]);
    S.step('Thay $x$ bởi $x - h$: cả parabol <b>trượt ngang</b>. Với $h = 2$, đỉnh sang phải $2$ đơn vị, trục đối xứng $x = 2$.',
      [S.fadeOut(gen, { dur: 0.4 }), S.fadeIn(fm, { delay: 0.3 }), S.fadeIn(Vl), S.create(axl), S.fadeIn(axt), S.set(h, { v: 2, dur: 2.5, ease: 'inOut', delay: 0.5 })]);
    S.step('Cộng thêm $k$: cả parabol <b>trượt dọc</b>. Với $k = -3$, đỉnh hạ xuống $(2;\\ -3)$, đó là giá trị nhỏ nhất của hàm.',
      [S.set(k, { v: -3, dur: 2.5, ease: 'inOut' })]);
    S.step('Hệ số $a$ làm parabol <b>hẹp lại</b> khi $|a|$ lớn: thử $a = 2$. Đỉnh $(2;\\ -3)$ vẫn đứng yên.',
      [S.set(a, { v: 2, dur: 2, ease: 'inOut' })]);
    S.step('$|a|$ nhỏ làm parabol <b>rộng ra</b>; còn $a < 0$ thì parabol <b>lật xuống</b>, đỉnh trở thành điểm cao nhất.',
      [S.set(a, { v: 0.5, dur: 2, ease: 'inOut' }), S.set(a, { v: -1, dur: 2.5, ease: 'inOut', delay: 2.2 })]);
    S.step('Trở lại $a = 1$: $y = (x-2)^2 - 3$, đỉnh $(2;\\ -3)$. Giao với $Ox$ khi $(x-2)^2 = 3$, tức $x = 2 \\pm \\sqrt{3}$.',
      [S.set(a, { v: 1, dur: 2, ease: 'inOut' }), S.create([Z1, Z2], { delay: 1.8 }), S.write(zt, { delay: 2.2 })]);
    S.step('Tóm lại, dạng đỉnh $y = a(x-h)^2 + k$ cho ngay đỉnh $(h;\\ k)$, trục $x = h$; $a > 0$ thì $k$ là giá trị nhỏ nhất.',
      [S.write(sm), S.indicate(V), S.indicate(axl, { delay: 0.6 })], { wait: 1.5 });
  }
});
