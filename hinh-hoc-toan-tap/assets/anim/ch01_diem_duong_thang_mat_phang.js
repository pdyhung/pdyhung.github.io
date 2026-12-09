/* Hoạt hình ch01 bài 1: điểm, đường thẳng, mặt phẳng — qua 2 điểm một đường thẳng, đếm n(n-1)/2, mặt phẳng, giao tuyến */
GeoAnim.register('ch01_diem_duong_thang_mat_phang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, i, j;
    /* ---- Pha 1: qua một điểm có vô số đường thẳng, qua hai điểm chỉ một ---- */
    var a0 = [-3.5, -0.5], b0 = [3.5, 0.5];
    var angAB = Math.atan2(b0[1] - a0[1], b0[0] - a0[0]) / D;
    var tA = S.value(110);
    var A = S.point(a0, { color: K.blue, label: 'A', labelDir: [-0.4, -0.5] });
    var B = S.point(b0, { color: K.green, label: 'B', labelDir: [0.4, -0.5] });
    var Q = S.point(function () { return [a0[0] + Math.cos(tA.s.v * D), a0[1] + Math.sin(tA.s.v * D)]; });
    var L = S.line(A, Q, { color: K.grey, width: 3 });
    var C = S.point([0, 0], { color: K.teal, label: 'C', labelDir: [0.1, 0.5] });
    var Dp = S.point([-1, 2.2], { color: K.red, label: 'D', labelDir: [0.4, 0.3] });
    var t1 = S.text([0, -3.3], '$C \\in AB$: ba điểm $A, B, C$ <b>thẳng hàng</b>', { color: K.teal });
    var t2 = S.text([0, -4.1], '$D \\notin AB$: $A, B, D$ không thẳng hàng', { color: K.red });
    S.step('Đây là một <b>điểm</b> $A$: nó chỉ chỉ ra một vị trí, không có kích thước. Qua điểm $A$ ta kẻ được <b>vô số</b> đường thẳng.',
      [S.create(A), S.create(L, { delay: 0.6 }),
       S.set(tA, { v: 170 }, { dur: 1.5, delay: 1.2 }), S.set(tA, { v: 30 }, { dur: 2.4, delay: 2.8 }), S.set(tA, { v: 110 }, { dur: 1.5, delay: 5.3 })], { wait: 0.5 });
    S.step('Thêm điểm $B$. Đường thẳng phải đi qua cả hai điểm, nên chỉ còn <b>một</b> vị trí: đường thẳng $AB$.',
      [S.create(B), S.set(tA, { v: angAB }, { dur: 2, delay: 0.8 }), S.set(L, { color: K.yellow }, { dur: 1, delay: 2 }), S.indicate(L, { delay: 3 })]);
    S.step('Điểm nằm trên đường thẳng thì viết $\\in$, không nằm thì viết $\\notin$. Ba điểm cùng nằm trên một đường thẳng gọi là thẳng hàng.',
      [S.create(C), S.write(t1, { delay: 0.6 }), S.create(Dp, { delay: 1.8 }), S.write(t2, { delay: 2.4 })]);
    /* ---- Pha 2: đếm đường thẳng ---- */
    var pp = [[-5, 2.5], [1.5, 2.8], [2, -2.8], [-4.5, -2.5]], e0 = [-1.8, -1.4], names = ['A', 'B', 'C', 'D'];
    var P = pp.map(function (p, k) { return S.point(p, { color: K.blue, label: names[k], labelDir: [p[0] < 0 ? -0.4 : 0.4, p[1] > 0 ? 0.4 : -0.45] }); });
    var E = S.point(e0, { color: K.orange, label: 'E', labelDir: [0.4, -0.45] });
    var tN = S.value(0);
    var cnt = S.tex([5.6, 1.6], function () { return String(Math.round(tN.s.v)); }, { color: K.yellow, size: 2.6 });
    var cap = S.text([5.6, 3.1], 'số đường thẳng', { color: K.text });
    var f4 = S.tex([5.6, -1], '\\dfrac{4\\cdot 3}{2} = ' + (4 * 3 / 2), { color: K.white, size: 1.1 });
    var f5 = S.tex([5.6, -1], '\\dfrac{5\\cdot 4}{2} = ' + (5 * 4 / 2), { color: K.white, size: 1.1 });
    var segs = [], anims4 = [], k = 0;
    for (i = 0; i < 4; i++) for (j = i + 1; j < 4; j++) {
      var s = S.segment(P[i], P[j], { color: K.blue, width: 3 }); segs.push(s);
      anims4.push(S.create(s, { dur: 0.6, delay: 0.8 + k * 0.7 }));
      anims4.push(S.set(tN, { v: k + 1 }, { dur: 0.1, delay: 1.4 + k * 0.7 })); k++;
    }
    var segsE = [], animsE = [];
    for (i = 0; i < 4; i++) {
      var se = S.segment(E, P[i], { color: K.orange, width: 3 }); segsE.push(se);
      animsE.push(S.create(se, { dur: 0.6, delay: 0.8 + i * 0.7 }));
      animsE.push(S.set(tN, { v: 7 + i }, { dur: 0.1, delay: 1.4 + i * 0.7 }));
    }
    var ph1 = [A, B, C, Dp, L, t1, t2];
    S.step('Có $4$ điểm, không ba điểm nào thẳng hàng. Mỗi <b>cặp</b> điểm cho đúng một đường thẳng. Hãy đếm!',
      [S.fadeOut(ph1, { dur: 0.8 })].concat(P.map(function (p, q) { return S.create(p, { delay: 0.8 + q * 0.2 }); }),
        [S.fadeIn(cap, { delay: 1.5 }), S.fadeIn(cnt, { delay: 1.5 })], anims4.map(function (x) { return x; })), { wait: 0.5 });
    S.step('Được $6$ đường thẳng. Cách đếm nhanh: mỗi điểm nối với $3$ điểm còn lại, mỗi đường bị đếm hai lần nên chia $2$.',
      [S.write(f4), S.indicate(cnt, { delay: 1 })]);
    S.step('Thêm điểm $E$ (vẫn không ba điểm thẳng hàng): có thêm $4$ đường mới, tổng $10$. Công thức $\\dfrac{n(n-1)}{2}$ cho $n = 5$ cũng ra $10$.',
      [S.create(E), S.fadeOut(f4, { delay: 0.4 }), S.write(f5, { delay: 1 })].concat(animsE.map(function (x) { return x; })), { wait: 0.5 });
    /* ---- Pha 3: mặt phẳng và giao tuyến ---- */
    function pr(x, y, z) { return [x + 0.45 * y, 0.35 * y + z]; }
    var pl1 = S.polygon([pr(-4, -3, 0), pr(4, -3, 0), pr(4, 3, 0), pr(-4, 3, 0)], { color: K.blue, fill: K.blue, fillOpacity: 0.22, width: 2.5 });
    var pl2 = S.polygon([[-5, -2.5], [5, -2.5], [5, 3.2], [-5, 3.2]], { color: K.green, fill: K.green, fillOpacity: 0.2, width: 2.5 });
    var qa = S.point(pr(-2.5, -1.8, 0), { color: K.white, label: 'A', labelDir: [-0.4, -0.4] });
    var qb = S.point(pr(2.5, -1.8, 0), { color: K.white, label: 'B', labelDir: [0.4, -0.4] });
    var qc = S.point(pr(0, 2.2, 0), { color: K.white, label: 'C', labelDir: [0.4, 0.3] });
    var tp = S.tex(pr(-2.9, 1.2, 0), '(ABC)', { color: K.blue, size: 1.1 });
    var tq = S.tex([-3.8, 2.3], '(Q)', { color: K.green, size: 1.1 });
    var gt = S.segment([-5, 0], [5, 0], { color: K.yellow, width: 5 });
    var tg = S.tex([5.5, 0.5], 'd', { color: K.yellow, size: 1.2 });
    var all2 = P.concat([E, cnt, cap, f5], segs, segsE);
    S.step('Ba điểm $A, B, C$ <b>không thẳng hàng</b> xác định đúng một <b>mặt phẳng</b> $(ABC)$: như ba chân ghế đặt vững trên mặt bàn.',
      [S.fadeOut(all2, { dur: 0.8 }), S.create(pl1, { delay: 0.8, dur: 1.4 }),
       S.lag([S.create(qa, { delay: 1.8 }), S.create(qb, { delay: 1.8 }), S.create(qc, { delay: 1.8 })], 0.3), S.write(tp, { delay: 2.6 })]);
    S.step('Hai mặt phẳng phân biệt mà cắt nhau thì chúng có chung cả một <b>đường thẳng</b> $d$, gọi là giao tuyến.',
      [S.create(pl2, { dur: 1.4 }), S.write(tq, { delay: 1 }), S.create(gt, { delay: 1.6 }), S.write(tg, { delay: 2.4 })]);
    S.step('<b>Tóm lại:</b> qua hai điểm phân biệt có một đường thẳng; qua ba điểm không thẳng hàng có một mặt phẳng; $n$ điểm (không ba điểm thẳng hàng) cho $\\dfrac{n(n-1)}{2}$ đường thẳng.',
      [S.indicate(gt, { dur: 1.2 }), S.indicate(pl1, { delay: 0.8, dur: 1.2 })], { wait: 1.5 });
  }
});
