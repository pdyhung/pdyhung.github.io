/* Hoạt hình ch09 bài 3: thang dựa tường, rồi đường chéo hình hộp chữ nhật (hình chiếu xiên) */
GeoAnim.register('ch09_ung_dung_pythagore', {
  bbox: [-2, 8.8, 14, -1.2],
  build: function (S, K) {
    var L = 6.5;
    var dd = S.value(2.5);
    var hh = function () { return Math.sqrt(L * L - dd.s.v * dd.s.v); };
    // ---- thang ----
    var ground = S.segment([-1, 0], [7, 0], { color: K.grey, width: 3 });
    var wall = S.segment([0, 0], [0, 7.8], { color: K.grey, width: 5 });
    var F = S.point(function () { return [dd.s.v, 0]; }, { color: K.green, label: '', labelDir: [0, -0.5] });
    var T = S.point(function () { return [0, hh()]; }, { color: K.blue, label: '', labelDir: [-0.5, 0] });
    var O = S.point([0, 0], { color: K.white, r: 3 });
    var lad = S.segment(F, T, { color: K.yellow, width: 5 });
    var tri = S.polygon([O, F, T], { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2 });
    var rt = S.angle(F, O, T, { right: true, r: 0.5, color: K.white, width: 2 });
    var lL = S.tex(function () { return [dd.s.v / 2 + 0.5, hh() / 2 + 0.4]; }, '6{,}5', { color: K.yellow, size: 0.9 });
    var lD = S.tex(function () { return [dd.s.v / 2, -0.7]; }, function () { return S.fmt(dd.s.v, 1); }, { color: K.green, size: 0.9 });
    var lH = S.tex(function () { return [-1.0, hh() / 2]; }, 'h', { color: K.blue, size: 1 });
    var e1 = S.tex([10, 6.3], 'h^2 = 6{,}5^2 - 2{,}5^2', { size: 1.05 });
    var e2 = S.tex([10, 5.1], 'h^2 = ' + S.fmt(L * L, 2) + ' - ' + S.fmt(6.25, 2) + ' = ' + S.fmt(L * L - 6.25, 0), { size: 1.05 });
    var e3 = S.tex([10, 3.9], 'h = ' + S.fmt(Math.sqrt(L * L - 6.25), 0) + ' \\text{ m}', { size: 1.3, color: K.blue });
    var live = S.tex([10, 6.3], function () { return 'd = ' + S.fmt(dd.s.v, 1) + '\\text{ m} \\Rightarrow h = ' + S.fmt(hh(), 2) + '\\text{ m}'; }, { size: 1.05, color: K.white });
    var live2 = S.tex([10, 5.0], function () { return 'd^2 + h^2 = ' + S.fmt(dd.s.v * dd.s.v + hh() * hh(), 2) + ' = 6{,}5^2'; }, { size: 1.05, color: K.yellow });
    // ---- hình hộp (hình chiếu xiên) ----
    var va = S.value(3), vb = S.value(4), vc = S.value(12);
    var sc = 0.55, ox = 0.5, oy = 0.5, k = 0.5 * 0.7071;
    function P(x, y, z) { return function () { return [ox + sc * (x(va.s.v, vb.s.v, vc.s.v) + k * y(va.s.v, vb.s.v, vc.s.v)), oy + sc * (z(va.s.v, vb.s.v, vc.s.v) + k * y(va.s.v, vb.s.v, vc.s.v))]; }; }
    var Z = function () { return 0; }, fa = function (a) { return a; }, fb = function (a, b) { return b; }, fc = function (a, b, c) { return c; };
    var pA = P(Z, Z, Z), pB = P(fa, Z, Z), pC = P(fa, fb, Z), pD = P(Z, fb, Z);
    var pA2 = P(Z, Z, fc), pB2 = P(fa, Z, fc), pC2 = P(fa, fb, fc), pD2 = P(Z, fb, fc);
    var ew = { color: K.white, width: 3 }, hw = { color: K.grey, width: 2, dash: 7 };
    var front = S.polygon([pA, pB, pB2, pA2], { color: K.white, width: 3, fill: K.white, fillOpacity: 0.06 });
    var top = S.polygon([pA2, pB2, pC2, pD2], { color: K.white, width: 3, fill: K.white, fillOpacity: 0.1 });
    var side = S.polygon([pB, pC, pC2, pB2], { color: K.white, width: 3, fill: K.white, fillOpacity: 0.06 });
    var hid = [S.segment(pA, pD, hw), S.segment(pD, pC, hw), S.segment(pD, pD2, hw)];
    var pts = [S.point(pA, { color: K.white, r: 3, label: 'A', labelDir: [-0.35, -0.3] }), S.point(pC, { color: K.white, r: 3, label: 'C', labelDir: [0.35, -0.3] }),
      S.point(pC2, { color: K.white, r: 3, label: "C'", labelDir: [0.4, 0.3] })];
    var base = S.polygon([pA, pB, pC, pD], { color: K.green, fill: K.green, fillOpacity: 0.18, width: 2 });
    var eD = S.segment(pA, pC, { color: K.green, width: 4 });
    var cc = S.segment(pC, pC2, { color: K.blue, width: 4 });
    var dg = S.segment(pA, pC2, { color: K.yellow, width: 4 });
    var tri3 = S.polygon([pA, pC, pC2], { color: K.yellow, fill: K.yellow, fillOpacity: 0.12, width: 1.5 });
    var tx = 9;
    var dims = S.tex([tx, 7.6], function () { return 'a = ' + S.fmt(va.s.v, 0) + ',\\; b = ' + S.fmt(vb.s.v, 0) + ',\\; c = ' + S.fmt(vc.s.v, 0); }, { size: 1.05, color: K.white });
    var l1 = S.tex([tx, 6.2], function () { return 'e^2 = a^2 + b^2 = ' + S.fmt(va.s.v * va.s.v + vb.s.v * vb.s.v, 0); }, { size: 1.05, color: K.green });
    var l2 = S.tex([tx, 4.9], function () { var e2 = va.s.v * va.s.v + vb.s.v * vb.s.v; return 'd^2 = e^2 + c^2 = ' + S.fmt(e2 + vc.s.v * vc.s.v, 0); }, { size: 1.05, color: K.yellow });
    var l3 = S.tex([tx, 3.5], function () { return 'd = \\sqrt{a^2+b^2+c^2} = ' + S.fmt(Math.sqrt(va.s.v * va.s.v + vb.s.v * vb.s.v + vc.s.v * vc.s.v), 2); }, { size: 1.05, color: K.yellow });
    var lc = S.tex([tx, 1.8], '\\text{Lập phương: } d = a\\sqrt{3}', { size: 1.15, color: K.yellow });

    S.step('Chiếc thang dài $6{,}5$ m dựa vào tường thẳng đứng, chân thang cách tường $2{,}5$ m. Thang, tường và mặt đất tạo thành một <b>tam giác vuông</b>.',
      [S.create([ground, wall]), S.create(O), S.create(lad, { delay: 0.6 }), S.fadeIn([F, T], { delay: 1 }), S.create(tri, { delay: 1.2 }), S.create(rt, { delay: 1.5 }),
       S.write(lL, { delay: 1.6 }), S.write(lD, { delay: 1.8 }), S.write(lH, { delay: 2 })]);
    S.step('Thang là <b>cạnh huyền</b>, nên $h^2 = 6{,}5^2 - 2{,}5^2 = 36$. Thang chạm tường ở độ cao $h = 6$ m.',
      [S.write(e1), S.write(e2, { delay: 1 }), S.write(e3, { delay: 2 })]);
    S.step('Kéo chân thang ra xa tường, thang tụt xuống: $d$ tăng thì $h$ giảm, nhưng $d^2 + h^2$ luôn bằng $6{,}5^2$.',
      [S.fadeOut([e1, e2, e3], { dur: 0.4 }), S.write(live, { delay: 0.5 }), S.write(live2, { delay: 0.8 }),
       S.set(dd, { v: 4.5 }, { dur: 2.5, delay: 1 }), S.set(dd, { v: 1.5 }, { dur: 3, delay: 3.7 }), S.set(dd, { v: 2.5 }, { dur: 1.5, delay: 6.9 })], { wait: 0.6 });
    S.step('Sang không gian: một <b>hình hộp chữ nhật</b> ba kích thước $a = 3$, $b = 4$, $c = 12$. Nét đứt là các cạnh bị khuất.',
      [S.fadeOut([ground, wall, O, F, T, lad, tri, rt, lL, lD, lH, live, live2], { dur: 0.6 }),
       S.create([front, side, top], { delay: 0.7, dur: 1.4 }), S.create(hid, { delay: 1.5 }), S.fadeIn(pts, { delay: 1.8 }), S.write(dims, { delay: 2 })]);
    S.step('Đường chéo đáy $AC$ là cạnh huyền của tam giác vuông có hai cạnh $a$, $b$: $e^2 = 9 + 16 = 25$, $e = 5$.',
      [S.create(base), S.create(eD, { delay: 0.6 }), S.write(l1, { delay: 1 })]);
    S.step('Đường chéo hộp $AC\'$ là cạnh huyền của tam giác vuông $ACC\'$ (góc vuông ở $C$), hai cạnh góc vuông là $e = 5$ và $c = 12$: $d^2 = 25 + 144 = 169$, nên $d = 13$.',
      [S.create(cc), S.create(tri3, { delay: 0.5 }), S.create(dg, { delay: 0.8 }), S.write(l2, { delay: 1.4 }), S.write(l3, { delay: 2.4 })]);
    S.step('Thay đổi kích thước: đường chéo luôn tính được từ $\\sqrt{a^2 + b^2 + c^2}$. Khi $a = b = c$, hộp thành hình lập phương.',
      [S.set(vc, { v: 5 }, { dur: 2.2 }), S.set(va, { v: 4 }, { dur: 2, delay: 2.4 }), S.set(vc, { v: 4 }, { dur: 1.5, delay: 4.6 }), S.write(lc, { delay: 5.2 })], { wait: 0.6 });
    S.step('<b>Tổng kết:</b> đường chéo hình hộp $d = \\sqrt{a^2 + b^2 + c^2}$, hình lập phương cạnh $a$ có $d = a\\sqrt{3}$. Mọi bài toán thực tế: tìm tam giác vuông rồi dùng Pythagore.',
      [S.indicate(l3, { dur: 1.2 }), S.indicate(lc, { delay: 0.4, dur: 1.2 })], { wait: 1.5 });
  }
});
