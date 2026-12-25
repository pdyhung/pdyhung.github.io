/* Hoạt hình ch04 bài 3: ba lực và một ngẫu lực trên tấm 4 × 3 m gom về góc O. */
GeoAnim.register('ch04_thu_gon', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 1.55, O = [-5.6, -2.2], m = function (q) { return [O[0] + s * q[0], O[1] + s * q[1]]; }, k = 0.0105;
    var V = [[100, 0], [0, -200], [-60, 80]], vi = [[0, 3], [4, 3], [4, 0]], mau = [K.blue, K.teal, K.green], Mi = vi.map(function (p, i) { return CO.M2(p, V[i]); });
    var t = [S.value(0), S.value(0), S.value(0)];
    var tam = S.polygon([m([0, 0]), m([4, 0]), m([4, 3]), m([0, 3])], { color: K.white, fill: K.white, fillOpacity: 0.1 });
    var o = S.point(O, { color: K.white, r: 7 }), no = S.tex([O[0] - 0.45, O[1] - 0.4], 'O', { color: K.white });
    var goc = function (i) { var a = m(vi[i]), u = t[i].s.v; return [a[0] + (O[0] - a[0]) * u, a[1] + (O[1] - a[1]) * u]; };
    var mui = [0, 1, 2].map(function (i) { return S.arrow(function () { return goc(i); }, function () { var p = goc(i); return [p[0] + k * V[i][0], p[1] + k * V[i][1]]; }, { color: mau[i], width: 6 }); });
    var nF = [0, 1, 2].map(function (i) { return S.tex(function () { var p = goc(i), v = V[i], u = CO.unit(v); return [p[0] + k * v[0] + 0.5 * u[0] + (i === 0 ? 0 : 0.45), p[1] + k * v[1] + 0.45 * u[1] + (i === 0 ? 0.35 : 0)]; }, 'F_' + (i + 1), { color: mau[i], size: 0.85 }); });
    var ng = CO.anim(S, CO.shape.moment(m([1.9, 1.4]), 0.6, 1), { color: K.purple, width: 5 }), nng = S.tex([m([1.9, 1.4])[0], m([1.9, 1.4])[1] - 1], '150\\text{ N}\\cdot\\text{m}', { color: K.purple, size: 0.8 });
    var T = function (y, tx, c, z) { return S.tex([4.5, y], tx, { color: c, size: z || 0.85 }); };
    var d = [T(3.9, 'F_1:\\ M_O = ' + S.fmt(Mi[0], 0), mau[0]), T(3, 'F_2:\\ M_O = ' + S.fmt(Mi[1], 0), mau[1]), T(2.1, 'F_3:\\ M_O = +' + S.fmt(Mi[2], 0), mau[2])];
    var d4 = T(1.2, '\\text{ngẫu lực}:\\ +150', K.purple);
    var R = S.arrow(O, [O[0] + k * 40, O[1] + k * -120], { color: K.yellow, width: 7 }), nR = S.tex([O[0] + k * 40 + 0.55, O[1] - k * 120 - 0.1], '\\vec F_R', { color: K.yellow });
    var cg = CO.anim(S, CO.shape.moment(O, 0.95, -1), { color: K.yellow, width: 5 });
    var r1 = T(-0.3, '\\vec F_R = 40\\,\\vec i - 120\\,\\vec j\\ \\text{(N)}', K.yellow, 0.95), r2 = T(-1.4, 'M_{RO} = -630\\ \\text{N}\\cdot\\text{m}', K.yellow, 0.95);
    S.step('Tấm $4 \\times 3$ m chịu ba lực và một ngẫu lực. Ta muốn gom tất cả về góc $O$.', [S.create(tam), S.create(o, { delay: 0.4 }), S.write(no, { delay: 0.5 }), S.create(mui[0], { delay: 0.8 }), S.create(mui[1], { delay: 1.1 }), S.create(mui[2], { delay: 1.4 }), S.write(nF[0], { delay: 1.2 }), S.write(nF[1], { delay: 1.5 }), S.write(nF[2], { delay: 1.8 }), S.create(ng, { delay: 2 }), S.write(nng, { delay: 2.3 })]);
    S.step('Dời $\\vec F_1$ về $O$, đừng quên mômen của nó đối với $O$: thuận kim đồng hồ.', [S.set(t[0], { v: 1 }, { dur: 1.8 }), S.write(d[0], { delay: 1.4 })]);
    S.step('Dời $\\vec F_2$ về $O$ rồi ghi mômen của nó.', [S.set(t[1], { v: 1 }, { dur: 1.8 }), S.write(d[1], { delay: 1.4 })]);
    S.step('Dời $\\vec F_3$: mômen lần này ngược chiều kim đồng hồ nên mang dấu dương.', [S.set(t[2], { v: 1 }, { dur: 1.8 }), S.write(d[2], { delay: 1.4 })]);
    S.step('Ngẫu lực có sẵn là vectơ tự do: chép thẳng vào cột mômen.', [S.indicate(ng), S.write(d4, { delay: 0.6 })]);
    S.step('Ba lực bây giờ đồng quy tại $O$. Cộng chúng thành $\\vec F_R$.', [S.fadeOut(mui.concat(nF)), S.create(R, { delay: 0.7 }), S.write(nR, { delay: 1.2 }), S.write(r1, { delay: 1.3 })]);
    S.step('Cộng cột mômen: $-300 - 800 + 320 + 150 = -630$. Đó là ngẫu lực tổng tại $O$.', [S.fadeOut(ng.concat([nng])), S.create(cg, { delay: 0.6 }), S.write(r2, { delay: 1.2 }), S.indicate(r2, { delay: 2.4 })], { wait: 1 });
  }
});
