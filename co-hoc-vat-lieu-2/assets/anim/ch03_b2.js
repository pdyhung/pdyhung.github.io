/* Hoạt hình ch03 bài 2: đường sinh nghiêng, γ theo ρ. */
GeoAnim.register('ch03_b2', {
  bbox: [-1.8, 4.4, 11.8, -4.4],
  build: function (S, K) {
    var L = 7, r = 1.6, a0 = 30, q = { e: 0.3, y: 0.3 };
    var phi = S.value(0), rho = S.value(1);
    var fx = function (x) { return phi.s.v * x / L; };
    var than = XO.shape.tru(0, L, r, q);
    var tru = CO.anim(S, than.vien, { color: K.white, width: 2.5 });
    var khuat = CO.anim(S, than.khuat, { color: K.grey, width: 1.5, dash: 6 });
    var tuong = CO.anim(S, CO.shape.fixed([-0.15, 0.3], 2.1, 0), { color: K.grey, width: 2 });
    var goc = S.path(XO.shape.sinh(0, L, r, a0, null, q)[0], { color: K.grey, width: 3, dash: 8 });
    var dSinh = S.path(function () { return XO.shape.sinh(0, L, r, a0, fx, q)[0]; }, { color: K.red, width: 5 });
    var C = [L, 0.3];
    var ban0 = S.segment(C, XO.pt(L, r, a0, q), { color: K.grey, width: 2.5, dash: 8 });
    var ban = S.segment(C, function () { return XO.pt(L, r, a0 - phi.s.v, q); }, { color: K.green, width: 5 });
    var tPhi = S.tex([9.6, 0.6], function () { return '\\varphi = ' + S.fmt(phi.s.v, 0) + '^\\circ'; }, { color: K.green, size: 1.2 });
    var tg = S.tex(function () { return XO.pt(L * 0.5, r, a0 - fx(L * 0.5) / 2 + 2, q); }, '\\gamma', { color: K.orange, size: 1.5 });
    var vong = S.path(function () { return XO.shape.vong(L * 0.5, r, q)[0]; }, { color: K.white, width: 1.5 });
    var lop = S.path(function () { return XO.shape.sinh(0, L, r * rho.s.v, a0, fx, q)[0] || []; }, { color: K.orange, width: 4 });
    var lopvong = S.path(function () { return XO.shape.vong(L, r * rho.s.v, q)[0].concat(XO.shape.vong(L, r * rho.s.v, q, true)[0]); }, { color: K.orange, width: 2 });
    var ct = S.tex([4.5, 3.6], 's = r\\,\\varphi \\approx \\gamma L \\quad\\Rightarrow\\quad \\gamma_{max} = \\dfrac{r\\varphi}{L}', { color: K.yellow, size: 1.1 });
    var ct2 = S.tex([4.5, -3.0], function () { return '\\gamma = \\rho\\,\\dfrac{d\\varphi}{dx} \\qquad \\rho = ' + S.fmt(rho.s.v, 2) + '\\,r:\\ \\gamma = ' + S.fmt(rho.s.v, 2) + '\\,\\gamma_{max}'; }, { color: K.orange, size: 1.05 });
    var dimL = S.segment([0, -1.9], [L, -1.9], { color: K.grey, width: 2 }), tL = S.tex([L / 2, -2.3], 'L', { color: K.white });
    S.step('Trục tròn, đầu trái ngàm. Kẻ một đường sinh dọc theo thân và một bán kính ở đầu phải.', [S.create(tuong), S.create(tru), S.create(khuat, { delay: 0.5 }), S.create(goc, { delay: 0.8 }), S.create(ban0, { delay: 1.2 }), S.create(dimL, { delay: 1 }), S.write(tL, { delay: 1.3 })]);
    S.step('Vặn đầu phải: mặt cắt quay như một đĩa cứng, bán kính vẫn thẳng, góc quay là $\\varphi$.', [S.create(dSinh), S.create(ban), S.write(tPhi), S.set(phi, { v: 55 }, { dur: 3, delay: 0.8 })]);
    S.step('Đường sinh bị nghiêng đi một góc $\\gamma$. Đó chính là biến dạng góc.', [S.write(tg), S.indicate(dSinh)]);
    S.step('Cung mà đầu mút đi được bằng $r\\varphi$, cũng bằng $\\gamma L$.', [S.write(ct)], { wait: 1 });
    S.step('Xét một lớp bên trong, bán kính $\\rho$: đường sinh của nó nghiêng ít hơn.', [S.fadeOut(tg), S.create(lop), S.create(lopvong), S.write(ct2)]);
    S.step('Cho $\\rho$ giảm về tâm: đường sinh gần như thẳng lại. $\\gamma$ tỉ lệ thuận với $\\rho$.', [S.set(rho, { v: 0.6 }, { dur: 1.5 }), S.set(rho, { v: 0.12 }, { dur: 2, delay: 1.7 })]);
    S.step('Ra lại mặt ngoài, $\\gamma$ lớn nhất. Ta mới dùng hình học, chưa cần biết vật liệu.', [S.set(rho, { v: 1 }, { dur: 2 }), S.indicate(ct, { delay: 1.5 })], { wait: 1.2 });
  }
});
