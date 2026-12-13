/* Hoạt hình ch12 bài 2: nhân đơn thức với đa thức bằng mô hình diện tích */
GeoAnim.register('ch12_nhan_don_thuc', {
  bbox: [-1.5, 5.5, 9.5, -3],
  build: function (S, K) {
    var X = 1.6, u = 0.4, W1 = 3 * X, W2 = 5 * u, H = 2 * X;
    var rect = S.polygon([[0, 0], [W1 + W2, 0], [W1 + W2, H], [0, H]], { color: K.white, width: 3 });
    var cut = S.segment([W1, 0], [W1, H], { color: K.white, dash: 6, width: 2 });
    var lw = S.tex([W1 / 2, H + 0.5], '3x', { color: K.blue, size: 0.95 });
    var lw2 = S.tex([W1 + W2 / 2, H + 0.5], '5', { color: K.green, size: 0.95 });
    var lh = S.tex([-0.7, H / 2], '2x', { color: K.yellow, size: 0.95 });
    var sq = [], st = [], r, c;
    for (r = 0; r < 2; r++) for (c = 0; c < 3; c++) sq.push(S.polygon([[c * X, r * X], [(c + 1) * X, r * X], [(c + 1) * X, (r + 1) * X], [c * X, (r + 1) * X]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 1.5 }));
    for (r = 0; r < 2; r++) for (c = 0; c < 5; c++) st.push(S.polygon([[W1 + c * u, r * X], [W1 + (c + 1) * u, r * X], [W1 + (c + 1) * u, (r + 1) * X], [W1 + c * u, (r + 1) * X]], { color: K.green, fill: K.green, fillOpacity: 0.4, width: 1.2 }));
    var a1 = S.tex([W1 / 2, -0.6], '2x \\cdot 3x = ' + (2 * 3) + 'x^2', { color: K.blue, size: 0.95 });
    var a2 = S.tex([W1 + W2 / 2 + 0.3, -0.6], '2x \\cdot 5 = ' + (2 * 5) + 'x', { color: K.green, size: 0.95 });
    var eq = S.tex([3.4, -1.7], '2x(3x + 5) = ' + (2 * 3) + 'x^2 + ' + (2 * 5) + 'x', { color: K.yellow, size: 1.2 });
    var k1 = 3 * -2, ex = 2 + 1, ey = 1 + 3;
    var m1 = S.tex([3.4, 4.2], '(3x^2y)(-2xy^3)', { size: 1.2 });
    var m2 = S.tex([3.4, 2.8], '= (3 \\cdot (-2))\\,(x^{2+1})\\,(y^{1+3})', { size: 1.05 });
    var m3 = S.tex([3.4, 1.4], '= ' + k1 + 'x^{' + ex + '}y^{' + ey + '}', { size: 1.3, color: K.yellow });
    S.step('Mảnh vườn hình chữ nhật cao $2x$, dài $3x + 5$. Diện tích là bao nhiêu?',
      [S.create(rect, { dur: 1.4 }), S.write(lh, { delay: 0.8 }), S.write(lw, { delay: 1 }), S.write(lw2, { delay: 1.1 })]);
    S.step('Chia hình thành hai phần: phần dài $3x$ và phần dài $5$.',
      [S.create(cut)]);
    S.step('Phần xanh dương gồm $2 \\times 3 = 6$ ô vuông $x \\times x$: diện tích $6x^2$.',
      [S.lag(S.fadeIn(sq, { scale: 0.2, dur: 0.5 }), 0.1), S.write(a1, { delay: 1 })]);
    S.step('Phần xanh lá gồm $2 \\times 5 = 10$ dải $x \\times 1$: diện tích $10x$.',
      [S.lag(S.fadeIn(st, { scale: 0.2, dur: 0.4 }), 0.07), S.write(a2, { delay: 1 })]);
    S.step('Cộng hai phần: $2x(3x + 5) = 6x^2 + 10x$. Đó là <b>tính chất phân phối</b>: nhân với <i>từng</i> hạng tử.',
      [S.write(eq), S.indicate(rect, { delay: 0.6 })]);
    S.step('Với đơn thức: nhân hệ số, <b>cộng số mũ</b> của cùng một biến.',
      [S.fadeOut([rect, cut, lw, lw2, lh, a1, a2, eq].concat(sq, st), { dur: 0.6 }), S.write(m1, { delay: 0.7 }), S.write(m2, { delay: 1.7 }), S.write(m3, { delay: 2.7 })]);
    S.step('<b>Tóm lại:</b> $A(B + C) = AB + AC$; nhân đơn thức thì nhân hệ số và cộng số mũ.',
      [S.indicate(m3, { dur: 1.2 })], { wait: 1.5 });
  }
});
