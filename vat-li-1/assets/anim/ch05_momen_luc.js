/* Hoạt hình ch05 bài 3: mômen lực — τ = rF sinφ = F·d (cờ lê dài 0,3 m, F = 40 N) */
GeoAnim.register('ch05_momen_luc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var DEG = Math.PI / 180, Lm = 0.3, F = 40, sc = 22;       // chiều dài cờ lê 0,3 m vẽ 6,6 đơn vị
    var O = [-6, 0], Ld = Lm * sc, fs = 0.06;                 // 1 N = 0,06 đơn vị
    var rr = S.value(1), ph = S.value(90);                    // rr: tỉ lệ vị trí đặt lực; ph: góc giữa lực và cán (độ)
    var rm = function () { return Lm * rr.s.v; };
    var phr = function () { return ph.s.v * DEG; };
    var P = function () { return [O[0] + Ld * rr.s.v, 0]; };
    var u = function () { return [Math.cos(phr()), Math.sin(phr())]; };
    var tip = function () { var p = P(), v = u(); return [p[0] + fs * F * v[0], p[1] + fs * F * v[1]]; };
    var Q = function () { var p = P(), v = u(); var k = (O[0] - p[0]) * v[0]; return [p[0] + k * v[0], p[1] + k * v[1]]; };
    var tau = function () { return rm() * F * Math.sin(phr()); };
    var wr = S.polygon([[O[0], -0.3], [O[0] + Ld, -0.3], [O[0] + Ld, 0.3], [O[0], 0.3]], { color: K.muted, fill: K.muted, fillOpacity: 0.25, width: 2.5 });
    var bolt = S.circle(O, 0.55, { color: K.white, width: 3, fill: K.white, fillOpacity: 0.15 });
    var pivot = S.point(O, { color: K.white, r: 5, label: 'O', labelDir: [-0.5, -0.6] });
    var Pp = S.point(P, { color: K.red, r: 6 });
    var Fv = S.arrow(P, tip, { color: K.red, width: 4.5 });
    var Fl = S.tex(function () { var t = tip(); return [t[0] + 0.7, t[1] + 0.2]; }, '\\vec F', { color: K.red, size: 1 });
    var rv = S.arrow(O, P, { color: K.blue, width: 3 });
    var rl = S.tex(function () { return [O[0] + Ld * rr.s.v / 2, -0.85]; }, '\\vec r', { color: K.blue, size: 0.9 });
    var loa = S.segment(function () { var p = P(), v = u(); return [p[0] - 7 * v[0], p[1] - 7 * v[1]]; }, function () { var p = P(), v = u(); return [p[0] + 3.4 * v[0], p[1] + 3.4 * v[1]]; }, { color: K.red, dash: 7, width: 1.8 });
    var arm = S.segment(O, Q, { color: K.yellow, width: 4 });
    var Qp = S.point(Q, { color: K.yellow, r: 4 });
    var armL = S.tex(function () { var q = Q(); return [(q[0] + O[0]) / 2 - 0.6, (q[1] + O[1]) / 2 - 0.3]; }, 'd', { color: K.yellow, size: 0.95 });
    var angA = S.arc(P, 0.8, 0, function () { return ph.s.v; }, { color: K.red, width: 2.5 });
    var phL = S.tex(function () { var p = P(); return [p[0] + 1.25 * Math.cos(phr() / 2), 1.25 * Math.sin(phr() / 2)]; }, '\\varphi', { color: K.red, size: 0.85 });
    var rot = S.arc(O, 1.05, 20, 160, { color: K.orange, width: 4 });
    var rotL = S.tex([O[0] - 0.1, 1.8], '\\tau', { color: K.orange, size: 1 });
    var t1 = S.tex([-1.6, 3.9], function () { return '\\tau = rF\\sin\\varphi = ' + S.fmt(rm(), 2) + '\\cdot ' + S.fmt(F, 0) + '\\cdot ' + S.fmt(Math.sin(phr()), 2) + ' = ' + S.fmt(tau(), 2) + '\\text{ N}\\cdot\\text{m}'; }, { color: K.yellow, size: 1.0, anchor: 'left' });
    var t2 = S.tex([-1.6, 3.0], function () { return '\\tau = F\\,d = ' + S.fmt(F, 0) + '\\cdot ' + S.fmt(rm() * Math.sin(phr()), 3) + ' = ' + S.fmt(tau(), 2) + '\\text{ N}\\cdot\\text{m}'; }, { color: K.yellow, size: 1.0, anchor: 'left' });
    var sgn = S.text([-5.4, -2.3], 'Quy ước: ngược chiều kim đồng hồ $\\tau > 0$, cùng chiều kim đồng hồ $\\tau < 0$.', { color: K.muted, size: 0.85, anchor: 'left' });
    var F1 = 20, d1 = 0.5, F2 = 30, d2 = 0.3, ta = F1 * d1, tb = -F2 * d2;
    var net = S.tex([-5.4, -3.4], '\\sum\\tau = ' + S.fmt(ta, 0) + ' - ' + S.fmt(F2 * d2, 0) + ' = ' + (ta + tb > 0 ? '+' : '') + S.fmt(ta + tb, 0) + '\\text{ N}\\cdot\\text{m}', { color: K.yellow, size: 1, anchor: 'left' });
    var netT = S.text([-5.4, -4.3], 'Ví dụ: $\\tau_1 = +20\\cdot 0{,}5$ (ngược chiều kim đồng hồ) và $\\tau_2 = -30\\cdot 0{,}3$ (cùng chiều).', { color: K.muted, size: 0.8, anchor: 'left' });
    var fin = S.tex([-1.6, 3.9], '\\tau = rF\\sin\\varphi = F\\,d', { color: K.yellow, size: 1.2, anchor: 'left' });

    S.step('Siết bu lông bằng cờ lê: lực làm cờ lê <b>quay</b> quanh bu lông. Tác dụng quay đó được đo bằng <b>mômen lực</b>.',
      [S.create(wr), S.create(bolt, { delay: 0.3 }), S.create(pivot, { delay: 0.5 })]);
    S.step('Đặt lực $F = 40$ N <b>vuông góc</b> với cán, ở cuối cờ lê cách trục $r = 0{,}3$ m: $\\tau = rF = 12$ N·m, quay ngược chiều kim đồng hồ.',
      [S.create([rv, Pp]), S.write(rl, { delay: 0.3 }), S.create(Fv, { delay: 0.6 }), S.write(Fl, { delay: 0.9 }), S.create(rot, { delay: 1 }), S.write(rotL, { delay: 1.2 }), S.write(t1, { delay: 1.4 })]);
    S.step('Cùng lực nhưng đặt gần trục hơn (cánh tay đòn $r$ chỉ còn một nửa): mômen cũng giảm một nửa. Muốn vặn dễ thì dùng cờ lê dài!',
      [S.set(rr, { v: 0.5, dur: 2, ease: 'inOut' })]);
    S.step('Trở lại đầu cán, rồi nghiêng lực đi một góc $\\varphi = 60^\\circ$ so với cán. Chỉ thành phần vuông góc cán ($F\\sin\\varphi$) gây quay.',
      [S.set(rr, { v: 1, dur: 1.2 }), S.set(ph, { v: 60, dur: 2, delay: 1.2, ease: 'inOut' }), S.create(angA, { delay: 1.2 }), S.write(phL, { delay: 1.6 })]);
    S.step('Kéo dài giá của lực rồi hạ vuông góc từ $O$: đoạn $d = r\\sin\\varphi$ là <b>cánh tay đòn</b>. Hai cách tính cho cùng $\\tau$.',
      [S.create(loa), S.create([arm, Qp], { delay: 0.5 }), S.write(armL, { delay: 0.9 }), S.write(t2, { delay: 1.1 })]);
    S.step('Nếu lực hướng dọc theo cán ($\\varphi = 0$), giá của lực đi qua trục, cánh tay đòn bằng $0$ nên $\\tau = 0$: cờ lê không quay.',
      [S.set(ph, { v: 0, dur: 2.5, ease: 'inOut' }), S.indicate(t1, { delay: 2.4 })]);
    S.step('Nhiều lực thì cộng đại số các mômen, có dấu: ngược chiều kim đồng hồ dương, cùng chiều âm.',
      [S.fadeOut([loa, arm, Qp, armL, angA, phL, t2, Fv, Fl, Pp, rv, rl], { dur: 0.5 }), S.write(sgn, { delay: 0.5 }), S.write(netT, { delay: 1 }), S.write(net, { delay: 1.6 })]);
    S.step('<b>Tổng kết:</b> mômen lực $\\tau = rF\\sin\\varphi = F\\,d$; đơn vị N·m; tổng mômen cộng có dấu.',
      [S.fadeOut([t1, sgn, netT], { dur: 0.4 }), S.write(fin, { delay: 0.4 }), S.indicate(fin, { delay: 1 }), S.indicate(net, { delay: 1.2 })], { wait: 1.5 });
  }
});
