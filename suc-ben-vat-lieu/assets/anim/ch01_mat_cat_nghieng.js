/* Hoạt hình ch01 bài 4: mặt cắt nghiêng — phân P thành F = P cosθ và V = P sinθ, diện tích A0/cosθ */
GeoAnim.register('ch01_mat_cat_nghieng', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var D = Math.PI / 180, h = 1.3, cx = -1.5, L = 3;
    var th = S.value(30);
    function T() { return th.s.v * D; }
    var whole = S.polygon([[-7, -h], [4, -h], [4, h], [-7, h]], { color: K.blue, fill: K.blue, fillOpacity: 0.22, width: 2.5 });
    var PL = S.arrow([-7, 0], [-8.4, 0], { color: K.red, width: 4 }), PR = S.arrow([4, 0], [5.4, 0], { color: K.red, width: 4 });
    var part = S.polygon(function () { var k = h * Math.tan(T()); return [[-7, -h], [cx + k, -h], [cx - k, h], [-7, h]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.22, width: 2.5 });
    var cut = S.segment(function () { var k = h * Math.tan(T()); return [cx + k, -h]; }, function () { var k = h * Math.tan(T()); return [cx - k, h]; }, { color: K.yellow, width: 3 });
    var nrm = S.segment([cx, 0], function () { return [cx + 1.6 * Math.cos(T()), 1.6 * Math.sin(T())]; }, { color: K.grey, width: 2, dash: 6 });
    var axis = S.segment([cx, 0], [cx + 2.2, 0], { color: K.grey, width: 2, dash: 6 });
    var ang = S.arc([cx, 0], 1.1, 0, function () { return th.s.v; }, { color: K.yellow, width: 2.5 });
    var lth = S.tex(function () { return [cx + 1.5 * Math.cos(T() / 2), 1.5 * Math.sin(T() / 2) + 0.05]; }, '\\theta', { color: K.yellow, size: 0.9 });
    var R = S.arrow([cx, 0], [cx + L, 0], { color: K.red, width: 4 });
    var lR = S.tex([cx + L + 0.4, 0.35], 'P', { color: K.red });
    var F = S.arrow([cx, 0], function () { return [cx + L * Math.cos(T()) * Math.cos(T()), L * Math.cos(T()) * Math.sin(T())]; }, { color: K.green, width: 4 });
    var V = S.arrow([cx, 0], function () { return [cx + L * Math.sin(T()) * Math.sin(T()), -L * Math.sin(T()) * Math.cos(T())]; }, { color: K.orange, width: 4 });
    var lF = S.tex(function () { return [cx + L * Math.cos(T()) * Math.cos(T()) + 0.2, L * Math.cos(T()) * Math.sin(T()) + 0.45]; }, 'F = P\\cos\\theta', { color: K.green, size: 0.8 });
    var lV = S.tex(function () { return [cx + L * Math.sin(T()) * Math.sin(T()) + 1.1, -L * Math.sin(T()) * Math.cos(T()) - 0.3]; }, 'V = P\\sin\\theta', { color: K.orange, size: 0.8 });
    var aT = S.tex([4.8, 3.2], 'A_\\theta = \\dfrac{A_0}{\\cos\\theta}', { color: K.white, size: 0.95 });
    var fs = S.tex([4.8, -2.4], '\\sigma_\\theta = \\dfrac{P}{A_0}\\cos^2\\theta', { color: K.green, size: 0.95 });
    var ft = S.tex([4.8, -3.7], '\\tau_\\theta = \\dfrac{P}{A_0}\\sin\\theta\\cos\\theta', { color: K.orange, size: 0.95 });
    var tv = S.tex([-4.2, 3.2], function () { return '\\theta = ' + Math.round(th.s.v) + '^\\circ'; }, { color: K.yellow, size: 0.95 });

    S.step('Thanh chịu kéo bởi lực $P$, diện tích mặt cắt ngang $A_0$.',
      [S.create(whole), S.create([PL, PR], { delay: 0.6 })], { wait: 0.3 });
    S.step('Cắt thanh bằng một mặt <b>nghiêng</b>. Pháp tuyến của mặt cắt hợp với trục thanh góc $\\theta$. Giữ phần bên trái.',
      [S.fadeOut([whole, PR], { dur: 0.6 }), S.show(part), S.create(cut, { delay: 0.3 }), S.create([axis, nrm], { delay: 0.8 }), S.create(ang, { delay: 1.2 }), S.write([lth, tv], { delay: 1.4 })]);
    S.step('Để phần trái cân bằng, nội lực trên mặt cắt có hợp lực bằng $P$, nằm ngang.',
      [S.create(R), S.write(lR, { delay: 0.6 })]);
    S.step('Phân $P$ thành thành phần vuông góc mặt cắt $F = P\\cos\\theta$ và thành phần nằm trong mặt cắt $V = P\\sin\\theta$.',
      [S.create(F), S.write(lF, { delay: 0.6 }), S.create(V, { delay: 1 }), S.write(lV, { delay: 1.6 })]);
    S.step('Mặt nghiêng có diện tích lớn hơn: $A_\\theta = A_0/\\cos\\theta$. Chia lực cho diện tích được ứng suất pháp và ứng suất tiếp.',
      [S.write(aT), S.write(fs, { delay: 1.2 }), S.write(ft, { delay: 2.2 })], { wait: 0.5 });
    S.step('Xoay mặt cắt về $45°$: hai thành phần $F$ và $V$ bằng nhau, ứng suất tiếp đạt lớn nhất $\\tau_{max} = P/(2A_0)$.',
      [S.set(th, { v: 45 }, { dur: 2 })], { wait: 0.8 });
    S.step('Về $0°$: chỉ còn ứng suất pháp, lớn nhất bằng $P/A_0$. Góc càng lớn, cả hai càng nhỏ dần về $0$.',
      [S.set(th, { v: 0 }, { dur: 2 }), S.set(th, { v: 70 }, { dur: 2.5, delay: 2.4 })], { wait: 0.8 });
  }
});
