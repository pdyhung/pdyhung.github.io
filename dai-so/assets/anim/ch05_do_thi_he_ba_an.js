/* Hoạt hình ch05 bài 5: giao điểm hai đồ thị trong thực tế, rồi hệ ba phương trình ba ẩn (khử z) */
GeoAnim.register('ch05_do_thi_he_ba_an', {
  bbox: [-3, 8, 13, -2], axes: 'numbers',
  build: function (S, K) {
    var mA = 0.5, kA = 1, mB = 0.25, kB = 2;               // y: trăm nghìn đồng, x: giờ
    var fA = function (x) { return mA * x + kA; }, fB = function (x) { return mB * x + kB; };
    var XS = (kB - kA) / (mA - mB), YS = fA(XS);
    var gA = S.graph(fA, 0, 8, { color: K.blue, width: 3 });
    var gB = S.graph(fB, 0, 8, { color: K.green, width: 3 });
    var tA = S.tex([10.8, 7.2], 'A:\\ y = 0{,}5x + 1', { color: K.blue, size: 1 });
    var tB = S.tex([10.8, 6.2], 'B:\\ y = 0{,}25x + 2', { color: K.green, size: 1 });
    var ax = S.text([2.6, 7.5], 'y: trăm nghìn đồng', { color: K.muted });
    var ax2 = S.text([11.5, -0.9], 'x: giờ', { color: K.muted });
    var I = S.point([XS, YS], { color: K.yellow, r: 7 });
    var dx = S.segment([XS, 0], [XS, YS], { color: K.yellow, dash: 6, width: 2 });
    var dy = S.segment([0, YS], [XS, YS], { color: K.yellow, dash: 6, width: 2 });
    var Il = S.tex([XS + 1.5, YS - 0.9], '(' + XS + ';\\,' + YS + ')', { color: K.yellow, size: 1.05 });
    var t = S.value(1);
    var MA = S.point(function () { return [t.s.v, fA(t.s.v)]; }, { color: K.blue, r: 5 });
    var MB = S.point(function () { return [t.s.v, fB(t.s.v)]; }, { color: K.green, r: 5 });
    var MV = S.segment(function () { return [t.s.v, 0]; }, function () { return [t.s.v, Math.max(fA(t.s.v), fB(t.s.v))]; }, { color: K.grey, dash: 5, width: 2 });
    var tm = S.tex([10.8, 4.6], function () { return 'x = ' + S.fmt(t.s.v, 1) + ':\\ \\color{#5fb4d6}{' + S.fmt(fA(t.s.v), 2) + '}\\ ;\\ \\color{#83c167}{' + S.fmt(fB(t.s.v), 2) + '}'; }, { size: 0.95 });
    var q1 = S.tex([10.8, 3.3], '0{,}5x + 1 = 0{,}25x + 2', { color: K.white, size: 0.9 });
    var q2 = S.tex([10.8, 2.1], 'x = \\dfrac{2 - 1}{0{,}5 - 0{,}25} = ' + XS, { color: K.yellow, size: 1 });
    // hệ ba ẩn: x + y + z = 6 ; 2x - y + z = 3 ; x + 2y - z = 2  =>  (1; 2; 3)
    var s1 = S.tex([10.4, 7.2], 'x + y + z = 6', { color: K.blue, size: 1 });
    var s2 = S.tex([10.4, 6.2], '2x - y + z = 3', { color: K.green, size: 1 });
    var s3 = S.tex([10.4, 5.2], 'x + 2y - z = 2', { color: K.orange, size: 1 });
    var u1 = S.tex([10.4, 3.9], '(1) + (3):\\ 2x + 3y = 8', { color: K.yellow, size: 0.9 });
    var u2 = S.tex([10.4, 2.9], '(1) - (2):\\ -x + 2y = 3', { color: K.yellow, size: 0.9 });
    var h1 = S.graph(function (x) { return (8 - 2 * x) / 3; }, -1, 5, { color: K.yellow, width: 3 });
    var h2 = S.graph(function (x) { return (3 + x) / 2; }, -1, 6, { color: K.teal, width: 3 });
    var HI = S.point([1, 2], { color: K.yellow, r: 7 });
    var r1 = S.tex([10.4, 1.7], 'x = 1,\\ y = 2', { color: K.yellow, size: 1.05 });
    var r2 = S.tex([10.4, 0.7], 'z = 6 - 1 - 2 = 3', { color: K.yellow, size: 1.05 });

    S.step('Hai gói thuê xe: gói A trả $100$ nghìn cộng $50$ nghìn mỗi giờ, gói B trả $200$ nghìn cộng $25$ nghìn mỗi giờ. Đồ thị gói A là một đường thẳng.',
      [S.create(gA, { dur: 1.5 }), S.write(tA, { delay: 0.4 }), S.fadeIn([ax, ax2], { delay: 0.6 })]);
    S.step('Đồ thị gói B xuất phát cao hơn nhưng dốc ít hơn.',
      [S.create(gB, { dur: 1.5 }), S.write(tB, { delay: 0.4 })]);
    S.step('Hai đường gặp nhau tại $(' + XS + '; ' + YS + ')$: sau $' + XS + '$ giờ, hai gói tốn như nhau, đều $' + (YS * 100) + '$ nghìn. Đó là <b>điểm hòa vốn</b>.',
      [S.create(dx), S.create(dy, { delay: 0.3 }), S.create(I, { delay: 0.8 }), S.write(Il, { delay: 1 })]);
    S.step('Kéo $x$ chạy: trước điểm giao gói B đắt hơn, sau điểm giao gói A đắt hơn. Giao điểm là lúc hai vế bằng nhau.',
      [S.fadeIn([MA, MB, MV, tm]), S.set(t, { v: 7, dur: 3.5, ease: 'inOut' })]);
    S.step('Hoành độ giao điểm là nghiệm của $0{,}5x + 1 = 0{,}25x + 2$, tức $x = \\frac{k\' - k}{m - m\'} = ' + XS + '$.',
      [S.fadeOut([MA, MB, MV, tm], { dur: 0.4 }), S.write(q1), S.write(q2, { delay: 0.9 }), S.indicate(I, { delay: 1 })]);
    S.step('Mở rộng: hệ <b>ba ẩn</b>. Mỗi phương trình là một mặt phẳng; nghiệm là điểm chung của ba mặt phẳng. Ta khử một ẩn để về hai ẩn.',
      [S.fadeOut([gA, gB, tA, tB, ax, ax2, I, dx, dy, Il, q1, q2], { dur: 0.6 }),
       S.lag([S.write(s1), S.write(s2), S.write(s3)], 0.4, 0.6)]);
    S.step('Khử $z$: cộng (1) với (3), rồi trừ (1) cho (2), ta được hệ hai ẩn $2x + 3y = 8$ và $-x + 2y = 3$. Đồ thị cắt nhau tại $(1; 2)$.',
      [S.write(u1), S.write(u2, { delay: 0.7 }), S.create(h1, { delay: 1.2 }), S.create(h2, { delay: 1.5 }), S.create(HI, { delay: 2.6 })]);
    S.step('Thế $x = 1$, $y = 2$ vào (1): $z = 3$. Nghiệm của hệ ba ẩn là $(1; 2; 3)$. <b>Tóm tắt:</b> giao điểm đồ thị cho nghiệm; hệ ba ẩn giải bằng cách khử dần từng ẩn.',
      [S.write(r1), S.write(r2, { delay: 0.8 }), S.indicate(r2, { delay: 1.8 })], { wait: 1.5 });
  }
});
