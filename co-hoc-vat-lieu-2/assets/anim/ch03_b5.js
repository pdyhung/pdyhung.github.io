/* Hoạt hình ch03 bài 5: khoét lõi trục — khối lượng và J. */
GeoAnim.register('ch03_b5', {
  bbox: [-6.6, 4.3, 6.6, -4.3],
  build: function (S, K) {
    var c = [-3.3, 0], R = 2.7;
    var a = S.value(0.001);
    var vanhP = function () { var p = [], q = [], i; for (i = 0; i <= 90; i++) { var t = i * Math.PI / 45; p.push([c[0] + R * Math.cos(t), c[1] + R * Math.sin(t)]); q.push([c[0] + R * a.s.v * Math.cos(t), c[1] + R * a.s.v * Math.sin(t)]); } return p.concat(q.reverse()); };
    var hinh = S.polygon(vanhP, { color: K.white, fill: K.blue, fillOpacity: 0.4, width: 0 });
    var vn = S.circle(c, R, { color: K.white, width: 3 }), vt = S.circle(c, function () { return R * a.s.v; }, { color: K.white, width: 3 });
    var tam = S.point(c, { color: K.white, r: 4 });
    var x0 = 1.2, y0 = -2.4, H = 4.6;
    var truc = S.segment([x0 - 0.3, y0], [6.2, y0], { color: K.white, width: 2 });
    var cot = function (x, f, mau) { return S.polygon(function () { var h = H * f(); return [[x, y0], [x, y0 + h], [x + 1.3, y0 + h], [x + 1.3, y0]]; }, { color: mau, fill: mau, fillOpacity: 0.5, width: 2 }); };
    var mf = function () { return 1 - a.s.v * a.s.v; }, jf = function () { return 1 - Math.pow(a.s.v, 4); };
    var cm = cot(1.6, mf, K.blue), cj = cot(4.0, jf, K.orange);
    var sm = S.tex(function () { return [2.25, y0 + H * mf() + 0.4]; }, function () { return S.fmt(mf() * 100, 0) + '\\%'; }, { color: K.blue });
    var sj = S.tex(function () { return [4.65, y0 + H * jf() + 0.4]; }, function () { return S.fmt(jf() * 100, 0) + '\\%'; }, { color: K.orange });
    var lm = S.tex([2.25, -3.0], '\\text{khối lượng}', { color: K.blue, size: 0.9 }), lj = S.tex([4.65, -3.0], 'J', { color: K.orange, size: 1.2 });
    var ct = S.tex([0, 3.7], 'J = \\dfrac{\\pi}{32}\\left(D_o^4 - D_i^4\\right)', { color: K.yellow, size: 1.15 });
    var al = S.tex([-3.3, -3.6], function () { return 'D_i/D_o = ' + S.fmt(a.s.v < 0.01 ? 0 : a.s.v, 2); }, { color: K.white });
    S.step('Trục đặc: coi khối lượng và $J$ là $100\\%$.', [S.create(hinh), S.create(vn), S.create(vt), S.fadeIn(tam), S.create(truc, { delay: 0.4 }), S.create(cm, { delay: 0.6 }), S.create(cj, { delay: 0.6 }), S.write(sm, { delay: 1 }), S.write(sj, { delay: 1 }), S.write(lm, { delay: 1 }), S.write(lj, { delay: 1 }), S.write(al, { delay: 1 })]);
    S.step('Khoét lõi một nửa đường kính: mất $25\\%$ khối lượng mà $J$ chỉ giảm khoảng $6\\%$.', [S.set(a, { v: 0.5 }, { dur: 2.4 })], { wait: 1 });
    S.step('Khoét tới $D_i = 0{,}8\\,D_o$: khối lượng còn $36\\%$, mà $J$ vẫn còn gần $59\\%$.', [S.set(a, { v: 0.8 }, { dur: 2.4 })], { wait: 1 });
    S.step('Vì thép gần tâm chịu $\\tau$ nhỏ và cánh tay đòn ngắn, nên đóng góp rất ít.', [S.indicate(cm), S.indicate(cj, { delay: 0.6 })]);
    S.step('Công thức cho ống: lấy $J$ của hình tròn ngoài trừ $J$ của lỗ.', [S.write(ct)]);
    S.step('Khoét tiếp tới thành mỏng: $J \\approx 2\\pi r_m^3 t$, nhẹ nhưng dễ bị méo, nhăn.', [S.set(a, { v: 0.93 }, { dur: 2 }), S.indicate(ct, { delay: 1.2 })], { wait: 1.2 });
  }
});
