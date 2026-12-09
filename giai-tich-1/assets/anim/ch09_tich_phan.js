/* Hoạt hình ch09 bài 5: định nghĩa tích phân xác định, f(x) = x^2 - 3x trên [0; 4], diện tích có dấu */
GeoAnim.register('ch09_tich_phan', {
  bbox: [-1.2, 4.8, 9.6, -3.2], axes: true,
  build: function (S, K) {
    var f = function (x) { return x * x - 3 * x; };
    var rects = function (f, a, b, n, mode) {
      var d = (b - a) / n, out = [], i, x0, x1, h;
      for (i = 0; i < n; i++) {
        x0 = a + i * d; x1 = x0 + d; h = f(mode === 'L' ? x0 : mode === 'R' ? x1 : x0 + d / 2);
        out.push(S.polygon([[x0, 0], [x0, h], [x1, h], [x1, 0]], { color: h >= 0 ? K.green : K.red, width: 1.2, fill: h >= 0 ? K.green : K.red, fillOpacity: 0.4 }));
      }
      return out;
    };
    var rsum = function (f, a, b, n, mode) { var d = (b - a) / n, s = 0, i, x0; for (i = 0; i < n; i++) { x0 = a + i * d; s += f(mode === 'L' ? x0 : mode === 'R' ? x0 + d : x0 + d / 2); } return s * d; };

    var F = function (x) { return x * x * x / 3 - 1.5 * x * x; };
    var I = F(4) - F(0), Am = -(F(3) - F(0)), Ap = F(4) - F(3);
    var R8 = rsum(f, 0, 4, 8, 'R'), R16 = rsum(f, 0, 4, 16, 'R'), R40 = rsum(f, 0, 4, 40, 'R');
    var lb = [1, 2, 3, 4].map(function (k) { return S.tex([k, 0.4], String(k), { color: K.muted, size: 0.7 }); });
    var gr = S.graph(f, 0, 4, { color: K.blue, width: 3 });
    var gl = S.tex([4.9, 4.2], 'f(x) = x^2 - 3x,\\ [0;\\,4]', { color: K.blue, size: 0.8, anchor: 'left' });
    var r8 = rects(f, 0, 4, 8, 'R'), r16 = rects(f, 0, 4, 16, 'R'), r40 = rects(f, 0, 4, 40, 'R');
    var t8 = S.tex([4.9, 3.3], 'R_{8} = ' + S.fmt(R8, 4), { color: K.white, size: 0.8, anchor: 'left' });
    var t16 = S.tex([4.9, 2.5], 'R_{16} = ' + S.fmt(R16, 4), { color: K.white, size: 0.8, anchor: 'left' });
    var t40 = S.tex([4.9, 1.7], 'R_{40} = ' + S.fmt(R40, 4), { color: K.white, size: 0.8, anchor: 'left' });
    var d1 = S.tex([4.9, 3.3], '\\int_a^b f(x)\\,dx = \\lim_{n \\to \\infty} R_n', { color: K.yellow, size: 0.85, anchor: 'left' });
    var d2 = S.tex([4.9, 2.3], 'R_n = \\sum_{i=1}^{n} f(x_i^*)\\,\\Delta x', { color: K.green, size: 0.85, anchor: 'left' });
    var posA = S.polygon(function () { var p = [[3, 0]], k; for (k = 0; k <= 30; k++) p.push([3 + k / 30, f(3 + k / 30)]); p.push([4, 0]); return p; }, { color: K.green, width: 0, fill: K.green, fillOpacity: 0.45 });
    var negA = S.polygon(function () { var p = [[0, 0]], k; for (k = 0; k <= 90; k++) p.push([3 * k / 90, f(3 * k / 90)]); p.push([3, 0]); return p; }, { color: K.red, width: 0, fill: K.red, fillOpacity: 0.4 });
    var tp = S.tex([4.9, 1.3], 'A_+ = \\dfrac{11}{6} \\approx ' + S.fmt(Ap, 3), { color: K.green, size: 0.8, anchor: 'left' });
    var tn = S.tex([4.9, 0.4], 'A_- = \\dfrac{9}{2} = ' + S.fmt(Am, 1), { color: K.red, size: 0.8, anchor: 'left' });
    var ti = S.tex([4.9, -0.7], '\\int_0^4 f = A_+ - A_- = ' + '-\\dfrac{8}{3}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var fin = S.tex([4.9, -1.9], '\\int_a^b f(x)\\,dx\\ \\text{là một số}', { color: K.yellow, size: 0.85, anchor: 'left' });
    if (Math.abs(I + 8 / 3) > 1e-9 || Math.abs(Ap - Am - I) > 1e-9) throw new Error('tich phan sai');
    S.step('Hàm $f(x) = x^2 - 3x$ trên $[0; 4]$ nằm dưới trục hoành khi $0 < x < 3$ và trên trục khi $3 < x < 4$.',
      [S.fadeIn(lb), S.create(gr, { dur: 1.4 }), S.fadeIn(gl, { delay: 1 })]);
    S.step('Chia thành $n = 8$ đoạn, dựng hình chữ nhật theo đầu mút phải. Phần dưới trục (đỏ) được tính <b>âm</b>, phần trên trục (xanh) <b>dương</b>.',
      [S.fadeIn(r8, { dur: 0.9 }), S.write(t8, { delay: 1 })]);
    S.step('Tăng lên $n = 16$ đoạn: các bậc thang mịn hơn, tổng $R_n$ thay đổi ít hơn.',
      [S.fadeOut(r8, { dur: 0.5 }), S.fadeIn(r16, { delay: 0.4, dur: 0.9 }), S.write(t16, { delay: 1.2 })]);
    S.step('$n = 40$: tổng đã rất gần $-2{,}667$. Dãy $R_n$ có giới hạn khi $n \\to \\infty$.',
      [S.fadeOut(r16, { dur: 0.5 }), S.fadeIn(r40, { delay: 0.4, dur: 0.9 }), S.write(t40, { delay: 1.2 })]);
    S.step('<b>Định nghĩa:</b> tích phân xác định của $f$ trên $[a; b]$ là giới hạn của tổng Riemann khi $n \\to \\infty$ (với $\\Delta x \\to 0$).',
      [S.fadeOut([t8, t16, t40, r40], { dur: 0.6 }), S.write(d1, { delay: 0.6 }), S.write(d2, { delay: 1.8 })]);
    S.step('Ý nghĩa hình học: giới hạn ấy là <b>diện tích có dấu</b>. Phần trên trục là $A_+ = \\dfrac{11}{6}$, phần dưới trục là $A_- = \\dfrac{9}{2}$.',
      [S.fadeIn([posA, negA], { dur: 0.8 }), S.write(tp, { delay: 0.8 }), S.write(tn, { delay: 1.6 })]);
    S.step('Vậy $\\int_0^4 f(x)\\,dx = A_+ - A_- = -\\dfrac{8}{3}$: âm vì phần dưới trục lớn hơn.',
      [S.write(ti), S.indicate([posA, negA], { delay: 1 })]);
    S.step('<b>Ý chính:</b> tích phân xác định là một số (diện tích có dấu), không phải một hàm của $x$; biến $x$ chỉ là biến chạy.',
      [S.write(fin)], { wait: 1.5 });
  }
});
