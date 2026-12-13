/* Hoạt hình ch05 bài 5: cân bằng quay — bập bênh m1·d1 = m2·d2 (40 kg, 1,5 m; 30 kg), dầm hai gối: chọn trục tại A */
GeoAnim.register('ch05_can_bang_quay', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var g = 9.8, m1 = 40, d1 = 1.5, m2 = 30, dEq = m1 * d1 / m2;
    var u = 1.68, Pv = [0, 0.3], half = 2.5 * u;
    var d2 = S.value(1.5);
    var ang = function () { return Math.max(-0.2, Math.min(0.2, (m1 * d1 - m2 * d2.s.v) / 100)); };
    var pos = function (s, h) { var a = ang(), c = Math.cos(a), n = Math.sin(a); h = h || 0; return [Pv[0] + s * c - h * n, Pv[1] + s * n + h * c]; };
    var r1 = 0.3 + 0.0055 * m1, r2 = 0.3 + 0.0055 * m2, kw = 0.03;
    var k1 = function () { return pos(-d1 * u, 0.12 + r1); }, k2 = function () { return pos(d2.s.v * u, 0.12 + r2); };

    var beam = S.polygon(function () { return [pos(-half, 0.12), pos(half, 0.12), pos(half, -0.12), pos(-half, -0.12)]; }, { color: K.white, fill: K.white, fillOpacity: 0.2, width: 3 });
    var sup = S.polygon([[-0.55, -1.4], [0.55, -1.4], [0, 0.18]], { color: K.grey, fill: K.grey, fillOpacity: 0.25, width: 2.5 });
    var ground = S.segment([-1.6, -1.4], [1.6, -1.4], { color: K.grey, width: 2.5 });
    var kid1 = S.circle(k1, r1, { color: K.blue, width: 2.5, fill: K.blue, fillOpacity: 0.5 });
    var kid2 = S.circle(k2, r2, { color: K.green, width: 2.5, fill: K.green, fillOpacity: 0.5 });
    var lab1 = S.tex(function () { return pos(-d1 * u, 0.12 + 2 * r1 + 0.45); }, 'm_1 = 40\\text{ kg}', { color: K.blue, size: 0.8 });
    var lab2 = S.tex(function () { return pos(d2.s.v * u, 0.12 + 2 * r2 + 0.45); }, 'm_2 = 30\\text{ kg}', { color: K.green, size: 0.8 });
    var W1 = S.arrow(function () { return pos(-d1 * u, -0.12); }, function () { var p = pos(-d1 * u, -0.12); return [p[0], p[1] - kw * m1]; }, { color: K.red, width: 4 });
    var W2 = S.arrow(function () { return pos(d2.s.v * u, -0.12); }, function () { var p = pos(d2.s.v * u, -0.12); return [p[0], p[1] - kw * m2]; }, { color: K.red, width: 4 });
    var wl1 = S.tex(function () { var p = pos(-d1 * u, -0.12); return [p[0] - 0.85, p[1] - kw * m1 / 2]; }, 'm_1 g', { color: K.red, size: 0.8 });
    var wl2 = S.tex(function () { var p = pos(d2.s.v * u, -0.12); return [p[0] + 0.85, p[1] - kw * m2 / 2]; }, 'm_2 g', { color: K.red, size: 0.8 });
    var Na = S.arrow([0, -3.2], [0, -1.55], { color: K.purple, width: 4 });
    var Nl = S.tex([0.45, -2.45], 'N', { color: K.purple, size: 0.9 });
    var Nt = S.tex([1.2, -3.5], 'N = (m_1 + m_2)g = ' + S.fmt((m1 + m2) * g, 0) + '\\text{ N}', { color: K.purple, size: 0.85, anchor: 'left' });
    var t1 = S.tex([0, -3.4], '\\tau_1 = m_1 g\\,d_1 = ' + m1 + '\\cdot 9{,}8\\cdot ' + S.fmt(d1, 1) + ' = ' + S.fmt(m1 * g * d1, 0) + '\\text{ N}\\cdot\\text{m}', { color: K.blue, size: 0.9 });
    var t2 = S.tex([0, -4.2], function () { return '\\tau_2 = m_2 g\\,d_2 = ' + m2 + '\\cdot 9{,}8\\cdot ' + S.fmt(d2.s.v, 1) + ' = ' + S.fmt(m2 * g * d2.s.v, 0) + '\\text{ N}\\cdot\\text{m}'; }, { color: K.green, size: 0.9 });
    var x1 = -d1 * u, x2 = dEq * u;
    var dim1 = S.polyline([[x1, -1.9], [x1, -2.5], [x1, -2.2], [0, -2.2], [0, -1.9], [0, -2.5]], { color: K.yellow, width: 2.5 });
    var dim2 = S.polyline([[0, -2.2], [x2, -2.2], [x2, -1.9], [x2, -2.5]], { color: K.yellow, width: 2.5 });
    var dl1 = S.tex([x1 / 2, -2.8], 'd_1 = ' + S.fmt(d1, 1) + '\\text{ m}', { color: K.yellow, size: 0.8 });
    var dl2 = S.tex([x2 / 2, -2.8], 'd_2 = ' + S.fmt(dEq, 1) + '\\text{ m}', { color: K.yellow, size: 0.8 });
    var cond = S.tex([0, 4.3], '\\sum\\tau = 0\\ \\Rightarrow\\ m_1 d_1 = m_2 d_2', { color: K.yellow, size: 1.1 });
    var cond2 = S.tex([0, 3.5], m1 + '\\cdot ' + S.fmt(d1, 1) + ' = ' + m2 + '\\cdot ' + S.fmt(dEq, 1) + ' = ' + S.fmt(m1 * d1, 0) + '\\text{ kg}\\cdot\\text{m}', { color: K.yellow, size: 0.9 });

    /* dầm hai gối */
    var mL = 60, LA = 1, Lt = 4, u2 = 2, yb = 0.5, ks = 0.0027;
    var NB = mL * g * LA / Lt, NA = mL * g - NB, xl = -4 + LA * u2;
    var beam2 = S.polygon([[-4, yb - 0.12], [4, yb - 0.12], [4, yb + 0.12], [-4, yb + 0.12]], { color: K.white, fill: K.white, fillOpacity: 0.2, width: 3 });
    var sA = S.polygon([[-4.3, yb - 0.45], [-3.7, yb - 0.45], [-4, yb - 0.12]], { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2.5 });
    var sB = S.polygon([[3.7, yb - 0.45], [4.3, yb - 0.45], [4, yb - 0.12]], { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2.5 });
    var load = S.polygon([[xl - 0.45, yb + 0.12], [xl + 0.45, yb + 0.12], [xl + 0.45, yb + 1.02], [xl - 0.45, yb + 1.02]], { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2.5 });
    var loadL = S.tex([xl, yb + 0.57], '60\\text{ kg}', { color: K.white, size: 0.6 });
    var pA = S.point([-4, yb], { color: K.yellow, r: 6, label: 'A', labelDir: [-0.45, 0.5] });
    var pB = S.point([4, yb], { color: K.yellow, r: 6, label: 'B', labelDir: [0.45, 0.5] });
    var P2 = S.arrow([xl, yb - 0.12], [xl, yb - 0.12 - mL * g * ks], { color: K.red, width: 4 });
    var P2l = S.tex([xl + 0.3, yb - 1.0], 'P = mg = ' + S.fmt(mL * g, 0) + '\\text{ N}', { color: K.red, size: 0.85, anchor: 'left' });
    var dA = S.polyline([[-4, 2.0], [-4, 2.4], [-4, 2.2], [xl, 2.2], [xl, 2.0], [xl, 2.4]], { color: K.yellow, width: 2.5 });
    var dAl = S.tex([(-4 + xl) / 2, 2.7], S.fmt(LA, 0) + '\\text{ m}', { color: K.yellow, size: 0.8 });
    var dL = S.polyline([[-4, 3.2], [-4, 3.6], [-4, 3.4], [4, 3.4], [4, 3.2], [4, 3.6]], { color: K.yellow, width: 2.5 });
    var dLl = S.tex([0, 3.9], S.fmt(Lt, 0) + '\\text{ m}', { color: K.yellow, size: 0.8 });
    var ax1 = S.tex([0, -3.0], '\\text{trục tại }A:\\ N_A\\text{ có cánh tay đòn }0', { color: K.purple, size: 0.9 });
    var ax2 = S.tex([0, -3.9], '\\sum\\tau_A = N_B\\cdot ' + Lt + ' - P\\cdot ' + LA + ' = 0', { color: K.yellow, size: 0.95 });
    var so1 = S.tex([0, -3.0], 'N_B = \\dfrac{P\\cdot ' + LA + '}{' + Lt + '} = ' + S.fmt(NB, 0) + '\\text{ N}', { color: K.purple, size: 0.95 });
    var so2 = S.tex([0, -4.0], 'N_A + N_B = P\\ \\Rightarrow\\ N_A = ' + S.fmt(mL * g, 0) + ' - ' + S.fmt(NB, 0) + ' = ' + S.fmt(NA, 0) + '\\text{ N}', { color: K.purple, size: 0.95 });
    var NAa = S.arrow([-4, yb - 0.45 - NA * ks], [-4, yb - 0.45], { color: K.purple, width: 4 });
    var NBa = S.arrow([4, yb - 0.45 - NB * ks], [4, yb - 0.45], { color: K.purple, width: 4 });
    var NAl = S.tex([-4.9, yb - 0.45 - NA * ks / 2], 'N_A', { color: K.purple, size: 0.85 });
    var NBl = S.tex([4.9, yb - 0.45 - NB * ks / 2], 'N_B', { color: K.purple, size: 0.85 });
    var fin = S.tex([0, -3.4], '\\sum\\vec F = 0,\\qquad \\sum\\tau = 0\\ \\text{(trục bất kì)}', { color: K.yellow, size: 1.1 });

    var see = [beam, sup, ground, kid1, kid2, lab1, lab2, W1, W2, wl1, wl2, dim1, dim2, dl1, dl2, t1, t2, cond, cond2];
    S.step('Một chiếc bập bênh: bạn $40$ kg ngồi cách trục $1{,}5$ m. Bạn $30$ kg cũng ngồi cách trục $1{,}5$ m, bập bênh nghiêng về phía bạn nặng hơn.',
      [S.create(sup), S.create(ground), S.create(beam, { delay: 0.3 }), S.create([kid1, kid2], { delay: 0.7 }), S.write([lab1, lab2], { delay: 1.0 })]);
    S.step('Trọng lực mỗi bạn kéo xuống. Điểm tựa đẩy lên với $N = (m_1 + m_2)g$: tổng lực cân bằng rồi, mà bập bênh vẫn nghiêng, nên chỉ xét lực thì chưa đủ.',
      [S.create([W1, W2]), S.write([wl1, wl2], { delay: 0.4 }), S.create(Na, { delay: 0.8 }), S.write([Nl, Nt], { delay: 1.1 })]);
    S.step('Điều quyết định là <b>mômen</b> của mỗi trọng lực đối với điểm tựa: $\\tau = m g\\,d$. Bên $40$ kg có mômen lớn hơn nên bên đó hạ xuống.',
      [S.fadeOut([Na, Nl, Nt], { dur: 0.4 }), S.write(t1, { delay: 0.5 }), S.write(t2, { delay: 1.0 }), S.indicate(t1, { delay: 1.8 })]);
    S.step('Bạn $30$ kg ngồi xa dần điểm tựa: cánh tay đòn $d_2$ tăng, $\\tau_2$ tăng. Đến $d_2 = 2$ m hai mômen bằng nhau và bập bênh nằm ngang.',
      [S.set(d2, { v: dEq, dur: 3, delay: 0.4, ease: 'inOut' })]);
    S.step('Đo $d$ là khoảng cách từ điểm tựa đến giá của lực. <b>Điều kiện cân bằng quay:</b> $\\sum\\tau = 0$, tức $m_1 d_1 = m_2 d_2$.',
      [S.create([dim1, dim2]), S.write([dl1, dl2], { delay: 0.5 }), S.write(cond2, { delay: 1.0 }), S.write(cond, { delay: 1.6 }), S.indicate(cond, { delay: 2.4 })]);
    S.step('Bài thứ hai: thanh nhẹ dài $4$ m đặt trên hai gối $A$, $B$; tải $60$ kg cách $A$ một mét. Hãy tìm lực nâng của hai gối.',
      [S.fadeOut(see.concat([]), { dur: 0.6 }), S.create([sA, sB, beam2], { delay: 0.6 }), S.create([pA, pB], { delay: 0.9 }), S.create(load, { delay: 1.1 }), S.write(loadL, { delay: 1.4 }),
       S.create(P2, { delay: 1.5 }), S.write(P2l, { delay: 1.8 }), S.create([dA, dL], { delay: 2.0 }), S.write([dAl, dLl], { delay: 2.3 })]);
    S.step('Mẹo: đã cân bằng thì $\\sum\\tau = 0$ với <b>mọi</b> trục. Chọn trục tại $A$ để lực chưa biết $N_A$ có cánh tay đòn bằng $0$ và biến mất khỏi phương trình.',
      [S.indicate(pA), S.write(ax1, { delay: 0.5 }), S.write(ax2, { delay: 1.3 })]);
    S.step('Giải ra $N_B = ' + S.fmt(NB, 0).replace(/[{}]/g, '') + '$ N, rồi từ $\\sum F_y = 0$ suy ra $N_A$. Gối gần tải hơn chịu lực lớn hơn.',
      [S.fadeOut([ax1, ax2], { dur: 0.4 }), S.write(so1, { delay: 0.4 }), S.create(NBa, { delay: 0.6 }), S.write(NBl, { delay: 0.9 }), S.write(so2, { delay: 1.3 }), S.create(NAa, { delay: 1.5 }), S.write(NAl, { delay: 1.8 })]);
    S.step('<b>Tổng kết:</b> vật rắn cân bằng khi $\\sum\\vec F = 0$ và $\\sum\\tau = 0$ đối với trục bất kì; hãy chọn trục để loại bớt lực chưa biết.',
      [S.fadeOut([so1, so2], { dur: 0.4 }), S.write(fin, { delay: 0.5 }), S.indicate(fin, { delay: 1.2 })], { wait: 1.5 });
  }
});
