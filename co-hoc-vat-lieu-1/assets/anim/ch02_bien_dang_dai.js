/* Chương 2 bài 4: độ giãn chia chiều dài; biến dạng không đều; hình học đòn cứng. */
GeoAnim.register('ch02_bien_dang_dai', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var d = S.value(0);
    var thanh = function (y, L, f, color) {
      return S.polygon(function () { var x1 = -6 + L + f() ; return [[-6, y - 0.3], [x1, y - 0.3], [x1, y + 0.3], [-6, y + 0.3]]; }, { color: color, fill: color, fillOpacity: 0.3 });
    };
    var tuong = S.segment([-6, -1], [-6, 3.4], { color: K.grey, width: 6 });
    var T1 = thanh(2.3, 5, function () { return d.s.v; }, K.blue), T2 = thanh(0.3, 10, function () { return d.s.v; }, K.teal);
    var g1 = S.segment([-1, 1.6], [-1, 3], { color: K.grey, dash: 6, width: 2 }), g2 = S.segment([4, -0.4], [4, 1], { color: K.grey, dash: 6, width: 2 });
    var l1 = S.tex([-3.5, 3.1], 'L = 1\\,\\text{m}', { color: K.blue }), l2 = S.tex([-1, 1.1], 'L = 2\\,\\text{m}', { color: K.teal });
    var dd = S.tex([6.3, 2.3], function () { return '\\delta = ' + S.fmt(2 * d.s.v, 1) + '\\,\\text{mm}'; }, { color: K.yellow });
    S.step('Hai thanh cùng vật liệu, dài $1$ m và $2$ m.', [S.create([tuong, T1, T2, g1, g2]), S.write([l1, l2], { delay: 0.8 })]);
    S.step('Kéo cho mỗi thanh dài thêm đúng $\\delta = 2$ mm (vẽ phóng đại). Thanh nào bị "căng" hơn?', [S.write(dd), S.set(d, { v: 1 }, { dur: 2, delay: 0.5 })]);
    var e1 = S.tex([-3.3, -1.8], '\\varepsilon_1 = \\frac{2}{1000} = 0{,}002', { color: K.blue, size: 1.1 }), e2 = S.tex([3.3, -1.8], '\\varepsilon_2 = \\frac{2}{2000} = 0{,}001', { color: K.teal, size: 1.1 });
    S.step('Chia độ giãn cho chiều dài ban đầu: thanh ngắn bị giãn <b>gấp đôi</b> trên mỗi mm.', [S.write(e1), S.write(e2, { delay: 0.8 })]);
    var ct = S.tex([0, -3.6], '\\varepsilon = \\frac{\\delta}{L} \\quad (\\text{mm/mm, không thứ nguyên})', { color: K.yellow, size: 1.2 });
    S.step('Đó là <b>biến dạng dài</b> trung bình.', [S.write(ct)]);
    var cu = [tuong, T1, T2, g1, g2, l1, l2, dd, e1, e2, ct];
    var s = S.value(0), x0 = [-6, -4, -2, 0, 2, 4], u = function (i) { return 0.07 * i * i * s.s.v; };
    var day = S.polygon(function () { var x = 4 + u(5); return [[-6, 1.4], [x, 1.4], [x, 2.4], [-6, 2.4]]; }, { color: K.white, fill: K.grey, fillOpacity: 0.25 });
    var vach = x0.map(function (x, i) { return S.segment(function () { return [x + u(i), 1.4]; }, function () { return [x + u(i), 2.4]; }, { color: K.yellow, width: 4 }); });
    var t2 = S.tex([-1, 0.4], function () { return '\\text{các ô ban đầu bằng nhau, sau khi kéo không còn bằng}'; }, { color: K.muted });
    S.step('Nếu biến dạng <b>không đều</b> thì vạch chia trên thanh giãn ra mỗi nơi một khác.', [S.fadeOut(cu), S.create([day].concat(vach), { delay: 0.8 }), S.set(s, { v: 1 }, { dur: 2, delay: 2 }), S.write(t2, { delay: 3.5 })]);
    var du = S.tex([0, -1.4], '\\varepsilon(x) = \\lim_{\\Delta x \\to 0}\\frac{\\Delta u}{\\Delta x} = \\frac{du}{dx}', { color: K.yellow, size: 1.25 });
    S.step('Biến dạng tại một điểm là đạo hàm của chuyển vị $u(x)$.', [S.write(du), S.indicate(vach[5], { delay: 1 })]);
    var q = S.value(0), A = [-6, -1], L = 8;
    var yB = function (x) { return -1 - 1.4 * q.s.v * x / L; };
    var coc = S.circle(A, 0.18, { color: K.white, fill: K.white });
    var don = S.segment(A, function () { return [-6 + L, yB(L)]; }, { color: K.white, width: 8 });
    var day1 = S.segment([-2, 3], function () { return [-2, yB(4)]; }, { color: K.blue, width: 5 }), day2 = S.segment([2, 3], function () { return [2, yB(8)]; }, { color: K.green, width: 5 });
    var tran = S.segment([-3, 3], [3, 3], { color: K.grey, width: 6 });
    var k1 = S.tex([-2.7, 1], '\\delta_1', { color: K.blue }), k2 = S.tex([3.6, 1], '\\delta_2 = 2\\delta_1', { color: K.green });
    var day3 = S.segment([-2, -1], [2, -1], { color: K.grey, dash: 8, width: 2 });
    S.step('Trong hệ thanh, độ giãn do <b>hình học</b> quyết định. Đòn cứng quay quanh chốt.', [S.fadeOut([day, t2, du].concat(vach)), S.create([tran, coc, don, day1, day2, day3], { delay: 0.8 }), S.set(q, { v: 1 }, { dur: 2, delay: 2.2 })]);
    var tl = S.tex([0, -3.8], '\\delta_i \\propto x_i, \\qquad \\varepsilon_i = \\frac{\\delta_i}{L_i}', { color: K.yellow, size: 1.25 });
    S.step('Dây càng xa chốt thì giãn càng nhiều, tỉ lệ với khoảng cách. Rồi chia cho chiều dài của chính dây đó.', [S.write([k1, k2]), S.write(tl, { delay: 1 })], { wait: 1.5 });
  }
});
