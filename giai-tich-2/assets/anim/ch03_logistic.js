/* Hoạt hình ch03 bài 7: dP/dt = kP(1 − P/M), M = 10, k = 0,8, P(0) = 1 */
GeoAnim.register('ch03_logistic', {
  bbox: [-2, 12, 14, -1.5], axes: 'numbers',
  build: function (S, K) {
    var M = 10, k = 0.8, P0 = 1;
    var P = function (t) { return M / (1 + ((M - P0) / P0) * Math.exp(-k * t)); };
    var ts = Math.log((M - P0) / P0) / k;
    var eq = S.tex([-1.8, 11.0], "\\dfrac{dP}{dt} = kP\\left(1 - \\dfrac{P}{M}\\right)", { color: K.yellow, size: 1.0, anchor: 'left' });
    var capM = S.line([0, M], [1, M], { color: K.red, width: 2, dash: 7 });
    var lM = S.tex([12.4, M + 0.6], 'P = M', { color: K.red, size: 0.9, anchor: 'left' });
    var half = S.line([0, M / 2], [1, M / 2], { color: K.green, width: 2, dash: 7 });
    var lH = S.tex([12.4, M / 2 + 0.6], 'P = \\tfrac{M}{2}', { color: K.green, size: 0.9, anchor: 'left' });
    var g = S.graph(P, 0, 13.5, { color: K.blue, width: 4 });
    var T = S.value(0);
    var Q = S.point(function () { return [T.s.v, P(T.s.v)]; }, { color: K.orange, r: 6 });
    var tan = S.segment(function () { var t = T.s.v, m = k * P(t) * (1 - P(t) / M); return [t - 0.5, P(t) - 0.5 * m]; }, function () { var t = T.s.v, m = k * P(t) * (1 - P(t) / M); return [t + 0.5, P(t) + 0.5 * m]; }, { color: K.pink, width: 3 });
    var v1 = S.tex([6.5, 4.0], function () { var t = T.s.v; return 'P = ' + S.fmt(P(t), 2); }, { color: K.blue, size: 0.95, anchor: 'left' });
    var v2 = S.tex([6.5, 2.8], function () { var t = T.s.v; return "P' = " + S.fmt(k * P(t) * (1 - P(t) / M), 2); }, { color: K.pink, size: 0.95, anchor: 'left' });
    var U = S.point([ts, M / 2], { color: K.green, r: 7, label: 'U', labelDir: [-0.6, 0.5] });
    var ul = S.tex([6.5, 1.5], "P'_{\\max} = \\dfrac{kM}{4} = " + S.fmt(k * M / 4, 1), { color: K.green, size: 0.9, anchor: 'left' });
    S.step("Tăng trưởng thực tế bị giới hạn bởi <b>sức chứa</b> $M$. Mô hình logistic: $\\dfrac{dP}{dt} = kP\\left(1 - \\dfrac{P}{M}\\right)$.", [S.write(eq)]);
    S.step("Hai đường ngang quan trọng: $P = M$ (sức chứa) và $P = \\tfrac{M}{2}$ (một nửa sức chứa). Ở đây $M = 10$, $k = 0{,}8$, $P(0) = 1$.", [S.create(capM), S.write(lM), S.create(half, { delay: 0.6 }), S.write(lH, { delay: 0.6 })]);
    S.step("Khi $P$ nhỏ, $1 - \\tfrac{P}{M} \\approx 1$ nên $P' \\approx kP$: giai đoạn đầu tăng gần như theo hàm mũ.", [S.create(g, { dur: 2.5 }), S.show([Q, tan, v1, v2]), S.set(T, { v: 1.5, dur: 2.5 })]);
    S.step("Tiếp tục: tốc độ tăng nhanh dần, đạt <b>lớn nhất</b> khi $P = \\tfrac{M}{2}$. Đó là <b>điểm uốn</b> của đường cong chữ S.", [S.set(T, { v: ts, dur: 2 }), S.show(U, { delay: 1.5 }), S.write(ul, { delay: 1.6 })]);
    S.step("Sau điểm uốn, $P$ gần $M$ nên $1 - \\tfrac{P}{M}$ nhỏ dần: tốc độ giảm, đồ thị lõm xuống và tiến sát $y = M$.", [S.set(T, { v: 12, dur: 4 })]);
    S.step("Tóm lại: $P \\to M$ khi $t \\to \\infty$, và điểm uốn tại $P = \\tfrac{M}{2}$, thời điểm $t = \\dfrac{1}{k}\\ln\\dfrac{M - P_0}{P_0} \\approx " + S.fmt(ts, 2) + "$.", [S.indicate(U, { dur: 1.2 })], { wait: 1.2 });
  }
});
