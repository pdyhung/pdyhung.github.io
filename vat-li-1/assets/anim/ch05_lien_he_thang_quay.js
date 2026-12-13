/* Hoạt hình ch05 bài 2: liên hệ thẳng – quay — s = rθ, v = rω, a_t = rα, a_c = ω²r (r = 0,4 m, ω = 3 rad/s, α = 6 rad/s²) */
GeoAnim.register('ch05_lien_he_thang_quay', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var DEG = Math.PI / 180, r = 0.4, w = 3, al = 6, thS = 1.5;
    var sc = 7;                       // 1 m = 7 đơn vị hình
    var Cc = [-3.6, 0], Rd = r * sc;  // tâm đĩa, bán kính vẽ
    var th = S.value(0);
    var ang = function () { return th.s.v; };
    var pos = function (k) { return [Cc[0] + k * Rd * Math.cos(ang()), Cc[1] + k * Rd * Math.sin(ang())]; };
    var vs = 0.9, as = 0.45;          // tỉ lệ mũi tên: v (đơn vị/(m/s)), a (đơn vị/(m/s²))
    var at = r * al, ac = w * w * r, atot = Math.hypot(at, ac), phi = Math.atan2(at, ac) / DEG;
    var tang = function () { return [-Math.sin(ang()), Math.cos(ang())]; };
    var rad = function () { return [Math.cos(ang()), Math.sin(ang())]; };
    var add = function (p, u, k) { return [p[0] + k * u[0], p[1] + k * u[1]]; };

    var disc = S.circle(Cc, Rd, { color: K.muted, width: 2.5, fill: K.muted, fillOpacity: 0.08 });
    var axis = S.point(Cc, { color: K.white, r: 4 });
    var ref = S.segment(Cc, [Cc[0] + Rd + 0.5, Cc[1]], { color: K.grey, dash: 6, width: 2 });
    var spoke = S.segment(Cc, function () { return pos(1); }, { color: K.white, width: 2.5 });
    var P1 = S.point(function () { return pos(1); }, { color: K.yellow, r: 7 });
    var P2 = S.point(function () { return pos(0.5); }, { color: K.teal, r: 6 });
    var lP1 = S.tex(function () { return add(pos(1), rad(), 0.5); }, 'r', { color: K.yellow, size: 0.85 });
    var lP2 = S.tex(function () { return add(pos(0.5), tang(), -0.5); }, '\\tfrac r2', { color: K.teal, size: 0.8 });
    var arc1 = S.arc(Cc, Rd, 0, function () { return ang() / DEG; }, { color: K.yellow, width: 6 });
    var arc2 = S.arc(Cc, Rd / 2, 0, function () { return ang() / DEG; }, { color: K.teal, width: 6 });
    var thA = S.arc(Cc, 0.7, 0, function () { return ang() / DEG; }, { color: K.blue, width: 2.5 });
    var thL = S.tex([Cc[0] + 1.25, Cc[1] + 0.3], '\\theta', { color: K.blue, size: 0.85 });
    var s1 = S.tex([2.2, 3.6], 's = r\\theta = ' + S.fmt(r, 1) + '\\cdot ' + S.fmt(thS, 1) + ' = ' + S.fmt(r * thS, 2) + '\\text{ m}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var s2 = S.tex([2.2, 2.5], 's\' = \\tfrac r2\\,\\theta = ' + S.fmt(r / 2 * thS, 2) + '\\text{ m}', { color: K.teal, size: 0.85, anchor: 'left' });
    var same = S.text([2.2, 1.5], 'Cùng góc $\\theta$, điểm xa trục đi quãng đường dài hơn.', { color: K.muted, size: 0.85, anchor: 'left' });

    var vA = S.arrow(function () { return pos(1); }, function () { return add(pos(1), tang(), vs * w * r); }, { color: K.green, width: 4 });
    var vA2 = S.arrow(function () { return pos(0.5); }, function () { return add(pos(0.5), tang(), vs * w * r / 2); }, { color: K.green, width: 3 });
    var vTx = S.tex([2.2, 3.6], 'v = r\\omega = ' + S.fmt(r, 1) + '\\cdot ' + S.fmt(w, 0) + ' = ' + S.fmt(r * w, 1) + '\\text{ m/s}', { color: K.green, size: 0.85, anchor: 'left' });
    var vTx2 = S.tex([2.2, 2.5], 'v\' = \\tfrac r2\\,\\omega = ' + S.fmt(r / 2 * w, 1) + '\\text{ m/s}', { color: K.green, size: 0.85, anchor: 'left' });
    var vNote = S.text([2.2, 1.5], '$\\omega$ chung cho cả đĩa, còn $v$ tăng theo $r$.', { color: K.muted, size: 0.85, anchor: 'left' });
    var aT = S.arrow(function () { return pos(1); }, function () { return add(pos(1), tang(), as * at); }, { color: K.orange, width: 4 });
    var aTx = S.tex([2.2, 0.3], 'a_t = r\\alpha = ' + S.fmt(r, 1) + '\\cdot ' + S.fmt(al, 0) + ' = ' + S.fmt(at, 1) + '\\text{ m/s}^2', { color: K.orange, size: 0.85, anchor: 'left' });
    var aC = S.arrow(function () { return pos(1); }, function () { return add(pos(1), rad(), -as * ac); }, { color: K.red, width: 4 });
    var aCx = S.tex([2.2, -0.9], 'a_c = \\omega^2 r = ' + S.fmt(w * w, 0) + '\\cdot ' + S.fmt(r, 1) + ' = ' + S.fmt(ac, 1) + '\\text{ m/s}^2', { color: K.red, size: 0.85, anchor: 'left' });
    var aTot = S.arrow(function () { return pos(1); }, function () { var p = pos(1); return [p[0] + as * (at * tang()[0] - ac * rad()[0]), p[1] + as * (at * tang()[1] - ac * rad()[1])]; }, { color: K.yellow, width: 4.5 });
    var aTotTx = S.tex([2.2, -2.2], 'a = \\sqrt{a_t^2 + a_c^2} = ' + S.fmt(atot, 2) + '\\text{ m/s}^2', { color: K.yellow, size: 0.85, anchor: 'left' });
    var phiTx = S.tex([2.2, -3.3], '\\tan\\varphi = \\dfrac{a_t}{a_c}\\Rightarrow \\varphi \\approx ' + S.fmt(phi, 1) + '^\\circ', { color: K.yellow, size: 0.85, anchor: 'left' });
    var spinTx = S.text([2.2, -4.3], 'Các vectơ xoay theo điểm quay.', { color: K.muted, size: 0.85, anchor: 'left' });
    var fin = S.tex([2.2, 4.3], 's = r\\theta,\\ v = r\\omega,\\ a_t = r\\alpha,\\ a_c = \\omega^2 r', { color: K.yellow, size: 0.8, anchor: 'left' });

    S.step('Trên một đĩa quay, điểm càng xa trục thì vạch cung càng dài. Hãy so sánh hai điểm: một ở cách trục $r = 0{,}4$ m, một ở $r/2$.',
      [S.create(disc), S.create(axis), S.create(ref), S.create(spoke, { delay: 0.4 }), S.create([P1, P2], { delay: 0.6 }), S.write([lP1, lP2], { delay: 0.9 })]);
    S.step('Đĩa quay một góc $\\theta = 1{,}5$ rad. Cung của điểm ngoài dài hơn: $s = r\\theta$ (với $\\theta$ tính bằng radian).',
      [S.create([thA, arc1, arc2]), S.write(thL, { delay: 0.3 }), S.set(th, { v: thS, dur: 2.2, delay: 0.3, ease: 'inOut' }), S.write([s1, s2, same], { delay: 1.8 })]);
    S.step('Hai điểm cùng $\\omega = 3$ rad/s nhưng <b>tốc độ dài</b> khác nhau: $v = r\\omega$. Vectơ $\\vec v$ tiếp tuyến với đường tròn.',
      [S.fadeOut([s1, s2, same, arc1, arc2, thA, thL], { dur: 0.4 }), S.create([vA, vA2], { delay: 0.4 }), S.write([vTx, vTx2, vNote], { delay: 0.8 })]);
    S.step('Khi đĩa quay nhanh dần ($\\alpha = 6$ rad/s²), tốc độ dài tăng: <b>gia tốc tiếp tuyến</b> $a_t = r\\alpha$, cùng phương với $\\vec v$.',
      [S.fadeOut([vTx, vTx2, vNote, vA2, P2, lP2], { dur: 0.4 }), S.create(aT, { delay: 0.4 }), S.write(aTx, { delay: 0.8 })]);
    S.step('Còn hướng của $\\vec v$ liên tục đổi nên có <b>gia tốc hướng tâm</b> $a_c = \\omega^2 r$, luôn hướng vào tâm.',
      [S.create(aC), S.write(aCx, { delay: 0.5 })]);
    S.step('Hai thành phần vuông góc nên gia tốc toàn phần $a = \\sqrt{a_t^2 + a_c^2}$, lệch khỏi phương bán kính một góc $\\varphi$.',
      [S.create(aTot), S.write([aTotTx, phiTx], { delay: 0.6 })]);
    S.step('Cho đĩa quay tiếp: các vectơ xoay theo điểm, nhưng độ lớn và các góc giữa chúng giữ nguyên trong khoảnh khắc này.',
      [S.write(spinTx), S.set(th, { v: thS + 2 * Math.PI, dur: 4, delay: 0.3, ease: 'inOut' })]);
    S.step('<b>Tổng kết:</b> mọi điểm cùng $\\theta, \\omega, \\alpha$; riêng $s, v, a_t$ tỉ lệ với $r$, còn $a_c = \\omega^2 r$ hướng vào tâm.',
      [S.write(fin), S.indicate(fin, { delay: 0.8 })], { wait: 1.5 });
  }
});
