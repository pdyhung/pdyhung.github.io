/* Áp lực nước theo mực nước chung, mực nước riêng của lớp cát và nội suy qua lớp sét (địa tầng ba lớp đầu của đồ án 1) */
GeoAnim.register('ch09_duong_phreatic', {
  bbox: [-6, 2.6, 10.6, -8],
  build: function (S, K) {
    var s = 0.46, k = 0.03, gw = 10, g = 3, o = 1, X0 = -5, X1 = -2, ZE = 14;
    function y(d) { return -d * s; }
    var uG = function (d) { return Math.max(0, d - g) * gw; }, uO = function (d) { return Math.max(0, d - o) * gw; };
    var l1 = S.polygon([[X0, y(0)], [X1, y(0)], [X1, y(1.5)], [X0, y(1.5)]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.25 });
    var l2 = S.polygon([[X0, y(1.5)], [X1, y(1.5)], [X1, y(6)], [X0, y(6)]], { color: K.grey, fill: K.grey, fillOpacity: 0.3 });
    var l3 = S.polygon([[X0, y(6)], [X1, y(6)], [X1, y(ZE)], [X0, y(ZE)]], { color: K.orange, fill: K.orange, fillOpacity: 0.22 });
    var n1 = S.text([-3.5, y(0.4)], 'san lấp', { size: 0.8 }), n2 = S.text([-3.5, y(3.75)], 'sét mềm', { size: 0.8 }), n3 = S.text([-3.5, y(10)], 'cát mịn', { size: 0.8 });
    var wl = S.segment([X0 - 0.4, y(g)], [X1 + 0.4, y(g)], { color: K.blue, dash: 8, width: 3 }), tg = S.tex([-5.3, y(g) + 0.35], '\\nabla', { color: K.blue });
    var ax = S.arrow([0, 0.2], [0, y(ZE) - 0.1], { color: K.grey, width: 2 }), ax2 = S.arrow([0, 0], [8.4, 0], { color: K.grey, width: 2 });
    var tu = S.tex([8.0, 0.8], 'u', { color: K.blue, size: 1.2 });
    var z = S.value(0.01);
    var cG = S.polyline(function () { var a = [], i, m = z.s.v; for (i = 0; i <= 40; i++) { var d = m * i / 40; a.push([uG(d) * k, y(d)]); } return a; }, { color: K.blue, width: 4 });
    var cut = S.segment(function () { return [-5.4, y(z.s.v)]; }, function () { return [8.4, y(z.s.v)]; }, { color: K.white, dash: 6, width: 1.5 });
    var p10 = S.point([uG(10) * k, y(10)], { color: K.yellow, r: 6 }), t10 = S.tex([uG(10) * k + 1.7, y(10) + 0.1], 'u = ' + S.fmt(uG(10), 0), { color: K.yellow, size: 1.0 });
    var wo = [S.segment([X1, y(9)], [-1.3, y(9)], { color: K.teal, width: 3 }), S.segment([-1.3, y(9)], [-1.3, y(o)], { color: K.teal, width: 6 }), S.segment([-1.7, y(o)], [-0.9, y(o)], { color: K.teal, dash: 3, width: 3 })], to = S.text([-1.7, y(o) + 0.38], 'riêng', { color: K.teal, size: 0.8, anchor: 'left' });
    var cO = S.polyline(function () { var a = [], i; for (i = 0; i <= 20; i++) { var d = 6 + 8 * i / 20; a.push([uO(d) * k, y(d)]); } return a; }, { color: K.teal, width: 4 });
    var cI = S.segment([uG(1.5) * k, y(1.5)], [uO(6) * k, y(6)], { color: K.purple, width: 4 });
    var tI = S.text([3.4, y(3.4)], 'nội suy tuyến tính', { color: K.purple, size: 0.8, anchor: 'left' });
    var jump = S.segment([uG(6) * k, y(6)], [uO(6) * k, y(6)], { color: K.red, width: 3 });
    var tj = S.tex([6.6, y(8.0)], "\\sigma'_v = \\sigma_v - u", { color: K.green, size: 1.0 });
    var tf = S.tex([6.9, y(11.8)], 'u(10) = ' + S.fmt(uG(10), 0) + ' \\to ' + S.fmt(uO(10), 0), { color: K.yellow, size: 1.0 });
    S.step('Một cột đất ba lớp: đất san lấp, sét mềm, cát mịn. Đây là ba lớp đầu của địa tầng đồ án 1.', [S.create([l1, l2, l3]), S.fadeIn([n1, n2, n3], { delay: 0.6 })]);
    S.step('Đường mực nước chung nằm ở độ sâu 3 m, cắt qua lớp sét. Trên đường này, áp lực nước bằng 0.', [S.create(wl), S.write(tg, { delay: 0.4 })]);
    S.step('Dưới mực nước, áp lực nước tăng đều 10 kN/m² cho mỗi mét sâu. Ta cho mặt cắt đi xuống và vẽ đường $u$.', [S.create([ax, ax2]), S.write(tu), S.fadeIn(cut), S.show(cG), S.set(z, { v: 10 }, { dur: 2.6, delay: 0.4 })]);
    S.step('Ở độ sâu 10 m: $u = 10\\,(10 - 3) = 70$ kN/m².', [S.create(p10), S.write(t10, { delay: 0.3 }), S.fadeOut(cut)]);
    S.step('Giả sử lớp cát có cột áp cao hơn (nước có áp từ xa tới): nước trong ống đo áp dâng tới độ sâu 1 m. Cho lớp cát mực nước riêng ở đó.', [S.fadeOut([p10, t10]), S.create(wo), S.fadeIn(to, { delay: 0.5 }), S.create(cO, { delay: 0.6 })]);
    S.step('Hai đường $u$ lệch nhau ở ranh giới lớp 2 và lớp 3: áp lực nước được phép <b>nhảy</b> khi mỗi lớp có mực nước riêng.', [S.create(jump), S.indicate(jump, { delay: 0.5 })]);
    S.step('Lớp sét nằm giữa không có mực nước riêng hợp lý. Chọn <b>Interpolate from adjacent clusters</b>: $u$ nội suy thẳng từ đáy lớp trên tới đỉnh lớp dưới.', [S.fadeOut(jump), S.create(cI), S.fadeIn(tI, { delay: 0.6 })]);
    S.step('Ứng suất hữu hiệu $\\sigma\'_v = \\sigma_v - u$ nên $u$ tăng thì $\\sigma\'_v$ giảm: tại 10 m, từ 70 lên 90 kN/m² nước gánh.', [S.write(tj), S.write(tf, { delay: 0.5 }), S.indicate(tf, { delay: 1.2 })], { wait: 1.5 });
  }
});
