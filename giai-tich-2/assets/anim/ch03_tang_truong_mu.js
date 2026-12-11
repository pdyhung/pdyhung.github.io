/* Hoạt hình ch03 bài 6: dP/dt = kP, P(t) = e^(kt) với k = ln2/2 (gấp đôi sau mỗi 2 đơn vị thời gian) */
GeoAnim.register('ch03_tang_truong_mu', {
  bbox: [-2, 9.5, 10, -1.5], axes: 'numbers',
  build: function (S, K) {
    var k = Math.LN2 / 2, P = function (t) { return Math.exp(k * t); };
    var g = S.graph(P, 0, 6.2, { color: K.blue, width: 4 });
    var eq = S.tex([-1.8, 8.6], "\\dfrac{dP}{dt} = kP", { color: K.yellow, size: 1.05, anchor: 'left' });
    var sol = S.tex([-1.8, 7.0], 'P(t) = P_0\\,e^{kt}', { color: K.blue, size: 1.0, anchor: 'left' });
    var dp = [0, 2, 4, 6].map(function (t) { return S.point([t, P(t)], { color: K.green, r: 5 }); });
    var hl = [[0, 1], [2, 2], [4, 4], [6, 8]].map(function (q) { return S.segment([q[0], 0], [q[0], q[1]], { color: K.green, width: 1.5, dash: 5 }); });
    var dbl = S.tex([6.4, 2.2], '1 \\to 2 \\to 4 \\to 8', { color: K.green, size: 0.9, anchor: 'left' });
    var db2 = S.tex([6.4, 1.2], 'T_d = \\dfrac{\\ln 2}{k} = 2', { color: K.green, size: 0.8, anchor: 'left' });
    var T = S.value(0);
    var Q = S.point(function () { return [T.s.v, P(T.s.v)]; }, { color: K.orange, r: 6 });
    var tan = S.segment(function () { var t = T.s.v, m = k * P(t); return [t - 0.6, P(t) - 0.6 * m]; }, function () { var t = T.s.v, m = k * P(t); return [t + 0.6, P(t) + 0.6 * m]; }, { color: K.red, width: 3 });
    var v1 = S.tex([6.4, 6.4], function () { return 'P = ' + S.fmt(P(T.s.v), 2); }, { color: K.blue, size: 0.95, anchor: 'left' });
    var v2 = S.tex([6.4, 5.3], function () { return "P' = " + S.fmt(k * P(T.s.v), 2); }, { color: K.red, size: 0.95, anchor: 'left' });
    var v3 = S.tex([6.4, 4.2], function () { return "\\dfrac{P'}{P} = " + S.fmt(k, 3); }, { color: K.yellow, size: 0.95, anchor: 'left' });
    S.step("Một đại lượng $P$ có <b>tốc độ tăng tỉ lệ với chính nó</b>: $\\dfrac{dP}{dt} = kP$. Càng lớn thì càng tăng nhanh.", [S.write(eq)]);
    S.step("Nghiệm của phương trình này là hàm mũ $P(t) = P_0 e^{kt}$. Ở đây $P_0 = 1$ và $k = \\tfrac{\\ln 2}{2} \\approx 0{,}347$.", [S.write(sol), S.create(g, { dur: 2 })]);
    S.step("Đặc trưng của tăng trưởng mũ: sau mỗi khoảng thời gian cố định, giá trị <b>nhân với cùng một hệ số</b>. Cứ $2$ đơn vị thì gấp đôi.", [S.lag(dp.map(function (p) { return S.show(p); }), 0.5), S.lag(hl.map(function (h) { return S.create(h, { dur: 0.6 }); }), 0.5), S.write(dbl, { delay: 1.8 }), S.write(db2, { delay: 2.4 })]);
    S.step("Cho điểm chạy trên đường cong và xem tiếp tuyến: độ dốc $P'$ tăng theo $P$.", [S.show([Q, tan, v1, v2]), S.set(T, { v: 5.5, dur: 4 })]);
    S.step("Tỉ số $\\dfrac{P'}{P}$ luôn bằng $k$ tại mọi thời điểm. Đó chính là nội dung của phương trình $\\dfrac{dP}{dt} = kP$.", [S.write(v3), S.indicate(v3, { delay: 1 })], { wait: 1.2 });
  }
});
