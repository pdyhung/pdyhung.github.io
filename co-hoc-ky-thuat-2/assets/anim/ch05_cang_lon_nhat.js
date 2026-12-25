/* Hoạt hình ch05 bài 3: cáp nhịp 12 m, 12 kN tại 4 m, 9 kN tại 8 m; đổi T_max. */
GeoAnim.register('ch05_cang_lon_nhat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var Tm = S.value(20), V = [11, -1, -10], M = [44, 40], s = 0.8, y0 = 3.2;
    var H = function () { return Math.sqrt(Math.max(Tm.s.v * Tm.s.v - 121, 1)); };
    var X = [-7, -3.8, -0.6, 2.6];
    var p = [function () { return [X[0], y0]; }, function () { return [X[1], y0 - s * M[0] / H()]; }, function () { return [X[2], y0 - s * M[1] / H()]; }, function () { return [X[3], y0]; }];
    var mau = [K.green, K.teal, K.orange];
    var doan = [0, 1, 2].map(function (i) { return S.segment(p[i], p[i + 1], { color: mau[i], width: 6 }); });
    var cung = S.segment(p[0], p[3], { color: K.grey, width: 2, dash: 8 });
    var g = [S.point(p[0], { color: K.white, r: 6 }), S.point(p[3], { color: K.white, r: 6 })];
    var tai = [1, 2].map(function (i) { return S.arrow(p[i], function () { var q = p[i](); return [q[0], q[1] - 0.9]; }, { color: K.blue, width: 5 }); });
    var lt = [S.tex(function () { var q = p[1](); return [q[0] - 0.95, q[1] - 0.75]; }, '12\\text{ kN}', { color: K.blue }), S.tex(function () { var q = p[2](); return [q[0] + 0.85, q[1] - 0.75]; }, '9\\text{ kN}', { color: K.blue })];
    var lv = [0, 1, 2].map(function (i) { return S.tex([(X[i] + X[i + 1]) / 2, y0 + 0.65], '|V| = ' + Math.abs(V[i]), { color: mau[i] }); });
    var Ti = function (i) { return Math.hypot(H(), V[i]); };
    var yb = -3.6, k = 0.19, bx = [4.3, 5.6, 6.9];
    var cot = [0, 1, 2].map(function (i) { return S.polygon(function () { var h = yb + k * Ti(i); return [[bx[i] - 0.4, yb], [bx[i] + 0.4, yb], [bx[i] + 0.4, h], [bx[i] - 0.4, h]]; }, { color: mau[i], width: 2, fill: mau[i], fillOpacity: 0.5 }); });
    var lc = [0, 1, 2].map(function (i) { return S.tex([bx[i], yb - 0.45], function () { return S.fmt(Ti(i), 1); }, { color: mau[i], size: 0.9 }); });
    var gh = S.segment(function () { return [3.6, yb + k * Tm.s.v]; }, function () { return [7.6, yb + k * Tm.s.v]; }, { color: K.red, width: 4, dash: 8 });
    var lg = S.tex([5.6, 2.3], function () { return 'T_{max} = ' + S.fmt(Tm.s.v, 1); }, { color: K.red });
    var so = S.tex([-3, -4.3], function () { return 'H = \\sqrt{T_{max}^2 - 11^2} = ' + S.fmt(H(), 1) + '\\text{ kN}'; }, { color: K.yellow });
    S.step('Cáp nhịp $12$ m đỡ $12$ kN và $9$ kN. Độ võng chưa biết.', [S.create(doan), S.show(g), S.create(cung), S.create(tai, { delay: 0.8 }), S.write(lt, { delay: 1.2 })]);
    S.step('Gối ngang nhau nên thành phần đứng $|V|$ của từng đoạn biết ngay: $11$, $1$, $10$ kN.', [S.write(lv)]);
    S.step('Lực căng $T = \\sqrt{H^2 + V^2}$ (kN): đoạn có $|V|$ lớn nhất căng nhất. Ở đây là đoạn sát $A$.', [S.create(cot), S.write(lc, { delay: 0.8 }), S.indicate(doan[0], { delay: 1.2 })]);
    S.step('Đặt giới hạn $T_{max} = 20$ kN: cột cao nhất chạm vạch đỏ, và $H$ được xác định.', [S.create(gh), S.write(lg, { delay: 0.5 }), S.write(so, { delay: 0.8 })]);
    S.step('Cho phép căng tới $25$ kN: dây được phép <b>nông</b> hơn.', [S.set(Tm, { v: 25 }, { dur: 2.5 })], { wait: 1.5 });
    S.step('Cáp yếu, chỉ $13$ kN: dây phải võng <b>sâu</b> hẳn xuống.', [S.set(Tm, { v: 13 }, { dur: 3 })], { wait: 1.5 });
    S.step('$T_{max}$ không thể xuống tới $11$ kN: chỉ riêng phần đứng ở $A$ đã cần chừng ấy.', [S.indicate([lv[0], lc[0]]), S.set(Tm, { v: 20 }, { dur: 2, delay: 1 })], { wait: 1.5 });
  }
});
