/* Hoạt hình ch08 bài 5: thanh giãn tự do, rồi bị tường chặn sau khi đóng khe. */
GeoAnim.register('ch08_b5', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var T = S.value(0), L = 12500, a = 12e-6, g = 3;
    var tu = function () { return a * T.s.v * L; };
    var sig = function () { return 200000 * Math.max(0, tu() - g) / L; };
    var x0 = -6.6, xg = 4.2, xw = 5.4, u = 0.4;                          // 1 mm = 0,4 đơn vị
    var cuoi = function () { return xg + Math.min(g, tu()) * u; };
    var tuongT = CO.anim(S, CO.shape.fixed([x0, 2], 1.3, 0), { color: K.grey });
    var tuongP = CO.anim(S, CO.shape.fixed([xw, 2], 1.3, 180), { color: K.grey });
    var thanh = S.polygon(function () { return [[x0, 2.6], [cuoi(), 2.6], [cuoi(), 1.4], [x0, 1.4]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.25 });
    var khe = S.tex([4.8, 3.9], '\\Delta = 3\\ \\text{mm}', { color: K.red, size: 0.95 });
    var tT = S.tex([-1, 3.6], function () { return '\\Delta T = ' + S.fmt(T.s.v, 0) + '^\\circ\\text{C}'; }, { color: K.orange, size: 1.2 });
    var luc = S.arrow(function () { return [xw + 1.6, 2]; }, function () { return [xw + 0.1, 2]; }, { color: K.red, width: 6, visible: function () { return sig() > 0.1; } });
    var tl = S.tex([0, 0.4], function () { return '\\delta_T = \\alpha\\,\\Delta T\\,L = ' + S.fmt(tu(), 2) + '\\ \\text{mm}'; }, { color: K.yellow, size: 1.2 });
    var ts = S.tex([0, -0.9], function () { return '\\sigma = ' + (sig() > 0.05 ? '-' + S.fmt(sig(), 1) : '0') + '\\ \\text{MPa}'; }, { color: K.blue, size: 1.3 });
    var o = [-5.6, -4.5], X = function (t) { return o[0] + t * 0.19; }, Y = function (s) { return o[1] + s * 0.03; };
    var truc = [S.arrow(o, [X(64), o[1]], { color: K.grey, width: 2 }), S.arrow(o, [o[0], Y(105)], { color: K.grey, width: 2 })];
    var nhan = [S.tex([X(64) + 0.7, o[1]], '\\Delta T', { color: K.muted }), S.tex([o[0] - 0.7, Y(95)], '|\\sigma|', { color: K.muted })];
    var vet = S.path(function () { var P = [], t; for (t = 0; t <= T.s.v + 1e-9; t += 0.5) P.push([X(t), Y(200000 * Math.max(0, a * t * L - g) / L)]); if (P.length < 2) P.push(P[0]); return P; }, { color: K.blue, width: 5 });
    var cham = S.point(function () { return [X(T.s.v), Y(sig())]; }, { color: K.yellow, r: 7 });
    var cth = S.tex([3.9, -2.7], '\\sigma = -E\\,\\dfrac{\\delta_T - \\Delta}{L}', { color: K.green, size: 1.15 });
    S.step('Thanh ray dài $12{,}5$ m, một đầu tựa tường, đầu kia còn khe $3$ mm.', [S.create(tuongT), S.create(tuongP), S.create(thanh, { delay: 0.5 }), S.write(khe, { delay: 1 }), S.write(tT, { delay: 1 })]);
    S.step('Trời nóng lên. Thanh giãn tự do, khe hẹp dần.', [S.write(tl), S.set(T, { v: 15 }, { dur: 2.5 })]);
    S.step('Chưa chạm tường thì <b>không có ứng suất</b>, dù thanh đã dài ra.', [S.write(ts), S.create(truc), S.fadeIn(nhan), S.show(vet, { delay: 0.8 }), S.show(cham, { delay: 0.8 })], { wait: 1 });
    S.step('Đến $\\Delta T = 20^\\circ$C, thanh giãn đúng $3$ mm: khe vừa đóng.', [S.set(T, { v: 20 }, { dur: 1.5 }), S.indicate(khe, { delay: 1.2 })], { wait: 1 });
    S.step('Nóng thêm, tường đẩy lại. Thanh muốn giãn mà không được: <b>ứng suất nén</b> tăng đều.', [S.set(T, { v: 55 }, { dur: 3 })], { wait: 1 });
    S.step('Chỉ phần giãn <b>vượt quá khe</b> sinh ra ứng suất.', [S.write(cth), S.indicate(ts)]);
    S.step('Trời mát trở lại, thanh rời tường và ứng suất biến mất.', [S.set(T, { v: 10 }, { dur: 3 })], { wait: 1.5 });
  }
});
