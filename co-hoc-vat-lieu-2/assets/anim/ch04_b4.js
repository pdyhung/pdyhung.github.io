/* Hoạt hình ch04 bài 4: trục quay truyền công suất, đường kính cần theo tốc độ. */
GeoAnim.register('ch04_b4', {
  bbox: [-7.2, 4.8, 7.2, -5.2],
  build: function (S, K) {
    var P = 15, tau = 40;
    var T = function (n) { return XO.congSuat(P, n) / 1000; }, D = function (n) { return XO.dSolid(T(n) * 1000, tau); };
    var th = S.value(0), nv = S.value(1450), y = 2.2, x0 = -4.8, x1 = -0.4, cx = 2.6;
    var r = function () { return D(nv.s.v) / 40; };
    var g = function () { return XO.shape.tru(x0, x1, r(), { y: y }); };
    var than = [S.polygon(function () { return g().than[0].slice(0, -1); }, { width: 0, fill: K.grey, fillOpacity: 0.28 })];
    [0, 1, 2, 3].forEach(function (i) { than.push(S.path(function () { return g().vien[i]; }, { color: K.white, width: 2.5 })); });
    var vach = [0, 120, 240].map(function (a) { return S.path(function () { return XO.shape.sinh(x0, x1, r(), a - th.s.v, null, { y: y })[0] || [[x0, y], [x0, y]]; }, { color: K.red, width: 3 }); });
    var mm = S.path(function () { return XO.shape.mm(x0 + 1.4, r() + 0.4, 1, { y: y })[0]; }, { color: K.purple, width: 4 });
    var mat = S.circle([cx, y], r, { color: K.white, fill: K.grey, fillOpacity: 0.3, width: 3 });
    var kim = S.segment([cx, y], function () { var a = (90 - th.s.v) * Math.PI / 180; return [cx + r() * Math.cos(a), y + r() * Math.sin(a)]; }, { color: K.red, width: 4 });
    var so = S.tex([5.6, y], function () { return 'D = ' + S.fmt(D(nv.s.v), 1) + '\\,\\text{mm}'; }, { color: K.yellow, size: 1.15 });
    var tn = S.tex([0, 4.3], function () { return 'n = ' + S.fmt(nv.s.v, 0) + '\\ \\text{vòng/phút},\\quad T = ' + S.fmt(T(nv.s.v), 0) + '\\ \\text{N}\\cdot\\text{m}'; }, { color: K.white, size: 1.1 });
    var ct = S.tex([0, 0.1], 'P = T\\,\\omega,\\qquad \\omega = \\dfrac{2\\pi n}{60}', { color: K.purple, size: 1.15 });
    var gx = function (n) { return -5.4 + n / 1600 * 10.4; }, gy = function (d) { return -4.6 + d / 60 * 3.6; };
    var truc = [S.arrow([-5.4, -4.6], [5.8, -4.6], { color: K.white, width: 2 }), S.arrow([-5.4, -4.6], [-5.4, -0.6], { color: K.white, width: 2 }), S.tex([6.3, -4.6], 'n', { color: K.white }), S.tex([-5.9, -0.8], 'D', { color: K.white })];
    var cong = S.graph(function (x) { var n = (x + 5.4) / 10.4 * 1600; return gy(D(n)); }, gx(110), gx(1550), { color: K.blue, width: 4 });
    var cham = S.point(function () { return [gx(nv.s.v), gy(D(nv.s.v))]; }, { color: K.yellow, r: 7 });
    S.step('Động cơ 15 kW quay trục 1450 vòng/phút. Vạch đỏ cho thấy trục đang quay.', [S.create(than), S.create(vach, { delay: 0.6 }), S.create(mat), S.create(kim, { delay: 0.6 }), S.fadeIn(tn), S.set(th, { v: 720 }, { dur: 3, ease: 'linear' })]);
    S.step('Công mỗi giây là mômen xoắn nhân góc quay mỗi giây.', [S.create(mm), S.write(ct, { delay: 0.4 }), S.set(th, { v: 1440 }, { dur: 3, ease: 'linear' })]);
    S.step('Đường kính cần để $\\tau \\le 40$ MPa hiện ở bên phải.', [S.write(so)]);
    S.step('Vẽ đường kính cần theo tốc độ quay.', [S.create(truc), S.create(cong, { delay: 0.5, dur: 1.6 }), S.fadeIn(cham, { delay: 2 })]);
    S.step('Giảm tốc xuống 145 vòng/phút: mômen tăng 10 lần, trục phải to lên.', [S.set(nv, { v: 145 }, { dur: 4 }), S.set(th, { v: 1800 }, { dur: 4, ease: 'linear' })]);
    S.step('Đường kính chỉ tăng $\\sqrt[3]{10} \\approx 2{,}15$ lần, vì $D$ tỉ lệ với $\\sqrt[3]{T}$.', [S.indicate(so), S.indicate(cham, { delay: 0.6 })], { wait: 1.5 });
  }
});
