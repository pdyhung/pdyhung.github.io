/* Hoạt hình ch03 bài 3: τ trên mặt cắt ngang. */
GeoAnim.register('ch03_b3', {
  bbox: [-6.4, 4.2, 6.4, -4.2],
  build: function (S, K) {
    var R = 2.8, c = [-2.6, 0];
    var vanh = S.circle(c, R, { color: K.white, fill: K.grey, fillOpacity: 0.14, width: 3 });
    var tam = S.point(c, { color: K.white, r: 4 });
    var rho = S.value(1), a = S.value(0), k = 1.1 / 1;
    var u = function () { return [Math.cos(a.s.v * Math.PI / 180), Math.sin(a.s.v * Math.PI / 180)]; };
    var P = function () { var w = u(); return [c[0] + R * rho.s.v * w[0], c[1] + R * rho.s.v * w[1]]; };
    var ban = S.segment(c, P, { color: K.grey, width: 2.5, dash: 8 });
    var mui = S.arrow(P, function () { var p = P(), w = u(), l = 1.5 * rho.s.v; return [p[0] - l * w[1], p[1] + l * w[0]]; }, { color: K.orange, width: 7 });
    var diem = S.point(P, { color: K.red, r: 7 });
    var tT = S.tex([c[0] - 2.7, 3.6], 'T', { color: K.purple, size: 1.3 });
    var quay = S.arc(c, R + 0.4, 100, 170, { color: K.purple, width: 4 });
    var dinhQ = CO.anim(S, CO.shape.head([c[0] + (R + 0.4) * Math.cos(170 * Math.PI / 180), (R + 0.4) * Math.sin(170 * Math.PI / 180)], [-Math.sin(170 * Math.PI / 180), Math.cos(170 * Math.PI / 180)], 0.35), { color: K.purple, width: 4 });
    var nhieu = [];
    for (var j = 0; j < 6; j++) for (var i = 1; i <= 3; i++) nhieu = nhieu.concat(CO.anim(S, XO.shape.tt(c, R, R * i / 3, 60 * j + 30, i / 3, 1.0), { color: K.orange, width: 2.5 }));
    /* đồ thị τ theo ρ */
    var gx = 1.5, gy = -1.6, W = 4.2, Hh = 3.2;
    var truc = [S.arrow([gx, gy], [gx + W + 0.5, gy], { color: K.white, width: 2 }), S.arrow([gx, gy], [gx, gy + Hh + 0.6], { color: K.white, width: 2 })];
    var tr = S.tex([gx + W + 0.45, gy - 0.4], '\\rho', { color: K.white }), tt = S.tex([gx - 0.4, gy + Hh + 0.5], '\\tau', { color: K.orange });
    var duong = S.segment([gx, gy], [gx + W, gy + Hh], { color: K.orange, width: 5 });
    var cham = S.point(function () { return [gx + W * rho.s.v, gy + Hh * rho.s.v]; }, { color: K.red, r: 7 });
    var rtick = S.tex([gx + W, gy - 0.4], 'r', { color: K.white }), tmax = S.tex([gx + W + 0.1, gy + Hh + 0.45], '\\tau_{max}', { color: K.orange });
    var ct = S.tex([3.6, 3.6], '\\tau = G\\gamma = G\\rho\\,\\dfrac{d\\varphi}{dx}', { color: K.yellow, size: 1.15 });
    var tl = S.tex([3.8, -3.1], function () { return '\\rho/r = ' + S.fmt(rho.s.v, 2) + '\\quad \\tau/\\tau_{max} = ' + S.fmt(rho.s.v, 2); }, { color: K.orange, size: 1.05 });
    S.step('Đây là mặt cắt ngang nhìn từ đầu phải. Mômen $T$ dương quay ngược chiều kim đồng hồ.', [S.create(vanh), S.fadeIn(tam), S.create(quay, { delay: 0.6 }), S.create(dinhQ, { delay: 1.2 }), S.write(tT, { delay: 1 })]);
    S.step('Tại điểm cách tâm $\\rho$, ứng suất tiếp <b>vuông góc với bán kính</b> và quay cùng chiều $T$.', [S.create(ban), S.fadeIn(diem), S.create(mui, { delay: 0.6 })]);
    S.step('Định luật Hooke: $\\tau = G\\gamma$, mà $\\gamma = \\rho\\,d\\varphi/dx$. Vậy $\\tau$ tỉ lệ với $\\rho$.', [S.write(ct), S.create(truc, { delay: 0.5 }), S.write(tr, { delay: 1 }), S.write(tt, { delay: 1 }), S.create(duong, { delay: 1.2 }), S.fadeIn(cham, { delay: 2 }), S.write(rtick, { delay: 1.2 }), S.write(tmax, { delay: 1.4 }), S.write(tl, { delay: 2 })]);
    S.step('Đưa điểm về tâm: mũi tên ngắn dần, tại tâm $\\tau = 0$.', [S.set(rho, { v: 0.05 }, { dur: 2.6 })]);
    S.step('Ra lại mặt ngoài: $\\tau$ lớn nhất.', [S.set(rho, { v: 1 }, { dur: 2.2 })]);
    S.step('Đi quanh chu vi, độ lớn không đổi, mũi tên luôn tiếp tuyến.', [S.set(a, { v: 360 }, { dur: 4, ease: 'linear' })]);
    S.step('Cả mặt cắt: ứng suất tiếp tạo thành các vòng xoáy, mạnh dần ra ngoài. Tổng mômen của chúng chính là $T$.', [S.fadeOut([ban, mui, diem]), S.create(nhieu, { delay: 0.4 })], { wait: 1.2 });
  }
});
