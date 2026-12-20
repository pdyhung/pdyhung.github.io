/* K0 procedure trên địa tầng nằm ngang: σ'h = K0·σ'v theo từng lớp, cộng áp lực nước thành σh tổng (ba lớp đầu của đồ án 1, mực nước −3 m) */
GeoAnim.register('ch09_k0_procedure', {
  bbox: [-6, 2.6, 10.6, -8.2],
  build: function (S, K) {
    var s = 0.46, k = 0.028, g = 3, X0 = -5, X1 = -2, ZE = 14, D = Math.PI / 180;
    var LY = [[0, 1.5, 17, 19, 24], [1.5, 6, 16, 16.5, 20], [6, 14, 18.5, 19.5, 30]];
    function y(d) { return -d * s; }
    function sv(d) { var a = 0; LY.forEach(function (l) { var t = l[0], b = Math.min(d, l[1]); if (b > t) { var dry = Math.max(0, Math.min(b, g) - t); a += dry * l[2] + (b - t - dry) * l[3]; } }); return a; }
    function u(d) { return Math.max(0, d - g) * 10; }
    function lay(d) { return d < 1.5 ? 0 : (d < 6 ? 1 : 2); }
    function k0(d) { return 1 - Math.sin(LY[lay(d)][4] * D); }
    function se(d) { return sv(d) - u(d); }
    var cols = [K.yellow, K.grey, K.orange];
    var ls = LY.map(function (l, i) { return S.polygon([[X0, y(l[0])], [X1, y(l[0])], [X1, y(l[1])], [X0, y(l[1])]], { color: cols[i], fill: cols[i], fillOpacity: 0.24 }); });
    var wl = S.segment([X0 - 0.4, y(g)], [X1 + 0.4, y(g)], { color: K.blue, dash: 8, width: 3 });
    var ax = S.arrow([0, 0.2], [0, y(ZE) - 0.1], { color: K.grey, width: 2 }), ax2 = S.arrow([0, 0], [8.6, 0], { color: K.grey, width: 2 });
    var z1 = S.value(0.01), z2 = S.value(0.01), z3 = S.value(0.01);
    function curve(f, c, z, kk) { return S.polyline(function () { var a = [], i, m = z.s.v; for (i = 0; i <= 80; i++) { var d = Math.min(m, ZE) * i / 80; a.push([f(d) * k, y(d)]); } if (kk) { a = []; for (i = 0; i <= 80; i++) { var d2 = Math.min(m, ZE) * i / 80; a.push([f(d2 + 1e-6) * k, y(d2)]); } } return a; }, { color: c, width: 4 }); }
    var cV = curve(se, K.green, z1), cH = curve(function (d) { return k0(d) * se(d); }, K.orange, z2), cT = curve(function (d) { return k0(d) * se(d) + u(d); }, K.purple, z3);
    var tv = S.tex([5.5, 0.9], "\\sigma'_v", { color: K.green, size: 1.15 }), th = S.tex([2.9, 0.9], "\\sigma'_h", { color: K.orange, size: 1.15 }), tt = S.tex([8.1, 0.9], '\\sigma_h', { color: K.purple, size: 1.15 });
    var kk = LY.map(function (l, i) { return S.tex([-3.5, y([0.75, 4.8, 10][i])], 'K_0 = ' + S.fmt(1 - Math.sin(l[4] * D), 2), { color: K.white, size: 0.72 }); });
    var z = 10, pt = S.point([(k0(z) * se(z) + u(z)) * k, y(z)], { color: K.yellow, r: 6 });
    var fin = S.tex([2.6, -6.95], "\\sigma_h = " + S.fmt(k0(z), 2) + '\\cdot' + S.fmt(se(z), 0) + ' + ' + S.fmt(u(z), 0) + ' = ' + S.fmt(k0(z) * se(z) + u(z), 1), { color: K.yellow, size: 0.95 });
    var rule = S.text([-5.6, -7.7], 'điều kiện: mặt đất, lớp đất, mực nước đều nằm ngang', { color: K.red, size: 0.85, anchor: 'left' });
    S.step('Nền nằm ngang: ba lớp đất, mực nước ở −3 m. Bài toán là tìm ứng suất trước khi đào.', [S.create(ls), S.create(wl, { delay: 0.6 }), S.create([ax, ax2], { delay: 0.8 })]);
    S.step('Ứng suất hữu hiệu đứng $\\sigma\'_v$ là trọng lượng đất phía trên trừ áp lực nước. Cho mặt cắt đi xuống để vẽ.', [S.write(tv), S.show(cV), S.set(z1, { v: 14 }, { dur: 2.6, delay: 0.3 })]);
    S.step('Nền nằm ngang, đất không có chỗ nở ngang. Ứng suất ngang hữu hiệu tỉ lệ với ứng suất đứng: $\\sigma\'_h = K_0\\,\\sigma\'_v$.', [S.write(th), S.show(cH), S.set(z2, { v: 14 }, { dur: 2.6, delay: 0.3 })]);
    S.step('Mỗi lớp có $\\varphi\'$ riêng, nên $K_0 = 1 - \\sin\\varphi\'$ riêng: đường $\\sigma\'_h$ gãy khúc tại ranh giới lớp.', [S.fadeIn(kk, { shift: [0.4, 0] }), S.indicate(cH, { delay: 0.5 })]);
    S.step('Nước chỉ tạo áp lực ngang bằng $u$ (nước truyền áp lực như nhau mọi hướng). Cộng vào: $\\sigma_h = \\sigma\'_h + u$.', [S.write(tt), S.show(cT), S.set(z3, { v: 14 }, { dur: 2.6, delay: 0.3 })]);
    S.step('Ví dụ ở độ sâu 10 m, lớp cát mịn: ứng suất ngang tổng đúng bằng tổng hai thành phần.', [S.fadeOut(kk), S.create(pt), S.write(fin, { delay: 0.4 })]);
    S.step('K0 procedure chỉ cho trạng thái cân bằng khi mặt đất và các lớp nằm ngang. Mặt dốc thì phải dùng Gravity loading (Bài 5).', [S.fadeIn(rule), S.indicate(rule, { delay: 0.6 })], { wait: 1.2 });
  }
});
