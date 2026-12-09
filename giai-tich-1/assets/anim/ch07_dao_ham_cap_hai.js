/* Hoạt hình ch07 bài 7: kiểm định đạo hàm cấp hai. f(x) = (x² − 1)²/2 */
GeoAnim.register('ch07_dao_ham_cap_hai', {
  bbox: [-4.6, 5.6, 6.2, -2.2], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return Math.pow(x * x - 1, 2) / 2; };
    var d2 = function (x) { return 6 * x * x - 2; };
    var g = S.graph(f, -1.8, 1.8, { color: K.blue, width: 3.5 });
    var gl = S.tex([-4.4, 5.0], 'f(x) = \\dfrac{(x^2 - 1)^2}{2}', { color: K.blue, size: 0.9, anchor: 'left' });
    var fd = S.tex([-4.4, 4.0], "f'(x) = 2x(x-1)(x+1)", { color: K.white, size: 0.85, anchor: 'left' });
    var pts = [-1, 0, 1].map(function (c) { return S.point([c, f(c)], { color: K.yellow, r: 6 }); });
    var sd = S.tex([-4.4, 3.1], "f''(x) = 6x^2 - 2", { color: K.white, size: 0.85, anchor: 'left' });
    var par = function (c, col) { return S.graph(function (x) { return f(c) + d2(c) / 2 * (x - c) * (x - c); }, c - 0.8, c + 0.8, { color: col, width: 3, dash: 6 }); };
    var hz = function (c) { return S.line([c, f(c)], [c + 1, f(c)], { color: K.orange, width: 2 }); };
    var p1 = par(1, K.green), p0 = par(0, K.red), pm = par(-1, K.green);
    var h1 = hz(1), h0 = hz(0), hm = hz(-1);
    var e1 = S.tex([2.3, 3.8], function () { return "f''(1) = " + S.fmt(d2(1), 0) + " > 0"; }, { color: K.green, size: 0.8, anchor: 'left' });
    var e0 = S.tex([2.3, 3.0], function () { return "f''(0) = " + S.fmt(d2(0), 0) + " < 0"; }, { color: K.red, size: 0.8, anchor: 'left' });
    var em = S.tex([2.3, 2.2], function () { return "f''(-1) = " + S.fmt(d2(-1), 0) + " > 0"; }, { color: K.green, size: 0.8, anchor: 'left' });
    var cm = S.text([1.4, -0.45], 'cực tiểu', { color: K.green, size: 0.8 }), c0 = S.text([0, 1.9], 'cực đại', { color: K.red, size: 0.8 }), cm2 = S.text([-1.4, -0.45], 'cực tiểu', { color: K.green, size: 0.8 });
    var w = S.tex([-4.4, -1.2], "f''(c) = 0: \\text{ chưa kết luận; } y = x^4 \\text{ có cực tiểu, } y = x^3 \\text{ không có cực trị}", { color: K.yellow, size: 0.7, anchor: 'left' });

    S.step('Xét $f(x) = \\dfrac{(x^2-1)^2}{2}$. Ta đã biết cách tìm cực trị bằng xét dấu $f\'$; giờ dùng cách nhanh hơn với $f\'\'$.',
      [S.create(g, { dur: 1.6 }), S.write(gl, { delay: 1 })]);
    S.step('Điểm tới hạn: $f\'(x) = 2x(x-1)(x+1) = 0$ cho $x = -1,\\ 0,\\ 1$ (các điểm vàng, tiếp tuyến nằm ngang).',
      [S.write(fd), S.create(pts, { delay: 0.8, dur: 0.6 })]);
    S.step('Tính đạo hàm cấp hai: $f\'\'(x) = 6x^2 - 2$. Ta sẽ xét dấu $f\'\'$ tại từng điểm tới hạn.',
      [S.write(sd)]);
    S.step('Tại $x = 1$: $f\'(1) = 0$ và $f\'\'(1) = 4 > 0$. Đồ thị <b>cong lên</b> như đáy chén (parabol xanh): đó là <b>cực tiểu</b>.',
      [S.create(h1, { dur: 0.6 }), S.create(p1, { dur: 1.2, delay: 0.4 }), S.write(e1, { delay: 0.8 }), S.fadeIn(cm, { delay: 1.4 })]);
    S.step('Tại $x = 0$: $f\'\'(0) = -2 < 0$. Đồ thị <b>cong xuống</b> như chóp mũ (parabol đỏ): đó là <b>cực đại</b>.',
      [S.create(h0, { dur: 0.6 }), S.create(p0, { dur: 1.2, delay: 0.4 }), S.write(e0, { delay: 0.8 }), S.fadeIn(c0, { delay: 1.4 })]);
    S.step('Tại $x = -1$: $f\'\'(-1) = 4 > 0$, lại là <b>cực tiểu</b> (đối xứng với $x = 1$).',
      [S.create(hm, { dur: 0.6 }), S.create(pm, { dur: 1.2, delay: 0.4 }), S.write(em, { delay: 0.8 }), S.fadeIn(cm2, { delay: 1.4 })]);
    S.step('<b>Dấu hiệu thứ hai:</b> nếu $f\'(c) = 0$ thì $f\'\'(c) > 0$ cho cực tiểu, $f\'\'(c) < 0$ cho cực đại.',
      [S.indicate([e1, e0, em], { dur: 1.2 })]);
    S.step('Khi $f\'\'(c) = 0$ phép thử <b>không kết luận được</b>: cả $y = x^4$ (có cực tiểu) lẫn $y = x^3$ (không có cực trị) đều có $y\'\'(0) = 0$. Lúc đó quay về xét dấu $f\'$.',
      [S.fadeIn(w), S.indicate(w, { delay: 0.8 })], { wait: 1.5 });
  }
});
