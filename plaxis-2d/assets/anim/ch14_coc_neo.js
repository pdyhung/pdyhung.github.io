/* Hàng cọc khoan nhồi quy đổi thành tường tương đương, rồi neo đất thay thanh chống (số liệu từ window.DA3W, PK.sec.piles) */
GeoAnim.register('ch14_coc_neo', {
  bbox: [-20, 3.5, 8, -12],
  build: function (S, K) {
    var D = window.DA3W, PK = window.PK, Ec = 3.25e7, pl = PK.sec.piles(0.6, 0.7, Ec), s = 0.6, y = function (z) { return -z * s; }, f1 = function (v) { return S.fmt(v, 1); }, fp = function (x, d) { return S.fmt(x, d).replace('{,}', ','); }, i;
    var cx = -6, kp = 4, piles = [-1.5, -0.5, 0.5, 1.5].map(function (j) { return S.circle([cx + j * 0.7 * kp, -3], 0.3 * kp, { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 3 }); });
    var dim = S.text([cx, -0.2], 'mặt bằng: cọc $D = 0{,}6$ m, cách nhau $s = 0{,}7$ m', { color: K.purple, size: 1.4 });
    var band = S.polygon([[cx - 6, -3 + pl.d * kp / 2], [cx + 6, -3 + pl.d * kp / 2], [cx + 6, -3 - pl.d * kp / 2], [cx - 6, -3 - pl.d * kp / 2]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.22, width: 3, dash: 8 });
    var t1 = S.tex([cx, -6.2], 'EA = \\dfrac{E\\pi D^2/4}{s},\\quad EI = \\dfrac{E\\pi D^4/64}{s}', { color: K.white, size: 1.4 }), t2 = S.tex([cx, -7.7], 'd = \\sqrt{12EI/EA} = ' + S.fmt(pl.d, 3) + '\\ \\text{m} = 0{,}866\\,D', { color: K.yellow, size: 1.4 });
    var t3 = S.tex([cx, -9.2], 'EI = ' + S.fmt(pl.EI, 0) + '\\ \\text{kNm}^2/\\text{m}\\ \\ (' + S.fmt(pl.EI / D.sheet.EI, 1) + '\\times\\ \\text{cừ SP-IV})', { color: K.pink, size: 1.4 });
    var phase1 = piles.concat([dim, band, t1, t2, t3]);
    var cols = [K.yellow, K.orange, K.teal, K.purple], top = 0, lay = [];
    D.layers.forEach(function (l, k) { var b = Math.min(14.5, top + l.h); lay.push(S.polygon([[-19.5, y(top)], [7.5, y(top)], [7.5, y(b)], [-19.5, y(b)]], { color: cols[k], fill: cols[k], fillOpacity: 0.14, width: 1 })); top += l.h; });
    var wall = S.segment([0, 0], [0, y(D.L)], { color: K.white, width: 7 }), pit = S.polygon([[0.3, 0], [7.5, 0], [7.5, y(D.H)], [0.3, y(D.H)]], { color: K.grey, fill: '#000000', fillOpacity: 0.85, width: 2, dash: 6 });
    var al = 20 * Math.PI / 180, z0 = D.struts[0].z, Lf = (D.bot[1] - z0) / Math.sin(al), Lfix = (function () { var kq = window.PK.strutK(1.95e8, 3 * 140e-6, 2.5, (D.bot[1] - z0) / Math.sin(al)) * Math.cos(al) * Math.cos(al), e = D.env(D.run({ stages: D.stages.map(function (S0) { return Object.assign({}, S0, { struts: S0.struts.length ? [{ z: z0, k: kq, N0: 60 }] : [] }); }) })); return 2 * e.N[0] * 2.5 / Math.cos(al) / (Math.PI * 0.2 * 60); })(), hx = Lf * Math.cos(al) * s, hy = Lf * Math.sin(al) * s;
    var free = S.segment([0, y(z0)], [-hx, y(z0) - hy], { color: K.orange, width: 4 }), fix = S.segment([-hx, y(z0) - hy], [-hx - Lfix * Math.cos(al) * s, y(z0) - hy - Lfix * Math.sin(al) * s], { color: K.red, width: 9 });
    var tfr = S.tex([-7.5, y(z0) - 1.0], 'L_f = ' + f1(Lf) + '\\ \\text{m}', { color: K.orange, size: 1.4 }), tfx = S.tex([-hx - 2.2, y(z0) - hy - 2.2], 'L_{fix} \\approx ' + f1(Lfix) + '\\ \\text{m}', { color: K.red, size: 1.4 });
    var tk = S.tex([3.6, y(1.6)], 'k_h = ' + S.fmt(window.PK.strutK(1.95e8, 3 * 140e-6, 2.5, Lf) * Math.cos(al) * Math.cos(al), 0) + '\\ \\text{kN/m/m}', { color: K.teal, size: 1.4 });
    var kA = window.PK.strutK(1.95e8, 3 * 140e-6, 2.5, Lf) * Math.cos(al) * Math.cos(al), runA = function (n0) { return D.env(D.run({ stages: D.stages.map(function (S0) { return Object.assign({}, S0, { struts: S0.struts.length ? [{ z: z0, k: kA, N0: n0 }] : [] }); }) })); }, w0 = runA(0).w * 1000, w60 = runA(60).w * 1000, pct = 100 * kA / D.struts[0].k;
    var tp = S.tex([3.6, y(2.9)], 'N_0 = 60\\ \\text{kN/m}', { color: K.pink, size: 1.4 });
    S.step('Hàng cọc khoan nhồi nhìn từ trên xuống: các hình tròn, có khe giữa các cọc.', [S.fadeIn(piles), S.fadeIn(dim, { delay: 0.4 })]);
    S.step('Quy đổi: lấy một mét tường, chia độ cứng của một cọc cho khoảng cách $s$ rồi thay bằng một dải liên tục.', [S.fadeIn(band), S.write(t1, { delay: 0.5 })]);
    S.step('Bề dày tương đương không phụ thuộc $s$; EI của cọc lớn hơn cừ SP-IV vài lần.', [S.write([t2, t3], { delay: 0.2 }), S.indicate(band, { delay: 0.8 })], { wait: 1 });
    S.step('Chuyển sang mặt cắt. Thay thanh chống bằng neo đất: nền bùn yếu nên neo phải xuống sét dẻo cứng.', [S.fadeOut(phase1), S.fadeIn(lay, { delay: 0.6 }), S.create(wall, { delay: 0.8 }), S.fadeIn(pit, { delay: 0.8 })]);
    S.step('Đoạn tự do $L_f$ đi qua lớp bùn, nghiêng 20°, cho tới đầu lớp sét dẻo cứng.', [S.create(free), S.write(tfr, { delay: 0.5 })]);
    S.step('Bầu neo dài khoảng ' + fp(Lfix, 1) + ' m nằm trong sét dẻo cứng, đủ giữ lực với hệ số an toàn 2.', [S.create(fix), S.write(tfx, { delay: 0.5 })]);
    S.step('Neo dài nên mềm: độ cứng ngang chỉ khoảng ' + fp(pct, 0) + ' % thanh chống H300.', [S.write(tk)]);
    S.step('Vì mềm, neo cần căng trước. Với $N_0 = 60$ kN/m, cừ võng ' + fp(w60, 1) + ' mm thay vì ' + fp(w0, 1) + ' mm khi không căng.', [S.write(tp), S.indicate(tp, { delay: 0.6 })], { wait: 1 });
  }
});
