// Hoạt hình ch01 bài 5: phân tố trên vỏ bình, vòng tròn Mohr, vòng qua σ3 = 0, bình cầu co về một điểm.
GeoAnim.register('ch01_b5', {
  bbox: [-7.6, 4.7, 7.6, -4.7],
  build: function (S, K) {
    var c = [-4.3, 1.4], a = 0.62, th = S.value(0), sy = S.value(80), sx = 40, k = 0.066, x0 = 0.9, cy = 0.2;
    var St = function () { return { x: sx, y: sy.s.v, xy: 0 }; }, X = function (v) { return x0 + k * v; }, G = function () { return VL.shape.phanTo(c, a, th.s.v, St(), { k: 1.1 / 80 }); };
    var vo = S.polygon(XO.shape.capsule(c, 2.5, 1.75)[0], { color: K.white, width: 3, fill: K.purple, fillOpacity: 0.1 });
    var hop = S.polygon(function () { return G().box[0].slice(0, 4); }, { color: K.white, width: 3, fill: K.yellow, fillOpacity: 0.35 });
    var mui = function (u, v, dai, col) { return S.arrow(function () { return G().P(u * (a + 0.08), v * (a + 0.08)); }, function () { var l = a + 0.08 + dai(); return G().P(u * l, v * l); }, { color: col, width: 5 }); };
    var lx = function () { return G().r.x * 1.0 / 80 + 0.05; }, ly = function () { return G().r.y * 1.0 / 80 + 0.05; };
    var mx = [mui(1, 0, lx, K.blue), mui(-1, 0, lx, K.blue)], my = [mui(0, 1, ly, K.green), mui(0, -1, ly, K.green)];
    var tau = S.arrow(function () { return G().P(a + 0.14, -0.9 * a * G().r.xy / 20); }, function () { return G().P(a + 0.14, 0.9 * a * G().r.xy / 20); }, { color: K.orange, width: 6, visible: function () { return Math.abs(G().r.xy) > 0.5; } });
    var chu = S.tex([-4.3, -1.9], function () { var r = G().r; return '\\theta = ' + S.fmt(th.s.v, 0) + '^\\circ:\\ \\ \\sigma = ' + S.fmt(r.x, 0) + ',\\ \\tau = ' + S.fmt(Math.abs(r.xy) < 0.05 ? 0 : r.xy, 1); }, { color: K.yellow, size: 1.05 });
    var t1 = S.arrow([0.3, cy], [7.2, cy], { color: K.grey, width: 2 }), t2 = S.arrow([x0, cy + 3.2], [x0, cy - 3.4], { color: K.grey, width: 2 }), n1 = S.tex([7.25, cy - 0.45], '\\sigma', { color: K.grey }), n2 = S.tex([x0 - 0.4, cy - 3.2], '\\tau', { color: K.grey });
    var Pd = S.point([X(40), cy], { color: K.blue, r: 7 }), Pv = S.point(function () { return [X(sy.s.v), cy]; }, { color: K.green, r: 7 }), ld = S.tex([X(40) - 0.45, cy + 0.45], '\\sigma_d', { color: K.blue }), lv = S.tex(function () { return [X(sy.s.v) + 0.45, cy + 0.45]; }, '\\sigma_v', { color: K.green });
    var tam = function () { return [X((sx + sy.s.v) / 2), cy]; }, R = function () { return Math.max(0.001, k * (sy.s.v - sx) / 2); };
    var vt = S.circle(tam, R, { color: K.blue, width: 4, fill: K.blue, fillOpacity: 0.12 });
    var N = function () { var r = G().r; return [X(r.x), cy - k * r.xy]; }, bk = S.segment(tam, N, { color: K.red, width: 4 }), dN = S.point(N, { color: K.red, r: 7 });
    var lon = S.circle(function () { return [X(sy.s.v / 2), cy]; }, function () { return k * sy.s.v / 2; }, { color: K.purple, width: 4, dash: 9 }), goc = S.point([x0, cy], { color: K.purple, r: 7 }), l3 = S.tex([x0 - 0.65, cy + 0.4], '\\sigma_3 = 0', { color: K.purple, size: 0.8 });
    var kl = S.tex([3.9, -4.0], function () { return '\\tau_{max} = ' + (sy.s.v > 79 ? '\\dfrac{\\sigma_v}{2} = \\dfrac{pD}{4t}' : sy.s.v < 41 ? '\\dfrac{pD}{8t}' : '\\dfrac{\\sigma_1}{2}'); }, { color: K.yellow, size: 1.2 });
    var t3 = S.tex([3.9, 4.0], function () { return 'R = ' + S.fmt((sy.s.v - sx) / 2, 0) + '\\ \\text{MPa}'; }, { color: K.blue, size: 1.05 }), cau = S.circle(c, 1.85, { color: K.white, width: 3, fill: K.purple, fillOpacity: 0.1 });
    S.step('Mẩu vỏ của bình trụ bị kéo theo phương dọc và mạnh gấp đôi theo phương vòng.', [S.create(vo), S.create(hop, { delay: 0.6 }), S.create(mx, { delay: 1 }), S.create(my, { delay: 1.4 })]);
    S.step('Trên hai mặt này không có ứng suất tiếp, nên hai điểm nằm ngay trên trục $\\sigma$.', [S.create([t1, t2]), S.write([n1, n2], { delay: 0.4 }), S.create([Pd, Pv], { delay: 0.8 }), S.write([ld, lv], { delay: 1 })]);
    S.step('Vẽ vòng tròn nhận hai điểm đó làm đường kính. Ở đây $\\sigma_d = 40$, $\\sigma_v = 80$ MPa.', [S.create(vt), S.write(t3, { delay: 0.8 })]);
    S.step('Xoay mẩu vỏ góc $\\theta$, điểm đỏ đi góc $2\\theta$ cùng chiều.', [S.write(chu), S.create([bk, dN]), S.set(th, { v: 30 }, { dur: 2.2, delay: 0.8 })]);
    S.step('Tại $\\theta = 45^\\circ$, ứng suất tiếp trong mặt vỏ lớn nhất, bằng bán kính $R$.', [S.fadeIn(tau), S.set(th, { v: 45 }, { dur: 1.6 })]);
    S.step('Nhưng khối vỏ có ba chiều. Theo phương xuyên chiều dày, $\\sigma_3 = 0$.', [S.create(goc), S.write(l3, { delay: 0.5 })]);
    S.step('Vòng tròn nối $\\sigma_v$ với $\\sigma_3$ lớn gấp đôi. Đó mới là ứng suất tiếp lớn nhất thật sự.', [S.create(lon), S.write(kl, { delay: 1 })]);
    S.step('Với bình cầu, hai ứng suất trong mặt vỏ bằng nhau: vòng xanh <b>co thành một điểm</b>.', [S.fadeOut(vo), S.fadeIn(cau), S.fadeOut([ld, lv]), S.set(sy, { v: 40 }, { dur: 2.6, delay: 0.5 })]);
    S.step('Vòng tím vẫn còn. Vỏ cầu vẫn có ứng suất tiếp, trên mặt xiên qua chiều dày.', [S.indicate(lon), S.indicate(kl, { delay: 0.6 })], { wait: 1.5 });
  }
});
