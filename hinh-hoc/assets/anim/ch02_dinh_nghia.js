/* Hoạt hình ch02 b2: định nghĩa chính xác tịnh tiến, quay, đối xứng trục, đối xứng tâm */
GeoAnim.register('ch02_dinh_nghia', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var M = [3, 1];
    function pt(p, o) { return S.point(p, o); }
    var Mp = pt(M, { color: K.white, label: 'M', labelDir: [0.1, -0.6], r: 6 });
    var O = [0, 0];
    // tịnh tiến
    var v = [2, 2], M1 = [M[0] + v[0], M[1] + v[1]];
    var aV = S.arrow(M, M1, { color: K.purple, width: 3 });
    var tM1 = pt(M1, { color: K.purple, label: "M'", labelDir: [0.3, 0.3] });
    var tV = S.tex([5.2, 1.4], '\\vec v', { color: K.purple, size: 1 });
    var f1 = S.tex([-3.2, 3.6], function () { return "M'(x + a;\\, y + b) = (" + (M[0] + v[0]) + ';\\,' + (M[1] + v[1]) + ')'; }, { color: K.purple, size: 1.1 });
    var f1b = S.tex([-3.2, 2.5], 'T_{\\vec v}:\\ \\overrightarrow{MM\'} = \\vec v = (2;\\,2)', { color: K.purple, size: 1.1 });
    // quay
    var Mr = pt(M, { color: K.blue, label: "M'", labelDir: [-0.5, 0.3] });
    var Oc = pt(O, { color: K.white, label: 'O', labelDir: [-0.5, -0.4] });
    var rotated = [-M[1], M[0]];
    var sOM = S.segment(O, M, { color: K.blue, width: 2 }), sOMp = S.segment(O, rotated, { color: K.blue, width: 2 });
    var arcR = S.arc(O, 1.3, 0, 90, { color: K.yellow, width: 3 });
    var f2 = S.tex([-2.6, -2.4], function () { return "OM' = OM = " + S.fmt(Math.hypot(M[0], M[1]), 2) + ',\\; (OM, OM\') = 90^\\circ'; }, { color: K.blue, size: 1 });
    var f2b = S.tex([-2.6, -3.5], "Q_{(O,90^\\circ)}:\\ (x;y) \\mapsto (-y;x)", { color: K.blue, size: 1 });
    var f2c = S.tex([-4, 3.4], "M'(" + (-M[1]) + ';\\,' + M[0] + ')', { color: K.blue, size: 1.1 });
    // đối xứng trục y = x
    var dAx = S.line([-5, -5], [5, 5], { color: K.green, dash: 8, width: 2 });
    var dLab = S.tex([-2.2, -4.2], 'd:\\ y = x', { color: K.green, size: 1 });
    var M3 = [M[1], M[0]];
    var Mrf = pt(M, { color: K.green, label: "M'", labelDir: [-0.5, 0.3] });
    var sMM = S.segment(M, M3, { color: K.green, dash: 6, width: 2 });
    var mid = pt([(M[0] + M3[0]) / 2, (M[1] + M3[1]) / 2], { color: K.yellow, r: 4 });
    var rt = S.angle(M3, mid, M, { right: true, r: 0.4, color: K.yellow, width: 2 });
    var f3 = S.tex([-4.8, 3.6], 'd \\text{ là trung trực của } MM\'', { color: K.green, size: 1.1 });
    var f3b = S.tex([-4.8, 2.5], 'Đ_d:\\ (x;y) \\mapsto (y;x)', { color: K.green, size: 1.1 });
    // đối xứng tâm
    var I = [1, -1], M4 = [2 * I[0] - M[0], 2 * I[1] - M[1]];
    var Ip = pt(I, { color: K.yellow, label: 'I', labelDir: [0.3, 0.3] });
    var Mc = pt(M, { color: K.orange, label: "M'", labelDir: [-0.5, -0.4] });
    var sMc = S.segment(M, M4, { color: K.orange, width: 2 });
    var f4 = S.tex([-3.4, 3.6], 'I \\text{ là trung điểm của } MM\'', { color: K.orange, size: 1.1 });
    var f4b = S.tex([-3.4, 2.5], "M'(2a - x;\\, 2b - y) = (" + M4[0] + ';\\,' + M4[1] + ')', { color: K.orange, size: 1.1 });
    var sum = [
      S.tex([0, 3.6], 'T_{\\vec v}:\\ \\overrightarrow{MM\'} = \\vec v', { color: K.purple, size: 1.1 }),
      S.tex([0, 2.2], "Q_{(O,\\alpha)}:\\ OM' = OM,\\ (OM,OM') = \\alpha", { color: K.blue, size: 1.1 }),
      S.tex([0, 0.8], "Đ_d:\\ d \\text{ là trung trực của } MM'", { color: K.green, size: 1.1 }),
      S.tex([0, -0.6], "Đ_I:\\ I \\text{ là trung điểm của } MM'", { color: K.orange, size: 1.1 })];

    S.step('Cho điểm $M$. Một <b>định nghĩa chính xác</b> phải chỉ ra đúng một ảnh $M\'$ cho mỗi điểm. Ta xét bốn phép quen thuộc.', [S.create(Mp)]);
    S.step('<b>Tịnh tiến</b> theo $\\vec v$: điểm $M\'$ thỏa $\\overrightarrow{MM\'} = \\vec v$. Với $\\vec v = (2;2)$ thì $M\'(5;3)$.',
      [S.create(aV, { dur: 1.2 }), S.fadeIn(tM1, { delay: 1 }), S.write(tV, { delay: 0.6 }), S.write(f1b, { delay: 1.2 }), S.write(f1, { delay: 1.8 })], { wait: 1 });
    S.step('<b>Quay</b> tâm $O$ góc $90^\\circ$ (ngược chiều kim đồng hồ): giữ nguyên khoảng cách tới $O$, tia $OM$ quay $90^\\circ$.',
      [S.fadeOut([aV, tM1, tV, f1, f1b], { dur: 0.5 }), S.fadeIn(Oc, { delay: 0.5 }), S.create(sOM, { delay: 0.5 }), S.fadeIn(Mr, { delay: 0.8 }), S.rotate(Mr, 90, O, { delay: 1.2, dur: 2.2 }),
        S.create(arcR, { delay: 1.2, dur: 2.2 }), S.create(sOMp, { delay: 3 }), S.write(f2c, { delay: 3.2 }), S.write(f2, { delay: 3.4 }), S.write(f2b, { delay: 3.8 })], { wait: 1 });
    S.step('<b>Đối xứng trục</b> $d$: $d$ là đường trung trực của $MM\'$, tức $d \\perp MM\'$ và đi qua trung điểm. Với $d: y = x$ thì $(x;y) \\mapsto (y;x)$.',
      [S.fadeOut([Mr, sOM, sOMp, arcR, f2, f2b, f2c, Oc], { dur: 0.5 }), S.create(dAx, { delay: 0.5 }), S.write(dLab, { delay: 0.8 }), S.fadeIn(Mrf, { delay: 1 }), S.move(Mrf, M3, { delay: 1.6, dur: 1.6 }),
        S.create(sMM, { delay: 1.6 }), S.fadeIn(mid, { delay: 3 }), S.create(rt, { delay: 3.2 }), S.write(f3, { delay: 3.2 }), S.write(f3b, { delay: 3.6 })], { wait: 1 });
    S.step('<b>Đối xứng tâm</b> $I$: $I$ là trung điểm của $MM\'$, nên $M\'(2a-x;\\,2b-y)$. Với $I(1;-1)$ ta được $M\'(-1;-3)$.',
      [S.fadeOut([Mrf, sMM, mid, rt, dAx, dLab, f3, f3b], { dur: 0.5 }), S.fadeIn(Ip, { delay: 0.5 }), S.fadeIn(Mc, { delay: 0.7 }), S.move(Mc, M4, { delay: 1.2, dur: 1.6 }), S.create(sMc, { delay: 1.2, dur: 1.6 }), S.write(f4, { delay: 2.4 }), S.write(f4b, { delay: 2.8 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> mỗi phép được xác định bởi một điều kiện hình học đơn giản — vectơ, khoảng cách và góc, đường trung trực, trung điểm.',
      [S.fadeOut([Mp, Mc, Ip, sMc, f4, f4b], { dur: 0.5 }), S.lag(sum.map(function (s) { return S.write(s); }), 0.6, 0.6)], { wait: 1.5 });
  }
});
