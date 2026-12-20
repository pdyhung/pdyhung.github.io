/* Hoạt hình bài 6 chương 1: cột bậc chân ngàm, đầu trên không xoay → tải N2, D → mất ổn định chung → điểm uốn →
   thanh tương đương hai đầu khớp dài μ1·l1 → μ2 = μ1/α1 ≤ 3. Dạng mất ổn định lấy từ lời giải phần tử hữu hạn
   (l1 = 9 m, l2 = 4,2 m, I1/I2 = 6, β = 4). */
GeoAnim.register('ch01b_cot_bac_on_dinh', {
  bbox: [-8.5, 8.4, 8.5, -1.6],
  build: function (S, K) {
    var MODE = [[0, 0], [1.13, 0.014], [2.25, 0.057], [3.38, 0.127], [4.5, 0.219], [5.63, 0.331], [6.75, 0.456], [7.88, 0.59], [9, 0.726],
      [9.52, 0.786], [10.05, 0.84], [10.57, 0.888], [11.1, 0.927], [11.62, 0.959], [12.15, 0.982], [12.67, 0.995], [13.2, 1]];
    var k = 0.45, X0 = -4.2, A = 1.6, l1 = 9, amp = S.value(0);
    function v(y) { for (var i = 1; i < MODE.length; i++) if (y <= MODE[i][0]) { var a = MODE[i - 1], b = MODE[i]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); } return 1; }
    function seg(y0, y1, dx) { return function () { var p = []; for (var i = 0; i <= 24; i++) { var y = y0 + (y1 - y0) * i / 24; p.push([X0 + dx + amp.s.v * A * v(y), y * k]); } return p; }; }
    var ground = S.path([[X0 - 1.6, 0], [X0 + 1.6, 0]], { color: K.grey, width: 2 });
    var hatch = S.path([[X0 - 1.2, 0], [X0 + 1.2, 0], [X0 + 1.2, -0.3], [X0 - 1.2, -0.3]], { color: K.grey, fill: K.grey, fillOpacity: 0.35, closed: true, width: 1.5 });
    var low = S.path(seg(0, l1, 0), { color: K.blue, width: 12 });
    var up = S.path(seg(l1, 13.2, -0.12), { color: K.blue, width: 6 });
    var yT = 13.2 * k;
    var truss = S.path(function () { var x = X0 - 0.12 + amp.s.v * A; return [[x - 0.05, yT], [x + 3.4, yT], [x + 3.4, yT + 0.6], [x - 0.05, yT + 0.6], [x - 0.05, yT]]; }, { color: K.grey, width: 2.5 });
    var tTruss = S.text([X0 + 2.6, yT + 1.1], 'dàn mái cứng: đầu cột không xoay', { color: K.grey, size: 0.6 });
    var tI = S.tex([X0 + 0.9, 2.2], 'I_1', { color: K.blue, size: 0.8 }), tI2 = S.tex([X0 + 0.6, 4.95], 'I_2', { color: K.blue, size: 0.8 });
    var aN2 = S.arrow(function () { return [X0 - 0.12 + amp.s.v * A - 0.7, yT + 1.6]; }, function () { return [X0 - 0.12 + amp.s.v * A - 0.7, yT + 0.65]; }, { color: K.red, width: 3 });
    var lN2 = S.tex([X0 - 1.6, yT + 1.4], 'N_2', { color: K.red, size: 0.8 });
    var aD = S.arrow(function () { return [X0 + 0.3 + amp.s.v * A * v(l1), l1 * k + 1.2]; }, function () { return [X0 + 0.3 + amp.s.v * A * v(l1), l1 * k + 0.1]; }, { color: K.red, width: 3 });
    var lD = S.tex([X0 + 1.2, l1 * k + 0.9], 'D', { color: K.red, size: 0.8 });
    var fN = S.tex([3.2, 7.4], 'N_1 = N_2 + D,\\qquad \\beta = N_1/N_2', { color: K.white, size: 0.8 });
    var yi = 8.5, dot = S.dot(function () { return [X0 + amp.s.v * A * v(yi), yi * k]; }, { color: K.yellow, r: 7 });
    var tInf = S.text([X0 + 2.9, yi * k - 0.35], 'điểm uốn', { color: K.yellow, size: 0.7 });
    // thanh tương đương hai đầu khớp dài μ1 l1 = 16,6 m
    var Le = 16.6 * k, xe = 3.6;
    var eq = S.path(function () { var p = []; for (var i = 0; i <= 40; i++) { var t = i / 40; p.push([xe + 1.1 * Math.sin(Math.PI * t), Le * t - 0.2]); } return p; }, { color: K.orange, width: 4 });
    var pins = [S.dot([xe, -0.2], { color: K.orange, r: 6 }), S.dot([xe, Le - 0.2], { color: K.orange, r: 6 })];
    var dimL = S.arrow([xe - 0.9, Le / 2 + 0.3], [xe - 0.9, Le - 0.25], { color: K.orange, width: 2 }), dimL2 = S.arrow([xe - 0.9, Le / 2 - 0.3], [xe - 0.9, -0.15], { color: K.orange, width: 2 });
    var tLe = S.tex([xe - 2.3, Le / 2], '\\mu_1 l_1', { color: K.orange, size: 0.85 });
    var fEq = S.tex([3.6, -1.0], 'N_{1,cr} = \\dfrac{\\pi^2 E I_1}{(\\mu_1 l_1)^2}', { color: K.white, size: 0.8 });
    var fMu = S.tex([2.6, -1.0], '\\mu_2 = \\dfrac{\\mu_1}{\\alpha_1} \\le 3,\\quad \\alpha_1 = \\dfrac{l_2}{l_1}\\sqrt{\\dfrac{I_1}{\\beta I_2}}', { color: K.white, size: 0.8 });
    S.step('Cột bậc chân ngàm: đoạn dưới cứng hơn đoạn trên sáu lần. Dàn mái liên kết cứng nên đầu cột không xoay, nhưng vẫn chuyển vị ngang cùng mái.',
      [S.create([ground, hatch]), S.create([low, up], { delay: 0.3 }), S.create(truss, { delay: 0.8 }), S.write([tTruss, tI, tI2], { delay: 1 })]);
    S.step('Mái truyền lực $N_2$ vào đỉnh cột; áp lực cầu trục $D$ đặt ở vai. Đoạn dưới chịu $N_1 = N_2 + D$, ở đây gấp bốn lần đoạn trên.',
      [S.create([aN2, aD]), S.write([lN2, lD], { delay: 0.4 }), S.write(fN, { delay: 0.8 })]);
    S.step('Tăng dần các lực theo cùng một tỷ lệ. Đến lực tới hạn, cả cột cong cùng một lúc: không có chuyện đoạn trên mất ổn định riêng, đoạn dưới mất ổn định riêng.',
      [S.set(amp, { v: 1 }, { dur: 2.4 })], { wait: 0.5 });
    S.step('Độ cong đổi chiều ở gần vai cột. Từ chân ngàm đến điểm uốn, đường cong của đoạn dưới giống một phần tư sóng hình sin.',
      [S.create(dot), S.write(tInf, { delay: 0.4 })]);
    S.step('Vì vậy đoạn dưới mất ổn định giống một thanh hai đầu khớp dài $\\mu_1 l_1$, ở đây khoảng 16,6 m, gần gấp đôi khoảng cách từ ngàm đến điểm uốn.',
      [S.fadeOut(fN), S.create(eq), S.create(pins, { delay: 0.6 }), S.create([dimL, dimL2], { delay: 0.8 }), S.write(tLe, { delay: 1 }), S.write(fEq, { delay: 1.2 })], { wait: 0.6 });
    S.step('Hai đoạn đạt lực tới hạn cùng lúc, nên hệ số của đoạn trên suy ra từ đoạn dưới: $\\mu_2 = \\mu_1/\\alpha_1$, và không lấy quá 3.',
      [S.fadeOut(fEq), S.write(fMu, { delay: 0.3 }), S.indicate([low, up], { delay: 0.8 })], { wait: 1 });
  }
});
