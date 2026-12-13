/* Hoạt hình ch06 bài 5: hiệu ứng Doppler, vòng sóng dồn phía trước, nón Mach */
GeoAnim.register('ch06_doppler', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var VS = 340, f0 = 440, vs = 170;
    var cs = 0.9, NF = 7;                       // tốc độ sóng trong cảnh (đơn vị/chu kì)
    var tt = S.value(0), m = S.value(0), x0 = S.value(-2.5);
    function xs(t) { return x0.s.v + cs * m.s.v * t; }
    var fronts = [], j;
    for (j = 0; j < NF; j++) {
      (function (tj) {
        fronts.push(S.circle(function () { return [xs(tj), 0]; }, function () { return Math.max(0.001, cs * (tt.s.v - tj)); },
          { color: K.blue, width: 2, show: true, visible: function () { return tt.s.v > tj + 0.03; } }));
      })(j);
    }
    var src = S.point(function () { return [xs(tt.s.v), 0]; }, { color: K.yellow, r: 7, label: 'S', labelDir: [0, 0.5] });
    var A = S.point([6.6, 0], { color: K.green, r: 6, label: 'A', labelDir: [0, 0.5] });
    var B = S.point([-6.6, 0], { color: K.orange, r: 6, label: 'B', labelDir: [0, 0.5] });
    var mach = S.tex([-6.2, 3.9], function () { return 'M = v_s / v = ' + S.fmt(m.s.v * VS / VS, 1); }, { color: K.yellow, size: 1, anchor: 'left' });
    var f1 = S.tex([0, -3.7], 'f\' = f', { color: K.white, size: 1.3 });
    // đo khoảng cách hai vòng cuối (m = 0,5; tt = 6,5)
    var TT = 6.5, u = cs * 0.5, jj = 5;
    function frontPos(jx, side) { return -2.5 + u * jx + side * cs * (TT - jx); }
    var gA = S.segment([frontPos(jj, 1), -0.35], [frontPos(jj + 1, 1), -0.35], { color: K.green, width: 4 });
    var gB = S.segment([frontPos(jj, -1), -0.35], [frontPos(jj + 1, -1), -0.35], { color: K.orange, width: 4 });
    var lA = S.tex([(frontPos(jj, 1) + frontPos(jj + 1, 1)) / 2, -1.0], '\\lambda_A', { color: K.green });
    var lB = S.tex([(frontPos(jj, -1) + frontPos(jj + 1, -1)) / 2, -1.0], '\\lambda_B', { color: K.orange });
    var lamA = (VS - vs) / f0, lamB = (VS + vs) / f0, fA = f0 * VS / (VS - vs), fB = f0 * VS / (VS + vs);
    var tA = S.tex([4.7, 3.7], 'f_A = f\\dfrac{v}{v - v_s} = ' + S.fmt(fA, 0) + '\\ \\text{Hz}', { color: K.green, size: 0.95, anchor: 'center' });
    var tB = S.tex([-4.7, 3.7], 'f_B = f\\dfrac{v}{v + v_s} = ' + S.fmt(fB, 0) + '\\ \\text{Hz}', { color: K.orange, size: 0.95, anchor: 'center' });
    var al = Math.asin(1 / 2), cone1, cone2, coneT;
    cone1 = S.line(function () { return [xs(tt.s.v), 0]; }, function () { var p = xs(tt.s.v); return [p - Math.cos(al), Math.sin(al)]; }, { color: K.yellow, width: 3 });
    cone2 = S.line(function () { return [xs(tt.s.v), 0]; }, function () { var p = xs(tt.s.v); return [p - Math.cos(al), -Math.sin(al)]; }, { color: K.yellow, width: 3 });
    coneT = S.tex([-6.2, -3.8], '\\sin\\alpha = \\dfrac{v}{v_s} = \\dfrac{1}{M} = ' + S.fmt(Math.sin(al), 2), { color: K.yellow, size: 1.05, anchor: 'left' });
    var gen = S.tex([0, -3.9], 'f\' = f\\,\\dfrac{v \\pm v_n}{v \\mp v_s}', { color: K.yellow, size: 1.3 });

    S.step('Một chiếc còi đang <b>đứng yên</b> phát âm tần số $f = 440$ Hz. Mỗi chu kì nó phát một vòng sóng, các vòng tròn đồng tâm cách đều nhau.',
      [S.create(src), S.create(A), S.create(B, { delay: 0.2 }), S.set(tt, { v: 6 }, { dur: 5, ease: 'linear', delay: 0.5 })], { wait: 0.3 });
    S.step('Người nghe ở $A$ hay $B$ đều thu cùng một khoảng cách giữa các vòng: tần số thu được $f\' = f$.',
      [S.write(f1), S.indicate(A, { delay: 0.5 }), S.indicate(B, { delay: 0.7 })]);
    S.step('Bây giờ cho còi <b>chạy sang phải</b> với $v_s = 170$ m/s, tức một nửa tốc độ âm. Mỗi vòng sóng vẫn lan đều, nhưng tâm của nó dịch dần theo nguồn.',
      [S.fadeOut(f1, { dur: 0.4 }), S.set(tt, { v: 0 }, { dur: 0.8 }), S.set(m, { v: 0.5 }, { dur: 0.1, delay: 0.8 }), S.fadeIn(mach, { delay: 0.9 }),
       S.set(tt, { v: TT }, { dur: 5.5, delay: 1, ease: 'linear' })], { wait: 0.3 });
    S.step('Phía trước, các vòng bị <b>dồn sát</b> (bước sóng ngắn, $\\lambda_A = ' + S.fmt(lamA, 2) + '$ m). Phía sau chúng bị <b>kéo giãn</b> ($\\lambda_B = ' + S.fmt(lamB, 2) + '$ m).',
      [S.create([gA, gB]), S.write(lA, { delay: 0.5 }), S.write(lB, { delay: 0.7 })]);
    S.step('Âm truyền với tốc độ không đổi $v$, nên tần số thu được tăng ở $A$ và giảm ở $B$: ' + S.fmt(fA, 0) + ' Hz so với ' + S.fmt(fB, 0) + ' Hz.',
      [S.fadeOut(mach, { dur: 0.3 }), S.write(tA), S.write(tB, { delay: 1 })], { wait: 1 });
    S.step('Nếu nguồn chạy nhanh hơn âm ($M = 2$), nó vượt cả các vòng sóng do chính nó phát. Chúng chồng lại thành <b>nón Mach</b> với $\\sin\\alpha = 1/M$.',
      [S.fadeOut([tA, tB, gA, gB, lA, lB, A, B], { dur: 0.5 }), S.fadeIn(mach, { delay: 0.9 }), S.set(tt, { v: 0 }, { dur: 0.8 }), S.set(m, { v: 2 }, { dur: 0.1, delay: 0.8 }), S.set(x0, { v: -7 }, { dur: 0.1, delay: 0.8 }),
       S.set(tt, { v: 6.5 }, { dur: 5, delay: 1, ease: 'linear' }), S.create([cone1, cone2], { delay: 5 }), S.write(coneT, { delay: 5.4 })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> $f\' = f\\,\\dfrac{v \\pm v_n}{v \\mp v_s}$, dấu trên khi lại gần nhau, dấu dưới khi rời xa. Lại gần thì tần số tăng, rời xa thì giảm.',
      [S.fadeOut(coneT, { dur: 0.4 }), S.write(gen, { delay: 0.5 }), S.indicate(gen, { delay: 1.5 })], { wait: 1.5 });
  }
});
