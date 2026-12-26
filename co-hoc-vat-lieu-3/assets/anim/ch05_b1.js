// Hoạt hình ch05 bài 1: chênh lệch ứng suất pháp hai mặt → ứng suất tiếp nằm ngang τ = VQ/(Ib).
GeoAnim.register('ch05_b1', {
  bbox: [-7.6, 4.7, 7.6, -4.7],
  build: function (S, K) {
    var xl = -2.2, xr = 2.2, yt = 2.2, yb = -2.2, yc = 0.6;
    var pt = S.polygon([[xl, yt], [xr, yt], [xr, yb], [xl, yb]], { color: K.white, width: 2.5, fill: K.grey, fillOpacity: 0.15 });
    var tth = S.segment([xl - 0.6, 0], [xr + 0.6, 0], { color: K.blue, width: 2, dash: 8 });
    var ttht = S.text([xr + 1.4, 0], 'TTH', { color: K.blue });
    var tM1 = S.tex([xl, yb - 0.6], 'M', { color: K.white, size: 1.1 }), tM2 = S.tex([xr, yb - 0.6], 'M + dM', { color: K.white, size: 1.1 });
    var tdx = S.tex([0, yt + 0.55], 'dx', { color: K.yellow, size: 1.1 });
    var sl = [], sr = [], i;
    for (i = 0; i <= 8; i++) {
      var y = yb + (yt - yb) * i / 8, s = -y / yt;   // σ = −My/I, M > 0: nén ở trên
      sl.push(S.arrow([xl - 1.2 * s - (s > 0 ? 0 : 0), y], [xl, y], { color: s < 0 ? K.blue : K.red, width: 2.5 }));
      sr.push(S.arrow([xr, y], [xr - 1.7 * s, y], { color: s < 0 ? K.blue : K.red, width: 2.5 }));
    }
    var cut = S.segment([xl - 0.3, yc], [xr + 0.3, yc], { color: K.orange, width: 3 });
    var top = S.polygon([[xl, yt], [xr, yt], [xr, yc], [xl, yc]], { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.3 });
    var tA = S.tex([0, 1.4], "A'", { color: K.orange, size: 1.2 });
    var tau = [];
    for (i = 0; i < 5; i++) { var x = xl + 0.4 + i * 0.85; tau.push(S.arrow([x + 0.7, yc - 0.12], [x, yc - 0.12], { color: K.green, width: 3.5 })); }
    var tt = S.tex([0, yc - 0.65], '\\tau\\, b\\, dx', { color: K.green, size: 1.1 });
    var e1 = S.tex([0, -3.3], 'dF = \\dfrac{dM}{I}\\displaystyle\\int_{A\'} y\\,dA = \\dfrac{dM}{I}\\,Q', { color: K.white, size: 1.05 });
    var e2 = S.tex([0, -4.3], '\\tau\\,b\\,dx = dF \\;\\Rightarrow\\; \\tau = \\dfrac{V Q}{I b}', { color: K.yellow, size: 1.1 });
    S.step('Một đoạn dầm dài $dx$. Mặt trái chịu mômen $M$, mặt phải chịu $M + dM$ (do có lực cắt, $dM = V\\,dx$).', [S.create(pt), S.create(tth, { delay: 0.5 }), S.write([ttht, tM1, tM2, tdx], { delay: 0.8 })]);
    S.step('Ứng suất pháp $\\sigma = -My/I$ trên hai mặt: xanh là nén, đỏ là kéo. Mặt phải có ứng suất lớn hơn một chút.', [S.create(sl), S.create(sr, { delay: 0.6 })]);
    S.step("Cắt thêm một nhát nằm ngang và chỉ xét phần phía trên, diện tích $A'$.", [S.create(cut), S.fadeIn(top, { delay: 0.5 }), S.write(tA, { delay: 0.8 })]);
    S.step("Lực nén trên mặt phải của phần này lớn hơn mặt trái một lượng $dF$. Thiếu một lực để cân bằng!", [S.indicate(sr.slice(4)), S.write(e1, { delay: 0.6 })]);
    S.step('Lực đó chính là <b>ứng suất tiếp nằm ngang</b> trên mặt cắt ngang rộng $b$, dài $dx$.', [S.create(tau), S.write(tt, { delay: 0.6 })]);
    S.step('Cân bằng và chia cho $dx$, với $dM/dx = V$: ra công thức Zhuravskii.', [S.write(e2), S.indicate(e2, { delay: 0.8 })], { wait: 1.5 });
  }
});
