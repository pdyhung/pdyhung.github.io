/* Hoạt hình ch05 bài 5: xoay n, xem t = [σ]n; phương chính là khi t cùng phương n. */
GeoAnim.register('ch05_b5', {
  bbox: [-9, 5.6, 9, -5.8],
  build: function (S, K) {
    var s = { x: 70, y: 10, xy: 40 }, a = S.value(0), D = Math.PI / 180, p = VL.chinh(s), k = 0.046, O = [-3.6, -0.4];
    var t = function () { var c = Math.cos(a.s.v * D), n = Math.sin(a.s.v * D); return [s.x * c + s.xy * n, s.xy * c + s.y * n]; };
    var P = function (v) { return [O[0] + v[0], O[1] + v[1]]; };
    var N = function () { return P([2.3 * Math.cos(a.s.v * D), 2.3 * Math.sin(a.s.v * D)]); };
    var T = function () { var v = t(); return P([k * v[0], k * v[1]]); };
    var H = function () { var v = t(), c = Math.cos(a.s.v * D), n = Math.sin(a.s.v * D), sn = v[0] * c + v[1] * n; return P([k * sn * c, k * sn * n]); };
    var truc = [S.arrow([-8.6, O[1]], [1.4, O[1]], { color: K.grey, width: 2 }), S.arrow([O[0], -5], [O[0], 4.6], { color: K.grey, width: 2 }), S.tex([1.7, O[1]], 'x', { color: K.grey }), S.tex([O[0] + 0.3, 4.6], 'y', { color: K.grey })];
    var vt = S.arrow(O, T, { color: K.red, width: 6 }), vn = S.arrow(O, N, { color: K.white, width: 4 });
    var tn = S.tex(function () { var q = N(); return [q[0] - 0.35, q[1] + 0.35]; }, '\\mathbf n', { color: K.white, size: 1.15 });
    var tt = S.tex(function () { var q = T(); return [q[0] + 0.4, q[1] + 0.25]; }, '\\mathbf t', { color: K.red, size: 1.15 });
    var tau = S.segment(H, T, { color: K.orange, width: 5 });
    var elip = S.path(function () { var L = [], i; for (i = 0; i <= 90; i++) { var c = Math.cos(i * 4 * D), n = Math.sin(i * 4 * D); L.push(P([k * (s.x * c + s.xy * n), k * (s.xy * c + s.y * n)])); } return L; }, { color: K.blue, width: 2, dash: 7 });
    var mt = S.tex([5.2, 4], '\\mathbf t=\\begin{bmatrix}70&40\\\\40&10\\end{bmatrix}\\mathbf n', { color: K.white, size: 1.1 });
    var so = S.tex([5.2, 2.1], function () { var v = t(); return '\\mathbf t=(' + S.fmt(v[0], 1) + ';\\,' + S.fmt(v[1], 1) + ')'; }, { color: K.red, size: 1.1 });
    var st = S.tex([5.2, 1], function () { var v = t(), x = -v[0] * Math.sin(a.s.v * D) + v[1] * Math.cos(a.s.v * D); return '\\tau=' + S.fmt(Math.abs(x) < 0.05 ? 0 : x, 1); }, { color: K.orange, size: 1.1 });
    var e1 = S.tex([5.2, -0.6], '\\mathbf t=\\lambda\\,\\mathbf n', { color: K.yellow, size: 1.3 });
    var e2 = S.tex([5.2, -2], '([\\sigma]-\\lambda I)\\,\\mathbf n=\\mathbf 0', { color: K.yellow, size: 1.1 });
    var e3 = S.tex([5.2, -3.4], '\\lambda^2-80\\lambda-900=0', { color: K.green, size: 1.15 });
    var e4 = S.tex([5.2, -4.8], '\\lambda_1=90,\\quad\\lambda_2=-10', { color: K.green, size: 1.15 });
    S.step('Một mặt cắt được mô tả bằng vectơ pháp tuyến đơn vị $\\mathbf n$.', [S.create(truc), S.create(vn, { delay: 0.5 }), S.write(tn, { delay: 0.8 })]);
    S.step('Ma trận ứng suất biến $\\mathbf n$ thành vectơ ứng suất $\\mathbf t$ trên mặt đó.', [S.write(mt), S.create(vt, { delay: 1 }), S.write([tt, so], { delay: 1.2 })]);
    S.step('Nói chung $\\mathbf t$ lệch khỏi $\\mathbf n$. Phần vuông góc là ứng suất tiếp (cam).', [S.create(tau), S.write(st, { delay: 0.5 })], { wait: 1 });
    S.step('Xoay $\\mathbf n$ một vòng: đầu mút của $\\mathbf t$ vẽ một elip.', [S.create(elip, { dur: 3 }), S.set(a, { v: 360 }, { dur: 5, ease: 'linear' })]);
    S.step('Ở $26{,}6^\\circ$, $\\mathbf t$ nằm đúng trên $\\mathbf n$: ứng suất tiếp bằng 0.', [S.set(a, { v: 360 + p.t1 }, { dur: 2.5 })], { wait: 1.5 });
    S.step('Đó là điều kiện $\\mathbf t=\\lambda\\mathbf n$: bài toán <b>trị riêng</b>.', [S.write(e1), S.write(e2, { delay: 1 })]);
    S.step('Muốn $\\mathbf n\\neq\\mathbf 0$ thì định thức bằng 0, được phương trình bậc hai.', [S.write(e3), S.write(e4, { delay: 1.2 })], { wait: 1.5 });
    S.step('Trị riêng thứ hai ở phương vuông góc: $\\mathbf t$ ngược chiều $\\mathbf n$, tức là nén $10$ MPa.', [S.set(a, { v: 360 + p.t2 + 180 }, { dur: 3 })], { wait: 2 });
  }
});
