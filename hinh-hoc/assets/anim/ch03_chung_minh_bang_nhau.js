/* Hoạt hình ch03 b3: ba bước tịnh tiến, quay, đối xứng đưa tam giác ABC về trùng DEF */
GeoAnim.register('ch03_chung_minh_bang_nhau', {
  bbox: [-2.5, 7.8, 10.5, -1.6],
  build: function (S, K) {
    var R = Math.PI / 180;
    var Ap = [0, 0], Bp = [4, 0], Cp = [1, 3];
    var Dp = [5, 1], Ep = [5, 5], Fp = [2, 2], F2 = [8, 2];
    function d(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    var t1 = S.value(0), t2 = S.value(0), t3 = S.value(0);
    function mv(X) {
      var q = [X[0] + t1.s.v * (Dp[0] - Ap[0]), X[1] + t1.s.v * (Dp[1] - Ap[1])];
      var a = t2.s.v * 90 * R, dx = q[0] - Dp[0], dy = q[1] - Dp[1];
      var x = Dp[0] + dx * Math.cos(a) - dy * Math.sin(a), y = Dp[1] + dx * Math.sin(a) + dy * Math.cos(a);
      return [Dp[0] + (x - Dp[0]) * Math.cos(Math.PI * t3.s.v), y];
    }
    var tgt = S.polygon([Dp, Ep, Fp], { color: K.orange, fill: K.orange, fillOpacity: 0.12, width: 3, dash: 8 });
    var tgt2 = S.polygon([Dp, Ep, F2], { color: K.pink, fill: K.pink, fillOpacity: 0.12, width: 3, dash: 8 });
    var pD = S.point(Dp, { color: K.orange, label: 'D', labelDir: [0.35, -0.4] });
    var pE = S.point(Ep, { color: K.orange, label: 'E', labelDir: [0.35, 0.35] });
    var pF = S.point(Fp, { color: K.orange, label: 'F', labelDir: [-0.5, -0.35] });
    var pF2 = S.point(F2, { color: K.pink, label: "F'", labelDir: [0.5, -0.35] });
    var tri = S.polygon(function () { return [mv(Ap), mv(Bp), mv(Cp)]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var pA = S.point(function () { return mv(Ap); }, { color: K.blue, label: 'A', labelDir: [-0.4, -0.4] });
    var pB = S.point(function () { return mv(Bp); }, { color: K.blue, label: 'B', labelDir: [-0.4, 0.35] });
    var pC = S.point(function () { return mv(Cp); }, { color: K.blue, label: 'C', labelDir: [-0.1, 0.5] });
    var info1 = S.tex([4, 7], 'AB = DE = ' + d(Ap, Bp) + ',\\ AC = DF = \\sqrt{' + Math.round(d(Ap, Cp) * d(Ap, Cp)) + '},\\ BC = EF = \\sqrt{' + Math.round(d(Bp, Cp) * d(Bp, Cp)) + '}', { size: 0.95 });
    var vec = S.arrow(Ap, Dp, { color: K.green, width: 3 });
    var vecT = S.tex([2.2, -0.7], '\\overrightarrow{AD} = (5;\\ 1)', { color: K.green, size: 0.9 });
    var rotArc = S.arc(Dp, 1.2, 0, 90, { color: K.purple, width: 3 });
    var rotT = S.tex([6.6, 1.9], '90^\\circ', { color: K.purple, size: 1 });
    var axis = S.line([5, -1], [5, 7], { color: K.purple, width: 2, dash: 8 });
    var axT = S.tex([5.7, -0.9], 'DE', { color: K.purple, size: 0.9 });
    var res1 = S.tex([4, 6.2], function () { return 'A^*=D,\\ B^*=E,\\ C^*=F'; }, { color: K.yellow, size: 1 });
    var res2 = S.tex([8.2, 6.2], "C^{**} = F'(8;\\ 2)", { color: K.pink, size: 1 });

    S.step('Cho $\\triangle ABC$ (xanh) và $\\triangle DEF$ (cam) với $A(0;0)$, $B(4;0)$, $C(1;3)$ và $D(5;1)$, $E(5;5)$, $F(2;2)$. Ta cần một phép dời hình đưa cái này lên cái kia.',
      [S.create(tgt, { dur: 1.2 }), S.lag([S.create(pD), S.create(pE), S.create(pF)], 0.2, 0.6), S.create(tri, { delay: 1 }), S.lag([S.create(pA), S.create(pB), S.create(pC)], 0.2, 1.4)]);
    S.step('Trước hết kiểm tra các cạnh: ba cặp cạnh tương ứng bằng nhau, nên hai tam giác có thể bằng nhau.',
      [S.write(info1)]);
    S.step('<b>Bước 1 — tịnh tiến</b> theo $\\overrightarrow{AD} = (5;1)$: đỉnh $A$ đi tới đúng $D$.',
      [S.create(vec), S.write(vecT, { delay: 0.5 }), S.set(t1, { v: 1, dur: 2, delay: 1.2 }), S.fadeOut(info1, { dur: 0.5 })], { wait: 0.5 });
    S.step('<b>Bước 2 — quay</b> quanh $D$ một góc $90^\\circ$ ngược chiều kim đồng hồ: tia $DB_1$ (hướng sang phải) xoay lên thành tia $DE$.',
      [S.fadeOut([vec, vecT], { dur: 0.5 }), S.create(rotArc, { delay: 0.5 }), S.write(rotT, { delay: 0.8 }), S.set(t2, { v: 1, dur: 2.2, delay: 0.8 })]);
    S.step('Hai bước là đủ: $A$ trùng $D$, $B$ trùng $E$, $C$ trùng $F$. Vậy $\\triangle ABC = \\triangle DEF$.',
      [S.fadeOut([rotArc, rotT], { dur: 0.4 }), S.write(res1, { delay: 0.3 }), S.indicate(tri, { dur: 1.2, delay: 0.5 })]);
    S.step('Nếu thay $F$ bằng $F\'(8;2)$ thì sau hai bước, $C$ ở $(2;2)$ vẫn chưa tới $F\'$: hai tam giác <b>ngược hướng</b>.',
      [S.fadeOut([res1, tgt, pF], { dur: 0.5 }), S.create(tgt2, { delay: 0.5, dur: 1.2 }), S.create(pF2, { delay: 1 })]);
    S.step('<b>Bước 3 — đối xứng</b> qua đường thẳng $DE$ ($x = 5$): $D$, $E$ đứng yên, $C$ lật sang $(8;2)$ và trùng $F\'$.',
      [S.create(axis), S.write(axT, { delay: 0.4 }), S.set(t3, { v: 1, dur: 2.2, delay: 0.8 }), S.write(res2, { delay: 3 })]);
    S.step('<b>Tóm lại:</b> tịnh tiến, quay, rồi (nếu cần) đối xứng trục — nhiều nhất ba phép dời hình đưa $\\triangle ABC$ về trùng tam giác bằng nó.',
      [S.indicate(tri, { dur: 1.2 }), S.indicate(tgt2, { dur: 1.2 })], { wait: 1.5 });
  }
});
