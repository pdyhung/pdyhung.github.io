/* Hoạt hình ch06 bài 6: biến dạng theo phương θ của đường chéo tấm. */
GeoAnim.register('ch06_b6', {
  bbox: [-7.2, 4.4, 7.2, -4.4],
  build: function (S, K) {
    var D = Math.PI / 180, e = { x: 500, y: -200, g: 600 }, k = 0.0004;
    var t = S.value(0), th = S.value(36.87), O = [-5.8, -2], w = 4, h = 3;
    var bd = function (x, y) { var s = k * t.s.v; return [O[0] + x * (1 + s * e.x) + s * e.g / 2 * y, O[1] + y * (1 + s * e.y) + s * e.g / 2 * x]; };
    var goc = S.polygon([O, [O[0] + w, O[1]], [O[0] + w, O[1] + h], [O[0], O[1] + h]], { color: K.grey, dash: 8 });
    var tam = S.polygon(function () { return [bd(0, 0), bd(w, 0), bd(w, h), bd(0, h)]; }, { color: K.white, fill: K.grey, fillOpacity: 0.14, width: 4 });
    var cheo = S.segment(function () { return bd(0, 0); }, function () { return bd(w, h); }, { color: K.green, width: 6 });
    var cheo0 = S.segment(O, [O[0] + w, O[1] + h], { color: K.green, width: 2, dash: 8 });
    var tx = [S.tex([-3.8, -2.6], '400\\ \\text{mm}', { color: K.white, size: 0.9 }), S.tex([-6.55, -0.5], '300', { color: K.white, size: 0.9 }), S.tex([-4.3, 0], '500', { color: K.green, size: 1 })];
    var r = VL.rotE(e, Math.atan2(3, 4) / D);
    var f1 = S.tex([3.2, 3.2], '\\varepsilon(\\theta) = \\varepsilon_x c^2 + \\varepsilon_y s^2 + \\gamma_{xy} sc', { color: K.yellow, size: 1.05 });
    var f2 = S.tex([3.2, 2], '\\theta = 36{,}87^\\circ:\\ \\varepsilon = ' + Math.round(r.x) + '\\times10^{-6}', { color: K.green, size: 1.05 });
    var f3 = S.tex([3.2, 0.8], '\\Delta L = \\varepsilon L = ' + String((r.x * 5e-4).toFixed(3)).replace('.', '{,}') + '\\ \\text{mm}', { color: K.green, size: 1.1 });
    S.step('Tấm $400 \\times 300$ mm. Đường chéo dài 500 mm, nghiêng $36{,}87^\\circ$.', [S.create(goc), S.create(tam), S.create(cheo, { delay: 0.6 }), S.fadeIn(tx, { delay: 0.8 })]);
    S.step('Cho tấm biến dạng (phóng đại). Đường chéo đổi cả chiều dài lẫn hướng.', [S.create(cheo0), S.set(t, { v: 1 }, { dur: 2.5, delay: 0.4 })]);
    S.step('Không cần đo trên hình méo: chỉ việc tính biến dạng <b>theo phương của đường chéo ban đầu</b>.', [S.write(f1)]);
    S.step('Thay góc của đường chéo vào công thức.', [S.write(f2)]);
    S.step('Nhân với chiều dài ban đầu được độ giãn.', [S.write(f3), S.indicate(cheo, { delay: 0.8 })]);
    var P = [3.2, -2.1], sc = 0.0022;
    var truc = [S.segment([P[0] - 2.2, P[1]], [P[0] + 2.2, P[1]], { color: K.grey, width: 2 }), S.segment([P[0], P[1] - 1.8], [P[0], P[1] + 1.8], { color: K.grey, width: 2 })];
    var cuc = function (a) { var v = Math.abs(VL.rotE(e, a).x) * sc * 1.1; return [P[0] + v * Math.cos(a * D), P[1] + v * Math.sin(a * D)]; };
    var doan = function (dau) { var l = []; for (var a = 0; a <= 360; a += 3) { var v = VL.rotE(e, a).x; l.push(v * dau >= 0 ? cuc(a) : P); } return l; };
    var cg = S.path(doan(1), { color: K.blue, width: 4 }), cn = S.path(doan(-1), { color: K.red, width: 4 });
    var diem = S.point(function () { return cuc(th.s.v); }, { color: K.yellow, r: 8 });
    var tia = S.segment(P, function () { return cuc(th.s.v); }, { color: K.yellow, width: 3 });
    var so = S.tex([3.2, -4.1], function () { return '\\theta = ' + S.fmt(th.s.v % 360, 0) + '^\\circ:\\ \\varepsilon = ' + S.fmt(VL.rotE(e, th.s.v).x, 0) + '\\times10^{-6}'; }, { color: K.yellow, size: 0.95 });
    S.step('Vẽ $|\\varepsilon|$ theo mọi phương: <span style="color:#58c4dd">xanh</span> là giãn, đỏ là co.', [S.fadeOut([f1, f2, f3]), S.create(truc), S.create([cg, cn], { delay: 0.5, dur: 1.8 }), S.create([tia, diem], { delay: 1.5 }), S.write(so, { delay: 1.5 })]);
    S.step('Quay phương đo một vòng: chỗ xa tâm nhất là phương chính.', [S.set(th, { v: 360 + VL.chinhE(e).t1 }, { dur: 5 })], { wait: 1.5 });
  }
});
