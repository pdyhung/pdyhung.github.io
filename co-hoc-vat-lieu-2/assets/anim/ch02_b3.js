/* Hoạt hình ch02 bài 3: bình nở, hai cảm biến đọc biến dạng. */
GeoAnim.register('ch02_b3', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var Dd = 500, t = 5, E = 200000, nu = 0.3, p = S.value(0);
    var q = function () { return XO.bienDangTru(p.s.v, Dd, t, E, nu); };
    var cx = -2.8, cy = 0.8;
    var goc = S.path(XO.shape.capsule([cx, cy], 4, 1.5)[0], { color: K.grey, width: 2, dash: 8 });
    var moi = S.polygon(function () { var r = q(); return XO.shape.capsule([cx, cy], 4 + r.ed * 1600, 1.5 + r.ev * 900)[0]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.12, width: 3 });
    var cbD = S.polygon([[cx - 1.7, cy - 0.15], [cx - 0.5, cy - 0.15], [cx - 0.5, cy + 0.15], [cx - 1.7, cy + 0.15]], { color: K.blue, fill: K.blue, fillOpacity: 0.7 });
    var cbV = S.polygon([[cx + 0.8, cy - 0.6], [cx + 1.1, cy - 0.6], [cx + 1.1, cy + 0.6], [cx + 0.8, cy + 0.6]], { color: K.green, fill: K.green, fillOpacity: 0.7 });
    var tp = S.tex([cx, 3.8], function () { return 'p = ' + S.fmt(p.s.v, 2) + '\\ \\text{MPa}'; }, { color: K.purple, size: 1.3 });
    var rv = S.tex([4.4, 2.2], function () { return '\\varepsilon_v = ' + S.fmt(q().ev * 1e6, 0) + '\\,\\mu\\varepsilon'; }, { color: K.green, size: 1.3 });
    var rd = S.tex([4.4, 0.8], function () { return '\\varepsilon_d = ' + S.fmt(q().ed * 1e6, 0) + '\\,\\mu\\varepsilon'; }, { color: K.blue, size: 1.3 });
    var ct1 = S.tex([0, -2.2], '\\varepsilon_v = \\dfrac{pD}{4tE}(2-\\nu),\\qquad \\varepsilon_d = \\dfrac{pD}{4tE}(1-2\\nu)', { color: K.white, size: 1.1 });
    var ct2 = S.tex([0, -3.9], 'p = \\dfrac{4tE\\,\\varepsilon_v}{D\\,(2-\\nu)}', { color: K.yellow, size: 1.35 });
    S.step('Bình thép $D = 500$ mm, $t = 5$ mm, chưa có áp. Dán hai cảm biến: một dọc trục, một theo chu vi.', [S.create(goc), S.show(moi), S.create(cbD, { delay: 0.5 }), S.create(cbV, { delay: 0.8 }), S.write(tp, { delay: 1 })]);
    S.step('Bơm khí. Vỏ bị kéo nên nở ra (ở đây phóng đại nhiều lần).', [S.set(p, { v: 1.5 }, { dur: 3 })]);
    S.step('Cảm biến theo chu vi đọc biến dạng vòng $\\varepsilon_v$.', [S.write(rv), S.indicate(cbV, { delay: 0.5 })]);
    S.step('Cảm biến dọc đọc $\\varepsilon_d$, nhỏ hơn khoảng bốn lần vì co ngang Poisson.', [S.write(rd), S.indicate(cbD, { delay: 0.5 })]);
    S.step('Hai số đọc này đến từ định luật Hooke hai trục.', [S.write(ct1)], { wait: 1 });
    S.step('Áp suất tăng thì cả hai số đọc tăng tỉ lệ thuận.', [S.set(p, { v: 3 }, { dur: 3, ease: 'linear' })]);
    S.step('Vì vậy chỉ cần đọc $\\varepsilon_v$ là suy ra được $p$, không phải khoan vỏ bình.', [S.write(ct2), S.indicate(rv, { delay: 1.5 })], { wait: 1.5 });
  }
});
