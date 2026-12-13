/* Hoạt hình ch14 bài 2: số mũ hữu tỉ — 2^(1/2)·2^(1/2) = 2 nên 2^(1/2) = căn 2; x^(m/n) = (căn bậc n của x)^m */
GeoAnim.register('ch14_luy_thua_huu_ti', {
  bbox: [-3.5, 8.2, 9.5, -1.2], axes: true,
  build: function (S, K) {
    var f = function (x) { return Math.pow(2, x); };
    function curve(x0, x1, n) { var a = []; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; a.push([x, f(x)]); } return a; }
    var g = S.path(curve(-1.5, 3, 90), { color: K.blue, width: 3 });
    var gl = S.tex([-3.0, 6.6], 'y=2^{x}', { color: K.blue, size: 1.1, anchor: 'left' });
    var ints = [], intl = [];
    for (var k = 0; k <= 3; k++) {
      ints.push(S.point([k, f(k)], { color: K.white, r: 5 }));
      intl.push(S.tex([k < 3 ? k + 0.6 : k - 1.1, k < 3 ? f(k) - 0.5 : f(k) - 0.2], '2^{' + k + '}=' + f(k), { color: K.white, size: 0.8 }));
    }
    var t = S.value(0);
    var P = S.point(function () { return [t.s.v, f(t.s.v)]; }, { color: K.yellow, r: 7 });
    var dv = S.segment(function () { return [t.s.v, 0]; }, function () { return [t.s.v, f(t.s.v)]; }, { color: K.yellow, dash: 6, width: 2 });
    var dh = S.segment(function () { return [0, f(t.s.v)]; }, function () { return [t.s.v, f(t.s.v)]; }, { color: K.yellow, dash: 6, width: 2 });
    var rd = S.tex([4.0, 5.6], function () { return '2^{' + S.fmt(t.s.v, 3) + '}\\approx ' + S.fmt(f(t.s.v), 3); }, { color: K.yellow, size: 1.0, anchor: 'left' });
    var half = S.tex([4.0, 4.4], '2^{1/2}\\cdot 2^{1/2}=2\\;\\Rightarrow\\; 2^{1/2}=\\sqrt{2}', { color: K.green, size: 0.85, anchor: 'left' });
    var third = S.tex([4.0, 4.4], '\\left(2^{1/3}\\right)^{3}=2\\;\\Rightarrow\\; 2^{1/3}=\\sqrt[3]{2}', { color: K.green, size: 0.85, anchor: 'left' });
    var chk = S.tex([4.0, 3.2], function () { return '\\left(' + S.fmt(f(1 / 3), 3) + '\\right)^{3}=' + S.fmt(Math.pow(f(1 / 3), 3), 3); }, { color: K.orange, size: 0.95, anchor: 'left' });
    var d1 = S.tex([4.0, 6.7], 'x^{1/n}=\\sqrt[n]{x}', { color: K.yellow, size: 1.15, anchor: 'left' });
    var e1 = S.tex([4.0, 5.3], '8^{2/3}', { color: K.blue, size: 1.1, anchor: 'left' });
    var e2 = S.tex([4.0, 4.2], '=\\left(\\sqrt[3]{8}\\right)^{2}', { color: K.green, size: 1.1, anchor: 'left' });
    var e3 = S.tex([4.0, 3.1], '=' + Math.round(Math.cbrt(8)) + '^{2}=' + Math.round(Math.pow(Math.cbrt(8), 2)), { color: K.yellow, size: 1.1, anchor: 'left' });
    var n1 = S.tex([4.0, 2.0], '27^{-2/3}=\\dfrac{1}{(\\sqrt[3]{27})^{2}}=\\dfrac{1}{' + Math.round(Math.pow(Math.cbrt(27), 2)) + '}', { color: K.orange, size: 1.0, anchor: 'left' });
    var s1 = S.tex([4.0, 0.6], '\\tfrac{m}{n}:\\ \\text{mẫu = căn, tử = mũ}', { color: K.yellow, size: 0.8, anchor: 'left' });

    S.step('Đồ thị $y=2^{x}$ đi qua các điểm có hoành độ nguyên: $2^{0}=1$, $2^{1}=2$, $2^{2}=4$, $2^{3}=8$.',
      [S.create(g, { dur: 1.6 }), S.write(gl, { delay: 1 }), S.lag(S.fadeIn(ints, { scale: 0.3 }), 0.3, 0.8), S.lag(S.fadeIn(intl), 0.3, 1.2)]);
    S.step('Điểm giữa $x=\\dfrac12$ ứng với giá trị nào? Nếu quy tắc cộng số mũ còn đúng thì $2^{1/2}\\cdot 2^{1/2}=2^{1}$.',
      [S.fadeIn([P, dv, dh], { delay: 0.2 }), S.set(t, { v: 0.5, dur: 2, delay: 0.5, ease: 'inOut' }), S.write(rd, { delay: 0.5 }), S.write(half, { delay: 1.8 })]);
    S.step('Số nhân với chính nó ra $2$ chính là $\\sqrt2$. Với $x=\\dfrac13$, ba lần nhân ra $2$ nên $2^{1/3}=\\sqrt[3]{2}$.',
      [S.fadeOut(half, { dur: 0.4 }), S.set(t, { v: 1 / 3, dur: 1.8, delay: 0.3, ease: 'inOut' }), S.write(third, { delay: 1.0 }), S.write(chk, { delay: 1.8 })]);
    S.step('Quy ước chung: $x^{1/n}=\\sqrt[n]{x}$ — <b>mẫu</b> số mũ là chỉ số căn.',
      [S.fadeOut([third, chk, rd, P, dv, dh], { dur: 0.5 }), S.write(d1, { delay: 0.6 }), S.indicate(d1, { delay: 1.8 })]);
    S.step('Tử $m$ là <b>lũy thừa</b>: $8^{2/3}=\\left(\\sqrt[3]{8}\\right)^{2}=2^{2}=4$. Lấy căn trước cho số nhỏ, dễ tính.',
      [S.write(e1, { delay: 0.2 }), S.write(e2, { delay: 1.2 }), S.write(e3, { delay: 2.4 })]);
    S.step('Số mũ <b>âm</b> thì lấy nghịch đảo: $27^{-2/3}=\\dfrac{1}{(\\sqrt[3]{27})^{2}}=\\dfrac19$.',
      [S.write(n1, { delay: 0.3 }), S.indicate(n1, { delay: 1.8 })]);
    S.step('Tổng kết: $x^{m/n}=\\sqrt[n]{x^{m}}$; mọi quy tắc cộng, trừ, nhân số mũ vẫn dùng được.',
      [S.write(s1, { delay: 0.3 }), S.indicate(d1, { delay: 1.5 }), S.indicate(s1, { delay: 2.2 })], { wait: 1.2 });
  }
});
