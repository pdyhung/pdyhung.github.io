/* Hoạt hình ch12 bài 4: định lý đường phân giác DB/DC = AB/AC (chứng minh bằng đường song song + Ta-lét) */
GeoAnim.register('ch12_phan_giac', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 0.6, B0 = [-6.5, -4.2], C0 = [B0[0] + 10 * s, B0[1]];
    var ax0 = (36 - 81 + 100) / 20 * s, tA = S.value(ax0), hA = Math.sqrt(36 - Math.pow((36 - 81 + 100) / 20, 2)) * s;
    var Af = function () { return [B0[0] + tA.s.v, B0[1] + hA]; };
    function dist(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
    var Df = function () { var a = Af(), m = dist(a, B0) / (dist(a, B0) + dist(a, C0)); return [B0[0] + (C0[0] - B0[0]) * m, B0[1]]; };
    var Ef = function () { var a = Af(), q = (dist(a, B0) + dist(a, C0)) / dist(a, B0); return [B0[0] + q * (a[0] - B0[0]), B0[1] + q * (a[1] - B0[1])]; };
    var B = S.point(B0, { color: K.blue, label: 'B', labelDir: [-0.35, -0.35] });
    var C = S.point(C0, { color: K.blue, label: 'C', labelDir: [0.35, -0.35] });
    var A = S.point(Af, { color: K.blue, label: 'A', labelDir: [-0.4, 0.2] });
    var D = S.point(Df, { color: K.yellow, label: 'D', labelDir: [0, -0.5] });
    var E = S.point(Ef, { color: K.red, label: 'E', labelDir: [-0.4, 0.2] });
    var tri = S.polygon([A, B, C], { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.15 });
    var ad = S.segment(A, D, { color: K.yellow, width: 4 });
    var ce = S.segment(C, E, { color: K.red, width: 3 }), be = S.segment(A, E, { color: K.red, width: 3, dash: 7 });
    var a1 = S.angle(B, A, D, { r: 0.6, color: K.orange, fill: K.orange, fillOpacity: 0.35 });
    var a2 = S.angle(D, A, C, { r: 0.6, color: K.orange, fill: K.orange, fillOpacity: 0.35 });
    var segDB = S.segment(B, D, { color: K.green, width: 6 }), segDC = S.segment(D, C, { color: K.pink, width: 6 });
    var tAB = S.segment(A, B, { color: K.green, width: 5 }), tAC = S.segment(A, C, { color: K.pink, width: 5 });
    var px = 4.4, f = function (x) { return S.fmt(x, 2); };
    var AB = function () { return dist(Af(), B0) / s; }, AC = function () { return dist(Af(), C0) / s; };
    var DB = function () { return dist(Df(), B0) / s; }, DC = function () { return dist(Df(), C0) / s; };
    var rAB = S.tex([px, 3.2], function () { return '\\dfrac{AB}{AC} = \\dfrac{' + f(AB()) + '}{' + f(AC()) + '} = ' + f(AB() / AC()); }, { color: K.green });
    var rDB = S.tex([px, 1.3], function () { return '\\dfrac{DB}{DC} = \\dfrac{' + f(DB()) + '}{' + f(DC()) + '} = ' + f(DB() / DC()); }, { color: K.pink });
    var eq = S.tex([px, -0.4], '\\dfrac{DB}{DC} = \\dfrac{AB}{AC}', { color: K.yellow, size: 1.3 });
    var pf1 = S.tex([px, 3.4], '\\text{Kẻ } CE \\parallel AD', { color: K.red });
    var pf2 = S.tex([px, 2.1], '\\hat E = \\hat{BAD} = \\hat{DAC} = \\hat{ACE}', { color: K.orange, size: 0.95 });
    var pf3 = S.tex([px, 0.8], '\\Rightarrow AE = AC', { color: K.red });
    var pf4 = S.tex([px, -0.6], '\\text{Ta-lét: } \\dfrac{DB}{DC} = \\dfrac{AB}{AE} = \\dfrac{AB}{AC}', { color: K.white, size: 0.95 });

    S.step('Cho tam giác $ABC$ với $AB = 6$, $AC = 9$, $BC = 10$ và phân giác $AD$ của góc $A$ ($D$ thuộc $BC$).',
      [S.create(tri), S.lag([S.create(A), S.create(B), S.create(C)], 0.2), S.create(ad, { delay: 1 }), S.create(D, { delay: 1.4 }), S.create([a1, a2], { delay: 1.6 })]);
    S.step('Phân giác $AD$ chia $BC$ thành hai đoạn $DB$ và $DC$. Hai đoạn ấy <b>không</b> bằng nhau: $D$ gần cạnh ngắn $AB$ hơn.',
      [S.create(segDB), S.create(segDC, { delay: 0.5 })]);
    S.step('Vì sao? Qua $C$ kẻ $CE \\parallel AD$ cắt tia $BA$ tại $E$. Hai góc ở $E$ và ở $C$ đều bằng nửa góc $A$, nên $AE = AC$.',
      [S.fadeOut([segDB, segDC], { dur: 0.4 }), S.create(E, { delay: 0.3 }), S.create([ce, be], { delay: 0.5 }), S.write(pf1, { delay: 0.8 }), S.write(pf2, { delay: 1.8 }), S.write(pf3, { delay: 2.8 })], { wait: 0.6 });
    S.step('Áp dụng Ta-lét trong tam giác $BCE$ với $AD \\parallel CE$: $\\dfrac{DB}{DC} = \\dfrac{AB}{AE} = \\dfrac{AB}{AC}$.',
      [S.write(pf4), S.indicate(tAB, { color: K.green, delay: 0.4 }), S.indicate(tAC, { delay: 0.9 })]);
    S.step('Cất hình phụ, đo thử: hai tỉ số $\\dfrac{AB}{AC}$ và $\\dfrac{DB}{DC}$ bằng nhau.',
      [S.fadeOut([E, ce, be, pf1, pf2, pf3, pf4], { dur: 0.6 }), S.write(rAB, { delay: 0.7 }), S.write(rDB, { delay: 1.4 })]);
    S.step('Cho $A$ chạy sang trái, sang phải: $D$ tự dời theo, còn hai tỉ số vẫn <b>luôn bằng nhau</b>.',
      [S.set(tA, { v: ax0 - 1.2 }, { dur: 2.2 }), S.set(tA, { v: ax0 + 3.2 }, { dur: 3.2, delay: 2.3 }), S.set(tA, { v: ax0 }, { dur: 1.8, delay: 5.6 })], { wait: 0.4 });
    S.step('<b>Định lý:</b> phân giác trong chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề: $\\dfrac{DB}{DC} = \\dfrac{AB}{AC}$. Ở đây $DB = 4$, $DC = 6$.',
      [S.write(eq), S.indicate(eq, { delay: 0.6, dur: 1.2 })], { wait: 1.5 });
  }
});
