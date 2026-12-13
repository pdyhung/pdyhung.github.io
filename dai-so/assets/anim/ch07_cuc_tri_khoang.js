/* Hoạt hình ch07 bài 7: cực đại, cực tiểu, khoảng đồng biến, nghịch biến, khoảng dương, âm */
GeoAnim.register('ch07_cuc_tri_khoang', {
  bbox: [-3.2, 4, 8.8, -3.5], axes: 'numbers',
  build: function (S, K) {
    var bg = K.bg || '#0f1117';
    var f = function (x) { return x * x * x / 3 - x; };
    var s3 = Math.sqrt(3), M = f(-1), m = f(1), E = f(2.5);
    var g = S.graph(f, -2.5, 2.5, { color: K.blue, width: 3 });
    var ftex = S.tex([3.1, 3.2], 'f(x) = \\dfrac{x^3}{3} - x', { color: K.blue, size: 1, anchor: 'left' });
    var tx = S.value(-2.5);
    var up = function () { return tx.s.v * tx.s.v - 1 > 0; };
    var ball = S.point(function () { return [tx.s.v, f(tx.s.v)]; }, { color: function () { return up() ? K.green : K.red; }, r: 7 });
    var st1 = S.tex([3.1, 2.0], '\\text{đồng biến: đồ thị đi lên}', { color: K.green, size: 0.9, anchor: 'left', visible: up });
    var st2 = S.tex([3.1, 2.0], '\\text{nghịch biến: đồ thị đi xuống}', { color: K.red, size: 0.9, anchor: 'left', visible: function () { return !up(); } });
    var gA = S.graph(f, -2.5, -1, { color: K.green, width: 4.5 });
    var gB = S.graph(f, -1, 1, { color: K.red, width: 4.5 });
    var gC = S.graph(f, 1, 2.5, { color: K.green, width: 4.5 });
    var inc = S.tex([3.1, 1.2], '[-2{,}5;\\ -1] \\cup [1;\\ 2{,}5]\\ \\text{đồng biến}', { color: K.green, size: 0.85, anchor: 'left' });
    var dec = S.tex([3.1, 0.4], '[-1;\\ 1]\\ \\text{nghịch biến}', { color: K.red, size: 0.85, anchor: 'left' });
    var Pm = S.point([-1, M], { color: K.yellow, r: 7, label: '\\text{cực đại}', labelDir: [-0.2, 0.7] });
    var Pn = S.point([1, m], { color: K.yellow, r: 7, label: '\\text{cực tiểu}', labelDir: [0.2, -0.7] });
    var hm = S.segment([-1.6, M], [-0.4, M], { color: K.yellow, dash: 6, width: 2 });
    var hn = S.segment([0.4, m], [1.6, m], { color: K.yellow, dash: 6, width: 2 });
    var rel = S.tex([3.1, -0.8], 'f(-1) \\approx ' + S.fmt(M, 2) + ',\\ f(1) \\approx ' + S.fmt(m, 2), { color: K.yellow, size: 0.85, anchor: 'left' });
    var Emax = S.point([2.5, E], { color: K.orange, r: 7 });
    var Emin = S.point([-2.5, -E], { color: K.pink, r: 7 });
    var lmax = S.segment([-2.5, E], [2.5, E], { color: K.orange, dash: 8, width: 2 });
    var lmin = S.segment([-2.5, -E], [2.5, -E], { color: K.pink, dash: 8, width: 2 });
    var tmax = S.tex([3.1, -1.8], '\\text{GTLN} = f(2{,}5) \\approx ' + S.fmt(E, 2), { color: K.orange, size: 0.85, anchor: 'left' });
    var tmin = S.tex([3.1, -2.6], '\\text{GTNN} = f(-2{,}5) \\approx ' + S.fmt(-E, 2), { color: K.pink, size: 0.85, anchor: 'left' });
    var note = S.tex([3.1, 2.0], 'f(-1) \\approx ' + S.fmt(M, 2) + ' < ' + S.fmt(E, 2) + ' = \\text{GTLN}', { color: K.white, size: 0.85, anchor: 'left' });
    var pos = [S.segment([-s3, 0], [0, 0], { color: K.teal, width: 7 }), S.segment([s3, 0], [2.5, 0], { color: K.teal, width: 7 })];
    var neg = [S.segment([-2.5, 0], [-s3, 0], { color: K.purple, width: 7 }), S.segment([0, 0], [s3, 0], { color: K.purple, width: 7 })];
    var z1 = S.point([-s3, 0], { color: K.white, r: 5 }), z2 = S.point([0, 0], { color: K.white, r: 5 }), z3 = S.point([s3, 0], { color: K.white, r: 5 });
    var tpos = S.tex([3.1, 1.4], 'f(x) > 0:\\ \\text{trên trục hoành}', { color: K.teal, size: 0.85, anchor: 'left' });
    var tneg = S.tex([3.1, 0.6], 'f(x) < 0:\\ \\text{dưới trục hoành}', { color: K.purple, size: 0.85, anchor: 'left' });
    var tz = S.tex([3.1, -1.0], 'f(x) = 0 \\iff x = 0,\\ \\pm\\sqrt{3}', { color: K.white, size: 0.85, anchor: 'left' });
    var sum = S.tex([3.1, 3.0], '\\text{đỉnh, đáy} \\ne \\text{cao nhất, thấp nhất}', { color: K.yellow, size: 0.85, anchor: 'left' });

    S.step('Một con đường đèo lên xuống như đồ thị $f(x) = \\dfrac{x^3}{3} - x$ với $x \\in [-2{,}5;\\ 2{,}5]$. Một người đi từ trái sang phải.',
      [S.create(g, { dur: 1.6 }), S.write(ftex, { delay: 0.8 })]);
    S.step('Đoạn đi lên (xanh) là đồng biến, đoạn đi xuống (đỏ) là nghịch biến.',
      [S.fadeIn([ball, st1, st2]), S.set(tx, { v: 2.5, dur: 6, delay: 0.4, ease: 'inOut' })]);
    S.step('Ba đoạn: đồng biến trên $[-2{,}5;\\ -1]$, nghịch biến trên $[-1;\\ 1]$, rồi lại đồng biến trên $[1;\\ 2{,}5]$.',
      [S.fadeOut([ball, st1, st2]), S.create([gA, gB, gC], { dur: 1.2 }), S.write(inc, { delay: 1 }), S.write(dec, { delay: 1.6 })]);
    S.step('Chỗ đổi chiều: đồng biến sang nghịch biến là <b>đỉnh đồi</b> (cực đại tương đối), nghịch biến sang đồng biến là <b>đáy thung lũng</b> (cực tiểu tương đối).',
      [S.fadeIn([Pm, Pn], { delay: 0.3 }), S.create([hm, hn], { delay: 0.8 }), S.write(rel, { delay: 1.2 })]);
    S.step('Nhưng đỉnh đồi chưa chắc cao nhất cả đoạn: giá trị lớn nhất và nhỏ nhất (cực trị tuyệt đối) ở hai đầu mút, cao hơn hẳn đỉnh đồi.',
      [S.fadeOut([inc, dec, rel]), S.fadeIn([Emax, Emin], { delay: 0.3 }), S.create([lmax, lmin], { delay: 0.8 }), S.write(tmax, { delay: 1.2 }), S.write(tmin, { delay: 1.8 }), S.write(note, { delay: 2 })]);
    S.step('Khoảng dương, khoảng âm: đồ thị nằm trên trục hoành thì $f(x) > 0$ (xanh ngọc), nằm dưới thì $f(x) < 0$ (tím), ngăn cách bởi các giao điểm.',
      [S.fadeOut([lmax, lmin, Emax, Emin, tmax, tmin, note, hm, hn, Pm, Pn]), S.create(pos, { delay: 0.4 }), S.create(neg, { delay: 0.8 }), S.fadeIn([z1, z2, z3], { delay: 1 }), S.write(tpos, { delay: 1.2 }), S.write(tneg, { delay: 1.8 }), S.write(tz, { delay: 2.4 })]);
    S.step('Tổng kết: đỉnh/đáy chỉ là <b>cao nhất/thấp nhất ở gần</b>; còn cao nhất/thấp nhất cả đoạn phải xét luôn các đầu mút.',
      [S.fadeOut([tpos, tneg, tz, ftex]), S.write(sum, { delay: 0.4 }), S.indicate(sum, { delay: 1.3 })], { wait: 1.5 });
  }
});
