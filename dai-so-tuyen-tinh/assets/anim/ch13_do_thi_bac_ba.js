/* Hoạt hình ch13 bài 4: tìm nghiệm nguyên của p(λ) = λ³ − 6λ² + 9λ − 4 rồi phân tích. */
GeoAnim.register('ch13_do_thi_bac_ba', {
  bbox: [-2.5, 5.5, 13.5, -5.5], axes: false, grid: false,
  build: function (S, K) {
    var sx = 1.4, sy = 0.6;
    function P(x, y) { return [x * sx, y * sy]; }
    function p(x) { return x * x * x - 6 * x * x + 9 * x - 4; }
    var ax = S.segment([-2.3, 0], [7, 0], { color: K.grey, width: 2 }), ay = S.segment([0, -5.2], [0, 4.6], { color: K.grey, width: 2 });
    var lx = S.tex([7.1, -0.45], '\\lambda', { color: K.muted });
    var tk = [1, 2, 3, 4].map(function (i) { return S.tex([i * sx + (i === 4 ? 0.32 : 0), i === 1 ? 0.45 : -0.45], String(i), { color: K.muted, size: 0.75 }); });
    var curve = S.graph(function (u) { return p(u / sx) * sy; }, -0.3 * sx, 4.55 * sx, { color: K.green, width: 4 });
    var poly = S.tex([10.2, 4], 'p(\\lambda) = \\lambda^3 - 6\\lambda^2 + 9\\lambda - 4', { color: K.green });
    var cand = S.tex([10.2, 2.7], '\\text{ước của } 4:\\ \\pm1,\\ \\pm2,\\ \\pm4', { color: K.white });
    var d2 = S.point(P(2, p(2)), { color: K.red, r: 6 });
    var t2 = S.tex([10.2, 1.3], 'p(2) = -2 \\neq 0', { color: K.red });
    var d1 = S.point(P(1, 0), { color: K.yellow, r: 7 });
    var t1 = S.tex([10.2, 0.2], 'p(1) = 0', { color: K.yellow });
    var f1 = S.tex([10.2, -1.2], 'p(\\lambda) = (\\lambda - 1)(\\lambda^2 - 5\\lambda + 4)', { color: K.white, size: 0.9 });
    var f2 = S.tex([10.2, -2.5], 'p(\\lambda) = (\\lambda - 1)^2(\\lambda - 4)', { color: K.yellow, size: 1.05 });
    var d4 = S.point(P(4, 0), { color: K.yellow, r: 7 });
    var res = S.tex([10.2, -4.2], '\\lambda = 1 \\ (\\text{bội } 2),\\ \\ \\lambda = 4', { color: K.yellow, size: 1.1 });
    S.step('Ma trận cấp ba cho đa thức đặc trưng <b>bậc ba</b>. Làm sao tìm nghiệm?', [S.create([ax, ay]), S.write([lx].concat(tk), { delay: 0.3 }), S.write(poly, { delay: 0.6 })]);
    S.step('Hệ số nguyên, hệ số đầu bằng $1$: nghiệm nguyên (nếu có) phải là <b>ước của hệ số tự do</b>.', [S.write(cand)]);
    S.step('Thử $\\lambda = 2$: không được.', [S.create(d2), S.write(t2, { delay: 0.5 })]);
    S.step('Thử $\\lambda = 1$: được ngay một nghiệm.', [S.create(d1), S.write(t1, { delay: 0.5 })]);
    S.step('Chia đa thức cho $\\lambda - 1$, còn lại một tam thức bậc hai.', [S.write(f1, { dur: 1.5 })]);
    S.step('Tam thức $\\lambda^2 - 5\\lambda + 4$ lại có hai nghiệm $1$ và $4$.', [S.write(f2), S.create(d4, { delay: 0.8 })]);
    S.step('Vẽ đồ thị: tại nghiệm kép $1$ đường cong <b>chạm</b> trục rồi quay xuống, tại $4$ nó <b>cắt</b> trục.', [S.create(curve, { dur: 3 })]);
    S.step('Ba trị riêng tính cả bội là $1, 1, 4$. Tổng bằng $6$, đúng bằng vết của ma trận.', [S.write(res), S.indicate([d1, d4], { delay: 1 })]);
  }
});
