/* Hoạt hình ch11 bài 6: góc đối đỉnh, cặp góc tạo bởi cát tuyến, dấu hiệu song song, phản chứng tính duy nhất */
GeoAnim.register('ch11_dinh_ly_tong_quat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D2R = Math.PI / 180;
    function pol(c, r, deg) { return [c[0] + r * Math.cos(deg * D2R), c[1] + r * Math.sin(deg * D2R)]; }
    /* ---- phần 1: góc đối đỉnh ---- */
    var O = [-3, 0.2], phi = S.value(50), R1 = 3.6;
    var pO = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [0.1, -0.5] });
    var e1 = S.point([O[0] + 3.8, O[1]], { color: K.white, r: 0 }), e3 = S.point([O[0] - 3.8, O[1]], { color: K.white, r: 0 });
    var f1 = S.point(function () { return pol(O, R1, phi.s.v); }, { color: K.white, r: 0 }), f3 = S.point(function () { return pol(O, R1, phi.s.v + 180); }, { color: K.white, r: 0 });
    var la = S.segment(e3, e1, { color: K.white, width: 3 }), lb = S.segment(f3, f1, { color: K.blue, width: 3 });
    var g1 = S.angle(e1, O, f1, { r: 0.9, color: K.yellow, fill: K.yellow, fillOpacity: 0.3, label: '1' });
    var g2 = S.angle(f1, O, e3, { r: 0.7, color: K.pink, fill: K.pink, fillOpacity: 0.3, label: '2' });
    var g3 = S.angle(e3, O, f3, { r: 0.9, color: K.yellow, fill: K.yellow, fillOpacity: 0.3, label: '3' });
    var m1 = S.tex([3.8, 2.6], function () { return '\\widehat{1} = ' + S.fmt(g1.measure(), 0) + '^\\circ'; }, { anchor: 'left', color: K.yellow });
    var m3 = S.tex([3.8, 1.5], function () { return '\\widehat{3} = ' + S.fmt(g3.measure(), 0) + '^\\circ'; }, { anchor: 'left', color: K.yellow });
    var m2 = S.tex([3.8, 0.4], function () { return '\\widehat{2} = ' + S.fmt(g2.measure(), 0) + '^\\circ'; }, { anchor: 'left', color: K.pink });
    var w1 = S.tex([3.2, -1.2], '\\widehat{1} + \\widehat{2} = 180^\\circ', { anchor: 'left', size: 0.95, color: K.pink });
    var w2 = S.tex([3.2, -2.2], '\\widehat{3} + \\widehat{2} = 180^\\circ', { anchor: 'left', size: 0.95, color: K.pink });
    var w3 = S.tex([3.2, -3.2], '\\Rightarrow \\widehat{1} = \\widehat{3}', { anchor: 'left', size: 1.2, color: K.yellow });
    var sA = [pO, e1, e3, f1, f3, la, lb, g1, g2, g3, m1, m2, m3, w1, w2, w3];
    /* ---- phần 2: cát tuyến cắt hai đường song song ---- */
    var psi = S.value(65), ya = 1.5, yb = -1.5, M = [0, 0];
    function Xp() { var t = ya / Math.tan(psi.s.v * D2R); return [M[0] + t, ya]; }
    function Yp() { var t = yb / Math.tan(psi.s.v * D2R); return [M[0] + t, yb]; }
    var X = S.point(Xp, { color: K.white, label: 'X', labelDir: [-0.5, 0.3] }), Y = S.point(Yp, { color: K.white, label: 'Y', labelDir: [0.5, -0.35] });
    function off(P, dx, dy) { return S.point(function () { var p = P.s.pos; return [p[0] + dx, p[1] + dy]; }, { r: 0 }); }
    var lineA = S.segment([-6.5, ya], [5.5, ya], { color: K.blue, width: 3 }), lineB = S.segment([-6.5, yb], [5.5, yb], { color: K.green, width: 3 });
    var cl = S.segment(function () { return pol(M, -3.6 / Math.sin(psi.s.v * D2R) * 1, psi.s.v); }, function () { return pol(M, 3.6 / Math.sin(psi.s.v * D2R), psi.s.v); }, { color: K.white, width: 3 });
    var ta = S.tex([-7, ya + 0.45], 'a', { color: K.blue }), tb = S.tex([-7, yb + 0.45], 'b', { color: K.green }), tcc = S.tex([2.3, 3.3], 'c', { color: K.white });
    function up(P) { return S.point(function () { var p = P.s.pos; return [p[0] + Math.cos(psi.s.v * D2R), p[1] + Math.sin(psi.s.v * D2R)]; }, { r: 0 }); }
    function dn(P) { return S.point(function () { var p = P.s.pos; return [p[0] - Math.cos(psi.s.v * D2R), p[1] - Math.sin(psi.s.v * D2R)]; }, { r: 0 }); }
    var Xr = off(X, 1.5, 0), Xl = off(X, -1.5, 0), Yr = off(Y, 1.5, 0), Yl = off(Y, -1.5, 0), Xu = up(X), Xd = dn(X), Yu = up(Y), Yd = dn(Y);
    var cA1 = S.angle(Xr, X, Xu, { r: 0.8, color: K.yellow, fill: K.yellow, fillOpacity: 0.35 }), cA2 = S.angle(Yr, Y, Yu, { r: 0.8, color: K.yellow, fill: K.yellow, fillOpacity: 0.35 });
    var sA1 = S.angle(Xl, X, Xd, { r: 0.8, color: K.teal, fill: K.teal, fillOpacity: 0.35 }), sA2 = S.angle(Yr, Y, Yu, { r: 0.55, color: K.teal, fill: K.teal, fillOpacity: 0.35 });
    var iA1 = S.angle(Xr, X, Xd, { r: 0.8, color: K.pink, fill: K.pink, fillOpacity: 0.35 });
    var rA = S.tex([0, 4.2], function () { return '\\text{đồng vị: } ' + S.fmt(cA1.measure(), 0) + '^\\circ = ' + S.fmt(cA2.measure(), 0) + '^\\circ'; }, { color: K.yellow, size: 1 });
    var rB = S.tex([0, 4.2], function () { return '\\text{so le trong: } ' + S.fmt(sA1.measure(), 0) + '^\\circ = ' + S.fmt(sA2.measure(), 0) + '^\\circ'; }, { color: K.teal, size: 1 });
    var rC = S.tex([0, 4.2], function () { return '\\text{trong cùng phía: } ' + S.fmt(iA1.measure(), 0) + '^\\circ + ' + S.fmt(sA2.measure(), 0) + '^\\circ = ' + S.fmt(iA1.measure() + sA2.measure(), 0) + '^\\circ'; }, { color: K.pink, size: 1 });
    var par = S.tex([5.3, 0], 'a \\parallel b', { color: K.white, size: 1.1 });
    var sB = [X, Y, lineA, lineB, cl, ta, tb, tcc, cA1, cA2, sA1, sA2, iA1, rA, rB, rC, par];
    /* ---- phần 3: dấu hiệu và phản chứng ---- */
    var tau = S.value(16);
    var Q = [0.5, 1.5], P = [-1.5, -1.5];
    var pQ = S.point(Q, { color: K.white, label: 'Q', labelDir: [0.4, 0.4] }), pP = S.point(P, { color: K.yellow, label: 'P', labelDir: [-0.45, -0.3] });
    var la3 = S.segment([-6, 1.5], [5, 1.5], { color: K.blue, width: 3 }), ta3 = S.tex([-6.4, 1.95], 'a', { color: K.blue });
    var cq = S.segment([Q[0] + 1.1, Q[1] + 1.76], [P[0] - 1.1, P[1] - 1.76], { color: K.white, width: 3 });
    var nl = S.segment(function () { return pol(P, -5, tau.s.v); }, function () { return pol(P, 5, tau.s.v); }, { color: K.red, width: 3 });
    var nt = S.tex([5.4, -1.5 + 0.5], 'n', { color: K.red, size: 0.9 });
    var ml = S.segment([-6.5, -1.5], [4, -1.5], { color: K.yellow, width: 3, dash: 8 });
    var mt = S.tex([4.6, -1.0], 'm \\parallel a', { color: K.yellow, size: 0.9 });
    var Ql = S.point([Q[0] - 1.5, Q[1]], { r: 0 }), Pn = S.point(function () { return pol(P, 1.8, tau.s.v); }, { r: 0 });
    var aQ = S.angle(Ql, pQ, pP, { r: 0.8, color: K.teal, fill: K.teal, fillOpacity: 0.35 });
    var aP = S.angle(Pn, pP, pQ, { r: 0.8, color: K.red, fill: K.red, fillOpacity: 0.35 });
    var mq = S.tex([-4.5, 3.4], function () { return '\\widehat{Q} = ' + S.fmt(aQ.measure(), 1) + '^\\circ'; }, { color: K.teal });
    var mp = S.tex([-1, 3.4], function () { return '\\widehat{P} = ' + S.fmt(aP.measure(), 1) + '^\\circ'; }, { color: K.red });
    var vr = S.tex([3, 3.4], function () { return Math.abs(aQ.measure() - aP.measure()) < 0.2 ? 'a \\parallel n' : 'a \\not\\parallel n'; }, { color: K.yellow });
    var cn = S.text([0, -3.3], 'Hai so le trong bằng nhau, thì $a \\parallel n$', { color: K.muted, size: 0.9 });
    var ct = S.text([0, -3.3], 'Giả sử còn $n \\ne m$ cũng song song $a$: góc $\\widehat{P}$ phải bằng $\\widehat{Q}$, nên $n$ trùng $m$. Vô lý!', { color: K.muted, size: 0.85 });
    var sC = [pQ, pP, la3, ta3, cq, nl, nt, aQ, aP, mq, mp, vr, cn, ct, ml, mt];
    /* ---- tổng kết ---- */
    var z1 = S.tex([0, 2.6], '\\text{Đối đỉnh} \\Rightarrow \\text{bằng nhau}', { size: 1.3, color: K.yellow });
    var z2 = S.tex([0, 1.2], 'a \\parallel b \\;\\Leftrightarrow\\; \\text{so le trong, đồng vị bằng nhau; trong cùng phía bù nhau}', { size: 0.9 });
    var z3 = S.tex([0, -0.2], '\\text{Qua một điểm ngoài } a \\text{ chỉ có một đường song song với } a', { size: 0.95, color: K.green });
    var z4 = S.tex([0, -1.6], '\\text{Phản chứng: giả sử sai} \\Rightarrow \\text{mâu thuẫn} \\Rightarrow \\text{khẳng định đúng}', { size: 0.95, color: K.pink });

    S.step('Hai đường thẳng cắt nhau tại $O$ tạo bốn góc. Hai góc $\\widehat{1}$ và $\\widehat{3}$ nằm đối diện nhau: đó là hai góc <b>đối đỉnh</b>.',
      [S.create([la, lb], { dur: 1.2 }), S.create(pO, { delay: 0.8 }), S.create([g1, g2, g3], { delay: 1.2 }), S.write([m1, m3, m2], { delay: 1.8 })]);
    S.step('Quay đường thẳng $b$: các góc thay đổi nhưng $\\widehat{1}$ và $\\widehat{3}$ luôn <b>bằng nhau</b>. Đó là dự đoán, cần chứng minh.',
      [S.set(phi, { v: 120 }, { dur: 2.2 }), S.set(phi, { v: 30 }, { dur: 2.5, delay: 2.4 }), S.set(phi, { v: 70 }, { dur: 1.6, delay: 5 })], { wait: 0.4 });
    S.step('Chứng minh: $\\widehat{2}$ kề bù với cả $\\widehat{1}$ lẫn $\\widehat{3}$, nên $\\widehat{1} = 180^\\circ - \\widehat{2} = \\widehat{3}$, cho mọi vị trí.',
      [S.write(w1), S.write(w2, { delay: 0.9 }), S.write(w3, { delay: 1.8 }), S.indicate([g1, g3], { delay: 2.4 })]);
    S.step('Một đường thẳng $c$ cắt hai đường thẳng song song $a$, $b$. Hai góc <b>đồng vị</b> (cùng vị trí ở hai giao điểm) bằng nhau.',
      [S.fadeOut(sA, { dur: 0.5 }), S.create([lineA, lineB], { delay: 0.6 }), S.write([ta, tb], { delay: 1 }), S.create(cl, { delay: 1.2 }), S.create([X, Y], { delay: 1.6 }), S.write([tcc, par], { delay: 1.8 }),
       S.create([cA1, cA2], { delay: 2.2 }), S.write(rA, { delay: 2.6 }), S.set(psi, { v: 105 }, { dur: 2, delay: 3.5 }), S.set(psi, { v: 65 }, { dur: 1.5, delay: 5.6 })]);
    S.step('Hai góc <b>so le trong</b> (nằm giữa $a$, $b$, hai phía của $c$) cũng bằng nhau.',
      [S.fadeOut([cA1, cA2, rA], { dur: 0.4 }), S.create([sA1, sA2], { delay: 0.5 }), S.write(rB, { delay: 0.9 }), S.set(psi, { v: 105 }, { dur: 2, delay: 2 }), S.set(psi, { v: 65 }, { dur: 1.5, delay: 4.1 })]);
    S.step('Hai góc <b>trong cùng phía</b> thì <b>bù nhau</b>: tổng luôn bằng $180^\\circ$.',
      [S.fadeOut([sA1, rB], { dur: 0.4 }), S.create(iA1, { delay: 0.5 }), S.write(rC, { delay: 0.9 }), S.set(psi, { v: 110 }, { dur: 2, delay: 2 }), S.set(psi, { v: 65 }, { dur: 1.5, delay: 4.1 })]);
    S.step('Ngược lại: qua $P$ vẽ đường $n$, cho nó xoay. Chỉ khi hai góc so le trong bằng nhau thì $n \\parallel a$.',
      [S.fadeOut(sB, { dur: 0.5 }), S.create([la3, pQ, pP, cq], { delay: 0.6 }), S.write(ta3, { delay: 0.9 }), S.create(nl, { delay: 1.2 }), S.create([aQ, aP], { delay: 1.6 }), S.write([mq, mp, vr], { delay: 1.8 }), S.write(cn, { delay: 2 }),
       S.set(tau, { v: 0 }, { dur: 3, delay: 2.8 })], { wait: 0.5 });
    S.step('<b>Phản chứng:</b> giả sử qua $P$ có hai đường $m \\ne n$ cùng song song $a$. Nhưng khi đó $n$ phải trùng $m$: mâu thuẫn, nên chỉ có một đường.',
      [S.fadeOut([cn], { dur: 0.3 }), S.create(ml, { delay: 0.5 }), S.write(mt, { delay: 0.8 }), S.write(ct, { delay: 1 }), S.set(tau, { v: 14 }, { dur: 1.6, delay: 1.4 }), S.set(tau, { v: 0 }, { dur: 2.2, delay: 3.2 })], { wait: 0.5 });
    S.step('Đo vài hình chỉ gợi ý; <b>chứng minh</b> mới đúng cho mọi hình.',
      [S.fadeOut(sC.filter(function (o) { return o !== nt; }), { dur: 0.6 }), S.write(z1, { delay: 0.7 }), S.write(z2, { delay: 1.4 }), S.write(z3, { delay: 2.1 }), S.write(z4, { delay: 2.8 }), S.indicate(z1, { delay: 3.4 })], { wait: 1 });
  }
});
