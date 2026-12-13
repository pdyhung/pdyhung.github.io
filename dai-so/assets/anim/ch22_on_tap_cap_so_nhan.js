/* Hoạt hình ch22 bài 3: cấp số nhân — công bội q quyết định hình dạng dãy a_n = a1.q^(n-1) */
GeoAnim.register('ch22_on_tap_cap_so_nhan', {
  bbox: [0, 10, 16, 0],
  build: function (S, K) {
    var N = 5, base = 4.6, sc = 0.04, x0 = 2.0, dx = 2.6, bw = 1.7;
    var a1 = S.value(4), q = S.value(2);
    function val(k) { return a1.s.v * Math.pow(q.s.v, k); }
    var bars = [], labs = [], k;
    for (k = 0; k < N; k++) (function (k) {
      var xl = x0 + k * dx;
      bars.push(S.polygon(function () { var h = val(k) * sc; return [[xl, base], [xl + bw, base], [xl + bw, base + h], [xl, base + h]]; },
        { color: function () { return val(k) >= 0 ? K.blue : K.red; }, fill: function () { return val(k) >= 0 ? K.blue : K.red; }, fillOpacity: 0.45, width: 2 }));
      labs.push(S.tex([xl + bw / 2, 0.7], function () { return 'a_{' + (k + 1) + '} = ' + S.fmt(val(k), 2); }, { color: K.white, size: 0.85 }));
    })(k);
    var axis = S.segment([1, base], [15, base], { color: K.grey, width: 2 });
    var arrows = [], mult = [];
    for (k = 0; k < N - 1; k++) {
      var xa = x0 + k * dx + bw / 2, xb = x0 + (k + 1) * dx + bw / 2;
      arrows.push(S.arrow([xa + 0.3, 8.9], [xb - 0.3, 8.9], { color: K.orange, width: 2 }));
      mult.push(S.tex([(xa + xb) / 2, 9.4], '\\times q', { color: K.orange, size: 0.85 }));
    }
    var head = S.tex([0.3, 9.4], function () { return 'a_1 = ' + S.fmt(a1.s.v, 1) + ',\\; q = ' + S.fmt(q.s.v, 2); }, { color: K.white, size: 0.95, anchor: 'left' });
    var formula = S.tex([8, 7.6], 'a_n = a_1\\cdot q^{\\,n-1}', { color: K.yellow, size: 1.4 });
    var ex = S.tex([8, 6.7], 'a_5 = 4\\cdot 2^{4} = ' + (4 * 16), { color: K.yellow, size: 1 });
    var ratio = S.tex([8, 6.7], 'q = \\dfrac{a_n}{a_{n-1}}', { color: K.orange, size: 1.1 });

    S.step('Vi khuẩn phân đôi mỗi giờ. Ta lấy $a_1 = 4$ và nhân đôi liên tiếp: $4, 8, 16, 32, 64$.',
      [S.create(axis), S.lag(S.create(bars, { dur: 0.7 }), 0.35), S.lag(S.fadeIn(labs), 0.35), S.fadeIn(head, { delay: 1 })]);
    S.step('Mỗi số hạng bằng số hạng trước nhân với <b>cùng một số</b> $q$ gọi là công bội: $q = a_n / a_{n-1} = 2$.',
      [S.lag(S.create(arrows), 0.25), S.lag(S.fadeIn(mult), 0.25), S.write(ratio, { delay: 1.2 })]);
    S.step('Do đó số hạng thứ $n$ có công thức <b>tường minh</b> $a_n = a_1 q^{n-1}$. Chẳng hạn $a_5 = 4 \\cdot 2^4 = 64$.',
      [S.fadeOut(ratio, { dur: 0.4 }), S.write(formula, { delay: 0.5 }), S.write(ex, { delay: 1.5 }), S.indicate(bars[4], { delay: 2 })]);
    S.step('Đổi $q = \\frac12$ (và $a_1 = 64$): dãy <b>giảm dần</b> về $0$, mỗi cột bằng một nửa cột trước.',
      [S.fadeOut(ex, { dur: 0.4 }), S.set(a1, { v: 64, dur: 2, ease: 'inOut' }), S.set(q, { v: 0.5, dur: 2, ease: 'inOut' })]);
    S.step('Với $q = -0{,}8$ các số hạng <b>đổi dấu luân phiên</b> (cột đỏ là số âm) và độ lớn giảm dần vì $|q| < 1$.',
      [S.set(q, { v: -0.8, dur: 2, ease: 'inOut' })]);
    S.step('Với $q = -2$ (và $a_1 = 4$): dấu luân phiên nhưng độ lớn <b>tăng rất nhanh</b> vì $|q| > 1$.',
      [S.set(a1, { v: 4, dur: 2, ease: 'inOut' }), S.set(q, { v: -2, dur: 2, ease: 'inOut' })]);
    S.step('<b>Tóm lại:</b> $q > 1$ tăng; $0 < q < 1$ giảm về $0$; $q < 0$ đổi dấu luân phiên. Dạng truy hồi: $a_n = q\\,a_{n-1}$.',
      [S.indicate(formula, { dur: 1.2 }), S.indicate(head, { delay: 0.6 })], { wait: 1.5 });
  }
});
