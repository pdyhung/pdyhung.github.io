/* Chương 2 bài 1: từ lực trên một miếng nhỏ ΔA tới khối phân tố và τxy = τyx. */
GeoAnim.register('ch02_tai_mot_diem', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var than = [[-7, -0.6], [-6.4, 1.8], [-4.4, 3], [-2.2, 2.4], [-1.2, 0.4], [-2.2, -2], [-4.6, -2.8], [-6.4, -2.2], [-7, -0.6]];
    var vat = S.polygon(than, { color: K.white, fill: K.grey, fillOpacity: 0.18 });
    var F1 = S.arrow([-7.9, 1.9], [-6.5, 1.2], { color: K.blue, width: 5 }), F2 = S.arrow([-1.4, -1.3], [-0.2, -2.2], { color: K.blue, width: 5 }), F3 = S.arrow([-4.4, 4.4], [-4.4, 3.05], { color: K.blue, width: 5 });
    var cat = S.segment([-4, 3.6], [-4, -3.4], { color: K.red, width: 3, dash: 8 });
    var h = S.value(1.3), M = [-4, 0];
    var mieng = S.polygon(function () { var a = h.s.v; return [[-4 - 0.16, -a], [-4 + 0.16, -a], [-4 + 0.16, a], [-4 - 0.16, a]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.6 });
    var dF = S.arrow(M, function () { var a = h.s.v / 1.3; return [-4 + 2.6 * (0.35 + 0.65 * a), 1.5 * (0.35 + 0.65 * a)]; }, { color: K.green, width: 6 });
    var tF = S.tex(function () { var a = h.s.v / 1.3; return [-4 + 2.6 * (0.35 + 0.65 * a) + 0.55, 1.5 * (0.35 + 0.65 * a) + 0.2]; }, '\\Delta F', { color: K.green });
    var tA = S.tex([-4.85, -0.9], '\\Delta A', { color: K.yellow });
    var Fn = S.arrow(M, [-1.4, 0], { color: K.blue, width: 4 }), Ft = S.arrow(M, [-4, 1.5], { color: K.orange, width: 4 });
    var tn = S.tex([-1.5, -0.5], '\\Delta F_n', { color: K.blue }), tt = S.tex([-4.75, 1.45], '\\Delta F_t', { color: K.orange });
    var c1 = S.tex([3.5, 2.6], '\\sigma = \\lim_{\\Delta A \\to 0} \\frac{\\Delta F_n}{\\Delta A}', { color: K.blue, size: 1.15 });
    var c2 = S.tex([3.5, 0.6], '\\tau = \\lim_{\\Delta A \\to 0} \\frac{\\Delta F_t}{\\Delta A}', { color: K.orange, size: 1.15 });
    S.step('Một vật bị nhiều lực tác dụng. Nội lực bên trong phân bố <b>không đều</b>.', [S.create(vat), S.create([F1, F2, F3], { delay: 0.8 })]);
    S.step('Cắt qua điểm $M$. Trên miếng nhỏ $\\Delta A$ quanh $M$ có lực $\\Delta F$.', [S.create(cat), S.create(mieng, { delay: 0.6 }), S.create(dF, { delay: 1 }), S.write([tF, tA], { delay: 1.4 })]);
    S.step('Tách $\\Delta F$ thành thành phần <b>vuông góc</b> với mặt cắt và thành phần <b>nằm trong</b> mặt cắt.', [S.create([Fn, Ft]), S.write([tn, tt], { delay: 0.7 })]);
    S.step('Thu nhỏ $\\Delta A$ về điểm $M$: tỉ số lực trên diện tích tiến tới giá trị <b>tại điểm</b>.', [S.fadeOut([Fn, Ft, tn, tt, tA]), S.set(h, { v: 0.15 }, { dur: 2.5, delay: 0.5 }), S.write(c1, { delay: 1.8 }), S.write(c2, { delay: 2.4 })]);
    var all = [vat, F1, F2, F3, cat, mieng, dF, tF, c1, c2];
    var s = { x: 60, y: 40, xy: 0 }, c = [-3.6, 0], a = 1.5;
    var G = VL.shape.phanTo(c, a, 0, s, { L: 1.2 });
    var box = CO.anim(S, G.box, { color: K.white, fill: K.grey, fillOpacity: 0.2 }), sig = CO.anim(S, G.sig, { color: K.blue, width: 4 });
    var tx = S.tex([-0.25, 0], '\\sigma_x', { color: K.blue }), ty = S.tex([-3.6, 3.25], '\\sigma_y', { color: K.blue });
    S.step('Quanh $M$ ta tưởng tượng một <b>khối phân tố</b> vuông rất bé. Mỗi mặt có ứng suất pháp.', [S.fadeOut(all), S.create(box, { delay: 0.8 }), S.create(sig, { delay: 1.4 }), S.write([tx, ty], { delay: 2 })]);
    var k = 1.1, w = 1.68;
    var mui = function (p, q) { return S.arrow(p, q, { color: K.orange, width: 5 }); };
    var R1 = mui([c[0] + w, -k], [c[0] + w, k]), L1 = mui([c[0] - w, k], [c[0] - w, -k]);
    var T1 = mui([c[0] - k, w], [c[0] + k, w]), B1 = mui([c[0] + k, -w], [c[0] - k, -w]);
    var u1 = S.tex([c[0] + 2.3, 1.1], '\\tau_{xy}', { color: K.orange }), u2 = S.tex([c[0] + 1.1, 2.15], '\\tau_{yx}', { color: K.orange });
    var m1 = S.tex([3.6, 2.6], '\\text{cặp } \\tau_{xy}:\\ (\\tau_{xy}\\,dy\\,dz)\\cdot dx \\ \\circlearrowleft', { color: K.orange });
    var m2 = S.tex([3.6, 1.2], '\\text{cặp } \\tau_{yx}:\\ (\\tau_{yx}\\,dx\\,dz)\\cdot dy \\ \\circlearrowright', { color: K.orange });
    var m3 = S.tex([3.6, -0.4], '\\sum M_z = 0 \\;\\Rightarrow\\; \\tau_{xy} = \\tau_{yx}', { color: K.yellow, size: 1.15 });
    S.step('Hai mặt $\\pm x$ còn có ứng suất tiếp $\\tau_{xy}$. Riêng cặp lực này làm khối <b>quay ngược</b> chiều kim đồng hồ.', [S.create([R1, L1]), S.write(u1, { delay: 0.6 }), S.write(m1, { delay: 1 })]);
    S.step('Muốn đứng yên, hai mặt $\\pm y$ phải có $\\tau_{yx}$ gây ngẫu lực <b>ngược lại</b>.', [S.create([T1, B1]), S.write(u2, { delay: 0.6 }), S.write(m2, { delay: 1 })]);
    S.step('Cân bằng mômen cho $\\tau_{xy} = \\tau_{yx}$.', [S.write(m3), S.indicate([R1, T1], { delay: 1.2 })]);
    var mt = S.tex([3.6, -2.8], '\\begin{bmatrix} \\sigma_x & \\tau_{xy} & \\tau_{xz} \\\\ \\tau_{xy} & \\sigma_y & \\tau_{yz} \\\\ \\tau_{xz} & \\tau_{yz} & \\sigma_z \\end{bmatrix}', { color: K.white, size: 1.15 });
    S.step('Làm tương tự với ba trục: 9 thành phần nhưng chỉ <b>6 đại lượng độc lập</b>.', [S.write(mt)], { wait: 1.5 });
  }
});
