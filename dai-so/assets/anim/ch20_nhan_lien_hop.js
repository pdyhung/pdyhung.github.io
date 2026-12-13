/* Hoạt hình ch20 bài 3: nhân số phức = quay + co giãn, liên hợp = đối xứng, chia */
GeoAnim.register('ch20_nhan_lien_hop', {
  bbox: [-3, 4.5, 7, -1.75], axes: 'numbers', grid: true,
  build: function (S, K) {
    var RAD = Math.PI / 180;
    function mul(z, w) { return [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]]; }
    function cx(z) { var a = Math.round(z[0] * 100) / 100, b = Math.round(z[1] * 100) / 100; return a + (b < 0 ? ' - ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'i'; }
    var z = [2, 1], zi = mul(z, [0, 1]), w = [1, 1], zw = mul(z, w), zc = [2, -1], nrm = z[0] * z[0] + z[1] * z[1];
    var ang = S.value(0), sc = S.value(1), ang2 = S.value(0), sc2 = S.value(1), ys = S.value(1);
    function rot(a, s) { return function () { var t = a.s.v * RAD, k = s.s.v; return [k * (z[0] * Math.cos(t) - z[1] * Math.sin(t)), k * (z[0] * Math.sin(t) + z[1] * Math.cos(t))]; }; }
    var lRe = S.tex([6.6, -0.5], '\\text{Re}', { color: K.muted, size: 0.8, show: true });
    var lIm = S.tex([0.4, 4.2], '\\text{Im}', { color: K.muted, size: 0.8, show: true });
    var vz = S.arrow([0, 0], z, { color: K.blue, width: 3.5 });
    var pz = S.point(z, { color: K.blue, r: 6, label: 'z', labelDir: [0.3, -0.45] });
    var tz = S.tex([4.7, 3.9], 'z = ' + cx(z), { color: K.blue, size: 1.1 });
    var vA = S.arrow([0, 0], rot(ang, sc), { color: K.orange, width: 3.5 });
    var pA = S.point(rot(ang, sc), { color: K.orange, r: 6 });
    var arcA = S.arc([0, 0], 0.6, Math.atan2(z[1], z[0]) / RAD, function () { return Math.atan2(z[1], z[0]) / RAD + ang.s.v; }, { color: K.orange, width: 2.5 });
    var tA = S.tex([4.7, 3.0], 'i \\cdot z = ' + cx(zi), { color: K.orange, size: 1.05 });
    var vB = S.arrow([0, 0], rot(ang2, sc2), { color: K.yellow, width: 3.5 });
    var pB = S.point(rot(ang2, sc2), { color: K.yellow, r: 6 });
    var tB1 = S.tex([4.7, 3.0], '(1+i) \\cdot z = 1\\cdot 2 + 1\\cdot i + 2i + i^2', { color: K.yellow, size: 0.85 });
    var tB2 = S.tex([4.7, 2.3], '= ' + cx(zw), { color: K.yellow, size: 1.05 });
    var tB3 = S.tex([4.7, 1.6], '|1+i| = \\sqrt2,\\ \\arg = 45^{\\circ}', { color: K.text, size: 0.9 });
    var vC = S.arrow([0, 0], function () { return [z[0], ys.s.v * z[1]]; }, { color: K.green, width: 3.5 });
    var pC = S.point(function () { return [z[0], ys.s.v * z[1]]; }, { color: K.green, r: 6, label: '\\bar z', labelDir: [0.3, -0.5] });
    var tC = S.tex([4.7, 3.0], '\\bar z = ' + cx(zc), { color: K.green, size: 1.1 });
    var pN = S.point([nrm, 0], { color: K.yellow, r: 7, label: '5', labelDir: [0, 0.45] });
    var tN = S.tex([4.7, 2.2], 'z \\bar z = 2^2 + 1^2 = ' + nrm + ' = |z|^2', { color: K.yellow, size: 1 });
    var dv1 = S.tex([-2.7, 3.7], '\\dfrac{3+i}{1+i} = \\dfrac{(3+i)(1-i)}{(1+i)(1-i)}', { color: K.text, size: 0.9, anchor: 'left' });
    var dv2 = S.tex([-2.7, 2.7], '= \\dfrac{4 - 2i}{2} = 2 - i', { color: K.yellow, size: 0.95, anchor: 'left' });
    var fin = S.tex([4.7, 0.5], '\\text{nhân } \\bar z \\text{ cho tử và mẫu}', { color: K.yellow, size: 0.85 });

    S.step('Cho số phức $z = 2 + i$, ứng với vectơ màu xanh dương.',
      [S.create(vz), S.create(pz, { delay: 0.7 }), S.write(tz, { delay: 0.9 })]);
    S.step('Nhân với $i$: vectơ <b>quay $90^{\\circ}$</b> (độ dài không đổi) — $i(2 + i) = ' + cx(zi) + '$.',
      [S.fadeIn([vA, pA]), S.create(arcA, { delay: 0.3 }), S.set(ang, { v: 90, dur: 2, ease: 'inOut', delay: 0.4 }), S.write(tA, { delay: 1.5 })]);
    S.step('Nhân với $1 + i$ (môđun $\\sqrt2$, góc $45^{\\circ}$): vừa <b>quay $45^{\\circ}$</b>, vừa <b>giãn $\\sqrt2$ lần</b>.',
      [S.fadeOut([vA, pA, arcA, tA], { dur: 0.5 }), S.fadeIn([vB, pB], { delay: 0.5 }),
       S.set(ang2, { v: 45, dur: 2.2, ease: 'inOut', delay: 0.6 }), S.set(sc2, { v: Math.SQRT2, dur: 2.2, ease: 'inOut', delay: 0.6 })]);
    S.step('Cũng có thể nhân trực tiếp như hai nhị thức, nhớ $i^2 = -1$: kết quả $' + cx(zw) + '$ — trùng với điểm trên hình.',
      [S.write(tB1), S.write(tB2, { delay: 0.8 }), S.write(tB3, { delay: 1.4 })]);
    S.step('<b>Số phức liên hợp</b> $\\bar z = a - bi$: điểm <b>đối xứng</b> của $z$ qua trục thực.',
      [S.fadeOut([vB, pB, tB1, tB2, tB3], { dur: 0.5 }), S.fadeIn([vC, pC], { delay: 0.5 }), S.set(ys, { v: -1, dur: 1.6, ease: 'inOut', delay: 0.6 }), S.write(tC, { delay: 1.8 })]);
    S.step('Tích $z \\bar z = a^2 + b^2$ luôn là <b>số thực không âm</b>: $(2+i)(2-i) = 5$.',
      [S.create(pN), S.write(tN, { delay: 0.5 }), S.indicate(pN, { delay: 1.2 })]);
    S.step('Nhờ vậy ta <b>chia</b> được: nhân cả tử và mẫu với liên hợp của mẫu để mẫu thành số thực. Ví dụ $\\dfrac{3+i}{1+i} = 2 - i$.',
      [S.write(dv1), S.write(dv2, { delay: 1 }), S.write(fin, { delay: 1.6 })]);
    S.step('<b>Tổng kết:</b> nhân số phức = quay và giãn; $\\bar z$ đối xứng qua trục thực; $z\\bar z = |z|^2$ để thực hiện phép chia.',
      [S.indicate([tN, dv2], { dur: 1.2 })], { wait: 1.5 });
  }
});
