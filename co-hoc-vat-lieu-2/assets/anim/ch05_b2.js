/* Hoạt hình ch05 bài 2: vặn dần trục đặc đàn dẻo. */
GeoAnim.register('ch05_b2', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var m = S.value(0.01), c = [-4.4, 0.9], R = 2.5;
    var ry = function () { return Math.min(1, 1 / m.s.v); };
    var vanh = function () { var a = Math.max(ry(), 0.001); return S.circlePts(c, R, 0, 2 * Math.PI, 72).concat(S.circlePts(c, a * R, 0, 2 * Math.PI, 72).reverse()); };
    var deo = S.polygon(vanh, { color: K.red, fill: K.red, fillOpacity: 0.4, width: 0, visible: function () { return m.s.v > 1.001; } });
    var loi = S.polygon(function () { return S.circlePts(c, ry() * R, 0, 2 * Math.PI, 72); }, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 2 });
    var ngoai = S.circle(c, R, { color: K.white, width: 3 });
    /* đồ thị tau(rho) */
    var ox = 0.4, oy = -1.2, W = 6, H = 3.6, X = function (x) { return ox + x * W; }, Y = function (y) { return oy + y * H; };
    var tr = [S.arrow([ox, oy], [ox + W + 0.5, oy], { color: K.grey, width: 2 }), S.arrow([ox, oy], [ox, Y(1.25)], { color: K.grey, width: 2 })];
    var nhan = [S.tex([ox + W + 0.45, oy - 0.4], '\\rho', { color: K.grey }), S.tex([ox + 0.35, Y(1.25)], '\\tau', { color: K.grey }), S.tex([X(1), oy - 0.4], 'r', { color: K.grey }), S.tex([ox - 0.5, Y(1)], '\\tau_{ch}', { color: K.orange })];
    var vach = S.segment([ox, Y(1)], [X(1), Y(1)], { color: K.grey, width: 1.5, dash: 8 });
    var pb = S.polyline(function () { var v = m.s.v; return v <= 1 ? [[ox, oy], [X(1), Y(v)]] : [[ox, oy], [X(1 / v), Y(1)], [X(1), Y(1)]]; }, { color: K.orange, width: 5 });
    var kT = function () { var v = m.s.v; return v <= 1 ? v : 4 / 3 - Math.pow(1 / v, 3) / 3; };
    var so = S.tex([0, -3.9], function () { return '\\dfrac{\\varphi}{\\varphi_{ch}} = ' + S.fmt(m.s.v, 2) + ',\\qquad \\dfrac{T}{T_{ch}} = ' + S.fmt(kT(), 3); }, { color: K.yellow, size: 1.25 });
    var rt = S.tex([c[0], c[1] - 3.1], function () { return m.s.v > 1.02 ? '\\rho_e = ' + S.fmt(ry(), 2) + '\\,r' : '\\text{đàn hồi}'; }, { color: K.blue, size: 1.1 });
    S.step('Mặt cắt trục đặc và phân bố ứng suất tiếp dọc theo một bán kính.', [S.create(ngoai), S.show(deo), S.fadeIn(loi), S.create(tr), S.fadeIn(nhan, { delay: 0.5 }), S.create(vach, { delay: 0.8 }), S.create(pb, { delay: 1 }), S.write(so, { delay: 1.3 }), S.fadeIn(rt, { delay: 1.3 })]);
    S.step('Vặn từ từ. Khi còn đàn hồi, $\\tau$ tăng tỉ lệ với $\\rho$ và với góc xoắn.', [S.set(m, { v: 1 }, { dur: 3, ease: 'linear' })]);
    S.step('Mặt ngoài chạm $\\tau_{ch}$: đây là mômen bắt đầu chảy $T_{ch}$.', [S.indicate(ngoai), S.indicate(so)], { wait: 1 });
    S.step('Vặn tiếp. Ứng suất ngoài cùng không tăng được nữa, <b>vùng dẻo lan dần vào trong</b>.', [S.set(m, { v: 2 }, { dur: 3, ease: 'linear' })], { wait: 0.8 });
    S.step('Góc xoắn gấp bốn lần lúc chảy: lõi đàn hồi chỉ còn một phần tư bán kính.', [S.set(m, { v: 4 }, { dur: 3, ease: 'linear' })]);
    S.step('Càng vặn, mômen càng tiến sát giới hạn $T_{gh} = \\dfrac{4}{3}T_{ch}$.', [S.set(m, { v: 12 }, { dur: 3.5, ease: 'linear' })], { wait: 0.8 });
    var kq = S.tex([0, 4.3], 'T = \\dfrac{\\pi\\tau_{ch}}{6}\\,(4r^3 - \\rho_e^3)', { color: K.green, size: 1.3 });
    S.step('Cộng lõi đàn hồi và vành dẻo ta được công thức mômen cho mọi $\\rho_e$.', [S.write(kq), S.indicate(deo, { delay: 1 })], { wait: 1.5 });
  }
});
