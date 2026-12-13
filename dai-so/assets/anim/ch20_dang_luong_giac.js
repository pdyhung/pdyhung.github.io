/* Hoạt hình ch20 bài 5: nhân/chia = nhân/chia môđun, cộng/trừ argument; Moivre; căn bậc 3 của 1 */
GeoAnim.register('ch20_dang_luong_giac', {
  bbox: [-4, 4.5, 8, -3], axes: 'numbers', grid: true,
  build: function (S, K) {
    var RAD = Math.PI / 180, r1 = 2, f1 = 30, r2 = 1.5, f2 = 50, rr = S.value(r1), aa = S.value(f1);
    function pol(r, a) { return [r * Math.cos(a * RAD), r * Math.sin(a * RAD)]; }
    var lRe = S.tex([7.5, -0.5], '\\text{Re}', { color: K.muted, size: 0.8, show: true });
    var lIm = S.tex([0.5, 4.2], '\\text{Im}', { color: K.muted, size: 0.8, show: true });
    var v1 = S.arrow([0, 0], pol(r1, f1), { color: K.blue, width: 3.5 });
    var p1 = S.point(pol(r1, f1), { color: K.blue, r: 6, label: 'z_1', labelDir: [0.3, -0.45] });
    var g1 = S.angle([1, 0], [0, 0], pol(r1, f1), { r: 0.7, color: K.blue, width: 2 });
    var t1 = S.tex([4.4, 3.9], 'z_1 = 2(\\cos30^{\\circ} + i\\sin30^{\\circ})', { color: K.blue, size: 0.95, anchor: 'left' });
    var v2 = S.arrow([0, 0], pol(r2, f2), { color: K.green, width: 3.5 });
    var p2 = S.point(pol(r2, f2), { color: K.green, r: 6, label: 'z_2', labelDir: [-0.7, 0.2] });
    var g2 = S.angle([1, 0], [0, 0], pol(r2, f2), { r: 1.0, color: K.green, width: 2 });
    var t2 = S.tex([4.4, 3.1], 'z_2 = 1{,}5(\\cos50^{\\circ} + i\\sin50^{\\circ})', { color: K.green, size: 0.95, anchor: 'left' });
    var pr = function () { return pol(rr.s.v, aa.s.v); };
    var vp = S.arrow([0, 0], pr, { color: K.yellow, width: 4 });
    var pp = S.point(pr, { color: K.yellow, r: 7 });
    var tp = S.tex([4.4, 2.2], 'z_1 z_2 = 3(\\cos80^{\\circ} + i\\sin80^{\\circ})', { color: K.yellow, size: 0.95, anchor: 'left' });
    var tp2 = S.tex([4.4, 1.5], 'r_1 r_2 = 3,\\quad \\varphi_1 + \\varphi_2 = 80^{\\circ}', { color: K.text, size: 0.85, anchor: 'left' });
    var tq = S.tex([4.4, 2.2], 'z_1 : z_2 = \\dfrac{4}{3}(\\cos(-20^{\\circ}) + i\\sin(-20^{\\circ}))', { color: K.red, size: 0.9, anchor: 'left' });
    var tq2 = S.tex([4.4, 1.2], '\\dfrac{r_1}{r_2},\\quad \\varphi_1 - \\varphi_2', { color: K.text, size: 0.85, anchor: 'left' });
    var m = 1.2, ph = 30, N = 6, pws = [], lbs = [], k;
    for (k = 1; k <= N; k++) {
      var q = pol(Math.pow(m, k), ph * k);
      pws.push(S.point(q, { color: K.orange, r: 5 }));
      lbs.push(S.tex([q[0] + 0.05, q[1] + 0.4], 'z^{' + k + '}', { color: K.orange, size: 0.75 }));
    }
    var sp = S.path(function () { var a = []; for (var i = 0; i <= 120; i++) { var s = i / 20; a.push(pol(Math.pow(m, s), ph * s)); } return a; }, { color: K.orange, width: 2, dash: 6 });
    var tm = S.tex([4.4, 3.5], 'z = 1{,}2(\\cos30^{\\circ} + i\\sin30^{\\circ})', { color: K.orange, size: 0.95, anchor: 'left' });
    var tm2 = S.tex([4.4, 2.6], 'z^n = r^n(\\cos n\\varphi + i\\sin n\\varphi)', { color: K.yellow, size: 0.95, anchor: 'left' });
    var tm3 = S.tex([4.4, 1.7], 'z^6 = 1{,}2^6(\\cos180^{\\circ} + \\ldots) \\approx ' + S.fmt(Math.pow(m, 6), 2) + ' \\cdot (-1)', { color: K.text, size: 0.8, anchor: 'left' });
    var uc = S.circle([0, 0], 1, { color: K.muted, width: 2 });
    var rt = [0, 120, 240].map(function (a) { return S.point(pol(1, a), { color: K.teal, r: 6 }); });
    var tri = S.polygon([pol(1, 0), pol(1, 120), pol(1, 240)], { color: K.teal, fill: K.teal, fillOpacity: 0.15, width: 2.5 });
    var tr1 = S.tex([4.4, 3.2], 'x^3 = 1 = \\cos0^{\\circ} + i\\sin0^{\\circ}', { color: K.teal, size: 0.95, anchor: 'left' });
    var tr2 = S.tex([4.4, 2.3], 'x_k:\\ \\varphi = \\dfrac{k \\cdot 360^{\\circ}}{3} = 0^{\\circ},\\,120^{\\circ},\\,240^{\\circ}', { color: K.teal, size: 0.85, anchor: 'left' });
    var tr3 = S.tex([4.4, 1.3], '\\text{3 nghiệm = đỉnh tam giác đều}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var fin = S.tex([4.4, 0.2], '\\times:\\ r\\cdot r,\\ \\varphi + \\varphi \\quad z^n:\\ r^n,\\ n\\varphi', { color: K.yellow, size: 0.85, anchor: 'left' });

    S.step('Dạng lượng giác $z = r(\\cos\\varphi + i\\sin\\varphi)$: $r$ là độ dài vectơ, $\\varphi$ là góc. Ví dụ $z_1$ có $r = 2$, $\\varphi = 30^{\\circ}$.',
      [S.create(v1), S.create(g1, { delay: 0.5 }), S.create(p1, { delay: 0.8 }), S.write(t1, { delay: 1 })]);
    S.step('Số phức $z_2$ có $r = 1{,}5$ và $\\varphi = 50^{\\circ}$.',
      [S.create(v2), S.create(g2, { delay: 0.5 }), S.create(p2, { delay: 0.8 }), S.write(t2, { delay: 1 })]);
    S.step('<b>Nhân:</b> nhân môđun, <b>cộng</b> argument. Điểm vàng đi từ $z_1$ tới $z_1z_2$: dài ra $1{,}5$ lần và quay thêm $50^{\\circ}$.',
      [S.fadeIn([vp, pp]), S.set(rr, { v: r1 * r2, dur: 2.5, ease: 'inOut', delay: 0.4 }), S.set(aa, { v: f1 + f2, dur: 2.5, ease: 'inOut', delay: 0.4 }), S.write([tp, tp2], { delay: 2.4 })]);
    S.step('<b>Chia:</b> chia môđun, <b>trừ</b> argument: $\\dfrac{2}{1{,}5} = \\dfrac43$ và $30^{\\circ} - 50^{\\circ} = -20^{\\circ}$.',
      [S.fadeOut([tp, tp2], { dur: 0.5 }), S.set(rr, { v: r1 / r2, dur: 2.5, ease: 'inOut', delay: 0.4 }), S.set(aa, { v: f1 - f2, dur: 2.5, ease: 'inOut', delay: 0.4 }), S.write([tq, tq2], { delay: 2.4 })]);
    S.step('<b>Lũy thừa (Moivre):</b> lấy $z = 1{,}2(\\cos30^{\\circ} + i\\sin30^{\\circ})$. Mỗi lần nhân thêm $z$: môđun $\\times 1{,}2$, góc $+30^{\\circ}$ — các điểm xoắn ốc ra ngoài.',
      [S.fadeOut([vp, pp, tq, tq2, v1, p1, g1, t1, v2, p2, g2, t2], { dur: 0.6 }), S.write(tm, { delay: 0.6 }), S.create(sp, { delay: 0.8, dur: 1.5 }), S.lag(S.fadeIn(pws, { scale: 0.2 }), 0.45, 1), S.lag(S.fadeIn(lbs), 0.45, 1.2)]);
    S.step('Điểm $z^6$ có góc $6 \\cdot 30^{\\circ} = 180^{\\circ}$: nằm trên trục thực âm. Công thức Moivre: $z^n = r^n(\\cos n\\varphi + i\\sin n\\varphi)$.',
      [S.write(tm2), S.write(tm3, { delay: 0.8 }), S.indicate(pws[5], { delay: 1 })]);
    S.step('Ngược lại, giải $x^3 = 1$: góc $\\dfrac{k\\cdot 360^{\\circ}}{3}$. Ba nghiệm cách đều trên đường tròn đơn vị.',
      [S.fadeOut([sp, tm, tm2, tm3].concat(pws, lbs), { dur: 0.6 }), S.create(uc, { delay: 0.6 }), S.create(tri, { delay: 1 }), S.fadeIn(rt, { delay: 1.4 }), S.write([tr1, tr2, tr3], { delay: 1.6 })]);
    S.step('<b>Tổng kết:</b> nhân thì nhân môđun, cộng argument; chia thì ngược lại; $z^n$ nhân $n$ lần argument; $z^n = w$ có $n$ nghiệm.',
      [S.write(fin), S.indicate(tri, { delay: 0.6 })], { wait: 1.5 });
  }
});
