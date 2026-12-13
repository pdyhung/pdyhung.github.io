/* Hoạt hình ch01 bài 4: công = diện tích dưới đồ thị P-V; định luật I: dU = Q + W trên một chu trình A-B-C-D */
GeoAnim.register('ch01_dinh_luat_1', {
  bbox: [-8, 5, 10, -5],
  build: function (S, K) {
    var OX = -6, OY = -4;
    function gx(V) { return OX + V * 0.22; }
    function gy(P) { return OY + P * 0.026; }
    var Ap = [10, 200], Bp = [30, 200], Cp = [30, 100], Dp = [10, 100];
    function pv(p) { return p[0] * p[1]; }                       // kPa·L = J
    var dU = function (p, q) { return 1.5 * (pv(q) - pv(p)); };  // khí lí tưởng đơn nguyên tử
    var W_AB = -Ap[1] * (Bp[0] - Ap[0]);                          // công khí NHẬN (âm: khí sinh công)
    var W_CD = -Cp[1] * (Dp[0] - Cp[0]);
    var U_AB = dU(Ap, Bp), U_BC = dU(Bp, Cp), U_CD = dU(Cp, Dp), U_DA = dU(Dp, Ap);
    var Q_AB = U_AB - W_AB, Q_BC = U_BC, Q_CD = U_CD - W_CD, Q_DA = U_DA;
    var s = S.value(0);
    function posAt(t) {
      if (t < 1) return [Ap[0] + (Bp[0] - Ap[0]) * t, 200];
      if (t < 2) return [30, 200 - 100 * (t - 1)];
      if (t < 3) return [30 - 20 * (t - 2), 100];
      return [10, 100 + 100 * (t - 3)];
    }
    var ax = S.arrow([OX, OY], [OX + 9.3, OY], { color: K.grey, width: 2 });
    var ay = S.arrow([OX, OY], [OX, OY + 8.4], { color: K.grey, width: 2 });
    var lx = S.tex([OX + 8.7, OY - 0.45], 'V\\ (\\text{L})', { color: K.grey, size: 0.8 });
    var ly = S.tex([OX + 0.9, OY + 8.3], 'P\\ (\\text{kPa})', { color: K.grey, size: 0.8 });
    var tk = [];
    [10, 30].forEach(function (V) { tk.push(S.tex([gx(V), OY - 0.45], String(V), { color: K.grey, size: 0.7 })); });
    [100, 200].forEach(function (P) { tk.push(S.tex([OX - 0.5, gy(P)], String(P), { color: K.grey, size: 0.7 })); });
    var dA = S.point(function () { return [gx(10), gy(200)]; }, { color: K.white, r: 5, label: 'A', labelDir: [-0.4, 0.35] });
    var dB = S.point(function () { return [gx(30), gy(200)]; }, { color: K.white, r: 5, label: 'B', labelDir: [0.35, 0.35] });
    var dC = S.point(function () { return [gx(30), gy(100)]; }, { color: K.white, r: 5, label: 'C', labelDir: [0.35, -0.35] });
    var dD = S.point(function () { return [gx(10), gy(100)]; }, { color: K.white, r: 5, label: 'D', labelDir: [-0.4, -0.35] });
    function seg(a, b, col) { return S.segment([gx(a[0]), gy(a[1])], [gx(b[0]), gy(b[1])], { color: col, width: 4 }); }
    var eAB = seg(Ap, Bp, K.blue), eBC = seg(Bp, Cp, K.red), eCD = seg(Cp, Dp, K.orange), eDA = seg(Dp, Ap, K.green);
    var cur = S.point(function () { var p = posAt(s.s.v); return [gx(p[0]), gy(p[1])]; }, { color: K.yellow, r: 7 });
    var areaAB = S.polygon(function () { var V = posAt(Math.min(s.s.v, 1))[0]; return [[gx(10), gy(0)], [gx(10), gy(200)], [gx(V), gy(200)], [gx(V), gy(0)]]; }, { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.3 });
    var areaCD = S.polygon(function () { var V = posAt(Math.max(2, Math.min(s.s.v, 3)))[0]; return [[gx(30), gy(0)], [gx(30), gy(100)], [gx(V), gy(100)], [gx(V), gy(0)]]; }, { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.3 });
    var cyc = S.polygon([[gx(10), gy(200)], [gx(30), gy(200)], [gx(30), gy(100)], [gx(10), gy(100)]], { color: K.yellow, width: 0, fill: K.yellow, fillOpacity: 0.3 });
    var x0 = 5.6;
    var law = S.tex([x0, 4.4], '\\Delta U = Q + W', { color: K.yellow, size: 1.3 });
    var wf = S.tex([x0, 3.2], 'W = -P\\,\\Delta V', { color: K.blue, size: 1 });
    function row(y, txt, col) { return S.tex([x0, y], txt, { color: col, size: 0.72 }); }
    var rAB = row(2.0, 'A\\to B:\\ W = ' + S.fmt(W_AB, 0) + ',\\ Q = ' + S.fmt(Q_AB, 0) + ',\\ \\Delta U = ' + S.fmt(U_AB, 0), K.blue);
    var rBC = row(1.0, 'B\\to C:\\ W = 0,\\ Q = ' + S.fmt(Q_BC, 0) + ',\\ \\Delta U = ' + S.fmt(U_BC, 0), K.red);
    var rCD = row(0.0, 'C\\to D:\\ W = +' + S.fmt(W_CD, 0) + ',\\ Q = ' + S.fmt(Q_CD, 0) + ',\\ \\Delta U = ' + S.fmt(U_CD, 0), K.orange);
    var rDA = row(-1.0, 'D\\to A:\\ W = 0,\\ Q = +' + S.fmt(Q_DA, 0) + ',\\ \\Delta U = +' + S.fmt(U_DA, 0), K.green);
    var un = S.tex([x0, -1.9], '(\\text{đơn vị: J, } 1\\ \\text{kPa}\\cdot\\text{L} = 1\\ \\text{J})', { color: K.grey, size: 0.6 });
    var tot = S.tex([x0, -3.0], '\\sum \\Delta U = ' + S.fmt(U_AB + U_BC + U_CD + U_DA, 0) + ',\\ \\ \\sum W = ' + S.fmt(W_AB + W_CD, 0) + ',\\ \\ \\sum Q = ' + S.fmt(Q_AB + Q_BC + Q_CD + Q_DA, 0), { color: K.white, size: 0.72 });
    var net = S.tex([x0 + 0.7, -3.75], '|W_{chu\\ trình}| = \\text{diện tích} = ' + S.fmt(Math.abs(W_AB + W_CD), 0) + '\\ \\text{J}', { color: K.yellow, size: 0.8 });

    S.step('Khí trong xi lanh ở trạng thái $A$: $P = 200$ kPa, $V = 10$ L. Mỗi trạng thái là một điểm trên đồ thị $P$–$V$.',
      [S.create([ax, ay]), S.write([lx, ly].concat(tk), { delay: 0.5 }), S.fadeIn(dA, { delay: 1 }), S.fadeIn(cur, { delay: 1 })]);
    S.step('Cho khí <b>giãn đẳng áp</b> từ $A$ đến $B$ ($V$: $10 \\to 30$ L). Phần diện tích dưới đoạn $AB$ lớn dần.',
      [S.create(eAB, { dur: 4, ease: 'linear' }), S.fadeIn([areaAB, dB], { delay: 0.2 }), S.set(s, { v: 1, dur: 4, ease: 'linear' })]);
    S.step('Khí giãn nên <b>sinh công</b>: công khí nhận $W = -P\\Delta V = ' + S.fmt(W_AB, 0) + '$ J. Độ lớn đúng bằng <b>diện tích</b> dưới đồ thị.',
      [S.write(wf), S.indicate(areaAB, { delay: 0.6, dur: 1.2 })]);
    S.step('Định luật I: $\\Delta U = Q + W$. Khí nóng lên, $\\Delta U = ' + S.fmt(U_AB, 0) + '$ J, nên phải nhận nhiệt $Q = ' + S.fmt(Q_AB, 0) + '$ J.',
      [S.write(law), S.write(rAB, { delay: 0.8 }), S.write(un, { delay: 1 })]);
    S.step('$B \\to C$ <b>đẳng tích</b>: $V$ không đổi nên $W = 0$; khí tỏa nhiệt, áp suất giảm, nội năng giảm.',
      [S.fadeOut(areaAB, { dur: 0.5 }), S.fadeIn(dC), S.create(eBC, { dur: 3, ease: 'linear' }), S.set(s, { v: 2, dur: 3, ease: 'linear', delay: 0.3 }), S.write(rBC, { delay: 1.5 })]);
    S.step('$C \\to D$: <b>nén đẳng áp</b> ở $100$ kPa. Khí bị nén nhận công $W = +' + S.fmt(W_CD, 0) + '$ J (diện tích dưới $CD$), và tỏa nhiệt.',
      [S.fadeIn([areaCD, dD]), S.create(eCD, { dur: 3, ease: 'linear' }), S.set(s, { v: 3, dur: 3, ease: 'linear', delay: 0.3 }), S.write(rCD, { delay: 1.5 })]);
    S.step('$D \\to A$ <b>đẳng tích</b>: nhận nhiệt, áp suất tăng, khí trở về trạng thái đầu — một <b>chu trình</b> khép kín.',
      [S.fadeOut(areaCD, { dur: 0.5 }), S.create(eDA, { dur: 3, ease: 'linear' }), S.set(s, { v: 4, dur: 3, ease: 'linear', delay: 0.3 }), S.write(rDA, { delay: 1.5 })]);
    S.step('Cả chu trình: $\\Delta U = 0$ (trở về trạng thái đầu) nên $Q = -W$. Công của chu trình bằng <b>diện tích hình bao</b>.',
      [S.fadeIn(cyc), S.write(tot, { delay: 0.8 }), S.write(net, { delay: 1.8 })]);
    S.step('<b>Tóm lại:</b> $\\Delta U = Q + W$; công là diện tích dưới đường $P$–$V$; qua một chu trình, $\\Delta U = 0$.',
      [S.indicate(law, { dur: 1.2 }), S.indicate(cyc, { delay: 0.6 })], { wait: 1.5 });
  }
});
