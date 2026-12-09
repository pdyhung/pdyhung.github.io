/* Hoạt hình ch15 bài 6: tiếp tuyến của đường tròn */
GeoAnim.register('ch15_tiep_tuyen', {
  bbox: [-7.2, 4.2, 7.2, -4.4],
  build: function (S, K) {
    var r = 2.5, O = [-3.5, 0], OM = 6.5, M0 = [O[0] + OM, 0], tx = 4.9, PI = Math.PI, D2R = PI / 180;
    var MT = Math.sqrt(OM * OM - r * r), b0 = Math.asin(r / OM) / D2R;
    var tD = S.value(1.2), tB = S.value(12);
    var circ = S.circle(O, r, { color: K.grey, width: 2.5 });
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, -0.35] });
    /* phần A: đường thẳng nằm ngang cách O một khoảng d */
    var ell = S.line(function () { return [-9, -tD.s.v]; }, function () { return [9, -tD.s.v]; }, { color: K.orange, width: 3 });
    var ellL = S.tex([-6.2, -1.2], '\\Delta', { color: K.orange });
    function hh() { var d = tD.s.v; return Math.sqrt(Math.max(0, r * r - d * d)); }
    var I1 = S.point(function () { return [O[0] - hh(), -tD.s.v]; }, { color: K.yellow });
    var I2 = S.point(function () { return [O[0] + hh(), -tD.s.v]; }, { color: K.yellow });
    var Ta = S.point(function () { return [O[0], -tD.s.v]; }, { color: K.yellow, label: 'T', labelDir: [0.1, -0.45] });
    var Ra = S.point(function () { return [O[0] + 1.2, -tD.s.v]; }, { color: K.orange, r: 0.01 });
    var OTa = S.segment(Op, Ta, { color: K.purple, width: 3 });
    var rta = S.angle(Op, Ta, Ra, { r: 0.5, color: K.purple, right: true });
    var dTxt = S.tex([tx, 2.6], function () { return 'd = ' + S.fmt(tD.s.v, 2) + ',\\quad r = ' + S.fmt(r, 1); }, { color: K.orange, size: 0.9 });
    var dVer = S.text([tx, 1.4], function () { var d = tD.s.v; return Math.abs(d - r) < 0.015 ? '$d = r$: <b>1</b> điểm chung' : d < r ? '$d < r$: <b>2</b> điểm chung' : '$d > r$: <b>0</b> điểm chung'; }, { color: K.yellow, size: 0.95 });
    var perp = S.tex([tx, -0.6], 'OT \\perp \\Delta', { color: K.purple, size: 1.1 });
    /* phần B: điểm M ngoài đường tròn, tia quay quanh M */
    var M = S.point(M0, { color: K.red, label: 'M', labelDir: [0.1, -0.5] });
    function u() { var b = tB.s.v * D2R; return [-Math.cos(b), Math.sin(b)]; }
    function hb() { var b = tB.s.v * D2R, d = OM * Math.sin(b); return Math.sqrt(Math.max(0, r * r - d * d)); }
    function foot() { var b = tB.s.v * D2R, v = u(); return [M0[0] + v[0] * OM * Math.cos(b), M0[1] + v[1] * OM * Math.cos(b)]; }
    var ray = S.segment(M, function () { var v = u(), b = tB.s.v * D2R, L = OM * Math.cos(b) + hb() + 0.9; return [M0[0] + v[0] * L, M0[1] + v[1] * L]; }, { color: K.orange, width: 3 });
    var J1 = S.point(function () { var f = foot(), v = u(), h = hb(); return [f[0] + v[0] * h, f[1] + v[1] * h]; }, { color: K.yellow });
    var J2 = S.point(function () { var f = foot(), v = u(), h = hb(); return [f[0] - v[0] * h, f[1] - v[1] * h]; }, { color: K.yellow });
    var bTxt = S.tex([tx, 2.6], function () { return 'd = ' + S.fmt(OM * Math.sin(tB.s.v * D2R), 2) + ',\\quad r = ' + S.fmt(r, 1); }, { color: K.orange, size: 0.9 });
    var bVer = S.text([tx, 1.4], function () { var d = OM * Math.sin(tB.s.v * D2R); return Math.abs(d - r) < 0.015 ? 'tiếp xúc: $d = r$' : '2 điểm chung: $d < r$'; }, { color: K.yellow, size: 0.95 });
    var b0r = b0 * D2R;
    var T = S.point([M0[0] - MT * Math.cos(b0r), MT * Math.sin(b0r)], { color: K.yellow, label: 'T', labelDir: [-0.1, 0.5] });
    var Tp = S.point([M0[0] - MT * Math.cos(b0r), -MT * Math.sin(b0r)], { color: K.yellow, label: "T\\prime", labelDir: [-0.1, -0.55] });
    var segT = S.segment(M, T, { color: K.yellow, width: 4 }), segTp = S.segment(M, Tp, { color: K.yellow, width: 4 });
    var OT = S.segment(Op, T, { color: K.purple, width: 3 }), OTp = S.segment(Op, Tp, { color: K.purple, width: 3 });
    var rT = S.angle(Op, T, M, { r: 0.5, color: K.purple, right: true }), rTp = S.angle(Op, Tp, M, { r: 0.5, color: K.purple, right: true });
    var tk = S.ticks(M, T, 1, { color: K.yellow }), tkp = S.ticks(M, Tp, 1, { color: K.yellow });
    var MO = S.segment(M, Op, { color: K.grey, width: 2, dash: 8 });
    var eq1 = S.tex([tx, 2.2], 'MT = MT\\prime', { color: K.yellow, size: 1.1 });
    var p1 = S.tex([tx, 3.4], 'OT \\perp MT', { color: K.purple, size: 0.95 });
    var p2 = S.tex([tx, 2.5], 'OM^2 = OT^2 + MT^2', { color: K.white, size: 0.9 });
    var p3 = S.tex([tx, 1.6], 'MT = \\sqrt{OM^2 - r^2}', { color: K.yellow, size: 0.9 });
    var p3b = S.tex([tx, 0.7], '= \\sqrt{' + S.fmt(OM, 1) + '^2 - ' + S.fmt(r, 1) + '^2} = ' + S.fmt(MT, 0), { color: K.yellow, size: 0.9 });
    var aM = S.angle(T, M, Tp, { r: 1.3, color: K.red, fill: K.red, fillOpacity: 0.25 });
    var aO = S.angle(T, Op, Tp, { r: 0.8, color: K.blue, fill: K.blue, fillOpacity: 0.25 });
    var q1 = S.tex([tx, 2.6], function () { return '\\widehat{TMT\\prime} = ' + S.fmt(aM.measure(), 2) + '^\\circ'; }, { color: K.red, size: 0.9 });
    var q2 = S.tex([tx, 1.4], function () { return '\\widehat{TOT\\prime} = ' + S.fmt(aO.measure(), 2) + '^\\circ'; }, { color: K.blue, size: 0.9 });
    var q3 = S.tex([tx, 0.1], function () { return '\\text{tổng} = ' + S.fmt(aM.measure() + aO.measure(), 0) + '^\\circ'; }, { color: K.white, size: 0.9 });
    var fin1 = S.tex([tx, 3.4], 'OT \\perp \\text{tiếp tuyến}', { color: K.purple, size: 0.95 });
    var fin2 = S.tex([tx, 2.5], 'MT = MT\\prime', { color: K.yellow, size: 0.95 });
    var fin2b = S.tex([tx, 1.6], 'MT = \\sqrt{OM^2 - r^2}', { color: K.yellow, size: 0.9 });
    var fin3 = S.tex([tx, 0.7], '\\widehat{TMT\\prime} + \\widehat{TOT\\prime} = 180^\\circ', { color: K.white, size: 0.72 });

    S.step('Đường thẳng $\\Delta$ cắt đường tròn tại hai điểm khi khoảng cách $d$ từ $O$ đến $\\Delta$ nhỏ hơn bán kính $r$. Đẩy $\\Delta$ ra xa dần…',
      [S.create(circ, { dur: 1.2 }), S.create(Op, { delay: 0.4 }), S.create(ell, { delay: 0.6 }), S.write(ellL, { delay: 0.9 }), S.create([I1, I2], { delay: 1.2 }), S.fadeIn([dTxt, dVer], { delay: 1.2 }),
       S.set(tD, { v: 2.5 }, { dur: 2.6, delay: 3, ease: 'linear' }), S.fadeOut([I1, I2], { delay: 5.6, dur: 0.1 }), S.create(Ta, { delay: 5.6 })], { wait: 0.5 });
    S.step('…hai giao điểm nhập làm một: $\\Delta$ <b>tiếp xúc</b> đường tròn tại $T$ ($d = r$). Đẩy xa hơn nữa thì không còn điểm chung.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.indicate(Ta), S.fadeOut(Ta, { delay: 1, dur: 0.2 }), S.set(tD, { v: 3.6 }, { dur: 1.4, delay: 1.2 }), S.set(tD, { v: 2.5 }, { dur: 1.4, delay: 3.4 }), S.fadeIn(Ta, { delay: 4.8, dur: 0.2 })], { wait: 0.5 });
    S.step('Tại tiếp điểm, nối $OT$: bán kính <b>vuông góc</b> với tiếp tuyến.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.create(OTa), S.create(rta, { delay: 0.6 }), S.write(perp, { delay: 0.8 }), S.indicate(perp, { delay: 1.8 })], { wait: 0.8 });
    S.step('Bây giờ lấy điểm $M$ ngoài đường tròn và quay một đường thẳng quanh $M$: hai giao điểm tiến lại gần nhau, khi nhập làm một ta được tiếp tuyến.',
      [S.fadeOut([ell, ellL, Ta, I1, I2, OTa, rta, perp, dTxt, dVer]), S.create(M, { delay: 0.5 }), S.create(ray, { delay: 0.9 }), S.create([J1, J2], { delay: 1.3 }), S.fadeIn([bTxt, bVer], { delay: 1.3 }),
       S.set(tB, { v: b0 }, { dur: 3.6, delay: 2.2, ease: 'linear' })], { wait: 0.8 });
    S.step('Từ $M$ kẻ được <b>hai tiếp tuyến</b> $MT$ và $MT\\prime$. Hai đoạn này bằng nhau: $MT = MT\\prime$ (đối xứng qua $MO$).'.replace(/</g, '<').replace(/>/g, '>'),
      [S.fadeOut([bTxt, bVer, J1, J2, ray]), S.create(MO), S.create([T, Tp], { delay: 0.5 }), S.create([segT, segTp], { delay: 0.8 }), S.create([tk, tkp], { delay: 1.6 }), S.write(eq1, { delay: 1.8 }), S.indicate([segT, segTp], { delay: 2.4 })], { wait: 0.6 });
    S.step('Bán kính $OT$ vuông góc với $MT$, nên tam giác $OTM$ vuông tại $T$: $MT = \\sqrt{OM^2 - r^2} = \\sqrt{6{,}5^2 - 2{,}5^2} = 6$.',
      [S.fadeOut(eq1), S.create([OT, OTp]), S.create([rT, rTp], { delay: 0.6 }), S.write(p1, { delay: 0.8 }), S.write(p2, { delay: 1.5 }), S.write([p3, p3b], { delay: 2.3 })], { wait: 0.8 });
    S.step('$MO$ là phân giác của góc $\\widehat{TMT\\prime}$, và hai góc $\\widehat{TMT\\prime}$, $\\widehat{TOT\\prime}$ <b>bù nhau</b> (tứ giác $OTMT\\prime$ có hai góc vuông).'.replace(/</g, '<').replace(/>/g, '>'),
      [S.fadeOut([p1, p2, p3, p3b]), S.create(aM, { delay: 0.3 }), S.create(aO, { delay: 0.6 }), S.write([q1, q2], { delay: 0.8 }), S.write(q3, { delay: 1.8 }), S.indicate(q3, { delay: 2.6 })], { wait: 0.8 });
    S.step('Tổng kết: tiếp tuyến vuông góc với bán kính tại tiếp điểm; hai tiếp tuyến từ một điểm ngoài bằng nhau và $MT = \\sqrt{OM^2 - r^2}$.',
      [S.fadeOut([q1, q2, q3]), S.write([fin1, fin2, fin2b, fin3], { delay: 0.4 }), S.indicate([segT, segTp], { delay: 1.8 })], { wait: 1.5 });
  }
});
