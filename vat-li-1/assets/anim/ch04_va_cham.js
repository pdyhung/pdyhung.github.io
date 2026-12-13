/* Hoạt hình ch04 bài 4: va chạm — động lượng luôn bảo toàn, động năng chỉ bảo toàn khi e = 1; va chạm mềm mất nhiều nhất */
GeoAnim.register('ch04_va_cham', {
  bbox: [-8.5, 5.3, 8.5, -5.3],
  build: function (S, K) {
    var m1 = 2, v1 = 5, m2 = 3, v2 = -1, M = m1 + m2, P = m1 * v1 + m2 * v2, K0 = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
    function after(e) { return { u1: ((m1 - e * m2) * v1 + (1 + e) * m2 * v2) / M, u2: ((m2 - e * m1) * v2 + (1 + e) * m1 * v1) / M }; }
    var el = after(1), vc = after(0).u1, mu = m1 * m2 / M, dK = K0 - 0.5 * M * vc * vc, dKchk = 0.5 * mu * (v1 - v2) * (v1 - v2);
    function fc(x, d) { return S.fmt(x, d).replace('{,}', ','); }
    var w1 = 0.5 + 0.25 * m1, w2 = 0.5 + 0.25 * m2, G = 0.3, H = 1.1, kx = 0.6;
    var A = -5, B = 3, tc = (B - A - (w1 + w2) / 2) / ((v1 - v2) * kx), tEnd = tc + 1.6;
    var t = S.value(0), e = S.value(1);
    function u() { return after(e.s.v); }
    function cur1() { return t.s.v <= tc ? v1 : u().u1; }
    function cur2() { return t.s.v <= tc ? v2 : u().u2; }
    function x1() { var T = t.s.v; return T <= tc ? A + v1 * kx * T : A + v1 * kx * tc + u().u1 * kx * (T - tc); }
    function x2() { var T = t.s.v; return T <= tc ? B + v2 * kx * T : B + v2 * kx * tc + u().u2 * kx * (T - tc); }
    function box(x, w) { return function () { var c = x(); return [[c - w / 2, G], [c + w / 2, G], [c + w / 2, G + H], [c - w / 2, G + H]]; }; }
    function Kc() { return 0.5 * m1 * cur1() * cur1() + 0.5 * m2 * cur2() * cur2(); }
    function Pc() { return m1 * cur1() + m2 * cur2(); }
    var ground = S.segment([-8, G], [8, G], { color: K.grey, width: 2 });
    var b1 = S.polygon(box(x1, w1), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var b2 = S.polygon(box(x2, w2), { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var l1 = S.tex(function () { return [x1(), G + H / 2]; }, m1 + '\\,\\text{kg}', { color: K.blue, size: 0.8 });
    var l2 = S.tex(function () { return [x2(), G + H / 2]; }, m2 + '\\,\\text{kg}', { color: K.green, size: 0.8 });
    var y1 = 2.2, y2 = 3.3, sc = 0.25;
    var va1 = S.arrow(function () { return [x1(), y1]; }, function () { return [x1() + sc * cur1(), y1]; }, { color: K.blue, width: 5 });
    var va2 = S.arrow(function () { return [x2(), y2]; }, function () { return [x2() + sc * cur2(), y2]; }, { color: K.green, width: 5 });
    var vl1 = S.tex(function () { return [x1() + sc * cur1() / 2, y1 + 0.42]; }, function () { return 'v_1 = ' + S.fmt(cur1(), 1); }, { color: K.blue, size: 0.8 });
    var vl2 = S.tex(function () { return [x2() + sc * cur2() / 2, y2 + 0.42]; }, function () { return 'v_2 = ' + S.fmt(cur2(), 1); }, { color: K.green, size: 0.8 });
    var eT = S.tex([0, 4.7], function () { return 'e = ' + S.fmt(e.s.v, 2); }, { color: K.white, size: 1.0 });
    // bảng đo
    var X0 = -3.0, yp = -1.8, yk = -3.1;
    var pT = S.tex([-8.2, yp], function () { return 'p = ' + S.fmt(Pc(), 1) + '\\ \\text{kg}\\cdot\\text{m/s}'; }, { color: K.yellow, size: 0.9, anchor: 'left' });
    var kT = S.tex([-8.2, yk], function () { return 'K = ' + S.fmt(Kc(), 1) + '\\ \\text{J}'; }, { color: K.orange, size: 0.9, anchor: 'left' });
    var pBar = S.polygon(function () { var L = 0.3 * Pc(); return [[X0, yp - 0.25], [X0 + L, yp - 0.25], [X0 + L, yp + 0.25], [X0, yp + 0.25]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.45, width: 2 });
    var kBar = S.polygon(function () { var L = 0.12 * Kc(); return [[X0, yk - 0.25], [X0 + L, yk - 0.25], [X0 + L, yk + 0.25], [X0, yk + 0.25]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2 });
    var kRef = S.polygon([[X0, yk - 0.25], [X0 + 0.12 * K0, yk - 0.25], [X0 + 0.12 * K0, yk + 0.25], [X0, yk + 0.25]], { color: K.grey, width: 2, dash: 7 });
    var lost = S.polygon(function () { var a = X0 + 0.12 * Kc(), b = X0 + 0.12 * K0; return [[a, yk - 0.25], [b, yk - 0.25], [b, yk + 0.25], [a, yk + 0.25]]; }, { color: K.red, fill: K.red, fillOpacity: 0.4, width: 0, visible: function () { return K0 - Kc() > 0.05; } });
    var kRefL = S.tex([X0 + 0.12 * K0 + 0.2, yk], 'K_{\\text{trước}}', { color: K.grey, size: 0.75, anchor: 'left' });
    // kết quả
    var RX = 1.6;
    var re1 = S.tex([RX + 3, -1.8], "v_1' = " + S.fmt(el.u1, 1) + ",\\ \\ v_2' = " + S.fmt(el.u2, 1), { color: K.yellow, size: 0.9 });
    var re2 = S.tex([RX + 3, -2.5], "v_2' - v_1' = " + S.fmt(el.u2 - el.u1, 0) + " = v_1 - v_2", { color: K.white, size: 0.9 });
    var rm1 = S.tex([RX + 3, -1.8], "v' = \\dfrac{" + P + "}{" + M + "} = " + S.fmt(vc, 1) + "\\ \\text{m/s} = v_{cm}", { color: K.yellow, size: 0.9 });
    var rm2 = S.tex([-0.3, -4.4], '\\Delta K = ' + S.fmt(K0, 1) + ' - ' + S.fmt(K0 - dK, 1) + ' = ' + S.fmt(dK, 1) + '\\ \\text{J} = \\tfrac12\\mu(v_1 - v_2)^2,\\ \\mu = ' + S.fmt(mu, 1), { color: K.red, size: 0.9 });
    var ef = S.tex([RX + 3, -2.2], 'e = \\dfrac{v_2\' - v_1\'}{v_1 - v_2}', { color: K.white, size: 1.0 });
    var fin = S.tex([0, -4.4], '\\vec p\\ \\text{luôn bảo toàn};\\quad K\\ \\text{bảo toàn} \\iff e = 1', { color: K.yellow, size: 1.0 });

    S.step('Hai xe sắp va chạm trên đường ray nhẵn: xe 1 ($' + m1 + '$ kg) chạy $+' + v1 + '$ m/s, xe 2 ($' + m2 + '$ kg) chạy $' + v2 + '$ m/s ngược lại.',
      [S.create(ground), S.fadeIn([b1, b2, l1, l2], { shift: [0, 0.4] }), S.create([va1, va2], { delay: 0.6 }), S.write([vl1, vl2], { delay: 1 })]);
    S.step('Ta theo dõi hai đại lượng: động lượng $p = m_1v_1 + m_2v_2 = ' + P + '$ kg·m/s và động năng $K = ' + S.fmt(K0, 1) + '$ J.',
      [S.write([pT, kT]), S.create([pBar, kBar], { delay: 0.4 }), S.create(kRef, { delay: 0.8 }), S.write(kRefL, { delay: 1 }), S.write(eT, { delay: 1 })]);
    S.step('Va chạm <b>đàn hồi</b> ($e = 1$): hai xe nảy ra. Vận tốc tương đối chỉ đảo chiều, giữ độ lớn.',
      [S.set(t, { v: tEnd, dur: 5, ease: 'linear' }), S.write([re1, re2], { delay: 4 })]);
    S.step('Thanh $p$ và $K$ <b>không đổi</b> qua va chạm: cả hai đại lượng đều được bảo toàn.',
      [S.indicate([pBar, kBar, pT, kT]), S.indicate(re2, { delay: 0.6 })], { wait: 1 });
    S.step('Quay lại và cho va chạm <b>mềm</b> ($e = 0$): hai xe dính vào nhau, cùng vận tốc $v\' = p/M = ' + S.fmt(vc, 1) + '$ m/s (đúng bằng $v_{cm}$).',
      [S.fadeOut([re1, re2], { dur: 0.4 }), S.set(t, { v: 0, dur: 1.2, ease: 'inOut' }), S.set(e, { v: 0, dur: 0.3, delay: 1.3 }), S.set(t, { v: tEnd, dur: 5, ease: 'linear', delay: 1.8 }), S.write(rm1, { delay: 5.5 })]);
    S.step('Lần này $p$ vẫn bằng ' + P + ', nhưng $K$ tụt từ ' + fc(K0, 1) + ' xuống ' + fc(K0 - dK, 1) + ' J: mất $' + S.fmt(dK, 1) + '$ J (' + S.fmt(100 * dK / K0, 0) + '%) hóa thành nhiệt, âm thanh, biến dạng.',
      [S.write(rm2), S.indicate([kBar, kT], { delay: 0.6 })], { wait: 1 });
    S.step('Mọi mức đàn hồi nằm giữa hai cực: hệ số hồi phục $e$ = tốc độ tách / tốc độ tiến lại gần. Kéo $e$ từ $0$ lên $1$, hai xe tách dần và $K$ hồi lại.',
      [S.fadeOut([rm1, rm2], { dur: 0.4 }), S.write(ef, { delay: 0.5 }), S.set(e, { v: 1, dur: 4, ease: 'inOut', delay: 0.8 })]);
    S.step('<b>Tổng kết:</b> trong mọi va chạm động lượng được bảo toàn; động năng chỉ bảo toàn khi $e = 1$, và mất nhiều nhất khi va chạm mềm ($e = 0$).',
      [S.fadeOut(ef, { dur: 0.4 }), S.write(fin, { delay: 0.5 }), S.indicate([pBar, fin], { delay: 1.2 })], { wait: 1.5 });
  }
});
