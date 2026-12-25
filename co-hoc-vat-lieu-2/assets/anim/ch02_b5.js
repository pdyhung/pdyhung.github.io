/* Hoạt hình ch02 bài 5: nước dâng, biểu đồ σv, chiều dày từng tầng (D = 16 m, [σ] = 120 MPa). */
GeoAnim.register('ch02_b5', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var Dm = 16000, sc = 120, Hm = 12, m = S.value(0.01);
    var t = function (h) { return 1000 * 9.81 * h / 1e6 * Dm / (2 * sc); };
    var y0 = -3.6, k = 0.6, Y = function (y) { return y0 + k * y; };
    var thanh = S.polyline([[-6.4, Y(12)], [-6.4, y0], [-2.4, y0], [-2.4, Y(12)]], { color: K.white, width: 4 });
    var nuoc = S.polygon(function () { return [[-6.4, y0], [-2.4, y0], [-2.4, Y(m.s.v)], [-6.4, Y(m.s.v)]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 1 });
    var lh = S.tex([-4.4, 4.2], function () { return 'H = ' + S.fmt(m.s.v, 1) + '\\ \\text{m}'; }, { color: K.blue, size: 1.25 });
    var X0 = -1.0, kx = 0.055;
    var truc = S.segment([X0, y0], [X0, Y(12)], { color: K.grey });
    var tg = S.polygon(function () { var H0 = m.s.v; return [[X0, y0], [X0 + kx * 9.81 * H0 * Dm / 1000 / (2 * 8), y0], [X0, Y(H0)]]; }, { color: K.green, fill: K.green, fillOpacity: 0.3 });
    var sv = S.tex([1.0, 4.2], function () { return '\\sigma_v\\ (t = 8\\ \\text{mm}) = ' + S.fmt(9.81 * m.s.v * Dm / 1000 / 16, 1) + '\\ \\text{MPa}'; }, { color: K.green, size: 1.05 });
    var ct = S.tex([3.8, 2.6], '\\sigma_v = \\dfrac{\\rho g h\\,D}{2t}', { color: K.white, size: 1.2 });
    var day = [], nhan = [];
    [12, 10, 8, 6, 4, 2].forEach(function (h, i) {
      var tc = Math.ceil(Math.max(t(h) + 1, 5) - 1e-9), w = tc * 0.09, a = Y(2 * i), b = Y(2 * i + 2);
      day.push(S.polygon([[2.6, a], [2.6 + w, a], [2.6 + w, b], [2.6, b]], { color: K.teal, fill: K.teal, fillOpacity: 0.45, width: 2 }));
      nhan.push(S.tex([3.8, (a + b) / 2], tc + '\\ \\text{mm}', { color: K.teal, size: 1, anchor: 'left' }));
    });
    var kl = S.tex([2.6, -4.4], '\\text{chiều dày từng tầng}', { color: K.teal, anchor: 'left' });
    S.step('Bể trụ đứng đường kính 16 m, đổ nước dần.', [S.create(thanh), S.show(nuoc), S.write(lh, { delay: 0.6 })]);
    S.step('Nước dâng tới 12 m.', [S.set(m, { v: 6 }, { dur: 2, ease: 'linear' }), S.set(m, { v: 12 }, { delay: 2, dur: 2, ease: 'linear' })]);
    S.step('Áp suất tăng theo độ sâu, nên $\\sigma_v$ tăng tuyến tính từ 0 ở mặt nước tới cực đại ở đáy (ví dụ với $t = 8$ mm).', [S.create(truc), S.create(tg, { delay: 0.4 }), S.write(sv, { delay: 1 })]);
    S.step('Công thức là $pD/2t$ với $p = \\rho g h$.', [S.write(ct)], { wait: 1 });
    S.step('Thay vì làm cả bể dày như đáy, ghép từng tầng 2 m, mỗi tầng tính theo mép dưới.', [S.fadeOut([ct, sv, tg, truc]), S.lag(day.map(function (d) { return S.create(d); }), 0.35, 0.5), S.lag(nhan.map(function (d) { return S.write(d); }), 0.35, 0.8), S.write(kl, { delay: 2 })]);
    S.step('Các tầng trên bị chi phối bởi chiều dày tối thiểu 5 mm, không phải bởi độ bền.', [S.indicate(nhan[3]), S.indicate(nhan[4], { delay: 0.3 }), S.indicate(nhan[5], { delay: 0.6 })], { wait: 1.5 });
  }
});
