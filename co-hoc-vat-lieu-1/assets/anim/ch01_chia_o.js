/* Hoạt hình ch01 bài 3: chia mặt cắt thành ô, mỗi ô gánh bao nhiêu lực. N = 60 kN, tiết diện 20×30 mm rồi 40×30 mm; mỗi ô 10×10 mm. */
GeoAnim.register('ch01_chia_o', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var N = 60, yb = 2.6, xc = -2.4;
    var khoi = function (h) { return [[-7, yb + h], [xc, yb + h], [xc, yb - h], [-7, yb - h]]; };
    var thanh = S.polygon(khoi(0.8), { color: K.white, fill: K.grey, fillOpacity: 0.3 }), cat = S.segment([xc, yb + 1.9], [xc, yb - 1.9], { color: K.red, dash: 8 });
    var mN = S.arrow([xc, yb], [xc + 2.2, yb], { color: K.green, width: 7 }), tN = S.tex([xc + 1.9, yb + 1.35], 'N = 60\\text{ kN}', { color: K.green });
    /* mặt cắt nhìn thẳng: ô 10×10 mm vẽ cạnh 0,95 */
    var a = 0.95, ox = 4, oy = 1.9, o = [], so = [], i, j, tl = S.value(6);
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) (function (i, j) {
      var x = ox + (i - 1) * a, y = oy + (j - 1.5) * a, moi = i === 0 || i === 3;
      o.push({ moi: moi, h: S.polygon([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], { color: K.blue, width: 2.5, fill: K.blue, fillOpacity: 0.22 }) });
      so.push({ moi: moi, h: S.tex([x + a / 2, y + a / 2], function () { return S.fmt(N / tl.s.v, 0); }, { color: K.white, size: 0.85 }) });
    })(i, j);
    var lay = function (L, m) { return L.filter(function (q) { return q.moi === m; }).map(function (q) { return q.h; }); };
    var chu = S.text([ox + a, oy + 2.15], 'mặt cắt, mỗi ô 10 × 10 mm (số: kN)', { color: K.muted, size: 0.8 });
    var tia = [], k; for (k = 0; k < 6; k++) tia.push(S.arrow([xc, yb - 0.67 + 0.268 * k], [xc + 1.6, yb - 0.67 + 0.268 * k], { color: K.blue, width: 3 }));
    var c1 = S.tex([-2.6, -1.4], '\\sigma = \\frac{N}{A} = \\frac{60\\,000\\text{ N}}{600\\text{ mm}^2} = 100\\text{ MPa}', { color: K.blue }), c2 = S.tex([-2.6, -1.4], '\\sigma = \\frac{60\\,000\\text{ N}}{1200\\text{ mm}^2} = 50\\text{ MPa}', { color: K.blue }), c3 = S.tex([-2.6, -1.4], '\\sigma = \\frac{-60\\,000\\text{ N}}{1200\\text{ mm}^2} = -50\\text{ MPa}', { color: K.blue });
    var nen = []; for (k = 0; k < 6; k++) nen.push(S.arrow([xc + 1.6, yb - 1.33 + 0.533 * k], [xc, yb - 1.33 + 0.533 * k], { color: K.blue, width: 3 }));
    /* gần điểm đặt lực */
    var th2 = S.polygon([[-6, 2.4], [4, 2.4], [4, -0.8], [-6, -0.8]], { color: K.white, fill: K.grey, fillOpacity: 0.25 }), mP = S.arrow([4, 0.8], [6.4, 0.8], { color: K.blue, width: 7 }), tP = S.tex([6.9, 0.8], 'P', { color: K.blue });
    var nhom = [[3.3, function (u) { return 0.2 + 2 * Math.exp(-7 * u * u); }], [0.6, function (u) { return 0.65 + 0.55 * Math.exp(-3 * u * u); }], [-3, function () { return 1; }]].map(function (g) { var L = []; for (var q = 0; q < 9; q++) { var u = (q - 4) / 4.4; L.push(S.arrow([g[0] - g[1](u), 0.8 + 1.6 * u], [g[0], 0.8 + 1.6 * u], { color: K.blue, width: 3 })); } return L; });
    var ghi = [S.text([3.2, -1.4], 'dồn vào giữa', { color: K.orange, size: 0.85 }), S.text([-0.1, -1.4], 'bớt lệch', { color: K.yellow, size: 0.85 }), S.text([-3.4, -1.4], 'gần như đều', { color: K.green, size: 0.85 })];
    var cc = S.tex([0, -3.4], '\\sigma = \\frac{N}{A}\\qquad (\\text{N},\\ \\text{mm}^2 \\Rightarrow \\text{MPa})', { color: K.yellow, size: 1.2 });
    S.step('Thanh chữ nhật chịu kéo. Cắt ngang, nội lực trên mặt cắt là $N = 60$ kN.', [S.create(thanh), S.create(cat, { delay: 0.8 }), S.create(mN, { delay: 1.3 }), S.write(tN, { delay: 1.7 })]);
    S.step('Nhìn thẳng vào mặt cắt $20 \\times 30$ mm: có 6 ô, mỗi ô $100\\text{ mm}^2$. Chia đều, mỗi ô gánh $10$ kN.', [S.lag(lay(o, false).map(function (h) { return S.create(h); }), 0.15), S.write(chu, { delay: 0.8 }), S.fadeIn(lay(so, false), { delay: 1.6 })]);
    S.step('Mỗi mm² gánh $10\\,000/100 = 100$ N. Đó là ứng suất: $100\\text{ N/mm}^2 = 100$ MPa.', [S.fadeOut([mN]), S.create(tia, { delay: 0.6 }), S.write(c1, { delay: 1 })]);
    S.step('Tiết diện rộng gấp đôi: 12 ô cùng chia $60$ kN. Mỗi ô nhẹ đi một nửa, ứng suất còn $50$ MPa.', [S.transform(thanh, khoi(1.6)), S.fadeOut([c1].concat(tia)), S.create(lay(o, true), { delay: 0.5 }), S.fadeIn(lay(so, true), { delay: 1 }), S.set(tl, { v: 12 }, { dur: 1.2, delay: 0.8 }), S.write(c2, { delay: 1.6 })]);
    S.step('Đổi kéo thành nén: mũi tên ép vào mặt cắt. Độ lớn như cũ nhưng $\\sigma$ mang dấu <b>âm</b>.', [S.fadeOut([c2, tN]), S.create(nen, { delay: 0.6 }), S.write(c3, { delay: 1 })]);
    S.step('Lưu ý: ngay sát chỗ đặt lực, ứng suất <b>không</b> đều. Càng ra xa, nó càng dàn đều.', [S.fadeOut([thanh, cat, chu, c3].concat(nen, lay(o, true), lay(o, false), lay(so, true), lay(so, false))), S.create(th2, { delay: 0.8 }), S.create(mP, { delay: 1.2 }), S.write(tP, { delay: 1.5 }), S.lag(nhom.map(function (g) { return S.create(g); }), 0.9, 1.8), S.lag(ghi.map(function (g) { return S.write(g); }), 0.9, 2.1)]);
    S.step('Cách đầu thanh cỡ một bề rộng, ta dùng được công thức $\\sigma = N/A$ cho mọi điểm của mặt cắt.', [S.write(cc), S.indicate(nhom[2], { delay: 1.2 })], { wait: 1.5 });
  }
});
