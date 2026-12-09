/* Hoạt hình ch12 bài 3: MN // BC => tam giác AMN đồng dạng ABC => định lý Ta-lét */
GeoAnim.register('ch12_thales', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 0.8, Bp0 = [-7.4, -4], t = S.value(0.4);
    var ax = (36 - 64 + 100) / 20, ay = Math.sqrt(36 - ax * ax); // AB=6, AC=8, BC=10
    var B = S.point(Bp0, { color: K.blue, label: 'B', labelDir: [-0.35, -0.35] });
    var C = S.point([Bp0[0] + 10 * s, Bp0[1]], { color: K.blue, label: 'C', labelDir: [0.35, -0.35] });
    var A = S.point([Bp0[0] + ax * s, Bp0[1] + ay * s], { color: K.blue, label: 'A', labelDir: [0, 0.4] });
    var Ap = [Bp0[0] + ax * s, Bp0[1] + ay * s], Bq = Bp0, Cq = [Bp0[0] + 10 * s, Bp0[1]];
    function lerp(P, Q, u) { return [P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u]; }
    var Mf = function () { return lerp(Ap, Bq, t.s.v); }, Nf = function () { return lerp(Ap, Cq, t.s.v); };
    var M = S.point(Mf, { color: K.yellow, label: 'M', labelDir: [-0.4, 0] });
    var N = S.point(Nf, { color: K.yellow, label: 'N', labelDir: [0.4, 0] });
    var tri = S.polygon([A, B, C], { color: K.blue, width: 3, fillOpacity: 0 });
    var small = S.polygon([A, M, N], { color: K.green, fill: K.green, fillOpacity: 0.3, width: 3 });
    var mn = S.segment(M, N, { color: K.yellow, width: 4 });
    var bc = S.segment(B, C, { color: K.yellow, width: 4 });
    var aM = S.angle(A, M, N, { r: 0.5, color: K.orange, fill: K.orange, fillOpacity: 0.35 });
    var aB = S.angle(A, B, C, { r: 0.5, color: K.orange, fill: K.orange, fillOpacity: 0.35 });
    var aA = S.angle(B, A, C, { r: 0.55, color: K.purple, fill: K.purple, fillOpacity: 0.35 });
    var px = 4.7, f = function (x) { return S.fmt(x, 2); };
    function len(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]) / s; }
    var r1 = S.tex([px, 3.3], function () { return '\\dfrac{AM}{AB} = \\dfrac{' + f(len(Ap, Mf())) + '}{6} = ' + f(len(Ap, Mf()) / 6); }, { color: K.green });
    var r2 = S.tex([px, 1.7], function () { return '\\dfrac{AN}{AC} = \\dfrac{' + f(len(Ap, Nf())) + '}{8} = ' + f(len(Ap, Nf()) / 8); }, { color: K.green });
    var r3 = S.tex([px, 0.1], function () { return '\\dfrac{MN}{BC} = \\dfrac{' + f(len(Mf(), Nf())) + '}{10} = ' + f(len(Mf(), Nf()) / 10); }, { color: K.yellow });
    var r4 = S.tex([px, -1.7], function () { return '\\dfrac{AM}{MB} = ' + f(len(Ap, Mf()) / len(Mf(), Bq)) + ' \\;;\\; \\dfrac{AN}{NC} = ' + f(len(Ap, Nf()) / len(Nf(), Cq)); }, { color: K.teal });
    var thm = S.tex([px, -3.4], '\\text{Ta-lét: } \\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}', { color: K.white, size: 0.95 });
    var rev = S.tex([px, -4.5], '\\text{Đảo: tỉ lệ } \\Rightarrow MN \\parallel BC', { color: K.white, size: 0.95 });

    S.step('Cho tam giác $ABC$ ($AB = 6$, $AC = 8$, $BC = 10$). Lấy $M$ trên $AB$ rồi kẻ đường thẳng qua $M$ song song với $BC$, cắt $AC$ tại $N$.',
      [S.create(tri), S.lag([S.create(A), S.create(B), S.create(C)], 0.2), S.create(M, { delay: 1 }), S.create(N, { delay: 1.2 }), S.create(mn, { delay: 1.4 })]);
    S.step('Vì $MN \\parallel BC$ nên hai góc đồng vị bằng nhau: $\\hat{AMN} = \\hat{ABC}$. Lại chung góc $A$.',
      [S.create([aM, aB]), S.create(aA, { delay: 0.8 }), S.indicate(mn, { delay: 0.3 })]);
    S.step('Tam giác nhỏ $AMN$ có hai góc bằng tam giác lớn $ABC$ nên <b>đồng dạng</b> (g.g): $\\triangle AMN \\sim \\triangle ABC$.',
      [S.create(small, { dur: 1.2 }), S.fadeOut([aM, aB, aA], { delay: 1.2 }), S.create(bc, { delay: 0.6 })]);
    S.step('Cạnh tương ứng tỉ lệ, ta có ba tỉ số bằng nhau. Với $AM = 2{,}4$ ta được $0{,}4$ cả ba.',
      [S.write(r1), S.write(r2, { delay: 0.7 }), S.write(r3, { delay: 1.4 })]);
    S.step('Kéo $M$ trượt trên $AB$: hình tam giác nhỏ phình ra, co lại, nhưng ba tỉ số <b>luôn bằng nhau</b>.',
      [S.set(t, { v: 0.75 }, { dur: 2 }), S.set(t, { v: 0.2 }, { dur: 2.6, delay: 2.1 }), S.set(t, { v: 0.4 }, { dur: 1.4, delay: 4.8 })], { wait: 0.4 });
    S.step('Hệ quả: các đoạn bị chắn cũng tỉ lệ, $\\dfrac{AM}{MB} = \\dfrac{AN}{NC}$. Đó là <b>định lý Ta-lét</b>.',
      [S.write(r4), S.write(thm, { delay: 0.8 }), S.indicate(r4, { delay: 1.2 })]);
    S.step('Ngược lại, nếu $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$ thì $MN \\parallel BC$ (định lý đảo). Dùng để tìm cạnh: lập tỉ lệ rồi giải.',
      [S.write(rev), S.indicate(small, { delay: 0.6, dur: 1.2 })], { wait: 1.5 });
  }
});
