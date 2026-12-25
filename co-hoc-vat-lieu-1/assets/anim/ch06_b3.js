/* Hoạt hình ch06 bài 3: biến dạng phẳng, lát cắt của đập và phân tố méo. */
GeoAnim.register('ch06_b3', {
  bbox: [-7.2, 4.4, 7.2, -4.4],
  build: function (S, K) {
    var dap = S.polygon([[-5.5, -2.8], [0.2, -2.8], [-3.7, 2.8], [-4.5, 2.8]], { color: K.white, fill: K.grey, fillOpacity: 0.25 });
    var nuoc = S.polygon([[-6.8, -2.8], [-5.5, -2.8], [-4.5, 2.3], [-6.8, 2.3]], { color: K.blue, fill: K.blue, fillOpacity: 0.3 });
    var ap = [-2.2, -1, 0.2, 1.4].map(function (y) { var x = -5.5 + (y + 2.8) / 5.6; var l = 0.25 * (2.4 - y); return S.arrow([x - l - 0.05, y], [x, y], { color: K.blue, width: 4 }); });
    var o = S.square = S.polygon([[-3.6, -1.6], [-3, -1.6], [-3, -1], [-3.6, -1]], { color: K.yellow, width: 4 });
    var t1 = S.tex([3, 2.6], '\\text{Đập dài: lát cắt không giãn theo } z', { color: K.white, size: 0.95 });
    var t2 = S.tex([3, 1.5], '\\varepsilon_z = 0,\\ \\gamma_{xz} = \\gamma_{yz} = 0', { color: K.yellow, size: 1.15 });
    S.step('Một đập bê tông rất dài theo phương vuông góc với màn hình, nước ép từ bên trái.', [S.create(nuoc), S.create(dap, { delay: 0.3 }), S.create(ap, { delay: 0.8 })]);
    S.step('Mỗi lát bị các lát bên cạnh giữ, không giãn hay trượt ra khỏi mặt phẳng của nó.', [S.write(t1), S.write(t2, { delay: 0.8 })]);
    S.step('Ta chỉ cần xét biến dạng trong mặt phẳng $xy$ của một phân tố nhỏ.', [S.create(o), S.indicate(o, { delay: 1 })]);
    var ex = S.value(0), ey = S.value(0), g = S.value(0), a = 1.6, C = [-1.2, -0.3];
    var P = function (u, v) { var X = u * a, Y = v * a; return [C[0] + X + ex.s.v * X + g.s.v / 2 * Y, C[1] + Y + g.s.v / 2 * X + ey.s.v * Y]; };
    var goc = S.polygon([[C[0] - a, C[1] - a], [C[0] + a, C[1] - a], [C[0] + a, C[1] + a], [C[0] - a, C[1] + a]], { color: K.grey, dash: 8 });
    var moi = S.polygon(function () { return [P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 4 });
    var s1 = S.tex([4.3, 1.6], function () { return '\\varepsilon_x = ' + S.fmt(ex.s.v, 2); }, { color: K.blue, size: 1.2 });
    var s2 = S.tex([4.3, 0.4], function () { return '\\varepsilon_y = ' + S.fmt(ey.s.v, 2); }, { color: K.green, size: 1.2 });
    var s3 = S.tex([4.3, -0.8], function () { return '\\gamma_{xy} = ' + S.fmt(g.s.v, 2); }, { color: K.orange, size: 1.2 });
    var luu = S.tex([0, -3.6], '\\text{(vẽ phóng đại rất nhiều lần)}', { color: K.grey, size: 0.8 });
    S.step('Phóng to phân tố. Nét đứt là hình ban đầu.', [S.fadeOut([dap, nuoc, o, t1, t2].concat(ap)), S.create(goc, { delay: 0.7 }), S.create(moi, { delay: 1.2 }), S.write(luu, { delay: 1.2 })]);
    S.step('$\\varepsilon_x > 0$: cạnh ngang dài ra một phần $\\varepsilon_x$ của nó.', [S.write(s1), S.set(ex, { v: 0.25 }, { dur: 2, delay: 0.5 })]);
    S.step('$\\varepsilon_y < 0$: cạnh đứng ngắn lại.', [S.write(s2), S.set(ey, { v: -0.18 }, { dur: 2, delay: 0.5 })]);
    S.step('$\\gamma_{xy} > 0$: góc vuông ở góc dưới trái <b>nhọn lại</b> một góc $\\gamma_{xy}$.', [S.write(s3), S.set(g, { v: 0.32 }, { dur: 2.2, delay: 0.5 })]);
    var ket = S.tex([0.3, 3.5], '\\text{ba số } \\varepsilon_x,\\ \\varepsilon_y,\\ \\gamma_{xy} \\text{ mô tả trọn biến dạng}', { color: K.yellow, size: 1.05 });
    S.step('Ba số $\\varepsilon_x$, $\\varepsilon_y$, $\\gamma_{xy}$ mô tả trọn biến dạng phẳng tại một điểm.', [S.write(ket), S.indicate(moi, { delay: 1 })], { wait: 1.5 });
  }
});
