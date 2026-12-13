/* Hoạt hình ch05 bài 4: mômen quán tính — I = Σ m r², cùng mômen lực thì I lớn quay chậm; thanh: I_cm = ML²/12, I_đầu = ML²/3 */
GeoAnim.register('ch05_momen_quan_tinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var sc = 2.7, m = 1, tauN = 0.5;
    var ra = S.value(0.4), rb = 1.0, t = S.value(0);
    var CA = [-3.2, 0.3], CB = [4.3, 0.3];
    var Ia = function (r) { return 2 * m * r * r; };
    var angA = function () { return 0.5 * (tauN / Ia(ra.s.v)) * t.s.v * t.s.v; };
    var angB = function () { return 0.5 * (tauN / Ia(rb)) * t.s.v * t.s.v; };
    function mk(C, rf, angf, col) {
      var e1 = function () { var r = rf() * sc, a = angf(); return [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)]; };
      var e2 = function () { var r = rf() * sc, a = angf(); return [C[0] - r * Math.cos(a), C[1] - r * Math.sin(a)]; };
      return {
        bar: S.segment(e1, e2, { color: K.white, width: 3 }),
        m1: S.circle(e1, 0.32, { color: col, width: 2, fill: col, fillOpacity: 0.7 }),
        m2: S.circle(e2, 0.32, { color: col, width: 2, fill: col, fillOpacity: 0.7 }),
        ax: S.point(C, { color: K.yellow, r: 5 })
      };
    }
    var dA = mk(CA, function () { return ra.s.v; }, angA, K.blue);
    var dB = mk(CB, function () { return rb; }, angB, K.green);
    var rLab = S.tex(function () { return [CA[0] + ra.s.v * sc / 2, CA[1] - 0.7]; }, 'r', { color: K.blue, size: 0.9 });
    var IA = S.tex([CA[0], -3.0], function () { return 'I = 2mr^2 = ' + S.fmt(Ia(ra.s.v), 2) + '\\text{ kg}\\cdot\\text{m}^2'; }, { color: K.blue, size: 0.95 });
    var IB = S.tex([CB[0], -3.0], 'I = 2mr^2 = ' + S.fmt(Ia(rb), 2) + '\\text{ kg}\\cdot\\text{m}^2', { color: K.green, size: 0.95 });
    var sum = S.tex([0, 3.9], 'I = \\sum m_i r_i^2', { color: K.yellow, size: 1.3 });
    var mTx = S.text([0, 2.9], 'hai quả cầu $m = 1$ kg, trục qua tâm', { color: K.muted, size: 0.85 });
    var aA = S.tex([CA[0], -4.0], function () { return '\\alpha = \\dfrac{\\tau}{I} = ' + S.fmt(tauN / Ia(ra.s.v), 2) + '\\text{ rad/s}^2'; }, { color: K.blue, size: 0.95 });
    var aB = S.tex([CB[0], -4.0], '\\alpha = \\dfrac{\\tau}{I} = ' + S.fmt(tauN / Ia(rb), 2) + '\\text{ rad/s}^2', { color: K.green, size: 0.95 });
    var tauTx = S.tex([0, 3.1], '\\text{cùng }\\tau = ' + S.fmt(tauN, 1) + '\\text{ N}\\cdot\\text{m}', { color: K.orange, size: 1.0 });
    var rA2 = S.tex([CA[0], 3.9], 'r = 0{,}4', { color: K.blue, size: 0.8 });
    var rB2 = S.tex([CB[0], 3.9], 'r = 1{,}0\\text{ m}', { color: K.green, size: 0.8 });

    /* thanh: trục qua tâm và qua đầu */
    var M = 2, L = 1.2, sl = 4.0, y1 = 1.3, y2 = -1.7, x0 = -5.2;
    var Icm = M * L * L / 12, Iend = M * L * L / 3, dd = L / 2, Ipar = Icm + M * dd * dd;
    var rod1 = S.polygon([[x0, y1 - 0.18], [x0 + sl, y1 - 0.18], [x0 + sl, y1 + 0.18], [x0, y1 + 0.18]], { color: K.teal, fill: K.teal, fillOpacity: 0.5, width: 2 });
    var rod2 = S.polygon([[x0, y2 - 0.18], [x0 + sl, y2 - 0.18], [x0 + sl, y2 + 0.18], [x0, y2 + 0.18]], { color: K.purple, fill: K.purple, fillOpacity: 0.5, width: 2 });
    var ax1 = S.point([x0 + sl / 2, y1], { color: K.yellow, r: 6 });
    var ax2 = S.point([x0, y2], { color: K.yellow, r: 6 });
    var cm2 = S.point([x0 + sl / 2, y2], { color: K.white, r: 4 });
    var dseg = S.segment([x0, y2 - 0.65], [x0 + sl / 2, y2 - 0.65], { color: K.orange, width: 3 });
    var dL = S.tex([x0 + sl / 4, y2 - 1.1], 'd = \\tfrac L2 = ' + S.fmt(dd, 1) + '\\text{ m}', { color: K.orange, size: 0.85 });
    var r1 = S.tex([-0.5, y1], 'I_{cm} = \\dfrac{1}{12}ML^2 = ' + S.fmt(Icm, 2) + '\\text{ kg}\\cdot\\text{m}^2', { color: K.teal, size: 0.9, anchor: 'left' });
    var r2 = S.tex([-0.5, y2 + 0.2], 'I = \\dfrac13 ML^2 = ' + S.fmt(Iend, 2) + '\\text{ kg}\\cdot\\text{m}^2', { color: K.purple, size: 0.9, anchor: 'left' });
    var par = S.tex([-0.5, y2 - 1.1], 'I_{cm} + Md^2 = ' + S.fmt(Icm, 2) + ' + ' + S.fmt(M * dd * dd, 2) + ' = ' + S.fmt(Ipar, 2), { color: K.yellow, size: 0.85, anchor: 'left' });
    var rodT = S.text([0, 3.6], 'Thanh đồng chất $M = 2$ kg, $L = 1{,}2$ m', { color: K.muted, size: 0.9 });
    var fin = S.tex([0, 3.9], 'I = \\sum m r^2,\\quad \\tau_{net} = I\\alpha', { color: K.yellow, size: 1.2 });
    var all = [dA.bar, dA.m1, dA.m2, dA.ax, dB.bar, dB.m1, dB.m2, dB.ax];

    S.step('Hai quả cầu nhỏ $m = 1$ kg gắn hai đầu một thanh nhẹ, quay quanh trục ở giữa. Vật càng "khó quay" thì mômen quán tính càng lớn.',
      [S.create([dA.bar, dA.ax]), S.create([dA.m1, dA.m2], { delay: 0.4 }), S.write(rLab, { delay: 0.8 }), S.write(mTx, { delay: 0.8 })]);
    S.step('Mômen quán tính của hệ chất điểm: $I = \\sum m_i r_i^2$. Đẩy hai quả cầu ra xa trục: $r$ tăng từ $0{,}4$ lên $1{,}0$ m và $I$ tăng theo bình phương.',
      [S.write(sum), S.write(IA, { delay: 0.4 }), S.set(ra, { v: 1.0, dur: 3, delay: 0.8, ease: 'inOut' })]);
    S.step('Cùng khối lượng nhưng phân bố khác thì $I$ khác. Thu hai quả cầu về gần trục rồi đặt cạnh nó một hệ khác có $r = 1{,}0$ m.',
      [S.set(ra, { v: 0.4, dur: 1.5, ease: 'inOut' }), S.create([dB.bar, dB.ax], { delay: 1 }), S.create([dB.m1, dB.m2], { delay: 1.3 }), S.write([IB, rA2, rB2], { delay: 1.6 })]);
    S.step('Tác dụng cùng một mômen lực $\\tau = 0{,}5$ N·m: gia tốc góc $\\alpha = \\tau/I$. Hệ có $I$ nhỏ quay nhanh dần mạnh hơn hẳn.',
      [S.fadeOut([mTx, rLab, sum], { dur: 0.3 }), S.write(tauTx, { delay: 0.3 }), S.write([aA, aB], { delay: 0.7 }), S.set(t, { v: 3, dur: 4, delay: 1.2, ease: 'linear' })]);
    S.step('Với vật liên tục, $I$ phụ thuộc hình dạng và trục. Thanh đồng chất quay quanh trục qua tâm có $I_{cm} = \\tfrac{1}{12}ML^2$.',
      [S.fadeOut(all.concat([IA, IB, aA, aB, tauTx, rA2, rB2]), { dur: 0.5 }), S.write(rodT, { delay: 0.5 }), S.create([rod1, rod2], { delay: 0.6 }), S.create([ax1], { delay: 1.1 }), S.write(r1, { delay: 1.3 })]);
    S.step('Cũng thanh ấy quay quanh trục qua <b>một đầu</b>: $I = \\tfrac13 ML^2$, lớn gấp $4$ lần vì khối lượng ở xa trục hơn.',
      [S.create(ax2), S.write(r2, { delay: 0.5 })]);
    S.step('<b>Định lí trục song song:</b> trục cách khối tâm $d = L/2$ thì $I = I_{cm} + Md^2$ — đúng bằng kết quả trên.',
      [S.create(cm2), S.create(dseg, { delay: 0.4 }), S.write(dL, { delay: 0.7 }), S.write(par, { delay: 1.1 }), S.indicate(par, { delay: 2 })]);
    S.step('<b>Tổng kết:</b> $I = \\sum m r^2$ đo "sự ì" khi quay; trục càng xa khối tâm thì $I$ càng lớn, và $\\tau_{net} = I\\alpha$.',
      [S.fadeOut(rodT, { dur: 0.3 }), S.write(fin, { delay: 0.3 }), S.indicate(fin, { delay: 1 })], { wait: 1.5 });
  }
});
