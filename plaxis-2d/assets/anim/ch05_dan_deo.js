/* Đàn hồi – dẻo lý tưởng: đoạn thẳng, đoạn nằm ngang, dỡ tải song song đoạn đầu (cát lớp 3 của Đồ án 1, σ3 = 100 kN/m², ε1 = 2 %) */
GeoAnim.register('ch05_dan_deo', {
  bbox: [-2.2, 9.3, 12.8, -2.7],
  build: function (S, K) {
    var E = 25000, c = 1, phi = 30 * Math.PI / 180, s3 = 100, sn = Math.sin(phi), qf = (2 * c * Math.cos(phi) + 2 * s3 * sn) / (1 - sn), ey = qf / E * 100, ea = 2, er = ea - qf / E * 100;
    var sx = 4.5, sy = 1 / 28, Xp = function (e) { return e * sx; }, Yp = function (q) { return q * sy; };
    var ax = S.arrow([0, 0], [11.8, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 8.6], { color: K.grey, width: 2 });
    var lx = S.text([11.6, -0.8], '$\\varepsilon_1$ (%)', { color: K.muted }), ly = S.text([1.4, 8.6], '$q = \\sigma_1 - \\sigma_3$', { color: K.muted });
    var el = S.segment([0, 0], [Xp(ey), Yp(qf)], { color: K.blue, width: 4 }), pl = S.segment([Xp(ey), Yp(qf)], [Xp(ea), Yp(qf)], { color: K.red, width: 4 });
    var dy = S.segment([Xp(ey), 0], [Xp(ey), Yp(qf)], { color: K.grey, dash: 6, width: 1.5 }), tey = S.text([Xp(ey), -0.9], '$\\varepsilon_y$', { color: K.muted });
    var tqf = S.tex([Xp(ea) + 0.2, Yp(qf) + 0.55], 'q_f', { color: K.red, anchor: 'left' }), tE = S.tex([0.5, 3.5], 'E', { color: K.blue });
    var ev = S.value(0), P = S.point(function () { var e = ev.s.v; return [Xp(e), Yp(Math.min(qf, E * e / 100))]; }, { color: K.yellow, r: 6 });
    var un = S.segment([Xp(ea), Yp(qf)], [Xp(er), 0], { color: K.orange, width: 4, dash: 8 }), tr = S.text([Xp(er), -0.9], '$\\varepsilon^p$', { color: K.orange });
    var re = S.segment([Xp(er), 0], [Xp(ea), 0], { color: K.green, width: 5 }), tre = S.text([(Xp(er) + Xp(ea)) / 2 + 0.3, 0.9], '$\\varepsilon^e$', { color: K.green });
    var eq = S.tex([6.0, -1.9], '\\varepsilon = \\varepsilon^e + \\varepsilon^p,\\quad \\sigma = E\\,\\varepsilon^e', { color: K.yellow, size: 0.95 });
    S.step('Nén ba trục thoát nước cát ở $\\sigma_3 = 100$ kN/m². Trục đứng là độ chênh $q = \\sigma_1 - \\sigma_3$, trục ngang là biến dạng nén $\\varepsilon_1$.', [S.create([ax, ay]), S.fadeIn([lx, ly], { delay: 0.5 })]);
    S.step('Giai đoạn đầu là <b>đàn hồi tuyến tính</b>: $q = E\\,\\varepsilon_1$. Độ dốc đoạn thẳng chính là $E = 25000$ kN/m².', [S.create(el), S.write(tE, { delay: 0.5 }), S.set(ev, { v: ey }, { dur: 2 }), S.show(P)]);
    S.step('Đến $q_f = ' + S.fmt(qf, 1) + '$ kN/m² thì đất chạm đường bền Mohr–Coulomb. Từ đó $q$ không tăng nữa: <b>dẻo lý tưởng</b>.', [S.create(dy), S.write(tey, { delay: 0.3 }), S.create(pl, { delay: 0.4 }), S.write(tqf, { delay: 1.2 }), S.set(ev, { v: ea }, { dur: 2, delay: 0.4 })]);
    S.step('Dỡ tải từ $\\varepsilon_1 = 2$ %: đất đi xuống theo đường <b>song song</b> đoạn đàn hồi ban đầu, vẫn với độ cứng $E$.', [S.create(un), S.set(ev, { v: er }, { dur: 2.2, delay: 0.3 })]);
    S.step('Về $q = 0$ vẫn còn biến dạng dư $\\varepsilon^p = ' + S.fmt(er, 2) + '$ %: phần dẻo không hồi phục.', [S.write(tr), S.create(re, { delay: 0.5 }), S.write(tre, { delay: 0.8 })]);
    S.step('Mohr–Coulomb cộng hai phần biến dạng: phần đàn hồi theo định luật Hooke và phần dẻo sinh ra khi chạm đường bền.', [S.write(eq)]);
    S.step('Đặc điểm cần nhớ: $E$ không đổi, độ bền $q_f$ không đổi, không có biến cứng hay hóa mềm.', [S.indicate(el), S.indicate(pl, { delay: 0.5 }), S.indicate(eq, { delay: 1 })], { wait: 1 });
  }
});
