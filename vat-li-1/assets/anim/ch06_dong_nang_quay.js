/* Hoạt hình ch06 bài 1: động năng quay K = ½ I ω², vành so với đĩa, vừa lăn vừa quay */
GeoAnim.register('ch06_dong_nang_quay', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var W = [-4.6, 0.2], R = 2.2, th = S.value(0);
    var M = 2, Rm = 0.5, om = 10;
    var Kr = function (k) { return 0.5 * k * M * Rm * Rm * om * om; };
    var P = function (c, r, a) { return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; };
    var rim = S.circle(W, R, { color: K.white, width: 3, fill: K.white, fillOpacity: 0.06 });
    var hub = S.point(W, { color: K.white, r: 4 });
    var sp = [0, 2.1, 4.2].map(function (a) { return S.segment(W, function () { return P(W, R, th.s.v + a); }, { color: K.muted, width: 1.5 }); });
    var spec = [[0.8, 0.3], [1.5, 2.0], [2.2, 3.6], [1.1, 4.4], [1.8, 5.4], [0.5, 2.8]];
    var dots = spec.map(function (s) { return S.point(function () { return P(W, s[0], th.s.v + s[1]); }, { color: K.blue, r: 5 }); });
    var iA = 0, iB = 1;
    var rA = S.segment(W, function () { return P(W, spec[iA][0], th.s.v + spec[iA][1]); }, { color: K.orange, width: 2.5 });
    var rB = S.segment(W, function () { return P(W, spec[iB][0], th.s.v + spec[iB][1]); }, { color: K.orange, width: 2.5 });
    var vel = function (i) {
      return S.arrow(function () { return P(W, spec[i][0], th.s.v + spec[i][1]); }, function () {
        var a = th.s.v + spec[i][1], r = spec[i][0];
        return [W[0] + r * Math.cos(a) - 0.55 * r * Math.sin(a), W[1] + r * Math.sin(a) + 0.55 * r * Math.cos(a)];
      }, { color: K.green, width: 3 });
    };
    var vA = vel(iA), vB = vel(iB);
    var tNo = S.text([-4.6, -3.1], 'Bánh quay tại chỗ, tâm không dời', { color: K.muted, size: 0.9 });
    var t1 = S.tex([1.2, 3.6], 'v_i = \\omega\\, r_i', { color: K.green, size: 1.2, anchor: 'left' });
    var t1b = S.tex([1.2, 2.6], 'r_2 > r_1 \\Rightarrow v_2 > v_1', { color: K.orange, size: 1, anchor: 'left' });
    var t2 = S.tex([1.2, 1.3], '\\tfrac12 m_i v_i^2 = \\tfrac12 m_i r_i^2\\,\\omega^2', { color: K.blue, size: 1.1, anchor: 'left' });
    var t3 = S.tex([1.2, -0.1], 'K = \\sum \\tfrac12 m_i r_i^2\\,\\omega^2 = \\tfrac12\\Big(\\sum m_i r_i^2\\Big)\\omega^2', { color: K.white, size: 0.95, anchor: 'left' });
    var t4 = S.tex([1.2, -1.5], 'K_{\\text{quay}} = \\tfrac12 I\\omega^2', { color: K.yellow, size: 1.5, anchor: 'left' });
    var gr = [rim, hub].concat(sp, dots, [rA, rB, vA, vB, tNo, t1, t1b, t2, t3, t4]);

    /* so sánh vành và đĩa */
    var C1 = [-5.4, 1.7], C2 = [-1.6, 1.7], Rr = 1.3, th2 = S.value(0);
    var ring = S.circle(C1, Rr, { color: K.orange, width: 7 });
    var disk = S.circle(C2, Rr, { color: K.teal, width: 3, fill: K.teal, fillOpacity: 0.35 });
    var m1 = S.segment(C1, function () { return P(C1, Rr, th2.s.v); }, { color: K.white, width: 2 });
    var m2 = S.segment(C2, function () { return P(C2, Rr, th2.s.v); }, { color: K.white, width: 2 });
    var n1 = S.text([-5.4, 3.5], 'Vành ($k = 1$)', { color: K.orange, size: 0.9 });
    var n2 = S.text([-1.6, 3.5], 'Đĩa đặc ($k = \\tfrac12$)', { color: K.teal, size: 0.9 });
    var base = -4.2, sc = 2.8 / Kr(1);
    var bar = function (x, k, col) { var h = Kr(k) * sc; return S.polygon([[x - 0.8, base], [x + 0.8, base], [x + 0.8, base + h], [x - 0.8, base + h]], { color: col, fill: col, fillOpacity: 0.5 }); };
    var b1 = bar(-5.4, 1, K.orange), b2 = bar(-1.6, 0.5, K.teal);
    var k1 = S.tex([-5.4, base + Kr(1) * sc + 0.45], 'K = ' + S.fmt(Kr(1), 1) + '\\text{ J}', { color: K.yellow, size: 0.95 });
    var k2 = S.tex([-1.6, base + Kr(0.5) * sc + 0.45], 'K = ' + S.fmt(Kr(0.5), 1) + '\\text{ J}', { color: K.yellow, size: 0.95 });
    var cmp0 = S.tex([2.4, 3.2], 'M = 2\\text{ kg},\\ R = 0{,}5\\text{ m},\\ \\omega = 10\\text{ rad/s}', { size: 0.9, anchor: 'left', color: K.muted });
    var cmp1 = S.tex([2.4, 1.8], 'K = \\tfrac12\\, k\\,MR^2\\,\\omega^2', { size: 1.2, anchor: 'left', color: K.white });
    var cmp2 = S.tex([2.4, 0.4], 'K_{\\text{vành}} : K_{\\text{đĩa}} = 1 : \\tfrac12 = 2 : 1', { size: 1.05, anchor: 'left', color: K.yellow });
    var cmp3 = S.text([2.4, -1.1], 'Khối lượng càng xa trục, $I$ càng lớn, động năng quay càng lớn.', { size: 0.8, anchor: 'left', color: K.muted });
    var gr2 = [ring, disk, m1, m2, n1, n2, b1, b2, k1, k2, cmp0, cmp1, cmp2, cmp3];

    /* vừa lăn vừa quay */
    var gy = -3.6, Rw = 1.1, xs = S.value(-6.5);
    var wc = function () { return [xs.s.v, gy + Rw]; };
    var ang = function () { return -(xs.s.v + 6.5) / Rw; };
    var ground = S.segment([-7.5, gy], [7.5, gy], { color: K.grey, width: 2 });
    var wheel = S.circle(wc, Rw, { color: K.teal, width: 3, fill: K.teal, fillOpacity: 0.25 });
    var wsp = S.segment(wc, function () { return P(wc(), Rw, ang()); }, { color: K.white, width: 2 });
    var wsp2 = S.segment(wc, function () { return P(wc(), Rw, ang() + Math.PI); }, { color: K.white, width: 2 });
    var vcm = S.arrow(wc, function () { return [xs.s.v + 1.5, gy + Rw]; }, { color: K.green, width: 3.5 });
    var lv = S.tex([-2.2, 3.6], 'v_{cm}', { color: K.green, size: 1 });
    var vcmN = 5, Ic = 0.5 * M * Rm * Rm, Ktt = 0.5 * M * vcmN * vcmN, Kro = 0.5 * Ic * om * om;
    var e1 = S.tex([-1.0, 3.9], 'K = \\underbrace{\\tfrac12 M v_{cm}^2}_{\\text{tịnh tiến}} + \\underbrace{\\tfrac12 I_{cm}\\omega^2}_{\\text{quay}}', { color: K.white, size: 1.1, anchor: 'left' });
    var e2 = S.tex([-1.0, 2.5], '\\tfrac12 Mv_{cm}^2 = ' + S.fmt(Ktt, 1) + '\\text{ J}', { color: K.green, size: 1, anchor: 'left' });
    var e3 = S.tex([-1.0, 1.5], '\\tfrac12 I_{cm}\\omega^2 = ' + S.fmt(Kro, 1) + '\\text{ J}', { color: K.blue, size: 1, anchor: 'left' });
    var e4 = S.tex([-1.0, 0.4], 'K = ' + S.fmt(Ktt + Kro, 1) + '\\text{ J}', { color: K.yellow, size: 1.3, anchor: 'left' });
    var gr3 = [ground, wheel, wsp, wsp2, vcm, e1, e2, e3, e4];

    S.step('Một bánh đà quay tại chỗ: tâm đứng yên nhưng mọi điểm vẫn chuyển động, nên bánh mang <b>động năng</b>.',
      [S.create(rim), S.create(hub), S.create(sp, { delay: 0.3 }), S.lag(S.fadeIn(dots, { scale: 0.3 }), 0.12, 0.5), S.write(tNo, { delay: 1 }), S.set(th, { v: 4, dur: 4, ease: 'linear' })]);
    S.step('Phần tử cách trục $r_i$ có tốc độ $v_i = \\omega r_i$. Cùng $\\omega$, điểm càng xa trục càng nhanh.',
      [S.fadeOut(tNo), S.create([rA, rB]), S.create([vA, vB], { delay: 0.5 }), S.write(t1, { delay: 0.8 }), S.write(t1b, { delay: 1.6 }), S.set(th, { v: 8, dur: 5, ease: 'linear' })]);
    S.step('Động năng của phần tử khối lượng $m_i$: $\\tfrac12 m_i v_i^2 = \\tfrac12 m_i r_i^2\\omega^2$.',
      [S.write(t2), S.set(th, { v: 11, dur: 4, ease: 'linear' })]);
    S.step('Cộng tất cả phần tử: tổng $\\sum m_i r_i^2$ chính là mômen quán tính $I$, nên <b>$K_{\\text{quay}} = \\tfrac12 I\\omega^2$</b>.',
      [S.write(t3), S.write(t4, { delay: 1.6 }), S.indicate(t4, { delay: 2.8 }), S.set(th, { v: 15, dur: 5, ease: 'linear' })]);
    S.step('So sánh hai bánh cùng $M$, $R$, $\\omega$: vành dồn khối lượng ra mép ($k = 1$) chứa gấp đôi năng lượng đĩa đặc ($k = \\tfrac12$).',
      [S.fadeOut(gr, { dur: 0.6 }), S.create([ring, disk], { delay: 0.7 }), S.fadeIn([m1, m2, n1, n2], { delay: 0.9 }), S.write(cmp0, { delay: 1 }), S.write(cmp1, { delay: 1.4 }),
       S.fadeIn([b1, b2], { delay: 2.2, shift: [0, -0.5] }), S.fadeIn([k1, k2], { delay: 3 }), S.write(cmp2, { delay: 3.4 }), S.fadeIn(cmp3, { delay: 4 }), S.set(th2, { v: 9, dur: 8, delay: 0.8, ease: 'linear' })], { wait: 1 });
    S.step('Nếu vật vừa tịnh tiến vừa quay, hai phần động năng <b>cộng</b> với nhau. Ví dụ đĩa lăn không trượt với $v_{cm} = R\\omega = 5$ m/s.',
      [S.fadeOut(gr2, { dur: 0.6 }), S.create([ground, wheel, wsp, wsp2], { delay: 0.7 }), S.fadeIn([vcm, lv], { delay: 1.2 }), S.write(e1, { delay: 1.4 }), S.write(e2, { delay: 2.4 }), S.write(e3, { delay: 3.2 }), S.write(e4, { delay: 4 }), S.set(xs, { v: 3.5, dur: 7, delay: 1.2, ease: 'linear' })]);
    S.step('Tổng kết: <b>$K_{\\text{quay}} = \\tfrac12 I\\omega^2$</b>; khối lượng càng xa trục thì $I$ càng lớn; vật vừa lăn vừa quay có $K = \\tfrac12 Mv_{cm}^2 + \\tfrac12 I_{cm}\\omega^2$.',
      [S.indicate(e1, { dur: 1.2 })], { wait: 1.5 });
  }
});
