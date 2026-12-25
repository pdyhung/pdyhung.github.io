/* Hoạt hình ch05 bài 3: từ dữ kiện nào cũng đi qua ρ_e. */
GeoAnim.register('ch05_b3', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var ty = 150, G = 80000, r = 25, L = 1500, gch = ty / G, fx = function (x, d) { return S.fmt(x, d); };
    var o = function (x, y, tex, mau, w) {
      var hw = w || 1.7;
      return { khung: S.polygon([[x - hw, y + 0.75], [x + hw, y + 0.75], [x + hw, y - 0.75], [x - hw, y - 0.75]], { color: mau, fill: mau, fillOpacity: 0.12, width: 3 }), chu: S.tex([x, y], tex, { color: mau, size: 1.15 }) };
    };
    var g = o(-5.6, 2.6, '\\gamma_{max}', K.orange), f = o(-5.6, -0.2, '\\varphi', K.green), t = o(5.6, 1.2, 'T', K.purple), e = o(0, 1.2, '\\rho_e', K.yellow);
    var a1 = S.arrow([-3.8, 2.5], [-1.85, 1.55], { color: K.white, width: 3 }), a2 = S.arrow([-3.8, -0.1], [-1.85, 0.85], { color: K.white, width: 3 }), a3 = S.arrow([1.85, 1.5], [3.8, 1.5], { color: K.white, width: 3 }), a4 = S.arrow([3.8, 0.9], [1.85, 0.9], { color: K.purple, width: 3 });
    var ct = S.tex([0, -1.6], '\\text{Trục đặc: } r = 25,\\ L = 1500\\ \\text{mm},\\ \\tau_{ch} = 150\\ \\text{MPa}', { color: K.white, size: 1.05 });
    var tt = S.tex([0, 4.3], '\\text{Ba loại dữ kiện, một cửa chung}', { color: K.yellow, size: 1.2 });
    var lc = function (h) { return [h.khung, h.chu]; };
    S.step('Đề có thể cho $\\gamma_{max}$, $\\varphi$ hoặc $T$. Cả ba nối với nhau qua bán kính lõi đàn hồi $\\rho_e$.', [S.write(tt), S.create(lc(g)), S.create(lc(f), { delay: 0.3 }), S.create(lc(t), { delay: 0.6 }), S.create(lc(e), { delay: 1 }), S.fadeIn(ct, { delay: 1.4 })]);
    var p = 10 * Math.PI / 180, ry = gch * L / p, T = XO.Try(r, ry, ty).T / 1e6;
    var k1 = S.tex([0, -2.75], '\\varphi = 10^\\circ\\ \\Rightarrow\\ \\rho_e = \\dfrac{\\gamma_{ch}L}{\\varphi} = ' + fx(ry, 1) + '\\ \\text{mm}', { color: K.green, size: 1.1 });
    var k2 = S.tex([0, -4.15], 'T = \\dfrac{\\pi\\tau_{ch}}{6}(4r^3-\\rho_e^3) = ' + fx(T, 2) + '\\ \\text{kN}\\cdot\\text{m}', { color: K.purple, size: 1.1 });
    S.step('Cho góc xoắn: chia $\\gamma_{ch}L$ cho $\\varphi$ (rad) được $\\rho_e$.', [S.create(a2), S.indicate(f.chu), S.write(k1, { delay: 0.8 })], { wait: 0.6 });
    S.step('Có $\\rho_e$ rồi thì mômen đến ngay.', [S.create(a3), S.indicate(e.chu), S.write(k2, { delay: 0.8 })], { wait: 1 });
    var gm = 0.004, ry2 = gch * r / gm, T2 = XO.Try(r, ry2, ty).T / 1e6;
    var k3 = S.tex([0, -2.75], '\\gamma_{max} = 0{,}004\\ \\Rightarrow\\ \\rho_e = r\\dfrac{\\gamma_{ch}}{\\gamma_{max}} = ' + fx(ry2, 1) + '\\ \\text{mm}', { color: K.orange, size: 1.1 });
    var k4 = S.tex([0, -4.15], 'T = ' + fx(T2, 2) + '\\ \\text{kN}\\cdot\\text{m}', { color: K.purple, size: 1.1 });
    S.step('Cho biến dạng lớn nhất: tam giác đồng dạng cho $\\rho_e$.', [S.fadeOut([k1, k2]), S.create(a1), S.indicate(g.chu, { delay: 0.5 }), S.write(k3, { delay: 0.8 }), S.write(k4, { delay: 2 })], { wait: 1 });
    var T3 = 4.6, ry3 = XO.ryTuT(r, T3 * 1e6, ty), f3 = gch * L / ry3 * 180 / Math.PI;
    var k5 = S.tex([0, -2.75], 'T = 4{,}6\\ \\Rightarrow\\ \\rho_e = \\sqrt[3]{4r^3 - \\dfrac{6T}{\\pi\\tau_{ch}}} = ' + fx(ry3, 1) + '\\ \\text{mm}', { color: K.purple, size: 1.1 });
    var k6 = S.tex([0, -4.15], '\\varphi = \\dfrac{\\gamma_{ch}L}{\\rho_e} = ' + fx(f3, 2) + '^\\circ', { color: K.green, size: 1.1 });
    S.step('Cho mômen: đi ngược lại, giải căn bậc ba rồi mới tính góc.', [S.fadeOut([k3, k4]), S.create(a4), S.indicate(t.chu, { delay: 0.5 }), S.write(k5, { delay: 0.8 }), S.write(k6, { delay: 2 })], { wait: 1 });
    S.step('Trước khi tính, luôn so với $T_{ch}$ và $T_{gh}$ để chắc trục đang ở giai đoạn đàn dẻo.', [S.indicate(e.khung), S.indicate(e.chu)], { wait: 1.5 });
  }
});
