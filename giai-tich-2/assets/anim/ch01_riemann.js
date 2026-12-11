/* Hoạt hình ch01 bài 1: tổng Riemann của f(x) = 1 + x^2/4 trên [0; 4] tiến tới tích phân xác định */
GeoAnim.register('ch01_riemann', {
  bbox: [-1, 6.2, 10, -1.7], axes: true,
  build: function (S, K) {
    var f = function (x) { return 1 + x * x / 4; };
    var rsum = function (n, m) { var d = 4 / n, s = 0, i, x0; for (i = 0; i < n; i++) { x0 = i * d; s += f(m === 'L' ? x0 : m === 'R' ? x0 + d : x0 + d / 2); } return s * d; };
    var stair = function (n, m) { var d = 4 / n, p = [[0, 0]], i, x0, h; for (i = 0; i < n; i++) { x0 = i * d; h = f(m === 'L' ? x0 : m === 'R' ? x0 + d : x0 + d / 2); p.push([x0, h], [x0 + d, h]); } p.push([4, 0]); return p; };
    var rects = function (n, m, col) { var d = 4 / n, out = [], i, x0, h; for (i = 0; i < n; i++) { x0 = i * d; h = f(m === 'L' ? x0 : m === 'R' ? x0 + d : x0 + d / 2); out.push(S.polygon([[x0, 0], [x0, h], [x0 + d, h], [x0 + d, 0]], { color: col, width: 1.2, fill: col, fillOpacity: 0.35 })); } return out; };
    var ex = 28 / 3;   /* ∫_0^4 (1 + x^2/4) dx = 4 + 16/3 */
    var lb = [1, 2, 3, 4].map(function (k) { return S.tex([k, -0.45], String(k), { color: K.muted, size: 0.65 }); });
    var gr = S.graph(f, 0, 4.4, { color: K.blue, width: 3 });
    var gl = S.tex([5, 5.6], 'f(x) = 1 + \\dfrac{x^2}{4}', { color: K.blue, size: 0.8, anchor: 'left' });
    var area = S.polygon(function () { var p = [[0, 0]], i; for (i = 0; i <= 60; i++) p.push([4 * i / 60, f(4 * i / 60)]); p.push([4, 0]); return p; }, { color: K.yellow, width: 0, fill: K.yellow, fillOpacity: 0.3 });
    var q = S.tex([2, 1.3], 'S = ?', { color: K.yellow, size: 1 });
    var rl = rects(4, 'L', K.green), rr = rects(4, 'R', K.orange), rm = rects(4, 'M', K.purple);
    var tl = S.tex([5, 4.5], 'L_4 = ' + S.fmt(rsum(4, 'L'), 3), { color: K.green, size: 0.8, anchor: 'left' });
    var tr = S.tex([5, 3.7], 'R_4 = ' + S.fmt(rsum(4, 'R'), 3), { color: K.orange, size: 0.8, anchor: 'left' });
    var tm = S.tex([5, 2.9], 'M_4 = ' + S.fmt(rsum(4, 'M'), 3), { color: K.purple, size: 0.8, anchor: 'left' });
    var N = S.value(4);
    var nn = function () { return Math.max(1, Math.round(N.s.v)); };
    var dyn = S.polygon(function () { return stair(nn(), 'R'); }, { color: K.orange, width: 1.2, fill: K.orange, fillOpacity: 0.35 });
    var tn = S.tex([5, 2.0], function () { return 'n = ' + nn() + ':\\ R_n = ' + S.fmt(rsum(nn(), 'R'), 3); }, { color: K.orange, size: 0.8, anchor: 'left' });
    var tz = S.tex([5, 1.1], '\\int_0^4 f(x)\\,dx = \\dfrac{28}{3} \\approx ' + S.fmt(ex, 3), { color: K.yellow, size: 0.8, anchor: 'left' });
    var def = S.tex([4.5, -1.2], '\\int_a^b f(x)\\,dx = \\lim_{n\\to\\infty} \\sum_{i=1}^{n} f(x_i^*)\\,\\Delta x', { color: K.yellow, size: 0.75 });
    S.step('Ta cần diện tích miền dưới đường cong $y = 1 + \\dfrac{x^2}{4}$ trên $[0; 4]$. Miền này có một cạnh cong nên chưa có công thức sẵn.',
      [S.create(gr, { dur: 1.3 }), S.fadeIn(lb), S.fadeIn(gl, { delay: 0.8 }), S.fadeIn(area, { delay: 1.1 }), S.fadeIn(q, { delay: 1.4 })]);
    S.step('Chia $[0; 4]$ thành $4$ đoạn, $\\Delta x = 1$. Lấy chiều cao tại <b>đầu mút trái</b> mỗi đoạn: tổng trái $L_4$ nằm dưới đường cong.',
      [S.fadeOut([q, area]), S.fadeIn(rl, { dur: 0.9 }), S.write(tl, { delay: 1 })]);
    S.step('Lấy chiều cao tại <b>đầu mút phải</b>: hàm tăng nên mỗi hình chữ nhật nhô lên trên, $R_4$ lớn hơn diện tích thật.',
      [S.fadeOut(rl, { dur: 0.5 }), S.fadeIn(rr, { delay: 0.4, dur: 0.9 }), S.write(tr, { delay: 1.2 })]);
    S.step('Lấy chiều cao tại <b>trung điểm</b>: phần thừa và phần thiếu gần bù trừ nhau nên $M_4$ rất sát.',
      [S.fadeOut(rr, { dur: 0.5 }), S.fadeIn(rm, { delay: 0.4, dur: 0.9 }), S.write(tm, { delay: 1.2 })]);
    S.step('Bây giờ tăng dần số hình $n$. Hình chữ nhật hẹp lại, phần nhô lên teo dần.',
      [S.fadeOut(rm, { dur: 0.5 }), S.fadeIn(dyn, { delay: 0.4 }), S.write(tn, { delay: 0.6 }), S.set(N, { v: 48 }, { delay: 1.2, dur: 5, ease: 'inOut' })]);
    S.step('Các tổng tiến về cùng một số: $\\dfrac{28}{3} \\approx 9{,}333$. Đó là diện tích cần tìm.',
      [S.fadeIn(area), S.write(tz, { delay: 0.6 })]);
    S.step('Giới hạn của tổng Riemann khi $n \\to \\infty$ được gọi là <b>tích phân xác định</b> của $f$ trên $[a; b]$.',
      [S.write(def), S.indicate(tz, { delay: 1.5 })], { wait: 1.5 });
  }
});
