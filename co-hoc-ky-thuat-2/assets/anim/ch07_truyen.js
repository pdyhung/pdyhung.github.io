/* Hoạt hình ch07 bài 2: truyền động đai, góc ôm, rãnh chữ V. */
GeoAnim.register('ch07_truyen', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, R = 2.2, r = 1.1, c1 = [-3.6, 0.6], c2 = [2.4, 0.6], a = 6, g = Math.asin((R - r) / a) / D;
    var P = function (c, rad, th) { return [c[0] + rad * Math.cos(th * D), c[1] + rad * Math.sin(th * D)]; };
    var tl = P(c1, R, 90 - g), tr = P(c2, r, 90 - g), dl = P(c1, R, g - 90), dr = P(c2, r, g - 90);
    var pl = S.circle(c1, R, { color: K.grey, fill: K.grey, fillOpacity: 0.2 }), pn = S.circle(c2, r, { color: K.grey, fill: K.grey, fillOpacity: 0.2 });
    var t1 = S.point(c1, { color: K.grey }), t2 = S.point(c2, { color: K.grey });
    var arcL = S.arc(c1, R, 90 - g, 270 + g, { color: K.white, width: 4 }), arcN = S.arc(c2, r, g - 90, 90 - g, { color: K.white, width: 4 });
    var tren = S.segment(tl, tr, { color: K.white, width: 4 }), duoi = S.segment(dl, dr, { color: K.white, width: 4 });
    var len = function (p, q) { return Math.hypot(q[0] - p[0], q[1] - p[1]); };
    var l1 = len(dl, dr), l2 = r * (180 - 2 * g) * D, l3 = len(tr, tl), l4 = R * (180 + 2 * g) * D, L = l1 + l2 + l3 + l4;
    var tren_dai = function (s) {
      s = ((s % L) + L) % L;
      var mix = function (p, q, k) { return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; };
      if (s < l1) return mix(dl, dr, s / l1); s -= l1;
      if (s < l2) return P(c2, r, g - 90 + s / r / D); s -= l2;
      if (s < l3) return mix(tr, tl, s / l3); s -= l3;
      return P(c1, R, 90 - g + s / R / D);
    };
    var ph = S.value(0), cham = [];
    for (var i = 0; i < 10; i++) (function (i) { cham.push(S.point(function () { return tren_dai(ph.s.v + i * L / 10); }, { color: K.yellow, r: 5 })); })(i);
    var quay = S.arc(c2, 0.6, -40, 220, { color: K.purple, width: 4 }), dq = P(c2, 0.6, 220);
    var mq = S.arrow(P(c2, 0.6, 212), P(c2, 0.6, 232), { color: K.purple, width: 4 });
    var uT = [(tl[0] - tr[0]) / l3, (tl[1] - tr[1]) / l3], uD = [(dl[0] - dr[0]) / l1, (dl[1] - dr[1]) / l1];
    var fT = S.arrow(tr, [tr[0] + 1.3 * uT[0], tr[1] + 1.3 * uT[1]], { color: K.green, width: 7 }), fD = S.arrow(dr, [dr[0] + 2.4 * uD[0], dr[1] + 2.4 * uD[1]], { color: K.blue, width: 7 });
    var nT = S.tex([1.5, 2.55], 'T_2\\ (\\text{chùng})', { color: K.green }), nD = S.tex([0.3, -1.6], 'T_1\\ (\\text{căng})', { color: K.blue });
    var mm = S.tex([0, -3.4], 'M = (T_1 - T_2)\\, r', { color: K.yellow, size: 1.2 });
    var om1 = S.arc(c2, r + 0.25, g - 90, 90 - g, { color: K.yellow, width: 7 }), om2 = S.arc(c1, R + 0.25, 90 - g, 270 + g, { color: K.orange, width: 7 });
    var b1 = S.tex([5.6, 0.6], '\\beta = \\pi - 2\\gamma', { color: K.yellow }), b2 = S.tex([-4, 3.8], '\\beta = \\pi + 2\\gamma', { color: K.orange });
    var gh = S.tex([0, -4.4], '\\frac{T_1}{T_2} \\le e^{\\mu\\beta_{\\text{nhỏ}}}', { color: K.yellow });
    var het = [pl, pn, t1, t2, arcL, arcN, tren, duoi, quay, mq, fT, fD, nT, nD, mm, om1, om2, b1, b2, gh].concat(cham);
    S.step('Puli nhỏ gắn với động cơ, quay ngược chiều kim và kéo puli lớn qua dây đai.', [S.create([pl, pn]), S.show([t1, t2]), S.create([arcL, arcN, tren, duoi], { delay: 0.8 }), S.create([quay, mq], { delay: 1.6 })]);
    S.step('Đai chạy: nhánh dưới bị hút vào puli chủ động, nhánh trên được nhả ra.', [S.show(cham), S.set(ph, { v: 7 }, { dur: 3.5, ease: 'linear' })]);
    S.step('Nhánh bị kéo vào căng lớn hơn. Hiệu hai lực căng tạo ra mômen.', [S.create([fD, fT]), S.write([nD, nT], { delay: 0.6 }), S.write(mm, { delay: 1.2 }), S.set(ph, { v: 12 }, { dur: 3, ease: 'linear' })]);
    S.step('Hai góc ôm khác nhau: puli nhỏ ôm ít hơn nửa vòng, puli lớn ôm nhiều hơn.', [S.create([om1, om2]), S.write([b1, b2], { delay: 0.6 })]);
    S.step('Puli nhỏ có góc ôm bé nên <b>trượt trước</b>. Nó quyết định tải lớn nhất.', [S.indicate(om1), S.write(gh, { delay: 0.5 })]);
    /* rãnh chữ V */
    var dl2 = 18, tn = Math.tan(dl2 * D), x = function (y) { return 1.2 + y * tn; }, y0 = -2.6;
    var V = function (px, y) { return [-3 + px, y0 + y]; };
    var th1 = S.polygon([V(-3.4, 0), V(-x(0), 0), V(-x(4), 4), V(-3.4, 4)], { color: K.grey, fill: K.grey, fillOpacity: 0.3 });
    var th2 = S.polygon([V(x(0), 0), V(3.4, 0), V(3.4, 4), V(x(4), 4)], { color: K.grey, fill: K.grey, fillOpacity: 0.3 });
    var dai = S.polygon([V(-x(1.2), 1.2), V(x(1.2), 1.2), V(x(3.5), 3.5), V(-x(3.5), 3.5)], { color: K.white, fill: K.white, fillOpacity: 0.18 });
    var co = Math.cos(dl2 * D), si = Math.sin(dl2 * D), q = V(x(2.35), 2.35), q2 = V(-x(2.35), 2.35);
    var n1 = S.arrow([q[0] + 1.8 * co, q[1] - 1.8 * si], q, { color: K.orange, width: 6 }), n2 = S.arrow([q2[0] - 1.8 * co, q2[1] - 1.8 * si], q2, { color: K.orange, width: 6 });
    var h = S.arrow(V(0, 2.7), V(0, 0.4), { color: K.blue, width: 6 });
    var l_n1 = S.tex([q[0] + 2.1, q[1] - 1.0], 'dN', { color: K.orange }), l_n2 = S.tex([q2[0] - 2.1, q2[1] - 1.0], 'dN', { color: K.orange }), l_h = S.tex(V(0, -0.45), 'T\\, d\\theta', { color: K.blue });
    var e1 = S.tex([4, 2.4], '2\\, dN \\sin\\delta = T\\, d\\theta', { color: K.white }), e2 = S.tex([4, 0.6], 'dT = 2\\mu\\, dN = \\frac{\\mu}{\\sin\\delta}\\, T\\, d\\theta', { color: K.white });
    var e3 = S.tex([4, -1.6], '\\frac{T_1}{T_2} = e^{\\mu\\beta/\\sin\\delta}', { color: K.yellow, size: 1.3 });
    var e4 = S.tex([4, -3.6], '2\\delta = 36^\\circ:\\ \\ \\frac{1}{\\sin 18^\\circ} \\approx 3{,}24', { color: K.yellow });
    var goc = S.tex(V(0, 4.6), '2\\delta = 36^\\circ', { color: K.white });
    S.step('Đổi sang <b>đai thang</b>. Cắt ngang: đai tì lên hai thành rãnh, không chạm đáy.', [S.fadeOut(het), S.create([th1, th2], { delay: 0.8 }), S.create(dai, { delay: 1.4 }), S.write(goc, { delay: 2 })]);
    S.step('Lực kéo vào tâm $T\\,d\\theta$ được đỡ bởi hai phản lực nghiêng $dN$.', [S.create([h, n1, n2]), S.write([l_h, l_n1, l_n2], { delay: 0.6 }), S.write(e1, { delay: 1.2 })]);
    S.step('Ma sát có ở cả hai mặt nên hệ số được "nâng" thành $\\mu/\\sin\\delta$.', [S.write(e2)]);
    S.step('Công thức đai thang: cùng μ và β, đai thang giữ được tỉ số lớn hơn nhiều.', [S.write(e3), S.write(e4, { delay: 1 })], { wait: 1.5 });
  }
});
