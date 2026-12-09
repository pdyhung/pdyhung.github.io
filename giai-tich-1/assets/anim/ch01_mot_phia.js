/* Hoạt hình ch01 bài 2: giới hạn một phía, bước nhảy, giá trị f(a) không ảnh hưởng giới hạn */
GeoAnim.register('ch01_mot_phia', {
  bbox: [-1.0, 4.9, 8.6, -0.9], axes: 'numbers',
  build: function (S, K) {
    var BG = K.bg || '#0f1117';
    var k = S.value(0);
    var left = S.graph(function (x) { return x + 1; }, -0.8, 2, { color: K.blue, width: 3 });
    var right = S.path(function () { var p = []; for (var i = 0; i <= 40; i++) { var x = 2 + 2.2 * i / 40; p.push([x, 0.5 * x + k.s.v]); } return p; }, { color: K.green, width: 3 });
    var hL = S.circle([2, 3], 0.09, { color: K.blue, fill: BG, fillOpacity: 1, width: 2.5 });
    var hR = S.circle(function () { return [2, 1 + k.s.v]; }, 0.09, { color: K.green, fill: BG, fillOpacity: 1, width: 2.5, visible: function () { return k.s.v > 0.15; } });
    var dot = S.point([2, 1], { color: K.yellow, r: 6, label: 'f(2) = 1', labelDir: [0.25, -0.35] });
    var tl = S.value(0), tr = S.value(4);
    var PL = S.point(function () { return [tl.s.v, tl.s.v + 1]; }, { color: K.blue, r: 6 });
    var PR = S.point(function () { return [tr.s.v, 0.5 * tr.s.v + k.s.v]; }, { color: K.green, r: 6 });
    var ll = S.tex([6.4, 4.1], '\\lim_{x \\to 2^-} f(x) = 3', { color: K.blue, size: 0.95 });
    var lr = S.tex([6.4, 3.0], function () { return '\\lim_{x \\to 2^+} f(x) = ' + S.fmt(1 + k.s.v, 1); }, { color: K.green, size: 0.95 });
    var no = S.tex([6.4, 1.8], '\\lim_{x \\to 2} f(x)\\ \\text{không tồn tại}', { color: K.red, size: 0.85 });
    var yes = S.tex([6.4, 1.8], '\\lim_{x \\to 2} f(x) = 3', { color: K.yellow, size: 1.05 });
    var note = S.text([6.4, 0.8], 'dù $f(2) = 1$', { color: K.yellow, size: 0.8 });

    S.step('Hàm số $f$ được cho bởi hai công thức: bên trái $x = 2$ là nhánh xanh dương, bên phải là nhánh xanh lá. Điểm tô đậm cho biết $f(2) = 1$.',
      [S.create(left), S.create(right, { delay: 0.6 }), S.create(hL, { delay: 1.2 }), S.create(dot, { delay: 1.4 })]);
    S.step('Cho $x \\to 2$ <b>từ bên trái</b> ($x < 2$): $f(x)$ tiến tới $3$. Đó là <b>giới hạn bên trái</b>.',
      [S.fadeIn(PL), S.set(tl, { v: 1.97, dur: 2.5, delay: 0.3, ease: 'inOut' }), S.write(ll, { delay: 2.2 })]);
    S.step('Cho $x \\to 2$ <b>từ bên phải</b> ($x > 2$): $f(x)$ tiến tới $1$. Đó là <b>giới hạn bên phải</b>.',
      [S.fadeIn(PR), S.set(tr, { v: 2.03, dur: 2.5, delay: 0.3, ease: 'inOut' }), S.write(lr, { delay: 2.2 })]);
    S.step('Hai giới hạn một phía <b>khác nhau</b> ($3 \\ne 1$), nên giới hạn (hai phía) của $f$ tại $2$ không tồn tại.',
      [S.write(no), S.indicate([hL, dot], { delay: 0.5 })]);
    S.step('Bây giờ nâng nhánh bên phải lên, nhưng <b>giữ nguyên</b> giá trị $f(2) = 1$.',
      [S.fadeOut(no, { dur: 0.4 }), S.set(k, { v: 2, dur: 2.5, delay: 0.3, ease: 'inOut' })]);
    S.step('Lúc này hai giới hạn một phía đều bằng $3$, nên $\\lim\\limits_{x \\to 2} f(x) = 3$, dù $f(2) = 1$.',
      [S.write(yes), S.write(note, { delay: 0.8 }), S.indicate(hL, { delay: 1 })]);
    S.step('<b>Ghi nhớ:</b> giới hạn tại $a$ tồn tại khi và chỉ khi giới hạn bên trái và giới hạn bên phải tồn tại và bằng nhau. Giá trị $f(a)$ không ảnh hưởng tới giới hạn.',
      [S.indicate([ll, lr], { dur: 1.2 }), S.indicate(yes, { delay: 0.8 })], { wait: 1.5 });
  }
});
