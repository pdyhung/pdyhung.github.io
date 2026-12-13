/* Hoạt hình ch07 bài 1: ánh sáng vừa là sóng vừa là hạt; E = hf, p = h/λ, λ = h/(mv) */
GeoAnim.register('ch07_luong_tinh_song_hat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var H = 6.63e-34, CC = 3.00e8, E = 1.60e-19, ME = 9.11e-31, HC = 1240;
    var TAU = 2 * Math.PI, ph = S.value(0);
    function wave(y, L, amp, x0, x1) {
      return function () {
        var pts = [], n = 120, i, x;
        for (i = 0; i <= n; i++) { x = x0 + (x1 - x0) * i / n; pts.push([x, y + amp * Math.sin(TAU * x / L - ph.s.v)]); }
        return pts;
      };
    }
    // 1 đơn vị = 250 nm
    var w1 = S.path(wave(2.6, 2, 0.8, -7.5, 0.5), { color: K.yellow, width: 3 });
    var prop = S.arrow([-7.4, 4.2], [-5.4, 4.2], { color: K.muted, width: 2 });
    var lamSeg = S.segment([-3.5, 1.2], [-1.5, 1.2], { color: K.white, width: 2 });
    var lamTx = S.tex([-2.5, 0.65], '\\lambda = 500\\ \\text{nm}', { color: K.white, size: 0.8 });
    var sensor = S.segment([3.2, 4.2], [3.2, -0.3], { color: K.grey, width: 6 });
    var sensTx = S.text([5.2, 4.4], 'cảm biến', { color: K.muted });
    var dots = [];
    var ys = [3.7, 2.9, 2.2, 1.5, 0.8, 0.1, 3.3, 2.5, 1.1];
    ys.forEach(function (y, i) { dots.push(S.point([-7 + (i % 3) * 0.6, y], { color: K.yellow, r: 6 })); });
    var wr = S.path(wave(-1.6, 2.8, 0.55, -7.5, 0.3), { color: K.red, width: 3 });
    var wb = S.path(wave(-3.2, 1.8, 0.55, -7.5, 0.3), { color: K.blue, width: 3 });
    var lr = S.tex([0.8, -1.6], '700\\ \\text{nm}', { color: K.red, size: 0.75, anchor: 'left' });
    var lb = S.tex([0.8, -3.2], '450\\ \\text{nm}', { color: K.blue, size: 0.75, anchor: 'left' });
    var Er = HC / 700, Eb = HC / 450, pr = H / 700e-9 * 1e28, pb = H / 450e-9 * 1e28;
    var eq1 = S.tex([4.8, 2.6], 'E = hf = \\dfrac{hc}{\\lambda}', { color: K.yellow, size: 1.1 });
    var eq2 = S.tex([4.8, 0.9], 'hc \\approx 1240\\ \\text{eV}\\cdot\\text{nm}', { color: K.white, size: 0.8 });
    var er = S.tex([4.8, -1.0], 'E_{đỏ} = ' + S.fmt(Er, 2) + '\\ \\text{eV}', { color: K.red, size: 0.9 });
    var eb = S.tex([4.8, -2.4], 'E_{lam} = ' + S.fmt(Eb, 2) + '\\ \\text{eV}', { color: K.blue, size: 0.9 });
    var eqp = S.tex([4.8, -3.8], 'p = \\dfrac{h}{\\lambda}', { color: K.green, size: 1.0 });
    var pr1 = S.tex([-4.0, -0.5], 'p_{đỏ} = ' + S.fmt(pr, 2) + '\\cdot 10^{-28}', { color: K.red, size: 0.7 });
    var pb1 = S.tex([-4.0, -4.3], 'p_{lam} = ' + S.fmt(pb, 2) + '\\cdot 10^{-28}', { color: K.blue, size: 0.7 });
    // electron
    var lamE = 1.226 / Math.sqrt(100);
    var we = S.path(wave(1.6, 0.7, 0.5, -7.5, 0.3), { color: K.orange, width: 3 });
    var te = S.tex([4.8, 3.0], 'V = 100\\ \\text{V}', { color: K.orange, size: 0.9 });
    var te2 = S.tex([4.8, 1.6], '\\lambda = \\dfrac{h}{\\sqrt{2m_e eV}} = ' + S.fmt(lamE, 3) + '\\ \\text{nm}', { color: K.orange, size: 0.9 });
    var lb2 = H / (0.057 * 30);
    var tb = S.text([-3.4, -0.7], 'Bóng tennis 57 g, 30 m/s:', { color: K.muted });
    var tb2 = S.tex([-3.4, -1.9], '\\lambda = \\dfrac{h}{mv} \\approx ' + S.fmt(lb2 * 1e34, 1) + '\\cdot 10^{-34}\\ \\text{m}', { color: K.muted, size: 0.9 });
    var fin = S.tex([0, -3.7], 'E = hf,\\quad p = \\dfrac{h}{\\lambda} = \\dfrac{h}{mv}', { color: K.yellow, size: 1.3 });

    S.step('Ánh sáng lan truyền như một <b>sóng</b>: có bước sóng $\\lambda$ (khoảng cách giữa hai đỉnh) và tần số $f$.',
      [S.create(w1, { dur: 1 }), S.set(ph, { v: TAU, dur: 3.2, ease: 'linear' }), S.create(prop, { delay: 0.4 }), S.create(lamSeg, { delay: 1.2 }), S.write(lamTx, { delay: 1.2 })]);
    S.step('Nhưng khi chạm cảm biến, ánh sáng lại đến theo từng <b>hạt</b> rời rạc — gọi là <b>photon</b>.',
      [S.set(w1, { opacity: 0.25 }), S.create(sensor), S.write(sensTx, { delay: 0.3 }), S.lag(S.fadeIn(dots, { scale: 0.3, dur: 0.3 }), 0.1),
       S.lag(dots.map(function (d, i) { return S.move(d, [2.9, 3.7 - (i % 5) * 0.8], { dur: 1.2, ease: 'smooth' }); }), 0.12, 1)]);
    S.step('Mỗi photon mang năng lượng $E = hf = hc/\\lambda$. Sóng ngắn (xanh lam) có photon "mạnh" hơn sóng dài (đỏ).',
      [S.fadeOut(dots, { dur: 0.4 }), S.fadeOut([sensor, sensTx, w1, prop, lamSeg, lamTx], { dur: 0.5 }),
       S.fadeIn([wr, wb, lr, lb], { delay: 0.5 }), S.write(eq1, { delay: 0.7 }), S.write(eq2, { delay: 1.2 }),
       S.write(er, { delay: 1.8 }), S.write(eb, { delay: 2.4 })]);
    S.step('Photon còn có động lượng $p = E/c = h/\\lambda$: bước sóng càng ngắn, động lượng càng lớn.',
      [S.write(eqp), S.write(pr1, { delay: 0.6 }), S.write(pb1, { delay: 1.2 }), S.indicate(eqp, { delay: 1.8 })]);
    S.step('Ngược lại, hạt cũng có tính sóng! Electron tăng tốc qua $100$ V có bước sóng de Broglie chỉ cỡ $0{,}12$ nm — đủ nhiễu xạ trên tinh thể.',
      [S.fadeOut([wr, wb, lr, lb, eq1, eq2, er, eb, eqp, pr1, pb1], { dur: 0.5 }), S.create(we, { delay: 0.6 }), S.write(te, { delay: 0.8 }), S.write(te2, { delay: 1.4 })]);
    S.step('Vật lớn thì sao? Quả bóng tennis có $\\lambda$ nhỏ đến mức không thể quan sát: tính sóng chỉ lộ ra với hạt vi mô.',
      [S.write(tb), S.write(tb2, { delay: 0.8 })]);
    S.step('<b>Lưỡng tính sóng – hạt:</b> mọi đối tượng vi mô vừa có tính sóng, vừa có tính hạt, nối với nhau bởi $E = hf$ và $p = h/\\lambda$.',
      [S.write(fin), S.indicate(fin, { delay: 1.2 })], { wait: 1.5 });
  }
});
