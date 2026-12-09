/* Hoạt hình ch11 bài 5: khi nào nên lấy tích phân theo y */
GeoAnim.register('ch11_theo_truc_y', {
  bbox: [-1.2, 3.0, 8.2, -2.6], axes: 'numbers',
  build: function (S, K) {
    var A = 0, n = 400; for (var i = 0; i < n; i++) { var y = -1 + (i + 0.5) * 3 / n; A += (y + 2 - y * y) * 3 / n; }
    var par = S.path((function () { var p = []; for (var i = 0; i <= 100; i++) { var y = -1.6 + 3.3 * i / 100; p.push([y * y, y]); } return p; })(), { color: K.orange, width: 3 });
    var lin = S.segment([0.6, -1.4], [4.8, 2.8], { color: K.blue, width: 3 });
    var lp = S.tex([2.7, -1.75], 'x = y^2', { color: K.orange, size: 0.8, anchor: 'left' });
    var ll = S.tex([3.4, 0.9], 'x = y + 2', { color: K.blue, size: 0.8, anchor: 'left' });
    var reg = S.polygon((function () { var p = [], i, y; for (i = 0; i <= 80; i++) { y = -1 + 3 * i / 80; p.push([y + 2, y]); } for (i = 80; i >= 0; i--) { y = -1 + 3 * i / 80; p.push([y * y, y]); } return p; })(), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.35 });
    var P1 = S.point([1, -1], { color: K.yellow, label: '(1; -1)', labelDir: [-0.1, -0.4] });
    var P2 = S.point([4, 2], { color: K.yellow, label: '(4; 2)', labelDir: [-0.7, 0.3] });
    var v1 = S.polygon([[0.45, -Math.sqrt(0.5)], [0.55, -Math.sqrt(0.5)], [0.55, Math.sqrt(0.5)], [0.45, Math.sqrt(0.5)]], { color: K.red, width: 2, fill: K.red, fillOpacity: 0.4 });
    var v2 = S.polygon([[2.45, 0.5], [2.55, 0.5], [2.55, Math.sqrt(2.5)], [2.45, Math.sqrt(2.5)]], { color: K.red, width: 2, fill: K.red, fillOpacity: 0.4 });
    var Y = S.value(-0.5), w = 0.1;
    var hs = S.polygon(function () { var y = Y.s.v; return [[y * y, y - w / 2], [y + 2, y - w / 2], [y + 2, y + w / 2], [y * y, y + w / 2]]; }, { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.5 });
    var e0 = S.text([6.4, -0.4], 'dải dọc: 2 công thức', { color: K.red, size: 0.75 });
    var e1 = S.tex([6.6, 2.5], '\\text{phải} - \\text{trái}', { color: K.yellow, size: 0.85 });
    var e2 = S.tex([6.6, 1.6], 'S = \\int_{-1}^{2} (y + 2 - y^2)\\,dy', { color: K.green, size: 0.75 });
    var e3 = S.tex([6.6, 0.8], '= \\tfrac{9}{2} = ' + S.fmt(A, 1), { color: K.yellow, size: 0.85 });
    S.step('Miền giữa parabol $x = y^2$ (cam) và đường thẳng $x = y + 2$ (xanh). Hai đường cho sẵn dạng “$x$ theo $y$”.',
      [S.create([par, lin], { dur: 1.5 }), S.fadeIn([lp, ll], { delay: 1 })]);
    S.step('Giao điểm: $y^2 = y + 2 \\iff y = -1$ hoặc $y = 2$, tức là $(1; -1)$ và $(4; 2)$.',
      [S.create([P1, P2]), S.fadeIn(reg, { delay: 0.5 })]);
    S.step('Nếu cắt bằng dải <b>dọc</b>: với $x < 1$ đáy dải là nhánh dưới parabol, với $x > 1$ đáy dải là đường thẳng. Phải tách hai tích phân, khá rườm rà.',
      [S.create([v1, v2]), S.fadeIn(e0, { delay: 0.8 })]);
    S.step('Đổi cách nhìn: dùng dải <b>ngang</b> tại độ cao $y$. Đầu phải luôn ở đường thẳng, đầu trái luôn ở parabol.',
      [S.fadeOut([v1, v2, e0]), S.fadeIn(hs, { delay: 0.4 }), S.set(Y, { v: 1.6 }, { delay: 0.8, dur: 2 })]);
    S.step('Độ dài dải ngang = <b>phải trừ trái</b> $= (y + 2) - y^2$, cùng một công thức cho mọi $y \\in [-1; 2]$.',
      [S.write(e1), S.set(Y, { v: -0.6 }, { dur: 1.5 })]);
    S.step('Diện tích là tích phân theo $y$, cận là tung độ giao điểm.',
      [S.write(e2), S.write(e3, { delay: 1.2 })]);
    S.step('Ghi nhớ: dải dọc → $\\int (\\text{trên} - \\text{dưới})\\,dx$; dải ngang → $\\int (\\text{phải} - \\text{trái})\\,dy$. Chọn cách cho ít tích phân nhất.',
      [S.indicate(reg, { dur: 1.2 }), S.indicate(e3, { delay: 0.6 })], { wait: 1.5 });
  }
});
