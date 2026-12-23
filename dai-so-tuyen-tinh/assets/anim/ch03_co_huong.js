/* Hoạt hình ch03 bài 5: a × b vuông góc với a, b; độ dài bằng diện tích hình bình hành. */
GeoAnim.register('ch03_co_huong', {
  bbox: [-6.4, 6, 11, -5.4], axes: false, grid: false,
  build: function (S, K) {
    var O2 = [0, 0];
    function pr(p) { return [p[1] - 0.55 * p[0], p[2] - 0.4 * p[0]]; }   // phép chiếu xiên: x hướng về phía người xem
    var A = 3, B = 3, th = S.value(70);
    var av = [A, 0, 0];
    var bv = function () { var r = th.s.v * Math.PI / 180; return [B * Math.cos(r), B * Math.sin(r), 0]; };
    var cz = function () { return A * B * Math.sin(th.s.v * Math.PI / 180); };
    var scale = 0.45;   // mũi tên tích có hướng vẽ co lại cho vừa khung
    var para = S.polygon(function () { var b = bv(); return [pr([0, 0, 0]), pr(av), pr([A + b[0], b[1], 0]), pr(b)]; }, { color: K.green, fill: K.green, fillOpacity: 0.25, width: 1.5 });
    var va = S.arrow(O2, pr(av), { color: K.blue, width: 5 }), vb = S.arrow(O2, function () { return pr(bv()); }, { color: K.orange, width: 5 });
    var la = S.tex([pr(av)[0] - 0.4, pr(av)[1] - 0.2], '\\vec a', { color: K.blue });
    var lb = S.tex(function () { var p = pr(bv()); return [p[0] + 0.45, p[1] + 0.25]; }, '\\vec b', { color: K.orange });
    var vc = S.arrow(O2, function () { return pr([0, 0, scale * cz()]); }, { color: K.purple, width: 5 });
    var lc = S.tex(function () { return [1.1, scale * cz() + 0.35]; }, '\\vec a\\times\\vec b', { color: K.purple });
    var f1 = S.tex([7.3, 4.6], '\\vec a\\times\\vec b \\perp \\vec a,\\quad \\vec a\\times\\vec b \\perp \\vec b', { size: 0.85 });
    var f2 = S.tex([7.3, 3.1], '\\|\\vec a\\times\\vec b\\| = \\|\\vec a\\|\\,\\|\\vec b\\|\\sin\\theta', { color: K.yellow, size: 0.95 });
    var read = S.tex([3, -4.7], function () { return '\\theta = ' + Math.round(th.s.v) + '^\\circ:\\quad \\text{diện tích} = 3\\cdot 3\\cdot|\\sin\\theta| = ' + S.fmt(Math.abs(cz()), 2); }, { color: K.green });

    S.step('Hai vectơ $\\vec a$, $\\vec b$ nằm trên mặt sàn.', [S.create([va, vb]), S.write([la, lb], { delay: 0.5 })]);
    S.step('Chúng dựng nên một <b>hình bình hành</b>.', [S.fadeIn(para), S.write(read, { delay: 0.6 })]);
    S.step('<b>Tích có hướng</b> $\\vec a\\times\\vec b$ là một vectơ đứng thẳng, vuông góc với cả hai (hình vẽ thu nhỏ độ dài).', [S.create(vc), S.write(lc, { delay: 0.6 }), S.write(f1, { delay: 1 })]);
    S.step('Độ dài của nó đúng bằng diện tích hình bình hành.', [S.write(f2), S.indicate(para, { delay: 1 })]);
    S.step('Góc $90^\\circ$: diện tích lớn nhất, mũi tên tím dài nhất.', [S.set(th, { v: 90 }, { dur: 1.4 })], { wait: 1 });
    S.step('Góc tiến về $0^\\circ$: hình bình hành xẹp, tích có hướng co về $\\vec 0$.', [S.set(th, { v: 0 }, { dur: 2.4 })], { wait: 1 });
    S.step('Góc âm ($\\vec b$ sang phía bên kia $\\vec a$): mũi tên quay <b>xuống dưới</b>. Thứ tự rất quan trọng.', [S.set(th, { v: -60 }, { dur: 2.2 })], { wait: 1.5 });
  }
});
