/* Hoạt hình ch04 bài 5: cặp bánh răng, rồi mômen phân bố. */
GeoAnim.register('ch04_b5', {
  bbox: [-7.2, 4.8, 7.2, -5.2],
  build: function (S, K) {
    var R2 = 2.5, R1 = 1.0, c2 = [-2.2, 0], c1 = [c2[0] + R1 + R2, 0], th = S.value(0);
    var vach = function (c, R, k, mau) { return S.segment(c, function () { var a = (90 + k * th.s.v) * Math.PI / 180; return [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)]; }, { color: mau, width: 5 }); };
    var b2 = S.circle(c2, R2, { color: K.green, fill: K.green, fillOpacity: 0.15, width: 3 }), b1 = S.circle(c1, R1, { color: K.blue, fill: K.blue, fillOpacity: 0.15, width: 3 });
    var v2 = vach(c2, R2, 1, K.red), v1 = vach(c1, R1, -R2 / R1, K.red);
    var P = [c2[0] + R2, 0];
    var F1 = S.arrow(P, [P[0], 1.7], { color: K.orange, width: 5 }), F2 = S.arrow(P, [P[0], -1.7], { color: K.orange, width: 5 });
    var tF = S.tex([P[0] + 0.45, 1.8], 'F', { color: K.orange, size: 1.2 });
    var n1 = S.tex([c1[0] + 2.2, 0], 'r_1 = 60', { color: K.blue, size: 1.1 }), n2 = S.tex([c2[0] - 3.7, 0], 'r_2 = 150', { color: K.green, size: 1.1 });
    var ct1 = S.tex([0, 3.9], 'T_1 = F r_1,\\qquad T_2 = F r_2', { color: K.orange, size: 1.2 });
    var ct2 = S.tex([0, -3.8], 'r_1\\varphi_1 = r_2\\varphi_2', { color: K.yellow, size: 1.3 });
    S.step('Hai bánh răng ăn khớp: bánh nhỏ (đầu vào) bán kính 60, bánh lớn (đầu ra) bán kính 150.', [S.create(b2), S.create(b1, { delay: 0.3 }), S.create(v2, { delay: 0.8 }), S.create(v1, { delay: 0.8 }), S.fadeIn([n1, n2], { delay: 1 })]);
    S.step('Ở điểm ăn khớp, hai bánh đẩy nhau bằng cặp lực $F$ bằng nhau, ngược chiều.', [S.create(F1), S.create(F2), S.fadeIn(tF, { delay: 0.6 }), S.write(ct1, { delay: 0.8 })]);
    S.step('Bánh lớn quay một góc nhỏ thì bánh nhỏ phải quay góc lớn hơn 2,5 lần, theo chiều ngược lại.', [S.set(th, { v: 50 }, { dur: 2.5 })]);
    S.step('Vì cung lăn trên hai vành bằng nhau.', [S.write(ct2), S.set(th, { v: 0 }, { dur: 1.5 }), S.set(th, { v: 50 }, { dur: 2, delay: 1.6 })]);
    var cu = [b1, b2, v1, v2, F1, F2, tF, n1, n2, ct1, ct2];
    var y = 1.6, X0 = -5, X1 = 4.6;
    var truc = CH4.anTruc(S, K, [X0, X1], [0.6], y), ng = CH4.anNgam(S, K, X0, y, 1.1), mm = [];
    for (var i = 0; i < 7; i++) mm = mm.concat(CH4.anMM(S, K, X0 + 1.1 + i * 1.3, 0.95, 1, y));
    var tt = S.tex([0, 3.6], 't = \\text{mômen trên mỗi mét}', { color: K.purple, size: 1.15 });
    var yb = -2.6, goc = S.segment([X0, yb], [X1 + 0.6, yb], { color: K.white, width: 2 });
    var x = S.value(0);
    var tam = S.polygon(function () { var p = X1 - (X1 - X0) * x.s.v; return [[X1, yb], [p, yb + 2 * x.s.v], [p, yb]]; }, { color: K.purple, fill: K.purple, fillOpacity: 0.25, width: 3 });
    var cat = S.segment(function () { var p = X1 - (X1 - X0) * x.s.v; return [p, y - 1]; }, function () { var p = X1 - (X1 - X0) * x.s.v; return [p, y + 1]; }, { color: K.red, width: 5 });
    var ten = [S.tex([X0 - 0.3, y - 1.6], 'A', { color: K.white }), S.tex([X1 + 0.2, y - 1.3], 'B', { color: K.white }), S.tex([X1 + 1.1, yb], 'T', { color: K.purple, size: 1.2 })];
    var tm = S.tex([X0 + 0.2, 0.1], 'T_{max} = tL', { color: K.purple, size: 1.1, anchor: 'left' });
    var kq = S.tex([0, -4.2], '\\varphi = \\dfrac{1}{GJ}\\int_0^L T\\,dx = \\dfrac{tL^2}{2GJ}', { color: K.yellow, size: 1.2 });
    S.step('Bây giờ mômen không đặt tại một điểm mà rải đều dọc trục.', [S.fadeOut(cu), S.create(truc, { delay: 0.6 }), S.create(ng, { delay: 0.6 }), S.create(mm, { delay: 1.2 }), S.write(tt, { delay: 1.6 }), S.fadeIn(ten, { delay: 1 })]);
    S.step('Cắt và dời mặt cắt từ đầu tự do về ngàm: phần bên phải gom thêm mômen, $T$ tăng đều.', [S.create(goc), S.show(cat), S.show(tam), S.set(x, { v: 1 }, { dur: 4, ease: 'linear', delay: 0.6 }), S.write(tm, { delay: 4.6 })]);
    S.step('Góc xoắn bằng diện tích tam giác chia $GJ$: chỉ bằng một nửa so với dồn $tL$ vào đầu mút.', [S.write(kq), S.indicate(tam, { delay: 1 })], { wait: 1.5 });
  }
});
