/* Hoạt hình ch07 bài 6: tán xạ Compton — photon va chạm electron, Δλ = λ_C(1 − cos θ) */
GeoAnim.register('ch07_compton', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var TAU = 2 * Math.PI, RAD = Math.PI / 180;
    var LC = 6.63e-34 / (9.11e-31 * 3.00e8) * 1e12; LC = Math.round(LC * 100) / 100;          // pm
    var L0 = 2 * LC, E0 = 1240 / (L0 * 1e-3) / 1e3;          // pm ; keV
    var O = [-1.5, 0];
    var th = S.value(0), ph = S.value(0);
    function lamP(t) { return L0 + LC * (1 - Math.cos(t * RAD)); }
    function Ke(t) { return E0 - E0 * L0 / lamP(t); }
    function phi(t) { var r = lamP(t) / L0; return Math.atan2(Math.sin(t * RAD), r - Math.cos(t * RAD)) / RAD; }
    var axis = S.segment(O, [6.8, 0], { color: K.muted, width: 1.5, dash: 6 });
    var el = S.point(O, { color: K.blue, r: 8, label: 'e^-', labelDir: [-0.7, -0.5] });
    var inc = S.path(function () {
      var pts = [], i, x; for (i = 0; i <= 90; i++) { x = -7.5 + 6 * i / 90; pts.push([x, 0.25 * Math.sin(TAU * (x - O[0]) / 0.6 + ph.s.v)]); }
      return pts;
    }, { color: K.yellow, width: 3 });
    var sc = S.path(function () {
      var t = th.s.v, c = Math.cos(t * RAD), s = Math.sin(t * RAD), per = 0.6 * lamP(t) / L0, pts = [], i, d;
      for (i = 0; i <= 100; i++) { d = 4.3 * i / 100; var o = 0.25 * Math.sin(TAU * d / per - ph.s.v); pts.push([O[0] + d * c - o * s, O[1] + d * s + o * c]); }
      return pts;
    }, { color: K.orange, width: 3 });
    var rec = S.arrow(O, function () { var f = phi(th.s.v) * RAD, L = 0.15 + 3.2 * Ke(th.s.v) / E0; return [O[0] + L * Math.cos(f), O[1] - L * Math.sin(f)]; },
      { color: K.blue, width: 3.5, visible: function () { return th.s.v > 1; } });
    var arcT = S.arc(O, 1.0, 0, function () { return th.s.v; }, { color: K.white, width: 2, visible: function () { return th.s.v > 1; } });
    var tT = S.tex(function () { var a = th.s.v * RAD / 2; return [O[0] + 1.45 * Math.cos(a), O[1] + 1.45 * Math.sin(a)]; }, '\\theta', { color: K.white, size: 0.8, visible: function () { return th.s.v > 8; } });
    var arcP = S.arc(O, 1.5, function () { return -phi(th.s.v); }, 0, { color: K.blue, width: 2, visible: function () { return th.s.v > 1 && phi(th.s.v) > 4; } });
    var tP = S.tex(function () { var a = -phi(th.s.v) * RAD / 2; return [O[0] + 1.95 * Math.cos(a), O[1] + 1.95 * Math.sin(a)]; }, '\\varphi', { color: K.blue, size: 0.8, visible: function () { return th.s.v > 8 && phi(th.s.v) > 15; } });
    var lamI = S.tex([-7.6, -1.5], '\\lambda = ' + S.fmt(L0, 2) + '\\ \\text{pm}', { color: K.yellow, size: 0.8, anchor: 'left' });
    var lamS = S.tex([-7.6, -2.4], function () { return "\\lambda' = " + S.fmt(lamP(th.s.v), 2) + '\\ \\text{pm}'; }, { color: K.orange, size: 0.8, anchor: 'left' });
    var dl = S.tex([-7.6, -3.3], function () { return '\\Delta\\lambda = ' + S.fmt(lamP(th.s.v) - L0, 2) + '\\ \\text{pm}'; }, { color: K.white, size: 0.8, anchor: 'left' });
    var kk = S.tex([-7.6, -4.2], function () { return 'K_e = ' + S.fmt(Ke(th.s.v), 0) + '\\ \\text{keV}'; }, { color: K.blue, size: 0.8, anchor: 'left' });
    var c1 = S.tex([2.4, -1.4], '\\dfrac{hc}{\\lambda} = \\dfrac{hc}{\\lambda\'} + K_e', { color: K.white, size: 0.95, anchor: 'left' });
    var c2 = S.tex([2.4, -2.9], '\\vec p_\\gamma = \\vec p\'_\\gamma + \\vec p_e', { color: K.white, size: 0.95, anchor: 'left' });
    var eq = S.tex([2.4, -1.5], '\\Delta\\lambda = \\lambda_C\\,(1 - \\cos\\theta)', { color: K.yellow, size: 1.0, anchor: 'left' });
    var eq2 = S.tex([2.4, -2.8], '\\lambda_C = \\dfrac{h}{m_e c} = ' + S.fmt(LC, 2) + '\\ \\text{pm}', { color: K.white, size: 0.85, anchor: 'left' });
    var lx = 71.0, lx2 = lx + LC;
    var ex1 = S.tex([2.4, -1.5], '\\text{Tia X } \\lambda = 71{,}0\\ \\text{pm},\\ \\theta = 90^\\circ', { color: K.white, size: 0.8, anchor: 'left' });
    var ex2 = S.tex([2.4, -2.5], "\\lambda' = " + S.fmt(lx2, 1) + '\\ \\text{pm}\\ (+' + S.fmt(LC / lx * 100, 1) + '\\%)', { color: K.orange, size: 0.85, anchor: 'left' });
    var fin = S.tex([2.4, -3.8], 'p = \\dfrac{h}{\\lambda}', { color: K.yellow, size: 1.2, anchor: 'left' });

    S.step('Một photon tia X ($\\lambda$ cỡ pm) bay tới va chạm với một electron tự do đứng yên. Ta vẽ $\\lambda$ bé như vậy để thấy rõ sự thay đổi.',
      [S.fadeIn(el, { delay: 0.2 }), S.create(axis, { delay: 0.3 }), S.create(inc, { delay: 0.4 }), S.set(ph, { v: -TAU * 2, dur: 3, ease: 'linear' }), S.write(lamI, { delay: 1.5 })]);
    S.step('Sau va chạm, photon bị <b>tán xạ</b> theo góc $\\theta$ còn electron <b>giật lùi</b> theo góc $\\varphi$. Photon tán xạ có bước sóng $\\lambda\'$ dài hơn!',
      [S.create(sc, { delay: 0.2 }), S.create([rec, arcT, arcP], { delay: 0.6 }), S.write([tT, tP], { delay: 1.2 }), S.set(th, { v: 60, dur: 2.2, delay: 0.6 }), S.write([lamS, dl, kk], { delay: 1.2 }), S.set(ph, { v: -TAU * 4, dur: 3.5, ease: 'linear' })]);
    S.step('Như hai quả bi-a: <b>năng lượng</b> và <b>động lượng</b> toàn phần được bảo toàn. Photon mất năng lượng cho electron, nên $\\lambda\' > \\lambda$.',
      [S.write(c1), S.write(c2, { delay: 1 }), S.indicate(lamS, { delay: 2 })]);
    S.step('Tăng góc tán xạ: photon càng mất nhiều năng lượng, $\\lambda\'$ càng dài và electron càng bị đẩy mạnh.',
      [S.fadeOut([inc, c1, c2], { dur: 0.4 }), S.set(th, { v: 180, dur: 4, delay: 0.4 }), S.set(ph, { v: -TAU * 8, dur: 4.4, ease: 'linear' })]);
    S.step('Độ tăng bước sóng nhỏ nhất ($0$) ở $\\theta = 0^\\circ$ và lớn nhất khi photon bật ngược lại, $\\theta = 180^\\circ$: $\\Delta\\lambda = 2\\lambda_C = ' + S.fmt(2 * LC, 2) + '$ pm.',
      [S.set(th, { v: 90, dur: 3, delay: 0.2 }), S.set(ph, { v: -TAU * 11, dur: 3.2, ease: 'linear' }), S.indicate(dl, { delay: 0.5 })]);
    S.step('<b>Công thức Compton:</b> $\\Delta\\lambda = \\lambda_C(1 - \\cos\\theta)$, trong đó $\\lambda_C = h/(m_e c) = ' + S.fmt(LC, 2) + '$ pm không phụ thuộc $\\lambda$.',
      [S.write(eq), S.write(eq2, { delay: 1 })]);
    S.step('Với tia X $71{,}0$ pm tán xạ $90^\\circ$, bước sóng chỉ tăng thêm $' + S.fmt(LC / lx * 100, 1) + '\\%$: chỉ với tia X và tia $\\gamma$ hiệu ứng mới đo được.',
      [S.fadeOut([eq, eq2], { dur: 0.4 }), S.write(ex1, { delay: 0.5 }), S.write(ex2, { delay: 1.2 })]);
    S.step('Photon va chạm như một hạt có động lượng $p = h/\\lambda$: tán xạ Compton là bằng chứng của <b>tính hạt</b> của ánh sáng.',
      [S.write(fin), S.indicate(fin, { delay: 1.2 })], { wait: 1.5 });
  }
});
