/* Hoạt hình ch03 bài 3: định lý cosin + khai triển ‖a − b‖² ⇒ a·b = ‖a‖‖b‖cos θ. */
GeoAnim.register('ch03_goc', {
  bbox: [-4.2, 6, 13.4, -3], axes: false, grid: false,
  build: function (S, K) {
    var O = [0, 0], a = [5, 0], th = S.value(60), R = 4;
    var b = function () { var r = th.s.v * Math.PI / 180; return [R * Math.cos(r), R * Math.sin(r)]; };
    var va = S.arrow(O, a, { color: K.blue, width: 5 }), vb = S.arrow(O, b, { color: K.orange, width: 5 });
    var vd = S.arrow(b, a, { color: K.green, width: 5 });
    var la = S.tex([3, -0.55], '\\vec a', { color: K.blue });
    var lb = S.tex(function () { var p = b(); var t = th.s.v * Math.PI / 180; return [p[0] / 2 - 0.55 * Math.sin(t), p[1] / 2 + 0.55 * Math.cos(t)]; }, '\\vec b', { color: K.orange });
    var ld = S.tex(function () { var p = b(); return [(p[0] + 5) / 2 + 0.75, p[1] / 2 + 0.35]; }, '\\vec a - \\vec b', { color: K.green, size: 0.9 });
    var ang = S.angle(a, O, b, { r: 0.8, color: K.purple, label: '\\theta' });
    var f1 = S.tex([9.6, 5], '\\|\\vec a - \\vec b\\|^2 = \\|\\vec a\\|^2 + \\|\\vec b\\|^2 - 2\\|\\vec a\\|\\|\\vec b\\|\\cos\\theta', { size: 0.78 });
    var f2 = S.tex([9.6, 3.6], '\\|\\vec a - \\vec b\\|^2 = \\|\\vec a\\|^2 + \\|\\vec b\\|^2 - 2\\,\\vec a\\cdot\\vec b', { size: 0.78 });
    var f3 = S.tex([9.6, 2], '\\vec a\\cdot\\vec b = \\|\\vec a\\|\\,\\|\\vec b\\|\\cos\\theta', { color: K.yellow, size: 1.1 });
    var read = S.tex([4, -1.9], function () { return '\\theta = ' + Math.round(th.s.v) + '^\\circ:\\quad \\vec a\\cdot\\vec b = 5\\cdot 4\\cdot\\cos\\theta = ' + S.fmt(20 * Math.cos(th.s.v * Math.PI / 180), 1); }, { color: K.teal });

    S.step('Hai vectơ chung gốc, góc giữa chúng là $\\theta$.', [S.create([va, vb]), S.write([la, lb], { delay: 0.5 }), S.create(ang, { delay: 1 })]);
    S.step('Cạnh còn lại của tam giác chính là $\\vec a - \\vec b$.', [S.create(vd), S.write(ld, { delay: 0.5 })]);
    S.step('Định lý cosin tính cạnh ấy từ hai cạnh kia và góc $\\theta$.', [S.write(f1), S.indicate(vd, { delay: 1 })]);
    S.step('Mặt khác, khai triển $(\\vec a - \\vec b)\\cdot(\\vec a - \\vec b)$ bằng tích vô hướng.', [S.write(f2)]);
    S.step('So hai dòng: các số hạng bình phương triệt tiêu nhau.', [S.write(f3), S.indicate(f3, { delay: 1 })]);
    S.step('Mở rộng góc đến $90^\\circ$: tích vô hướng bằng $0$, hai vectơ <b>vuông góc</b>.', [S.write(read), S.set(th, { v: 90 }, { delay: 1, dur: 1.6 })], { wait: 1 });
    S.step('Góc tù thì $\\cos\\theta \\lt 0$: tích vô hướng âm.', [S.set(th, { v: 140 }, { dur: 2 })], { wait: 1.2 });
  }
});
