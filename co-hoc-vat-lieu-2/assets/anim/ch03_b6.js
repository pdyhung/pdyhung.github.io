/* Hoạt hình ch03 bài 6: góc xoắn theo T, L, D. */
GeoAnim.register('ch03_b6', {
  bbox: [-1.8, 4.6, 11.8, -4.4],
  build: function (S, K) {
    var T = S.value(0), L = S.value(5), R = S.value(1.1), o = { e: 0.3 };
    var phiDo = function () { return 28 * T.s.v * (L.s.v / 5) / Math.pow(R.s.v / 1.1, 4); };
    var shp = function () { return XO.shape.tru(0, L.s.v, R.s.v, o); };
    var vien = [0, 1, 2, 3].map(function (i) { return S.path(function () { return shp().vien[i]; }, { color: K.white, width: 2.5 }); });
    var tuong = CO.anim(S, CO.shape.fixed([-0.15, 0], 2.0, 0), { color: K.grey, width: 2 });
    var goc = S.path(function () { return XO.shape.sinh(0, L.s.v, R.s.v, 40, null, o)[0]; }, { color: K.grey, width: 2.5, dash: 8 });
    var sinh = S.path(function () { var f = phiDo(); return XO.shape.sinh(0, L.s.v, R.s.v, 40, function (x) { return f * x / L.s.v; }, o)[0] || []; }, { color: K.red, width: 5 });
    var c = function () { return [L.s.v, 0]; };
    var b0 = S.segment(c, function () { return XO.pt(L.s.v, R.s.v, 40, o); }, { color: K.grey, width: 2.5, dash: 8 });
    var b1 = S.segment(c, function () { return XO.pt(L.s.v, R.s.v, 40 - phiDo(), o); }, { color: K.green, width: 5 });
    var mm = [0, 1].map(function (i) { return S.path(function () { return XO.shape.mm(L.s.v + 0.6, R.s.v + 0.35, 1, o)[i]; }, { color: K.purple, width: 4 }); });
    var tT = S.tex(function () { return [L.s.v + 0.6, R.s.v + 0.85]; }, 'T', { color: K.purple, size: 1.3 });
    var tL = S.tex(function () { return [L.s.v / 2, -R.s.v - 0.5]; }, 'L', { color: K.white, size: 1.1 });
    var ct = S.tex([4.6, 3.9], '\\varphi = \\dfrac{T\\,L}{G\\,J}', { color: K.yellow, size: 1.5 });
    var so = S.tex([4.6, -3.4], function () { return 'T\\times ' + S.fmt(T.s.v, 2) + ',\\ \\ L\\times ' + S.fmt(L.s.v / 5, 2) + ',\\ \\ D\\times ' + S.fmt(R.s.v / 1.1, 2) + '\\quad\\Rightarrow\\quad \\varphi\\times ' + S.fmt(T.s.v * (L.s.v / 5) / Math.pow(R.s.v / 1.1, 4), 2); }, { color: K.green, size: 1.05 });
    S.step('Trục tròn ngàm đầu trái, có một đường sinh và một bán kính đánh dấu ở đầu phải.', [S.create(tuong), S.create(vien), S.create(goc, { delay: 0.6 }), S.create(b0, { delay: 1 }), S.write(tL, { delay: 1 })]);
    S.step('Đặt mômen $T$: đầu phải quay một góc $\\varphi$.', [S.create(mm), S.write(tT, { delay: 0.4 }), S.create(sinh, { delay: 0.8 }), S.create(b1, { delay: 0.8 }), S.set(T, { v: 1 }, { dur: 2.2, delay: 1.2 }), S.write(so, { delay: 1.2 })]);
    S.step('Gấp đôi mômen thì góc xoắn gấp đôi.', [S.set(T, { v: 2 }, { dur: 2 })], { wait: 0.8 });
    S.step('Trục dài gấp rưỡi: cùng $T$ nhưng các đoạn cộng dồn, $\\varphi$ tăng theo $L$.', [S.set(T, { v: 1 }, { dur: 1 }), S.set(L, { v: 7.5 }, { dur: 2, delay: 1 })], { wait: 0.8 });
    S.step('Đường kính chỉ tăng $25\\%$ mà $\\varphi$ giảm hơn một nửa, vì $J$ tỉ lệ với $D^4$.', [S.set(L, { v: 5 }, { dur: 1 }), S.set(R, { v: 1.375 }, { dur: 2, delay: 1 })], { wait: 1 });
    S.step('Gộp lại: $\\varphi$ tỉ lệ với $T$ và $L$, tỉ lệ nghịch với $G$ và $J$.', [S.set(R, { v: 1.1 }, { dur: 1.2 }), S.write(ct, { delay: 0.6 }), S.indicate(ct, { delay: 1.8 })], { wait: 1.2 });
  }
});
