/* Hoạt hình ch06 bài 4: khối 600 N, dốc 30°, đối trọng; trục số khoảng cân bằng. */
GeoAnim.register('ch06_doi_trong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180;
    var th = 30, c = Math.cos(th * D), s = Math.sin(th * D), W = 600, mu = 0.25, b = 0.5, H = 1.4;
    var T = S.value(206), dich = S.value(0), quay = S.value(0);
    var lo = W * (s - mu * c), ld = W * (s * H / 2 - c * b / 2) / H, lu = W * (s * H / 2 + c * b / 2) / H, hi = W * (s + mu * c);
    var O = [-7, -2.2], at = function (u, m) { return [O[0] + u * c - m * s, O[1] + u * s + m * c]; };
    var w = 1.2, hh = 3.2, u0 = 3;
    var q = function (du, m) { var a = quay.s.v * D, px = du - w / 2, ca = Math.cos(a), sa = Math.sin(a); return at(u0 + dich.s.v + w / 2 + px * ca - m * sa, px * sa + m * ca); };
    var top = at(7.4, 0), rr = at(7.6, hh - 0.3);
    var nen = S.polygon([O, [top[0], O[1]], top], { color: K.grey, fill: K.grey, fillOpacity: 0.12 });
    var khoi = S.polygon(function () { return [q(-w / 2, 0), q(w / 2, 0), q(w / 2, hh), q(-w / 2, hh)]; }, { color: K.white, fill: K.teal, fillOpacity: 0.3 });
    var gia = S.segment(top, rr, { color: K.grey, width: 4 }), rong = S.circle(rr, 0.3, { color: K.grey });
    var day1 = S.segment(function () { return q(w / 2, hh); }, at(7.6, hh), { color: K.white, width: 3 });
    var yq = function () { return rr[1] - 1.5 - dich.s.v * 0.7; };
    var day2 = S.segment([rr[0] + 0.3, rr[1]], function () { return [rr[0] + 0.3, yq()]; }, { color: K.white, width: 3 });
    var qua = S.polygon(function () { var x = rr[0] + 0.3, y = yq(), k = 0.3 + T.s.v / 700; return [[x - k, y], [x + k, y], [x + k, y - 2 * k], [x - k, y - 2 * k]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3 });
    var tq = S.tex(function () { return [rr[0] + 2.4, yq() - 0.4]; }, function () { return 'W_A = ' + S.fmt(T.s.v, 0); }, { color: K.blue });
    var X = function (v) { return -6.5 + v / 500 * 13; };
    var truc = S.arrow([-6.8, -3.4], [7.4, -3.4], { color: K.grey, width: 3 }), tn = S.tex([6.9, -4.1], 'W_A\\,(\\text{N})', { color: K.grey });
    var cham = S.point(function () { return [X(T.s.v), -3.4]; }, { color: K.yellow, r: 8 });
    var moc = function (v, col, txt, dy) { return [S.segment([X(v), -3.7], [X(v), -3.1], { color: col, width: 4 }), S.tex([X(v), -3.4 + dy], txt, { color: col, size: 0.8 })]; };
    var m1 = moc(lo, K.orange, '\\text{trượt xuống } 170', -0.8), m2 = moc(ld, K.pink, '\\text{lật xuống } 57', -0.8), m3 = moc(lu, K.pink, '\\text{lật lên } 243', 0.75), m4 = moc(hi, K.orange, '\\text{trượt lên } 430', -0.8);
    var dai = S.segment([X(lo), -3.4], [X(lu), -3.4], { color: K.green, width: 12 });
    var tt = S.tex([3.8, 3.8], 'W = 600,\\ \\theta = 30^\\circ,\\ \\mu_s = 0{,}25', { color: K.white });
    var kl = S.tex([3.8, 0.8], '170 \\le W_A \\le 243', { color: K.green, size: 1.2 });
    S.step('Khối $600$ N trên dốc $30^\\circ$, nối dây với đối trọng $W_A$. Hiện khối đứng yên.', [S.create([nen, khoi, gia, rong, day1, day2, qua]), S.write([tq, tt], { delay: 1 })]);
    S.step('Đặt $W_A$ lên trục số. Ta tìm xem nó được phép chạy trong khoảng nào.', [S.create(truc), S.write(tn, { delay: 0.5 }), S.show(cham, { delay: 1 })]);
    S.step('Bớt đối trọng tới $170$ N: ma sát đã dùng hết, khối <b>sắp trượt xuống</b>.', [S.set(T, { v: lo }, { dur: 1.8 }), S.create(m1[0], { delay: 1.5 }), S.write(m1[1], { delay: 1.6 })]);
    S.step('Bớt thêm thì khối trượt. Nó sẽ không kịp lật xuống, vì mức lật chỉ là $57$ N.', [S.set(T, { v: 130 }, { dur: 0.6 }), S.set(dich, { v: -1 }, { dur: 1.6, delay: 0.5 }), S.create(m2[0], { delay: 1.2 }), S.write(m2[1], { delay: 1.3 })]);
    S.step('Đưa khối về chỗ cũ rồi thêm đối trọng. Tới $243$ N, khối <b>sắp lật</b> quanh mép trên.', [S.set(dich, { v: 0 }, { dur: 0.8 }), S.set(T, { v: lu }, { dur: 2, delay: 0.8 }), S.create(m3[0], { delay: 2.5 }), S.write(m3[1], { delay: 2.6 })]);
    S.step('Thêm chút nữa, khối lật. Mức trượt lên $430$ N không bao giờ tới được.', [S.set(T, { v: 270 }, { dur: 0.5 }), S.set(quay, { v: -18 }, { dur: 1.6, delay: 0.5 }), S.create(m4[0], { delay: 1 }), S.write(m4[1], { delay: 1.1 })]);
    S.step('Khoảng cân bằng là đoạn xanh: đầu dưới do <b>trượt</b>, đầu trên do <b>lật</b>.', [S.set(quay, { v: 0 }, { dur: 0.8 }), S.set(T, { v: 206 }, { dur: 1 }), S.create(dai, { delay: 0.6 }), S.write(kl, { delay: 1 })], { wait: 1.5 });
  }
});
