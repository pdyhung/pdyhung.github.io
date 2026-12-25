/* Hoạt hình ch05 bài 1: cắt tải thành dải, mỗi dải là một lực nhỏ; gộp thành hợp lực đặt tại trọng tâm biểu đồ. L = 4 m vẽ dài 10 đơn vị. */
GeoAnim.register('ch05_dai', {
  bbox: [-8, 5.4, 8, -4.6],
  build: function (S, K) {
    var L = 4, sx = 2.5, x0 = -5, y0 = -0.6, k = 0.45, N = 8, qa = S.value(2), qb = S.value(6);
    var q = function (x) { return qa.s.v + (qb.s.v - qa.s.v) * x / L; }, X = function (x) { return x0 + sx * x; };
    var R = function () { return (qa.s.v + qb.s.v) * L / 2; }, xb = function () { return L * (qa.s.v + 2 * qb.s.v) / (3 * (qa.s.v + qb.s.v)); };
    var dam = S.polygon([[x0, y0], [x0 + 10, y0], [x0 + 10, y0 - 0.4], [x0, y0 - 0.4]], { color: K.white, fill: K.grey, fillOpacity: 0.35, width: 2 });
    var tai = S.polygon(function () { return [[x0, y0], [x0, y0 + k * qa.s.v], [x0 + 10, y0 + k * qb.s.v], [x0 + 10, y0]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 3 });
    var nq = S.tex(function () { return [x0 + 8.6, y0 + k * q(3.44) + 0.55]; }, 'q(x)', { color: K.blue });
    var dai = [], luc = [];
    for (var i = 0; i < N; i++) (function (i) {
      var u = i * L / N, v = (i + 1) * L / N, m = (u + v) / 2;
      dai.push(S.polygon(function () { return [[X(u), y0], [X(u), y0 + k * q(m)], [X(v), y0 + k * q(m)], [X(v), y0]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.15, width: 1.5 }));
      luc.push(S.arrow(function () { return [X(m), y0 + 0.12 + k * q(m) * 0.95]; }, [X(m), y0], { color: K.orange, width: 4 }));
    })(i);
    var mR = S.arrow(function () { return [X(xb()), y0 + 4.3]; }, function () { return [X(xb()), y0]; }, { color: K.green, width: 8 });
    var nR = S.tex(function () { return [X(xb()) - 0.55, y0 + 4.1]; }, 'F_R', { color: K.green, size: 1.1 });
    var dim = S.segment([x0, y0 - 1], function () { return [X(xb()), y0 - 1]; }, { color: K.yellow, width: 3 });
    var t0 = S.segment([x0, y0 - 0.75], [x0, y0 - 1.25], { color: K.yellow, width: 3 }), t1 = S.segment(function () { return [X(xb()), y0 - 0.75]; }, function () { return [X(xb()), y0 - 1.25]; }, { color: K.yellow, width: 3 });
    var nx = S.tex(function () { return [X(xb() / 2), y0 - 1.55]; }, '\\bar x', { color: K.yellow, size: 1.1 });
    var O = S.tex([x0 - 0.45, y0 - 0.2], 'O', { color: K.white });
    var so = S.tex([0, 4.7], function () { return 'F_R = ' + S.fmt(R(), 1) + '\\text{ kN},\\quad \\bar x = ' + S.fmt(xb(), 2) + '\\text{ m}'; }, { color: K.green });
    var f1 = S.tex([0, -3.2], 'F_R = \\int_0^L q\\,dx', { color: K.green }), f2 = S.tex([0, -4.0], 'F_R\\,\\bar x = \\int_0^L x\\,q\\,dx', { color: K.yellow });
    S.step('Tải rải suốt thanh dài $4$ m: bên trái nhẹ, bên phải nặng.', [S.create(dam), S.create(tai, { delay: 0.4 }), S.write(nq, { delay: 1 }), S.fadeIn(O)]);
    S.step('Cắt tải thành các <b>dải hẹp</b>. Trong mỗi dải, $q$ gần như không đổi.', [S.lag(dai.map(function (d) { return S.create(d, { dur: 0.6 }); }), 0.15)]);
    S.step('Mỗi dải ép xuống một lực nhỏ $dF = q\\,dx$, đúng bằng diện tích của dải.', [S.lag(luc.map(function (a) { return S.create(a, { dur: 0.6 }); }), 0.15)]);
    S.step('Cộng tất cả các lực nhỏ: được <b>diện tích</b> của cả biểu đồ. Đó là độ lớn $F_R$.', [S.fadeOut(luc), S.fadeOut(dai), S.create(mR, { delay: 0.6 }), S.write(nR, { delay: 1 }), S.write(f1, { delay: 1.2 })]);
    S.step('Đặt $F_R$ ở đâu? Sao cho mômen quanh $O$ bằng tổng mômen của mọi dải.', [S.create(dim), S.create(t0), S.create(t1), S.write(nx, { delay: 0.5 }), S.write(f2, { delay: 0.8 }), S.write(so, { delay: 1.6 })]);
    S.step('Cho tải đều: hợp lực chạy về đúng <b>chính giữa</b>.', [S.set(qa, { v: 4 }, { dur: 2.2 }), S.set(qb, { v: 4 }, { dur: 2.2 })], { wait: 1 });
    S.step('Cho đầu trái về $0$, tải thành tam giác: hợp lực ở $\\tfrac{2}{3}L$ tính từ đầu nhẹ.', [S.set(qa, { v: 0 }, { dur: 2.2 }), S.set(qb, { v: 7 }, { dur: 2.2 })], { wait: 1 });
    S.step('Nhớ: hợp lực bằng <b>diện tích</b>, đặt tại <b>trọng tâm</b> của biểu đồ tải.', [S.indicate(f1), S.indicate(f2, { delay: 0.8 })], { wait: 1 });
  }
});
