/* Hoạt hình ch07 bài 2: ba cảm biến cho ba phương trình, giải ra εx, εy, γxy. */
GeoAnim.register('ch07_b2', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, O = [-5, -1], ang = [0, 45, 90], mau = [K.orange, K.green, K.purple], ten = ['a', 'b', 'c'], so = [420, -60, -180];
    var tr = [S.arrow(O, [-1.6, -1], { color: K.grey, width: 2 }), S.arrow(O, [-5, 2.9], { color: K.grey, width: 2 })];
    var lx = S.tex([-1.3, -1], 'x', { color: K.grey }), ly = S.tex([-5, 3.3], 'y', { color: K.grey });
    var cam = ang.map(function (a, i) {
      var g = CH07.cam([O[0] + 1.9 * Math.cos(a * D), O[1] + 1.9 * Math.sin(a * D)], a, 1.5, 0.7);
      return { all: [S.polygon(g.de[0].slice(0, 4), { color: mau[i], fill: mau[i], fillOpacity: 0.15, width: 2 })].concat(g.luoi.map(function (l) { return S.path(l, { color: mau[i], width: 2.5 }); })),
        t: S.tex([O[0] + 3.3 * Math.cos(a * D), O[1] + 3.3 * Math.sin(a * D) + (a === 0 ? -0.55 : 0)], ten[i], { color: mau[i], size: 1.3 }),
        so: S.tex([3, 4 - i * 0.8], '\\varepsilon_' + ten[i] + ' = ' + so[i] + '\\,\\mu\\varepsilon', { color: mau[i], size: 1.15 }) };
    });
    var ct = S.tex([3, 1.3], '\\varepsilon_\\theta = \\varepsilon_x c^2 + \\varepsilon_y s^2 + \\gamma_{xy}\\,sc', { color: K.white, size: 1.1 });
    var p1 = S.tex([3, 0.2], '420 = \\varepsilon_x', { color: K.orange, size: 1.15 });
    var p3 = S.tex([3, -0.6], '-180 = \\varepsilon_y', { color: K.purple, size: 1.15 });
    var p2 = S.tex([3, -1.5], '-60 = \\tfrac12\\varepsilon_x + \\tfrac12\\varepsilon_y + \\tfrac12\\gamma_{xy}', { color: K.green, size: 1.1 });
    var kq = S.tex([3, -2.8], '\\gamma_{xy} = 2\\varepsilon_b - \\varepsilon_a - \\varepsilon_c = -360\\,\\mu\\varepsilon', { color: K.yellow, size: 1.2 });
    S.step('Trên một điểm mặt vật, ta chưa biết ba đại lượng: $\\varepsilon_x$, $\\varepsilon_y$, $\\gamma_{xy}$.', [S.create(tr), S.write([lx, ly])]);
    S.step('Một cảm biến chỉ cho <b>một</b> số. Nên phải dán <b>ba</b> cảm biến theo ba phương.', [S.create(cam[0].all), S.create(cam[1].all, { delay: 0.5 }), S.create(cam[2].all, { delay: 1 }), S.write(cam.map(function (c) { return c.t; }), { delay: 1.5 })]);
    S.step('Máy đo trả về ba số đọc.', [S.lag(cam.map(function (c) { return S.write(c.so); }), 0.5)]);
    S.step('Mỗi số đọc thỏa công thức biến đổi biến dạng, với $c=\\cos\\theta$, $s=\\sin\\theta$.', [S.write(ct)]);
    S.step('Cảm biến $a$ ($0^\\circ$) cho ngay $\\varepsilon_x$.', [S.write(p1), S.indicate(cam[0].all)]);
    S.step('Cảm biến $c$ ($90^\\circ$) cho ngay $\\varepsilon_y$.', [S.write(p3), S.indicate(cam[2].all)]);
    S.step('Cảm biến $b$ ($45^\\circ$) là chỗ duy nhất chứa góc trượt.', [S.write(p2), S.indicate(cam[1].all)]);
    S.step('Thế $\\varepsilon_x$, $\\varepsilon_y$ vào và giải ra $\\gamma_{xy}$. Xong!', [S.write(kq)], { wait: 1.5 });
  }
});
