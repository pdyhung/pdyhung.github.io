/* Hoạt hình ch04 bài 3: trục bậc — thu nhỏ đoạn BC, τ tăng theo 1/D³. */
GeoAnim.register('ch04_b3', {
  bbox: [-7.2, 4.8, 7.2, -5.2],
  build: function (S, K) {
    var X = [-5.6, -0.4, 4.6], y = 1.3, D1 = 60, M = [0, 1.0, 0.5];
    var d2 = S.value(60);
    var tinh = function () { return CH4.tinh({ L: [0.5, 0.4], D: [D1, d2.s.v], M: M }); };
    var rr = function (D) { return 1.35 * D / 60; };
    var than = function (x0, x1, D, mau) {
      var g = function () { return XO.shape.tru(x0, x1, rr(D()), { y: y }); };
      var o = [S.polygon(function () { return g().than[0].slice(0, -1); }, { width: 0, fill: mau, fillOpacity: 0.28 })];
      [0, 1, 2, 3].forEach(function (i) { o.push(S.path(function () { return g().vien[i]; }, { color: K.white, width: 2.5 })); });
      return o;
    };
    var a = than(X[0], X[1], function () { return D1; }, K.blue), b = than(X[1], X[2], function () { return d2.s.v; }, K.teal), ng = CH4.anNgam(S, K, X[0], y, 1.8);
    var ten = ['A', 'B', 'C'].map(function (t, i) { return S.tex([X[i] - 0.3, y - 1.9], t, { color: K.white }); });
    var mm = CH4.anMM(S, K, X[1], 1.7, M[1], y).concat(CH4.anMM(S, K, X[2] + 0.15, 1.7, M[2], y));
    var nm = [S.tex([X[1], 3.5], '1{,}0', { color: K.purple }), S.tex([X[2], 3.5], '0{,}5', { color: K.purple })];
    var T1 = S.tex([(X[0] + X[1]) / 2, -1.2], 'T_{AB} = 1{,}5', { color: K.purple, size: 1.1 }), T2 = S.tex([(X[1] + X[2]) / 2, -1.2], 'T_{BC} = 0{,}5\\ \\text{kN}\\cdot\\text{m}', { color: K.purple, size: 1.1 });
    var t1 = S.tex([(X[0] + X[1]) / 2, -2.4], function () { return '\\tau_{AB} = ' + S.fmt(tinh().tau[0], 1) + '\\ \\text{MPa}'; }, { color: K.orange, size: 1.15 });
    var t2 = S.tex([(X[1] + X[2]) / 2, -2.4], function () { return '\\tau_{BC} = ' + S.fmt(tinh().tau[1], 1) + '\\ \\text{MPa}'; }, { color: K.orange, size: 1.15 });
    var dk = S.tex([0, 4.3], function () { return 'D_{AB} = 60,\\quad D_{BC} = ' + S.fmt(d2.s.v, 0) + '\\ \\text{mm}'; }, { color: K.white, size: 1.1 });
    var cuoi = S.tex([0, -3.9], '\\tau = \\dfrac{16\\,T}{\\pi D^3}', { color: K.yellow, size: 1.25 });
    S.step('Trục ngàm tại A, hai đoạn cùng đường kính 60 mm, chịu mômen tại B và C.', [S.create(a), S.create(b), S.create(ng), S.fadeIn(ten), S.create(mm, { delay: 0.8 }), S.fadeIn(nm, { delay: 1 }), S.fadeIn(dk)]);
    S.step('Đoạn AB chịu $T$ gấp ba đoạn BC.', [S.write(T1), S.write(T2, { delay: 0.6 })]);
    S.step('Cùng đường kính thì ứng suất tỉ lệ với $T$: đoạn AB nguy hiểm hơn hẳn.', [S.write(cuoi), S.fadeIn(t1, { delay: 0.6 }), S.fadeIn(t2, { delay: 0.9 })]);
    S.step('Bây giờ thu nhỏ đoạn BC. Mômen không đổi, nhưng $\\tau_{BC}$ tăng rất nhanh.', [S.set(d2, { v: 40 }, { dur: 3.5 })]);
    S.step('Ở $D_{BC} = 40$ mm, đoạn <b>chịu mômen nhỏ lại nguy hiểm hơn</b>.', [S.indicate(t2), S.indicate(T2, { delay: 0.8 })]);
    S.step('Vì $\\tau$ tỉ lệ với $1/D^3$: luôn so sánh ứng suất, đừng chỉ so mômen.', [S.indicate(cuoi)], { wait: 1.5 });
  }
});
