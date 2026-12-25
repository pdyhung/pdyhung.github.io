/* Chương 4 bài 2: một lực P, hai đoạn, hai phương trình; đổi vị trí a. */
GeoAnim.register('ch04_phuong_trinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var L = 6, P = 15, a = S.value(4), x = S.value(0), k = 1.4;
    var X = function (v) { return -7 + v * k; }, yb = 3, yv = 0, ym = -2.4;
    var Ay = function () { return P * (L - a.s.v) / L; }, By = function () { return P * a.s.v / L; };
    var kv = 0.11, km = 0.08;
    var V = function (v) { return v < a.s.v ? Ay() : Ay() - P; }, M = function (v) { return v < a.s.v ? Ay() * v : Ay() * v - P * (v - a.s.v); };
    var beam = CH04.aBeam(S, K, [X(0), yb], [X(L), yb]);
    var goi = CH04.aShape(S, CO.shape.pin([X(0), yb - 0.12], 0.5).concat(CO.shape.roller([X(L), yb - 0.12], 0.5)), { color: K.grey });
    var fP = S.arrow(function () { return [X(a.s.v), yb + 1.4]; }, function () { return [X(a.s.v), yb + 0.14]; }, { color: K.blue, width: 5 }), tP = S.tex(function () { return [X(a.s.v) + 0.9, yb + 1.2]; }, '15\\text{ kN}', { color: K.blue });
    var rA = S.tex([X(0) - 0.1, yb - 1.1], function () { return 'A_y = ' + S.fmt(Ay(), 1); }, { color: K.orange }), rB = S.tex([X(L), yb - 1.1], function () { return 'B_y = ' + S.fmt(By(), 1); }, { color: K.orange });
    var truc = [S.segment([X(0), yv], [X(L), yv], { color: K.grey, width: 2 }), S.segment([X(0), ym], [X(L), ym], { color: K.grey, width: 2 })];
    var tn = [S.tex([X(L) + 0.45, yv], 'V', { color: K.green }), S.tex([X(L) + 0.45, ym], 'M', { color: K.purple })];
    var moc = S.segment(function () { return [X(a.s.v), yb - 0.4]; }, function () { return [X(a.s.v), -4.4]; }, { color: K.grey, width: 1.5, dash: 6 });
    var doan = [S.tex(function () { return [X(a.s.v / 2), yb + 0.55]; }, '\\text{đoạn 1}', { color: K.yellow }), S.tex(function () { return [X((L + a.s.v) / 2), yb + 0.55]; }, '\\text{đoạn 2}', { color: K.yellow })];
    var cur = S.segment(function () { return [X(x.s.v), yb + 0.45]; }, function () { return [X(x.s.v), -4.4]; }, { color: K.red, width: 2.5 });
    var duong = function (f, y0, s) { return function () { var p = [[X(0), y0]], n = 60, i, v, A = a.s.v; for (i = 0; i <= n; i++) { v = x.s.v * i / n; p.push([X(v), y0 + s * f(v)]); } if (x.s.v <= A + 1e-9) { p = [[X(0), y0]]; for (i = 0; i <= n; i++) { v = x.s.v * i / n; p.push([X(v), y0 + s * f(Math.min(v, A - 1e-6))]); } } else { p = [[X(0), y0]]; for (i = 0; i <= 30; i++) { v = A * i / 30; p.push([X(v), y0 + s * f(Math.min(v, A - 1e-6))]); } for (i = 0; i <= 30; i++) { v = A + (x.s.v - A) * i / 30; p.push([X(v), y0 + s * f(v + 1e-6)]); } } return p; }; };
    var dv = S.polyline(duong(V, yv, kv), { color: K.green, width: 4 }), dm = S.polyline(duong(M, ym, -km), { color: K.purple, width: 4 });
    var e1 = S.tex([4.8, 2.2], function () { return 'V_1 = ' + S.fmt(Ay(), 2); }, { color: K.green }), e2 = S.tex([4.8, 1.3], function () { return 'M_1 = ' + S.fmt(Ay(), 2) + '\\,x'; }, { color: K.purple });
    var e3 = S.tex([4.8, -0.2], function () { return 'V_2 = ' + S.fmt(Ay(), 2) + ' - 15 = ' + S.fmt(Ay() - P, 2); }, { color: K.green });
    var e4 = S.tex([4.8, -1.1], function () { return 'M_2 = ' + S.fmt(P * a.s.v, 2) + ' - ' + S.fmt(By(), 2) + '\\,x'; }, { color: K.purple });
    var h1 = S.tex([4.8, 3], '0 < x < a', { color: K.yellow }), h2 = S.tex([4.8, 0.6], 'a < x < 6', { color: K.yellow });
    var kt = S.tex([4.6, -3], 'M(0) = 0,\\; M(6) = 0', { color: K.yellow }), dinh = S.tex([4.6, -4], function () { return 'M_{max} = ' + S.fmt(Ay() * a.s.v, 2) + '\\text{ tại } x = a'; }, { color: K.yellow });

    S.step('Dầm $6$ m, một lực $15$ kN cách $A$ đoạn $a = 4$ m. Phản lực: $A_y = 5$, $B_y = 10$ kN.', [S.create(beam), S.create(goi), S.create(fP), S.write(tP), S.fadeIn([rA, rB], { delay: 0.8 })]);
    S.step('Công thức đổi khi mặt cắt đi qua lực, nên chia dầm thành <b>hai đoạn</b>.', [S.create(moc), S.fadeIn(doan), S.create(truc), S.fadeIn(tn)]);
    S.step('Đoạn 1: phần trái chỉ có $A_y$. Lực cắt hằng, mômen tỉ lệ với $x$.', [S.show(cur), S.write(h1), S.write(e1), S.write(e2)]);
    S.step('Cho mặt cắt chạy hết đoạn 1: $V$ đi ngang, $M$ là đường thẳng (vẽ phía thớ căng).', [S.show([dv, dm]), S.set(x, { v: 4 }, { dur: 3, ease: 'linear' })]);
    S.step('Đoạn 2: phần trái có thêm lực $15$ kN, cách mặt cắt $x - a$.', [S.write(h2), S.write(e3), S.write(e4)]);
    S.step('Qua lực, $V$ nhảy xuống đúng $15$ kN. $M$ gãy góc rồi giảm dần về $0$ tại $B$.', [S.set(x, { v: 6 }, { dur: 3, ease: 'linear' })]);
    S.step('Kiểm tra: $M$ bằng $0$ ở hai gối, và hai công thức cho cùng giá trị tại $x = a$.', [S.write(kt), S.write(dinh), S.fadeOut(cur)]);
    S.step('Đổi vị trí lực: các phương trình và biểu đồ cùng cập nhật.', [S.set(a, { v: 1.5 }, { dur: 2.5 }), S.set(a, { v: 3 }, { delay: 3, dur: 2 })]);
  }
});
