/* Hoạt hình ch17 bài 2: dựng trung trực của đoạn thẳng và tia phân giác của góc */
GeoAnim.register('ch17_trung_truc_phan_giac', {
  bbox: [-8.5, 5.6, 8.5, -5.6],
  build: function (S, K) {
    var D = Math.PI / 180;
    function ang(c, p) { return Math.atan2(p[1] - c[1], p[0] - c[0]) / D; }
    function arcAt(cf, r, pf, hw, o) {
      return S.arc(cf, r, function () { return ang(cf(), pf()) - hw; }, function () { return ang(cf(), pf()) + hw; }, o);
    }
    /* ---------- Phần 1: trung trực ---------- */
    var Ac = [-4.5, -1], Bc = [3.5, 0.6];
    var dx = Bc[0] - Ac[0], dy = Bc[1] - Ac[1], d = Math.hypot(dx, dy), u = [dx / d, dy / d], n = [-u[1], u[0]];
    var Mc = [(Ac[0] + Bc[0]) / 2, (Ac[1] + Bc[1]) / 2];
    var tr = S.value(0.58 * d), tx = S.value(0);
    function h() { return Math.sqrt(tr.s.v * tr.s.v - d * d / 4); }
    function Pf() { return [Mc[0] + h() * n[0], Mc[1] + h() * n[1]]; }
    function Qf() { return [Mc[0] - h() * n[0], Mc[1] - h() * n[1]]; }
    function Xf() { return [Mc[0] + tx.s.v * n[0], Mc[1] + tx.s.v * n[1]]; }
    var A = S.point(Ac, { color: K.blue, label: 'A', labelDir: [-0.4, -0.4] });
    var Bp = S.point(Bc, { color: K.blue, label: 'B', labelDir: [0.4, -0.4] });
    var AB = S.segment(A, Bp, { color: K.blue, width: 4 });
    var P = S.point(Pf, { color: K.orange, label: 'P', labelDir: [0.4, 0.2] });
    var Q = S.point(Qf, { color: K.orange, label: 'Q', labelDir: [0.4, -0.2] });
    var arA = S.arc(Ac, function () { return tr.s.v; }, function () { return ang(Ac, Qf()) - 10; }, function () { return ang(Ac, Pf()) + 10; }, { color: K.orange, width: 2.8 });
    var arB = S.arc(Bc, function () { return tr.s.v; }, function () { return ang(Bc, Pf()) - 10; }, function () { var e = ang(Bc, Qf()) + 10, s0 = ang(Bc, Pf()) - 10; return e < s0 ? e + 360 : e; }, { color: K.orange, width: 2.8 });
    var PQ = S.line(P, Q, { color: K.yellow, width: 3.2 });
    var M = S.point(Mc, { color: K.yellow, label: 'M', labelDir: [0.45, -0.4] });
    var rt = S.angle(Bp, M, P, { right: true, r: 0.5, color: K.yellow });
    var tk = S.ticks(A, M, 1, { color: K.blue }), tk2 = S.ticks(M, Bp, 1, { color: K.blue });
    var rh = S.polygon([A, P, Bp, Q], { color: K.purple, fill: K.purple, fillOpacity: 0.16, width: 2 });
    var PA = S.segment(P, A, { color: K.purple, width: 2 }), PB = S.segment(P, Bp, { color: K.purple, width: 2 });
    var QA = S.segment(Q, A, { color: K.purple, width: 2 }), QB = S.segment(Q, Bp, { color: K.purple, width: 2 });
    var X = S.point(Xf, { color: K.green, label: 'X', labelDir: [0.4, 0.1] });
    var XA = S.segment(X, A, { color: K.green, width: 2.8 }), XB = S.segment(X, Bp, { color: K.green, width: 2.8 });
    var dXA = S.tex([-8, 4.7], function () { return 'XA = ' + S.fmt(Math.hypot(Xf()[0] - Ac[0], Xf()[1] - Ac[1]), 2); }, { color: K.green, anchor: 'left' });
    var dXB = S.tex([-8, 3.8], function () { return 'XB = ' + S.fmt(Math.hypot(Xf()[0] - Bc[0], Xf()[1] - Bc[1]), 2); }, { color: K.green, anchor: 'left' });
    var cond = S.tex([-8, 2.8], 'r > \\tfrac{AB}{2}', { color: K.orange, anchor: 'left', size: 0.9 });
    var eqP = S.tex([-8, 4.7], 'PA = PB = QA = QB = r', { color: K.purple, anchor: 'left', size: 0.9 });
    var eqM = S.tex([4.0, -4.7], 'PQ \\perp AB,\\; MA = MB', { color: K.yellow, size: 1 });

    /* ---------- Phần 2: phân giác ---------- */
    var O = [-5.5, -3], r1 = 2.6, r2 = 3.1, tg = S.value(70);
    function pol(c, r, deg) { return [c[0] + r * Math.cos(deg * D), c[1] + r * Math.sin(deg * D)]; }
    function Mf() { return pol(O, r1, 0); }
    function Nf() { return pol(O, r1, tg.s.v); }
    function Pg() { var g = tg.s.v * D / 2, k = r1 * Math.cos(g) + Math.sqrt(r2 * r2 - r1 * r1 * Math.sin(g) * Math.sin(g)); return pol(O, k, tg.s.v / 2); }
    var Oo = S.point(O, { color: K.white, label: 'O', labelDir: [-0.4, -0.4] });
    var ox = S.segment(O, [6.5, -3], { color: K.grey, width: 3 });
    var oy = S.segment(O, function () { return pol(O, 8, tg.s.v); }, { color: K.grey, width: 3 });
    var ex = S.tex([7.1, -3], 'x', { color: K.grey, size: 0.9 });
    var ey = S.tex(function () { return pol(O, 8.7, tg.s.v); }, 'y', { color: K.grey, size: 0.9 });
    var Mp = S.point(Mf, { color: K.blue, label: 'M', labelDir: [0.1, -0.5] });
    var Np = S.point(Nf, { color: K.blue, label: 'N', labelDir: [0.1, 0.5] });
    var arO = S.arc(O, r1, -8, function () { return tg.s.v + 8; }, { color: K.blue, width: 3 });
    var arM = arcAt(Mf, r2, Pg, 22, { color: K.orange, width: 2.8 });
    var arN = arcAt(Nf, r2, Pg, 22, { color: K.orange, width: 2.8 });
    var Pp = S.point(Pg, { color: K.yellow, label: 'P', labelDir: [0.1, 0.5] });
    var bis = S.segment(O, function () { return pol(O, 8.5, tg.s.v / 2); }, { color: K.yellow, width: 3.5 });
    var a1 = S.angle(Mf, Oo, Pg, { r: 1.2, color: K.green, fill: K.green, fillOpacity: 0.25 });
    var a2 = S.angle(Pg, Oo, Nf, { r: 1.55, color: K.teal, fill: K.teal, fillOpacity: 0.25 });
    var m1 = S.tex([2.6, 3.9], function () { return '\\widehat{xOP} = ' + S.fmt(a1.measure(), 1) + '^\\circ'; }, { color: K.green, anchor: 'left' });
    var m2 = S.tex([2.6, 2.9], function () { return '\\widehat{POy} = ' + S.fmt(a2.measure(), 1) + '^\\circ'; }, { color: K.teal, anchor: 'left' });
    var cm = S.tex([2.6, 1.8], 'PM = PN', { color: K.orange, anchor: 'left', size: 0.9 });
    var t1 = S.polygon([Oo, Mp, Pp], { color: K.green, fill: K.green, fillOpacity: 0.15, width: 2 });
    var t2 = S.polygon([Oo, Np, Pp], { color: K.teal, fill: K.teal, fillOpacity: 0.15, width: 2 });
    var part1 = [A, Bp, AB, P, Q, arA, arB, PQ, M, rt, tk, tk2, rh, PA, PB, QA, QB, X, XA, XB, dXA, dXB, cond, eqP, eqM];

    S.step('Cho đoạn $AB$. Ta tìm đường thẳng chứa mọi điểm cách đều $A$ và $B$ (<b>đường trung trực</b>). Mở compa với bán kính $r$ lớn hơn nửa $AB$, vẽ cung tâm $A$.',
      [S.create([A, Bp]), S.create(AB, { delay: 0.5 }), S.create(arA, { dur: 1.6, delay: 1.4 }), S.write(cond, { delay: 2.2 })]);
    S.step('Giữ nguyên độ mở $r$, vẽ cung tâm $B$. Hai cung cắt nhau tại $P$ và $Q$.', [S.create(arB, { dur: 1.6 }), S.lag([S.create(P, { delay: 1.2 }), S.create(Q, { delay: 1.2 })], 0.3)]);
    S.step('Nối $P$ với $Q$: đường thẳng $PQ$ cắt $AB$ tại trung điểm $M$ và vuông góc với $AB$.',
      [S.create(PQ, { dur: 1.2 }), S.create(M, { delay: 1 }), S.create(rt, { delay: 1.3 }), S.create([tk, tk2], { delay: 1.5 }), S.write(eqM, { delay: 1.6 })]);
    S.step('Vì sao? $PA = PB = QA = QB = r$ nên $APBQ$ là hình thoi, mà hai đường chéo hình thoi vuông góc và cắt nhau tại trung điểm.',
      [S.fadeOut(cond), S.create(rh, { dur: 1 }), S.write(eqP, { delay: 0.8 }), S.create([PA, PB, QA, QB], { delay: 0.6 })]);
    S.step('Lấy một điểm $X$ bất kỳ trên $PQ$ rồi cho nó chạy: $XA$ và $XB$ luôn bằng nhau. Đổi $r$ cũng không làm $PQ$ thay đổi.',
      [S.fadeOut([rh, eqP, PA, PB, QA, QB]), S.create([X, XA, XB], { delay: 0.7 }), S.write([dXA, dXB], { delay: 0.9 }),
       S.set(tx, { v: 3 }, { dur: 2, delay: 1.5 }), S.set(tx, { v: -3.2 }, { dur: 2.6, delay: 3.6 }), S.set(tr, { v: 0.7 * d }, { dur: 2, delay: 6.3 })], { wait: 0.5 });
    S.step('Sang bài toán thứ hai: chia đôi góc $\\widehat{xOy}$. Vẽ cung tâm $O$ cắt hai cạnh tại $M$ và $N$.',
      [S.fadeOut(part1.concat([])), S.create([Oo, ox, oy], { delay: 0.8 }), S.write([ex, ey], { delay: 1.2 }), S.create(arO, { delay: 1.6, dur: 1.2 }), S.lag([S.create(Mp, { delay: 2.4 }), S.create(Np, { delay: 2.4 })], 0.3)]);
    S.step('Vẽ hai cung cùng bán kính, tâm $M$ và tâm $N$: chúng cắt nhau tại $P$ trong góc. Kẻ tia $OP$.',
      [S.create([arM, arN], { dur: 1.5 }), S.create(Pp, { delay: 1.3 }), S.create(bis, { delay: 1.6 })]);
    S.step('Tia $OP$ chia góc thành hai phần bằng nhau, vì $\\triangle OMP = \\triangle ONP$ (c.c.c).',
      [S.create([t1, t2], { dur: 1 }), S.create([a1, a2], { delay: 0.8 }), S.write([m1, m2], { delay: 1 }), S.write(cm, { delay: 1.3 })]);
    S.step('Mở rộng hoặc thu hẹp góc: hai góc $\\widehat{xOP}$ và $\\widehat{POy}$ luôn bằng nhau.',
      [S.set(tg, { v: 125 }, { dur: 2.4 }), S.set(tg, { v: 40 }, { dur: 2.6, delay: 2.6 }), S.set(tg, { v: 80 }, { dur: 2, delay: 5.4 })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> trung trực của $AB$ là tập các điểm cách đều $A$, $B$; tia phân giác chia góc làm hai góc bằng nhau. Cả hai đều dựng bằng các cung cùng bán kính.',
      [S.indicate(PQ), S.indicate(bis, { delay: 0.5 })], { wait: 1.5 });
  }
});
