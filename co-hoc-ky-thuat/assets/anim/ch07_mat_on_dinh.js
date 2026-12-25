
/* Hoạt hình ch07 bài 5: xoay mặt lăn gối B; cánh tay đòn của R_B quanh A là L cos β; β = 90° thì dầm quay. */
GeoAnim.register('ch07_mat_on_dinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var beta = S.value(0), quay = S.value(0), D = Math.PI / 180, A = [-4, -1.5], L = 8, P = 10, a = 2;
    var rot = function (p) { var c = Math.cos(quay.s.v * D), s = Math.sin(quay.s.v * D), x = p[0] - A[0], y = p[1] - A[1]; return [A[0] + x * c - y * s, A[1] + x * s + y * c]; };
    var Bp = function () { return rot([A[0] + L, A[1]]); }, u = function () { return [-Math.sin(beta.s.v * D), Math.cos(beta.s.v * D)]; };
    var dam = S.segment(A, Bp, { color: K.white, width: 9 });
    var pA = CO.anim(S, CO.shape.pin(A, 1), { color: K.grey });
    var gB = S.polyline(function () { var c = CO.sub(Bp(), CO.mul(0.1, u())); return CO.shape.roller(c, 1, beta.s.v)[0]; }, { color: K.grey, width: 3 });
    var mat = S.segment(function () { var v = u(), c = CO.sub(Bp(), CO.mul(1.0, v)); return [c[0] - 0.9 * v[1], c[1] + 0.9 * v[0]]; }, function () { var v = u(), c = CO.sub(Bp(), CO.mul(1.0, v)); return [c[0] + 0.9 * v[1], c[1] - 0.9 * v[0]]; }, { color: K.grey, width: 5 });
    var nA = S.tex([A[0] - 0.6, A[1] + 0.3], 'A', { color: K.white }), nB = S.tex(function () { var b = Bp(); return [b[0] + 0.55, b[1] + 0.35]; }, 'B', { color: K.white });
    var at = [A[0] + a, A[1] + 0.15];
    var tl = S.arrow(function () { return CO.add(rot(at), [0, 1.8]); }, function () { return rot(at); }, { color: K.blue, width: 6 }), nl = S.tex(function () { return CO.add(rot(at), [0, 2.25]); }, '10\\text{ kN}', { color: K.blue });
    var R = function () { var c = L * Math.cos(beta.s.v * D); return c > 0.01 ? P * a / c : 999; };
    var len = function () { return Math.min(3.6, 0.4 * R()); };
    var rb = S.arrow(function () { return CO.sub(Bp(), CO.mul(len(), u())); }, Bp, { color: K.orange, width: 6, visible: function () { return quay.s.v === 0 && beta.s.v < 89.5; } });
    var duong = S.segment(function () { return CO.sub(Bp(), CO.mul(3, u())); }, function () { return CO.add(Bp(), CO.mul(10, u())); }, { color: K.orange, width: 2, dash: 8 });
    var don = S.segment(A, function () { var v = u(), b = Bp(), k = (A[0] - b[0]) * v[0] + (A[1] - b[1]) * v[1]; return CO.add(b, CO.mul(k, v)); }, { color: K.yellow, width: 4, visible: function () { return quay.s.v === 0; } });
    var ct = S.tex([0, 4.3], function () { return '\\beta = ' + S.fmt(beta.s.v, 0) + '^\\circ,\\quad R_B = ' + (R() > 500 ? '\\infty' : S.fmt(R(), 1) + '\\text{ kN}'); }, { color: K.orange, size: 1.1 });
    var pt = S.tex([0, -4.4], 'R_B \\cdot (L\\cos\\beta) = P \\cdot a', { color: K.yellow });
    S.step('Dầm trên gối cố định $A$ và gối di động $B$. Phản lực $R_B$ vuông góc với mặt lăn.', [S.create(dam), S.create(pA, { delay: 0.4 }), S.create([gB, mat], { delay: 0.7 }), S.write([nA, nB], { delay: 1 }), S.create(tl, { delay: 1.2 }), S.write(nl, { delay: 1.5 }), S.create(rb, { delay: 1.8 }), S.write(ct, { delay: 2.2 })]);
    S.step('Kéo dài đường tác dụng của $R_B$. Khoảng cách vuông góc từ $A$ tới đường đó là <b>cánh tay đòn</b>.', [S.create(duong), S.create(don, { delay: 0.8 }), S.write(pt, { delay: 1.2 })]);
    S.step('Nghiêng mặt lăn: cánh tay đòn ngắn lại, $R_B$ phải lớn lên.', [S.set(beta, { v: 45 }, { dur: 2.5 })]);
    S.step('Gần $90^\\circ$, đường tác dụng gần đi qua $A$. Phản lực tăng vọt.', [S.set(beta, { v: 82 }, { dur: 2.5 })]);
    S.step('Đúng $90^\\circ$: đường tác dụng đi <b>qua</b> $A$, cánh tay đòn bằng $0$. Không $R_B$ nào đủ.', [S.set(beta, { v: 90 }, { dur: 1.5 })]);
    S.step('Dầm quay quanh $A$: hệ <b>mất ổn định</b>, dù vẫn đủ ba phản lực.', [S.set(quay, { v: -14 }, { dur: 2 })], { wait: 1.2 });
    S.step('Dựng lại mặt lăn nằm ngang: hệ ổn định trở lại, $R_B = 2{,}5$ kN.', [S.set(quay, { v: 0 }, { dur: 1 }), S.set(beta, { v: 0 }, { delay: 1.1, dur: 2 })], { wait: 1.2 });
  }
});
