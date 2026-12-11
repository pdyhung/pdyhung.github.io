/* Hoạt hình ch07 bài 7: tiêu chuẩn tỉ số — vẽ |aₙ₊₁/aₙ| của ba chuỗi và so với 1 */
GeoAnim.register('ch07_ti_so', {
  bbox: [-1.5, 10, 12.5, -1.8],
  build: function (S, K) {
    var N = 10, n, sc = 2;
    var Y = function (v) { return sc * v; };
    S.arrow([0, 0], [11.5, 0], { color: K.grey, width: 2, show: true });
    S.arrow([0, 0], [0, 7.9], { color: K.grey, width: 2, show: true });
    S.tex([11.9, -0.1], 'n', { color: K.grey, size: 0.8, show: true });
    for (n = 1; n <= N; n++) S.tex([n, -0.55], String(n), { color: K.grey, size: 0.6, show: true });
    S.tex([-0.6, Y(1)], '1', { color: K.yellow, size: 0.8, show: true });
    var one = S.line([0, Y(1)], [1, Y(1)], { color: K.red, width: 2.5, dash: 8 });
    var r1 = function (n) { return 2 / (n + 1); }, r2 = function (n) { return (n + 1) / 3; }, r3 = function (n) { return n / (n + 1); };
    var mk = function (r, col) { var a = []; for (var n = 1; n <= N; n++) a.push(S.point([n, Y(r(n))], { color: col, r: 5 })); return a; };
    var P1 = mk(r1, K.blue), P2 = mk(r2, K.orange), P3 = mk(r3, K.purple);
    var anim = function (P) { return S.lag(P.map(function (p) { return S.create(p, { dur: 0.3 }); }), 0.25, 0.5); };
    var e0 = S.tex([6.2, 9.6], 'r_n = \\left|\\dfrac{a_{n+1}}{a_n}\\right|', { color: K.yellow, size: 1.05 });
    var e1 = S.tex([6.6, 7.9], '\\sum \\dfrac{2^n}{n!}:\\ r_n = \\dfrac{2}{n+1} \\to 0 < 1', { color: K.blue, size: 0.9 });
    var e2 = S.tex([6.6, 7.9], '\\sum \\dfrac{n!}{3^n}:\\ r_n = \\dfrac{n+1}{3} \\to \\infty > 1', { color: K.orange, size: 0.9 });
    var e3 = S.tex([6.6, 7.9], '\\sum \\dfrac1n:\\ r_n = \\dfrac{n}{n+1} \\to 1', { color: K.purple, size: 0.9 });
    var e4 = S.tex([6.6, 7.1], '\\text{hội tụ tuyệt đối}', { color: K.green, size: 0.85 });
    var e5 = S.tex([6.6, 7.1], '\\text{phân kỳ (số hạng không} \\to 0)', { color: K.red, size: 0.85 });
    var e6 = S.tex([6.6, 7.1], 'L = 1:\\ \\text{tiêu chuẩn không kết luận}', { color: K.yellow, size: 0.85 });
    var e7 = S.tex([6.2, 9.0], 'L<1:\\ \\text{hội tụ tuyệt đối};\\quad L>1:\\ \\text{phân kỳ};\\quad L=1:\\ \\text{chưa biết}', { color: K.yellow, size: 0.8 });
    S.step('Với chuỗi $\\sum a_n$, xét tỉ số hai số hạng liên tiếp $r_n = \\left|\\dfrac{a_{n+1}}{a_n}\\right|$ và đường chuẩn $y = 1$.', [S.write(e0), S.create(one, { dur: 1.2, delay: 0.8 })]);
    S.step('Chuỗi $\\sum \\dfrac{2^n}{n!}$: tỉ số $r_n = \\dfrac{2}{n+1}$ giảm xuống dưới $1$ và tiến về $0$.', [S.write(e1), anim(P1)]);
    S.step('Số hạng giảm nhanh hơn cấp số nhân bất kỳ, nên chuỗi <b>hội tụ tuyệt đối</b>.', [S.fadeIn(e4), S.indicate(e4, { delay: 0.8 })]);
    S.step('Chuỗi $\\sum \\dfrac{n!}{3^n}$: $r_n = \\dfrac{n+1}{3}$ vượt qua $1$ rồi tăng mãi.', [S.fadeOut([].concat(P1, [e1, e4])), S.write(e2, { delay: 0.5 }), S.lag(P2.map(function (p) { return S.create(p, { dur: 0.3 }); }), 0.25, 1)]);
    S.step('Số hạng ngày càng lớn, không tiến về $0$: chuỗi <b>phân kỳ</b>.', [S.fadeIn(e5), S.indicate(e5, { delay: 0.8 })]);
    S.step('Chuỗi điều hòa $\\sum \\dfrac1n$: $r_n = \\dfrac{n}{n+1}$ tiến sát $1$ từ phía dưới mà không vượt qua.', [S.fadeOut([].concat(P2, [e2, e5])), S.write(e3, { delay: 0.5 }), S.lag(P3.map(function (p) { return S.create(p, { dur: 0.3 }); }), 0.25, 1)]);
    S.step('Khi $L = 1$ tiêu chuẩn không trả lời được: $\\sum \\tfrac1n$ phân kỳ nhưng $\\sum \\tfrac1{n^2}$ (cũng có $L=1$) lại hội tụ.', [S.fadeIn(e6), S.indicate(e6, { delay: 0.8 })]);
    S.step('Tóm lại, so $L = \\lim r_n$ với $1$.', [S.fadeOut([].concat(P3, [e3, e6, e0])), S.write(e7), S.indicate(e7, { delay: 1.5 })], { wait: 1.5 });
  }
});
