/* Hoạt hình ch07 bài 3: ba số đọc → εx, εy, γ → vòng tròn Mohr → ε1, ε2 và phương chính. */
GeoAnim.register('ch07_b3', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, e = { x: 420, y: -180, g: -360 }, p = VL.chinhE(e), k = 0.0075, x0 = 1.9, y0 = -0.3;
    var P = function (v, g2) { return [x0 + k * v, y0 - k * g2]; };
    var L = { anchor: 'left' }, so = [S.tex([-7.6, 4], '\\varepsilon_a=420,\\ \\varepsilon_b=-60,\\ \\varepsilon_c=-180', { color: K.white, size: 1.05, anchor: 'left' })];
    var bd = S.tex([-7.6, 2.8], '\\varepsilon_x=420,\\ \\varepsilon_y=-180,\\ \\gamma_{xy}=-360', { color: K.blue, size: 1.05, anchor: 'left' });
    var truc = [S.arrow([-0.9, y0], [7.4, y0], { color: K.grey, width: 2 }), S.arrow([x0, 3], [x0, -4], { color: K.grey, width: 2 })];
    var tt = [S.tex([7.6, y0 + 0.4], '\\varepsilon', { color: K.grey }), S.tex([x0 + 0.6, -4.1], '\\gamma/2', { color: K.grey })];
    var X = P(e.x, e.g / 2), Y = P(e.y, -e.g / 2), C = P(p.C, 0), R = k * p.R;
    var pX = S.point(X, { color: K.orange, r: 7 }), pY = S.point(Y, { color: K.orange, r: 7 });
    var tX = S.tex([X[0] + 1.2, X[1] + 0.35], 'X(420;\\,-180)', { color: K.orange, size: 0.95 }), tY = S.tex([Y[0] - 1.2, Y[1] - 0.35], 'Y(-180;\\,180)', { color: K.orange, size: 0.95 });
    var day = S.segment(X, Y, { color: K.orange, width: 3 }), pC = S.point(C, { color: K.white, r: 6 });
    var tron = S.circle(C, R, { color: K.blue, width: 4 });
    var p1 = S.point(P(p.e1, 0), { color: K.green, r: 8 }), p2 = S.point(P(p.e2, 0), { color: K.green, r: 8 });
    var t1 = S.tex([P(p.e1, 0)[0] + 0.6, y0 - 0.5], '\\varepsilon_1', { color: K.green }), t2 = S.tex([P(p.e2, 0)[0] - 0.6, y0 - 0.5], '\\varepsilon_2', { color: K.green });
    var kq = S.tex([-7.6, 1.6], '\\varepsilon_{1,2}=' + S.fmt(p.C, 0) + '\\pm ' + S.fmt(p.R, 0), { color: K.green, size: 1.2, anchor: 'left' });
    var kq2 = S.tex([-7.6, 0.6], '\\gamma_{max}=2R=' + S.fmt(p.gmax, 0), { color: K.purple, size: 1.2, anchor: 'left' });
    var ban = S.segment(C, P(p.C, p.R), { color: K.purple, width: 4 });
    var o = [-4.8, -2.4], u = [Math.cos(p.t1 * D), Math.sin(p.t1 * D)];
    var vuong = S.polygon([[o[0] - 1.1, o[1] - 1.1], [o[0] + 1.1, o[1] - 1.1], [o[0] + 1.1, o[1] + 1.1], [o[0] - 1.1, o[1] + 1.1]], { color: K.grey, fill: K.grey, fillOpacity: 0.15, width: 2 });
    var truc1 = S.segment([o[0] - 2.2 * u[0], o[1] - 2.2 * u[1]], [o[0] + 2.2 * u[0], o[1] + 2.2 * u[1]], { color: K.green, width: 4 });
    var truc2 = S.segment([o[0] + 1.8 * u[1], o[1] - 1.8 * u[0]], [o[0] - 1.8 * u[1], o[1] + 1.8 * u[0]], { color: K.green, width: 3, dash: 8 });
    var xx = S.segment(o, [o[0] + 2.5, o[1]], { color: K.grey, width: 2, dash: 6 });
    var tg = S.tex([o[0] + 3, o[1] - 0.8], '\\theta_p=' + S.fmt(p.t1, 1) + '^\\circ', { color: K.yellow });
    S.step('Hoa 45° cho ba số đọc (đơn vị $\\mu\\varepsilon$).', [S.write(so)]);
    S.step('Đổi ngay ra ba thành phần trong hệ trục $x, y$.', [S.write(bd)]);
    S.step('Lập mặt phẳng Mohr: $\\varepsilon$ sang phải, $\\gamma/2$ dương hướng <b>xuống</b>. Chú ý <b>chia đôi</b> góc trượt.', [S.create(truc), S.write(tt, { delay: 0.6 })]);
    S.step('Đánh dấu $X(\\varepsilon_x;\\ \\gamma_{xy}/2)$ và $Y(\\varepsilon_y;\\ -\\gamma_{xy}/2)$.', [S.create([pX, pY]), S.write([tX, tY], { delay: 0.5 })]);
    S.step('Đoạn $XY$ cắt trục $\\varepsilon$ tại tâm; vẽ đường tròn đường kính $XY$.', [S.create(day), S.create(pC, { delay: 0.6 }), S.create(tron, { delay: 0.9, dur: 1.8 })]);
    S.step('Hai giao điểm với trục $\\varepsilon$ là hai <b>biến dạng chính</b>.', [S.create([p1, p2]), S.write([t1, t2]), S.write(kq, { delay: 0.6 })]);
    S.step('Bán kính là $\\gamma_{max}/2$, nên $\\gamma_{max} = 2R$.', [S.create(ban), S.write(kq2)]);
    S.step('Trên mặt vật, phương $\\varepsilon_1$ quay $\\theta_p$ so với trục $x$ (âm: theo chiều kim đồng hồ).', [S.create(vuong), S.create(xx), S.create([truc1, truc2], { delay: 0.6 }), S.write(tg, { delay: 1 })], { wait: 1.5 });
  }
});
