/* Hoạt hình ch05 bài 3: đồ thị f và f⁻¹ đối xứng qua y = x; hệ số góc nghịch đảo (f = eˣ, a = ln 2) */
GeoAnim.register('ch05_ham_nguoc', {
  bbox: [-3.6, 4.2, 4.4, -0.8], axes: true,
  build: function (S, K) {
    var a = Math.log(2), b = 2;
    var diag = S.line([0, 0], [1, 1], { color: K.grey, dash: 7, width: 1.5 });
    var gf = S.graph(Math.exp, -3.6, 1.45, { color: K.blue, width: 3 });
    var gi = S.graph(Math.log, 0.03, 4.4, { color: K.green, width: 3 });
    var P = S.point([a, b], { color: K.orange, r: 5, label: 'P', labelDir: [-0.3, 0.3] });
    var Q = S.point([b, a], { color: K.orange, r: 5, label: 'Q', labelDir: [0.25, -0.35] });
    var link = S.segment([a, b], [b, a], { color: K.orange, dash: 5, width: 1.5 });
    var tP = S.segment([a - 0.9, b - 1.8], [a + 0.7, b + 1.4], { color: K.blue, width: 2.5 });
    var tQ = S.segment([b - 1.8, a - 0.9], [b + 1.8, a + 0.9], { color: K.green, width: 2.5 });
    var triP = S.polyline([[a, b], [a + 1, b], [a + 1, b + 2]], { color: K.blue, width: 2, dash: 4 });
    var triQ = S.polyline([[b, a], [b + 2, a], [b + 2, a + 1]], { color: K.green, width: 2, dash: 4 });
    var lP = S.tex([a + 0.5, b + 0.3], '1', { color: K.blue, size: 0.8 });
    var lP2 = S.tex([a + 1.3, b + 1], '2', { color: K.blue, size: 0.8 });
    var lQ = S.tex([b + 1, a - 0.3], '2', { color: K.green, size: 0.8 });
    var lQ2 = S.tex([b + 2.3, a + 0.5], '1', { color: K.green, size: 0.8 });
    var T1 = S.tex([-3.3, 3.9], 'f(x) = e^x,\\quad f^{-1}(x) = \\ln x', { color: K.white, size: 0.85, anchor: 'left' });
    var T2 = S.tex([-3.3, 3.1], "f'(\\ln 2) = e^{\\ln 2} = 2", { color: K.blue, size: 0.9, anchor: 'left' });
    var T3 = S.tex([-3.3, 2.3], "(f^{-1})'(2) = \\dfrac{1}{2}", { color: K.green, size: 0.9, anchor: 'left' });
    var T4 = S.tex([-3.3, 1.4], "(f^{-1})'(b) = \\dfrac{1}{f'(a)},\\ b = f(a)", { color: K.yellow, size: 0.9, anchor: 'left' });
    var T5 = S.tex([-3.3, 0.75], "(\\ln x)' = \\dfrac{1}{e^{\\ln x}} = \\dfrac{1}{x}", { color: K.white, size: 0.8, anchor: 'left' });

    S.step('Hàm $f(x) = e^x$ luôn đồng biến nên có hàm ngược $f^{-1}(x) = \\ln x$. Trước hết vẽ đồ thị của $f$.',
      [S.create(gf, { dur: 1.6 }), S.write(T1, { delay: 0.8 })]);
    S.step('Đồ thị $f^{-1}$ là hình đối xứng của đồ thị $f$ qua đường thẳng $y = x$: mỗi điểm $(a; b)$ trên $f$ ứng với điểm $(b; a)$ trên $f^{-1}$.',
      [S.create(diag), S.create(gi, { delay: 0.8, dur: 2 })]);
    S.step('Lấy $P(\\ln 2;\\ 2)$ trên đồ thị $f$ và điểm đối xứng $Q(2;\\ \\ln 2)$ trên đồ thị $f^{-1}$.',
      [S.fadeIn([P, Q]), S.create(link, { delay: 0.5 })]);
    S.step('Tiếp tuyến tại $P$: hệ số góc $f\'(\\ln 2) = 2$, tức đi sang phải $1$ thì đi lên $2$.',
      [S.create(tP), S.create(triP, { delay: 0.5 }), S.fadeIn([lP, lP2], { delay: 1 }), S.write(T2, { delay: 0.6 })]);
    S.step('Phép đối xứng qua $y = x$ <b>đổi chỗ</b> “ngang” và “dọc”: tiếp tuyến tại $Q$ đi sang phải $2$ thì chỉ lên $1$, hệ số góc $\\dfrac{1}{2}$.',
      [S.create(tQ), S.create(triQ, { delay: 0.5 }), S.fadeIn([lQ, lQ2], { delay: 1 }), S.write(T3, { delay: 0.6 })]);
    S.step('Hai hệ số góc là <b>nghịch đảo</b> của nhau: $(f^{-1})\'(b) = \\dfrac{1}{f\'(a)}$ với $b = f(a)$.',
      [S.write(T4), S.indicate([tP, tQ], { delay: 0.6 })]);
    S.step('Kiểm tra: với $f = e^x$ ta được $(\\ln x)\' = \\dfrac{1}{e^{\\ln x}} = \\dfrac{1}{x}$, đúng công thức đã biết.',
      [S.write(T5)]);
    S.step('Lưu ý: nếu $f\'(a) = 0$ thì tiếp tuyến của $f^{-1}$ thẳng đứng, không có đạo hàm. Công thức cần $f\'(a) \\ne 0$.',
      [S.indicate(T4, { dur: 1.2 })], { wait: 1.2 });
  }
});
