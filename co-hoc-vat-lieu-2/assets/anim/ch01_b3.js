// Hoạt hình ch01 bài 3: cắt dọc bình, gom áp suất trên cung về hình chiếu, σ_v = pD/2t.
GeoAnim.register('ch01_b3', {
  bbox: [-7.6, 4.7, 7.6, -4.7],
  build: function (S, K) {
    var c = [-3.6, 1.0], R = 2.3, tr = S.value(0), D = Math.PI / 180;
    var cung = function (a0, a1, dy) { return function () { var p = CO.shape.arc([c[0], c[1] + dy * tr.s.v], R + 0.14, a0, a1)[0], q = CO.shape.arc([c[0], c[1] + dy * tr.s.v], R - 0.06, a1, a0)[0]; return p.concat(q); }; };
    var duoi = S.polygon(cung(180, 360, 0), { color: K.white, width: 2, fill: K.green, fillOpacity: 0.6 }), tren = S.polygon(cung(0, 180, 2.5), { color: K.white, width: 2, fill: K.green, fillOpacity: 0.6 });
    var tp = S.tex([c[0], c[1] + 0.9], 'p', { color: K.purple, size: 1.3 }), cat = S.segment([c[0] - R - 0.7, c[1]], [c[0] + R + 0.7, c[1]], { color: K.red, width: 4, dash: 9 });
    var goc = [198, 216, 234, 252, 288, 306, 324, 342], bk = goc.map(function (a) { var u = [Math.cos(a * D), Math.sin(a * D)]; return S.arrow(CO.add(c, CO.mul(R - 1.05, u)), CO.add(c, CO.mul(R - 0.1, u)), { color: K.purple, width: 4 }); });
    var dung = goc.map(function (a) { var u = [Math.cos(a * D), Math.sin(a * D)], p = CO.add(c, CO.mul(R - 1.05, u)), q = CO.add(c, CO.mul(R - 0.1, u)); return S.arrow(p, [p[0], q[1]], { color: K.orange, width: 5 }); });
    var ngang = goc.map(function (a) { var u = [Math.cos(a * D), Math.sin(a * D)], p = CO.add(c, CO.mul(R - 1.05, u)), q = CO.add(c, CO.mul(R - 0.1, u)); return S.arrow(p, [q[0], p[1]], { color: K.grey, width: 4 }); });
    var phang = [-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8].map(function (x) { return S.arrow([c[0] + x, c[1] + 1.1], [c[0] + x, c[1] + 0.05], { color: K.purple, width: 4 }); });
    var mat = S.segment([c[0] - R, c[1]], [c[0] + R, c[1]], { color: K.purple, width: 5 }), tD = S.tex([c[0], c[1] - 0.45], 'D', { color: K.purple, size: 1.1 });
    var keo = [-1, 1].map(function (d) { return S.arrow([c[0] + d * (R + 0.04), c[1] + 0.05], [c[0] + d * (R + 0.04), c[1] + 1.75], { color: K.green, width: 7 }); }), ts = S.tex([c[0] + R + 0.65, c[1] + 1.5], '\\sigma_v', { color: K.green, size: 1.25 });
    var a0 = [3.9, 0], f1 = S.tex([a0[0], 2.9], 'F_{\\text{khí}} = p\\cdot DL', { color: K.purple, size: 1.2 }), f2 = S.tex([a0[0], 1.7], 'F_{\\text{thành}} = \\sigma_v\\cdot 2tL', { color: K.green, size: 1.2 });
    var kq = S.tex([a0[0], 0], '\\sigma_v = \\dfrac{pD}{2t}', { color: K.yellow, size: 1.6 }), ss = S.tex([a0[0], -1.9], '\\sigma_d = \\dfrac{pD}{4t}', { color: K.blue, size: 1.2 }), g2 = S.tex([a0[0], -3.3], '\\sigma_v = 2\\,\\sigma_d', { color: K.yellow, size: 1.4 });
    var xx = XO.shape.capsule([c[0], -3.2], 3.6, 0.6)[0], xuc = S.polygon(xx, { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 3 }), nut = S.path([[c[0] - 1.5, -3.2], [c[0] - 0.9, -3.05], [c[0] - 0.2, -3.3], [c[0] + 0.5, -3.08], [c[0] + 1.2, -3.22]], { color: K.red, width: 6 });
    S.step('Nhìn bình trụ từ đầu trục: vỏ là một vòng tròn mỏng, bên trong là khí áp suất $p$.', [S.create([duoi, tren]), S.write(tp, { delay: 0.7 })]);
    S.step('Lần này cắt bằng mặt phẳng <b>chứa trục</b>, rồi bỏ nửa trên.', [S.create(cat), S.set(tr, { v: 1 }, { dur: 1.4, delay: 0.9 }), S.fadeOut([tren, tp], { delay: 1.6, dur: 0.8 })]);
    S.step('Khí đẩy vuông góc vào mặt cong, mỗi chỗ một hướng.', [S.lag(bk.map(function (a) { return S.create(a); }), 0.12)]);
    S.step('Tách mỗi lực thành phần ngang và phần đứng.', [S.set(bk, { opacity: 0.35 }), S.create(ngang, { delay: 0.4 }), S.create(dung, { delay: 0.4 })]);
    S.step('Phần ngang bên trái và bên phải triệt tiêu nhau. Chỉ còn phần đứng.', [S.fadeOut(bk), S.fadeOut(ngang, { delay: 0.6 }), S.indicate(dung[0], { delay: 1.2 }), S.indicate(dung[7], { delay: 1.2 })]);
    S.step('Cộng lại, chúng đúng bằng áp suất $p$ đè lên <b>mặt phẳng</b> rộng $D$, dài $L$.', [S.fadeOut(dung), S.create(mat, { delay: 0.4 }), S.create(phang, { delay: 0.7 }), S.write(tD, { delay: 1 }), S.write(f1, { delay: 1.2 })]);
    S.step('Giữ lại nửa vỏ là <b>hai mép</b> thành bình, mỗi mép có diện tích $tL$.', [S.create(keo), S.write(ts, { delay: 0.6 }), S.write(f2, { delay: 1 })]);
    S.step('Cho hai lực bằng nhau, giản ước $L$, ta được <b>ứng suất vòng</b>.', [S.write(kq)]);
    S.step('Nó gấp đôi ứng suất dọc trục. Vì vậy vỏ xúc xích, cũng như vỏ bình, nứt <b>dọc theo trục</b>.', [S.write(ss), S.write(g2, { delay: 0.8 }), S.create(xuc, { delay: 0.6 }), S.create(nut, { delay: 1.6 })], { wait: 1.5 });
  }
});
