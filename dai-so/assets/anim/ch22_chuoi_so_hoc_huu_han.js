/* Hoạt hình ch22 bài 2: tổng cấp số cộng — ghép ngược của Gauss tạo hình chữ nhật n × (a1 + an) */
GeoAnim.register('ch22_chuoi_so_hoc_huu_han', {
  bbox: [0, 10, 16, 0],
  build: function (S, K) {
    var n = 12, a1 = 20, d = 2, base = 1.0, sc = 0.095, x0 = 1.0, dx = 1.2, bw = 1.0;
    function a(k) { return a1 + (k - 1) * d; }
    var an = a(n), pair = a1 + an, S2 = n * pair, Sn = S2 / 2;
    var sumCheck = 0; for (var i = 1; i <= n; i++) sumCheck += a(i);
    if (sumCheck !== Sn) throw new Error('sai tong');
    var A1 = [], A2 = [], T1 = [], T2 = [], k;
    for (k = 1; k <= n; k++) {
      var xl = x0 + (k - 1) * dx, cx = xl + bw / 2, h1 = a(k) * sc, h2 = a(n + 1 - k) * sc;
      A1.push(S.polygon([[xl, base], [xl + bw, base], [xl + bw, base + h1], [xl, base + h1]], { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 2 }));
      A2.push(S.polygon([[xl, base + h1], [xl + bw, base + h1], [xl + bw, base + h1 + h2], [xl, base + h1 + h2]], { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2 }));
      T1.push(S.tex([cx, base + h1 / 2], String(a(k)), { color: K.white, size: 0.7 }));
      T2.push(S.tex([cx, base + h1 + h2 / 2], String(a(n + 1 - k)), { color: K.white, size: 0.7 }));
    }
    S.segment([0.5, base], [15.2, base], { color: K.grey, width: 2, show: true });
    var info = S.tex([8, 9.3], 'a_1 = ' + a1 + ',\\; d = ' + d + ',\\; n = ' + n + ',\\; a_n = ' + an, { color: K.white, size: 1.1 });
    var pairTex = S.tex([8, 8.4], 'a_k + a_{' + (n + 1) + '-k} = ' + a1 + ' + ' + an + ' = ' + pair, { color: K.yellow, size: 1.1 });
    var rect = S.polygon([[x0, base], [x0 + (n - 1) * dx + bw, base], [x0 + (n - 1) * dx + bw, base + pair * sc], [x0, base + pair * sc]], { color: K.yellow, width: 3, dash: 8 });
    var twoS = S.tex([8, 8.4], '2S_n = n(a_1+a_n) = ' + n + '\\cdot ' + pair + ' = ' + S2, { color: K.yellow, size: 1.1 });
    var half = S.tex([8, 8.4], 'S_n = \\dfrac{' + S2 + '}{2} = ' + Sn, { color: K.yellow, size: 1.2 });
    var formula = S.tex([8, 8.5], 'S_n = \\dfrac{n(a_1 + a_n)}{2} = \\dfrac{n[2a_1 + (n-1)d]}{2}', { color: K.yellow, size: 1.15 });

    S.step('Khán phòng có ' + n + ' hàng ghế: hàng 1 có ' + a1 + ' ghế, mỗi hàng sau nhiều hơn 2 ghế. Mỗi cột là số ghế một hàng.',
      [S.lag(S.create(A1, { dur: 0.5 }), 0.18), S.lag(S.fadeIn(T1), 0.18)]);
    S.step('Đây là cấp số cộng: $a_1 = ' + a1 + '$, công sai $d = ' + d + '$, hàng cuối $a_n = ' + an + '$. Ta muốn tính tổng $S_n$ số ghế.',
      [S.write(info)]);
    S.step('Mẹo của Gauss: viết dãy <b>theo thứ tự ngược</b> và đặt chồng lên (các cột màu cam).',
      [S.lag(S.fadeIn(A2, { shift: [0, 0.6] }), 0.15), S.lag(S.fadeIn(T2), 0.15)]);
    S.step('Mọi cột cao <b>bằng nhau</b>: ' + a1 + ' + ' + an + ' = ' + pair + ', vì sang phải một cột, số dưới tăng $d$, số trên giảm $d$.',
      [S.write(pairTex), S.indicate(A2, { color: K.yellow, dur: 1 })]);
    S.step('Hai bản chồng nhau tạo hình chữ nhật $' + n + ' \\times ' + pair + '$, diện tích $2S_n = ' + S2 + '$.',
      [S.create(rect, { dur: 1.2 }), S.retex(pairTex, '2S_n = n(a_1+a_n) = ' + n + '\\cdot ' + pair + ' = ' + S2, { delay: 0.8 })]);
    S.step('Tổng thật sự chỉ là <b>một nửa</b> hình chữ nhật: $S_n = ' + S2 + ' / 2 = ' + Sn + '$ ghế.',
      [S.fadeOut([A2, T2, rect], { dur: 0.8 }), S.retex(pairTex, 'S_n = \\dfrac{' + S2 + '}{2} = ' + Sn, { delay: 0.8 }), S.set(A1, { color: K.green, fill: K.green, fillOpacity: 0.5, dur: 0.8, delay: 0.5 })]);
    S.step('<b>Công thức:</b> tổng = (số số hạng) $\\times$ (trung bình cộng số hạng đầu và cuối). Thay $a_n = a_1 + (n-1)d$ được dạng thứ hai.',
      [S.fadeOut([info, pairTex], { dur: 0.5 }), S.write(formula, { delay: 0.6 }), S.indicate(formula, { delay: 2 })], { wait: 1.5 });
  }
});
