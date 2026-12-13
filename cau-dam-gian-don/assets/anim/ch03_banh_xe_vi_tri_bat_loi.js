/* Hoạt hình ch03 b3: bánh xe đặt ở đỉnh đường ảnh hưởng, ước lượng mô men và chia cho bề rộng dải */
GeoAnim.register('ch03_banh_xe_vi_tri_bat_loi', {
  bbox: [-1.5, 5.8, 12.5, -3.5],
  build: function (S, K) {
    var Sp = 2.2, N = 4, W = Sp * N, i, P0 = 145 / 2, IM = 0.33, P = P0 * (1 + IM), m = 1.2, Ep = 660 + 0.55 * Sp * 1000;
    var M0 = P * Sp / 4, M1 = 0.8 * M0, M1m = m * M1 / (Ep / 1000);
    var beam = S.polyline([[0, 0], [W, 0]], { color: K.blue, width: 5 });
    var sup = []; for (i = 0; i <= N; i++) sup.push(S.point([i * Sp, 0], { color: K.yellow, r: 6 }));
    var lS = S.tex([1.1, 0.5], 'S = ' + S.fmt(Sp, 1) + '\\ \\text{m}', { color: K.green, size: 0.85 });
    var lP = S.tex([5.5, 5.2], 'P = 72{,}5 \\cdot (1 + 0{,}33) = ' + S.fmt(P, 1) + '\\ \\text{kN}', { color: K.red, size: 0.95 });
    var amp = [0.06, 0.55, -0.14, 0.04], pts = [];
    for (i = 0; i <= 80; i++) { var u = i / 80 * N, k = Math.min(N - 1, Math.floor(u)), f = u - k; pts.push([u * Sp, -2.6 * amp[k] * Math.sin(Math.PI * f)]); }
    var il = S.polyline(pts, { color: K.purple, width: 3 });
    var lil = S.text([5.5, -2.3], 'đường ảnh hưởng $M^+$ (minh họa)', { color: K.purple, size: 0.8 });
    var xw = S.value(0.6);
    var arrow = S.arrow(function () { return [xw.s.v, 1.5]; }, function () { return [xw.s.v, 0.1]; }, { color: K.red, width: 5 });
    var lw = S.tex(function () { return [xw.s.v + 0.45, 1.1]; }, 'P', { color: K.red, size: 1 });
    var dot = S.point(function () { var u = xw.s.v / Sp, k = Math.min(N - 1, Math.floor(u)), f = u - k; return [xw.s.v, -2.6 * amp[k] * Math.sin(Math.PI * f)]; }, { color: K.red, r: 6 });
    var f1 = S.tex([5.5, 4.2], 'M_w \\approx 0{,}8\\cdot\\dfrac{PS}{4} = 0{,}8\\cdot ' + S.fmt(M0, 1) + ' = ' + S.fmt(M1, 1) + '\\ \\text{kN}\\cdot\\text{m}', { color: K.orange, size: 0.95 });
    var f2 = S.tex([5.5, 3.2], 'E^{+} = 660 + 0{,}55S = ' + S.fmt(Ep, 0) + '\\ \\text{mm}', { color: K.green, size: 0.95 });
    var f3 = S.tex([5.5, 2.1], 'M^{+} = m\\dfrac{M_w}{E} = 1{,}2\\cdot\\dfrac{' + S.fmt(M1, 1) + '}{' + S.fmt(Ep / 1000, 2) + '} = ' + S.fmt(M1m, 1) + '\\ \\text{kN}\\cdot\\text{m/m}', { color: K.yellow, size: 1 });
    var chk = S.text([5.5, -3.0], 'Chỉ dùng trục xe tải 145 kN (2 bánh 72,5 kN), không dùng tải làn.', { color: K.muted, size: 0.8 });
    S.step('Dải bản liên tục trên các dầm chủ, nhịp $S = 2{,}2$ m. Hoạt tải lên bản là <b>bánh xe</b>, đặt ở đâu thì mô men lớn nhất?',
      [S.create(beam, { dur: 1 }), S.lag(sup.map(function (p) { return S.fadeIn(p, { scale: 0.4 }); }), 0.15, 0.4), S.write(lS, { delay: 1 })]);
    S.step('Mỗi trục 145 kN chia cho hai bánh, nhân xung kích 33%: lực một bánh <b>$P = ' + S.fmt(P, 1) + '$ kN</b>.',
      [S.fadeIn(arrow, { shift: [0, 0.6] }), S.write([lw, lP], { delay: 0.5 }), S.fadeIn(chk, { delay: 0.8 })]);
    S.step('Dùng <b>đường ảnh hưởng</b> của mô men dương ở giữa nhịp 2: đỉnh dương nằm giữa nhịp, nhịp kề bên là phần âm.',
      [S.create(il, { dur: 1.6 }), S.fadeIn(lil, { delay: 1.2 }), S.fadeIn(dot, { delay: 0.8 })]);
    S.step('Dời bánh xe tới <b>đỉnh dương</b> (giữa nhịp): đó là vị trí bất lợi nhất cho mô men dương.',
      [S.set(xw, { v: Sp * 1.5, dur: 2.6 }), S.indicate(dot, { delay: 2.6, color: K.yellow })]);
    S.step('Ước lượng nhanh: dầm đơn giản có $PS/4$, dải liên tục nhân hệ số 0,8: $M_w \\approx ' + S.fmt(M1, 1) + '$ kN·m cho cả dải.',
      [S.write(f1, { dur: 1.6 })]);
    S.step('Mô men đó phân bố trên bề rộng dải $E^{+} = ' + S.fmt(Ep, 0) + '$ mm.', [S.write(f2)]);
    S.step('Chia cho $E$ và nhân hệ số làn $m = 1{,}2$ (một làn): được mô men thiết kế trên <b>1 m</b> bản.',
      [S.write(f3, { dur: 1.6 }), S.indicate(f3, { delay: 1.8 })], { wait: 1.5 });
  }
});
