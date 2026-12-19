/* Hoạt hình ch02 bài 3: thanh dãn δ dưới lực P; chuỗi σ = P/A → ε = σ/E → δ = εL = PL/(EA) */
GeoAnim.register('ch02_do_dan_dai', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var dl = S.value(0), h = 0.7, x0 = -6, L = 9;
    var wall = S.segment([x0, -1.6], [x0, 3], { color: K.grey, width: 4 });
    var bar = S.polygon(function () { var e = dl.s.v, k = 1 - 0.12 * e / 1.5; return [[x0, 0.7 - h * k], [x0 + L + e, 0.7 - h * k], [x0 + L + e, 0.7 + h * k], [x0, 0.7 + h * k]]; },
      { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 2.5 });
    var ghost = S.polygon([[x0, 0.7 - h], [x0 + L, 0.7 - h], [x0 + L, 0.7 + h], [x0, 0.7 + h]], { color: K.grey, width: 1.5, dash: 6 });
    var P = S.arrow(function () { return [x0 + L + dl.s.v, 0.7]; }, function () { return [x0 + L + dl.s.v + 1.8, 0.7]; }, { color: K.red, width: 4 });
    var lP = S.tex(function () { return [x0 + L + dl.s.v + 1, 1.3]; }, 'P', { color: K.red });
    var dimL = S.arrow([x0, 2.1], [x0 + L, 2.1], { color: K.white, width: 1.5 }), lL = S.tex([x0 + L / 2, 2.55], 'L', { color: K.white });
    var dimD = S.segment([x0 + L, -0.5], function () { return [x0 + L + dl.s.v, -0.5]; }, { color: K.yellow, width: 3 });
    var lD = S.tex(function () { return [x0 + L + dl.s.v / 2, -0.95]; }, '\\delta', { color: K.yellow });
    var f1 = S.tex([-4.2, -2.1], '\\sigma = \\dfrac{P}{A}', { color: K.white, size: 0.95 });
    var f2 = S.tex([-0.8, -2.1], '\\varepsilon = \\dfrac{\\sigma}{E}', { color: K.white, size: 0.95 });
    var f3 = S.tex([2.9, -2.1], '\\delta = \\varepsilon L', { color: K.white, size: 0.95 });
    var f4 = S.tex([0, -3.6], '\\delta = \\dfrac{P\\,L}{E\\,A}', { color: K.yellow, size: 1.3 });
    var a1 = S.arrow([-3.1, -2.1], [-2.1, -2.1], { color: K.grey, width: 2 }), a2 = S.arrow([0.4, -2.1], [1.5, -2.1], { color: K.grey, width: 2 });
    S.step('Thanh dài $L$, ngàm một đầu. Chưa có lực, thanh giữ nguyên chiều dài.',
      [S.create(wall), S.create(bar, { delay: 0.4 }), S.create(dimL, { delay: 0.9 }), S.write(lL, { delay: 1.2 })], { wait: 0.3 });
    S.step('Kéo đầu tự do bằng lực $P$. Thanh dãn thêm một đoạn $\\delta$ (hình vẽ phóng đại; thực tế chỉ cỡ milimét) và hơi thon lại.',
      [S.show(ghost), S.create(P), S.write(lP, { delay: 0.4 }), S.set(dl, { v: 1.5 }, { dur: 2, delay: 0.8 }), S.create(dimD, { delay: 2.6 }), S.write(lD, { delay: 2.8 })]);
    S.step('Ứng suất trong thanh là $\\sigma = P/A$. Theo định luật Hooke, biến dạng $\\varepsilon = \\sigma/E$. Mỗi đơn vị chiều dài dãn $\\varepsilon$, cả thanh dãn $\\delta = \\varepsilon L$.',
      [S.write(f1), S.create(a1, { delay: 0.8 }), S.write(f2, { delay: 1.1 }), S.create(a2, { delay: 1.9 }), S.write(f3, { delay: 2.2 })]);
    S.step('Gộp lại: $\\delta = PL/(EA)$. Thanh dài hơn dãn nhiều hơn; thanh to hơn hoặc vật liệu cứng hơn dãn ít hơn.',
      [S.write(f4), S.indicate(f4, { delay: 1.3 })], { wait: 0.5 });
    S.step('Gấp đôi lực thì độ dãn gấp đôi: quan hệ tuyến tính, miễn là ứng suất còn trong vùng đàn hồi.',
      [S.set(dl, { v: 3 }, { dur: 2 })], { wait: 1 });
  }
});
