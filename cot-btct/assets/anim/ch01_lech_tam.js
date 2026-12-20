/* Hoạt hình ch01 bài 1: cặp nội lực (N, M) ↔ lực dọc lệch tâm e0; ứng suất đàn hồi trên tiết diện khi e0 tăng dần, lõi tiết diện h/6 */
GeoAnim.register('ch01_lech_tam', {
  bbox: [-8, 4.6, 8, -4.6],
  build: function (S, K) {
    // --- cột (hình chiếu đứng) bên trái
    var cx = -5.6, cw = 0.7, ctop = 2.0, cbot = -3.2;
    var col = S.polygon([[cx - cw, cbot], [cx + cw, cbot], [cx + cw, ctop], [cx - cw, ctop]], { color: K.white, fill: K.grey, fillOpacity: 0.18, width: 2 });
    var base = S.segment([cx - 1.4, cbot], [cx + 1.4, cbot], { color: K.grey, width: 3 });
    var axis = S.segment([cx, ctop + 0.3], [cx, cbot - 0.3], { color: K.grey, width: 1.2, dash: 5 });
    var N1 = S.arrow([cx, ctop + 1.9], [cx, ctop + 0.05], { color: K.red, width: 3.5 });
    var lN1 = S.tex([cx - 0.45, ctop + 1.5], 'N', { color: K.red, size: 0.85 });
    var Marc = S.arc([cx, ctop + 0.45], 0.75, 200, -20, { color: K.yellow, width: 3, arrow: true });
    var lM = S.tex([cx + 1.15, ctop + 1.05], 'M', { color: K.yellow, size: 0.85 });
    var eOff = 0.55;
    var N2 = S.arrow([cx + eOff, ctop + 1.9], [cx + eOff, ctop + 0.05], { color: K.red, width: 3.5, show: false });
    var dimE = S.segment([cx, ctop + 0.35], [cx + eOff, ctop + 0.35], { color: K.orange, width: 2, show: false });
    var lE = S.tex([cx + 1.55, ctop + 0.4], 'e_0 = M/N', { color: K.orange, size: 0.75 });
    // --- tiết diện (mặt cắt nhìn từ bên) và biểu đồ ứng suất bên phải
    var x0 = -1.5, x1 = 4.5, xc = 1.5, hu = x1 - x0, yS0 = 1.0, yS1 = 1.7, yb = -0.7, k = 1.05;
    var e = S.value(0); // độ lệch tâm (đơn vị: phần của h)
    var secR = S.polygon([[x0, yS0], [x1, yS0], [x1, yS1], [x0, yS1]], { color: K.white, fill: K.blue, fillOpacity: 0.2, width: 2 });
    var lh = S.tex([xc, yS1 + 0.35], 'h', { color: K.white, size: 0.8 });
    var kern1 = S.segment([xc - hu / 6, yS0 - 0.15], [xc - hu / 6, yS1 + 0.15], { color: K.teal, width: 2, dash: 4 });
    var kern2 = S.segment([xc + hu / 6, yS0 - 0.15], [xc + hu / 6, yS1 + 0.15], { color: K.teal, width: 2, dash: 4 });
    var lKern = S.tex([xc, yS0 - 0.4], '\\text{lõi: } \\pm h/6', { color: K.teal, size: 0.65 });
    var Ns = S.arrow(function () { return [xc + e.s.v * hu, yS1 + 2.1]; }, function () { return [xc + e.s.v * hu, yS1 + 0.05]; }, { color: K.red, width: 3.5 });
    var lNs = S.tex(function () { return [xc + e.s.v * hu + 0.4, yS1 + 1.7]; }, 'N', { color: K.red, size: 0.8 });
    var baseL = S.segment([x0 - 0.3, yb], [x1 + 0.3, yb], { color: K.grey, width: 1.5 });
    function sig(x) { return 1 + 12 * e.s.v * (x - xc) / hu; } // σ/(N/A) = 1 + 6e/h · (2(x − xc)/h)
    var dia = S.polygon(function () { return [[x0, yb], [x0, yb - k * sig(x0)], [x1, yb - k * sig(x1)], [x1, yb]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var tens = S.polygon(function () {
      var sL = sig(x0); if (sL >= 0) return [[x0, yb], [x0, yb], [x0, yb]];
      var xz = xc - hu / (12 * e.s.v); return [[x0, yb], [x0, yb - k * sL], [xz, yb]];
    }, { color: K.red, fill: K.red, fillOpacity: 0.55, width: 2.5 });
    var lSig = S.tex([x1 + 1.6, yb - 1.1], '\\sigma = \\dfrac{N}{A} \\pm \\dfrac{M}{W}', { color: K.white, size: 0.75 });
    var lCase = S.tex([xc, -4.0], 'e_0 = 0', { color: K.yellow, size: 0.8 });
    var lNote = S.tex([xc, -4.0], '\\text{TCVN: lệch tâm lớn / bé theo } x \\text{ so với } \\xi_R h_0', { color: K.white, size: 0.7 });

    S.step('Một cột chịu lực dọc $N$ và mômen $M$ tại đầu cột. Đây là cặp nội lực mà phần mềm phân tích khung trả về cho mỗi tiết diện.',
      [S.create([col, base]), S.create(axis, { delay: 0.3 }), S.create(N1, { delay: 0.6 }), S.write(lN1, { delay: 0.9 }), S.create(Marc, { delay: 1.1 }), S.write(lM, { delay: 1.4 })], { wait: 0.4 });
    S.step('Cặp $(N, M)$ tương đương với riêng lực $N$ đặt lệch khỏi trục cột một đoạn $e_0 = M/N$. Mômen càng lớn so với lực dọc thì lực càng lệch xa.',
      [S.fadeOut([Marc, lM, N1, lN1]), S.fadeIn(N2, { delay: 0.4 }), S.fadeIn(dimE, { delay: 0.8 }), S.write(lE, { delay: 1.0 })], { wait: 0.4 });
    S.step('Nhìn mặt cắt ngang có chiều cao $h$. Khi lực đặt đúng trọng tâm, ứng suất nén phân bố đều trên toàn tiết diện và bằng $N/A$.',
      [S.create(secR), S.write(lh, { delay: 0.3 }), S.create(Ns, { delay: 0.5 }), S.write(lNs, { delay: 0.7 }), S.create(baseL, { delay: 0.8 }), S.create(dia, { delay: 1.0 }), S.write([lSig, lCase], { delay: 1.4 })], { wait: 0.4 });
    S.step('Dời lực ra một đoạn $h/12$. Mômen làm mép phải nén thêm, mép trái giảm nén. Biểu đồ thành hình thang, toàn tiết diện vẫn chịu nén.',
      [S.set(e, { v: 1 / 12 }, { dur: 1.6 }), S.retex(lCase, 'e_0 = h/12', { delay: 0.6 })], { wait: 0.4 });
    S.step('Khi $e_0 = h/6$, ứng suất ở mép trái vừa bằng không. Vùng giữa hai vạch $\\pm h/6$ gọi là lõi tiết diện.',
      [S.create([kern1, kern2]), S.write(lKern, { delay: 0.3 }), S.set(e, { v: 1 / 6 }, { dur: 1.6, delay: 0.5 }), S.retex(lCase, 'e_0 = h/6', { delay: 1.0 })], { wait: 0.4 });
    S.step('Lực ra ngoài lõi, chẳng hạn $e_0 = h/4$: mép trái chuyển sang chịu kéo, tô màu đỏ. Bê tông chịu kéo kém nên sẽ nứt, cốt thép phía đó phải nhận lực kéo.',
      [S.set(e, { v: 1 / 4 }, { dur: 1.6 }), S.retex(lCase, 'e_0 = h/4', { delay: 0.6 }), S.create(tens, { delay: 1.2 })], { wait: 0.5 });
    S.step('Hình ảnh đàn hồi này chỉ đúng ở giai đoạn đầu. Khi tính khả năng chịu lực, TCVN phân biệt lệch tâm lớn và lệch tâm bé bằng chiều cao vùng nén $x$ so với $\\xi_R h_0$, nội dung của Chương 5.',
      [S.fadeOut(lCase), S.write(lNote, { delay: 0.5 })], { wait: 1.2 });
  }
});
