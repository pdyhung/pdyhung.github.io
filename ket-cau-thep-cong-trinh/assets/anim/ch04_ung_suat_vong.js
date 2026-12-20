/* Hoạt hình ch04 bài 1: cân bằng nửa ống → ứng suất vòng σ2 = pr/t; cân bằng đáy → σ1 = pr/2t; tổng quát hóa thành phương trình Laplace */
GeoAnim.register('ch04_ung_suat_vong', {
  bbox: [-8.4, 4.7, 8.4, -4.7],
  build: function (S, K) {
    var cx = -4.3, cy = -0.2, R = 2.4, i;
    var upper = S.circlePts([cx, cy], R, 0, Math.PI, 72), lower = S.circlePts([cx, cy], R, Math.PI, 2 * Math.PI, 72);
    var ringU = S.polyline(upper, { color: K.white, width: 5 });
    var ringL = S.polyline(lower, { color: K.white, width: 5 });
    var prU = [], prL = [];
    for (i = 0; i < 12; i++) {
      var a = (i + 0.5) * Math.PI / 6, c = Math.cos(a), s = Math.sin(a);
      var ar = S.arrow([cx + 1.0 * c, cy + 1.0 * s], [cx + (R - 0.2) * c, cy + (R - 0.2) * s], { color: K.red, width: 2.2 });
      (s > 0 ? prU : prL).push(ar);
    }
    var lp = S.tex([cx, cy], 'p', { color: K.red, size: 1 });
    var lr = S.segment([cx, cy], [cx + R * Math.cos(-0.5), cy + R * Math.sin(-0.5)], { color: K.purple, width: 2, dash: 4 });
    var lrt = S.tex([cx + 1.4, cy - 1.05], 'r', { color: K.purple, size: 0.9 });
    var cut = S.segment([cx - R - 0.6, cy], [cx + R + 0.6, cy], { color: K.yellow, width: 2, dash: 6 });
    var res = S.arrow([cx, cy + 0.2], [cx, cy + 3.9], { color: K.red, width: 5 });
    var lres = S.tex([cx + 1.55, cy + 3.5], 'p \\cdot 2r \\cdot l', { color: K.red, size: 0.9 });
    var T1 = S.arrow([cx - R, cy + 0.05], [cx - R, cy - 1.9], { color: K.blue, width: 4 });
    var T2 = S.arrow([cx + R, cy + 0.05], [cx + R, cy - 1.9], { color: K.blue, width: 4 });
    var lT1 = S.tex([cx - R - 0.2, cy - 2.4], '\\sigma_2 t\\, l', { color: K.blue, size: 0.85 });
    var lT2 = S.tex([cx + R + 0.2, cy - 2.4], '\\sigma_2 t\\, l', { color: K.blue, size: 0.85 });
    var eq1 = S.tex([cx, -3.9], '2\\sigma_2 t\\,l = 2p\\,r\\,l \\;\\Rightarrow\\; \\sigma_2 = \\dfrac{p\\,r}{t}', { color: K.yellow, size: 0.9 });
    // ống nhìn bên, đáy cong ở bên phải
    var x1 = 0.9, x2 = 4.6, hh = 1.5;
    var tubeT = S.segment([x1, hh], [x2, hh], { color: K.white, width: 4 });
    var tubeB = S.segment([x1, -hh], [x2, -hh], { color: K.white, width: 4 });
    var capPts = []; for (i = 0; i <= 40; i++) { var t = -Math.PI / 2 + Math.PI * i / 40; capPts.push([x2 + 0.9 * Math.cos(t), hh * Math.sin(t)]); }
    var cap = S.polyline(capPts, { color: K.white, width: 4 });
    var cut2 = S.segment([x1, hh + 0.6], [x1, -hh - 0.6], { color: K.yellow, width: 2, dash: 6 });
    var pc = [];
    for (i = -2; i <= 2; i++) pc.push(S.arrow([x2 - 0.3, i * 0.55], [x2 + 0.55, i * 0.55], { color: K.red, width: 2 }));
    var Pc = S.arrow([x2 + 1.2, 0], [x2 + 3.0, 0], { color: K.red, width: 5 });
    var lPc = S.tex([x2 + 2.2, 0.55], 'p\\,\\pi r^2', { color: K.red, size: 0.85 });
    var N1 = S.arrow([x1 + 0.1, hh], [x1 - 1.4, hh], { color: K.orange, width: 4 });
    var N2 = S.arrow([x1 + 0.1, -hh], [x1 - 1.4, -hh], { color: K.orange, width: 4 });
    var lN = S.tex([x1 - 0.7, hh + 0.55], '\\sigma_1 \\cdot 2\\pi r\\, t', { color: K.orange, size: 0.8 });
    var eq2 = S.tex([3.6, -2.7], '\\sigma_1 \\cdot 2\\pi r t = p\\,\\pi r^2 \\Rightarrow \\sigma_1 = \\dfrac{p\\,r}{2t}', { color: K.yellow, size: 0.85 });
    var lap = S.tex([3.6, 3.7], '\\dfrac{\\sigma_1}{r_1} + \\dfrac{\\sigma_2}{r_2} = \\dfrac{p}{t}', { color: K.teal, size: 1.05 });
    var lapC = S.tex([4.2, -2.75], '\\text{trụ: } r_1 = \\infty,\\; r_2 = r \\Rightarrow \\sigma_2 = \\dfrac{p\\,r}{t}', { color: K.teal, size: 0.75 });
    var lapD = S.tex([4.2, -3.95], '\\text{cầu: } r_1 = r_2 = r \\Rightarrow \\sigma = \\dfrac{p\\,r}{2t}', { color: K.teal, size: 0.75 });

    S.step('Mặt cắt ngang một ống tròn bán kính $r$, thành dày $t$, chịu áp lực khí $p$. Áp lực đẩy thành ống ra ngoài đều theo mọi phương.',
      [S.create([ringU, ringL], { dur: 1.4 }), S.lag(prU.concat(prL).map(function (a) { return S.create(a, { dur: 0.4 }); }), 0.06, 0.8), S.write(lp, { delay: 1.4 }), S.create(lr, { delay: 1.8 }), S.write(lrt, { delay: 2 })]);
    S.step('Cắt ống theo một đường kính, xét nửa trên trên chiều dài $l$. Các thành phần ngang của áp lực triệt tiêu nhau; các thành phần đứng cộng lại bằng áp lực nhân với hình chiếu $2r\\,l$.',
      [S.create(cut), S.fadeOut([ringL].concat(prL), { delay: 0.5, dur: 0.8 }), S.fadeOut([lr, lrt], { delay: 0.5 }), S.create(res, { delay: 1.3 }), S.write(lres, { delay: 1.8 })]);
    S.step('Giữ nửa ống lại là lực kéo trong thành ở hai mép cắt, mỗi mép $\\sigma_2 t\\,l$. Cân bằng lực theo phương đứng cho ứng suất vòng $\\sigma_2 = p\\,r/t$.',
      [S.create([T1, T2]), S.write([lT1, lT2], { delay: 0.5 }), S.write(eq1, { delay: 1.2 })], { wait: 0.6 });
    S.step('Bây giờ nhìn ống theo chiều dài, đầu ống bịt kín. Áp lực trên đáy tạo hợp lực dọc trục $p\\,\\pi r^2$.',
      [S.create([tubeT, tubeB, cap], { dur: 1.2 }), S.create(cut2, { delay: 0.8 }), S.lag(pc.map(function (a) { return S.create(a, { dur: 0.4 }); }), 0.08, 1), S.create(Pc, { delay: 1.6 }), S.write(lPc, { delay: 1.9 })]);
    S.step('Lực này do vành thành ống tiếp nhận, phân bố trên chu vi $2\\pi r$: ứng suất kinh tuyến $\\sigma_1 = p\\,r/(2t)$, chỉ bằng một nửa ứng suất vòng.',
      [S.create([N1, N2]), S.write(lN, { delay: 0.4 }), S.write(eq2, { delay: 1 })], { wait: 0.6 });
    S.step('Hai kết quả là trường hợp riêng của phương trình Laplace. Với vỏ trụ, $r_1$ vô cùng; với vỏ cầu, hai bán kính cong bằng nhau nên ứng suất bằng nhau và bằng $p\\,r/(2t)$, chỉ một nửa ứng suất vòng của vỏ trụ.',
      [S.write(lap), S.fadeOut(eq2, { delay: 0.3, dur: 0.6 }), S.write(lapC, { delay: 1.2 }), S.write(lapD, { delay: 1.9 }), S.indicate(eq1, { delay: 2.8 })], { wait: 1 });
  }
});
