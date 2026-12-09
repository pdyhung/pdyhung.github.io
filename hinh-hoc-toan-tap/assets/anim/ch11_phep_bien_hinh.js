/* Hoạt hình ch11 bài 1: hai hình bằng nhau = có phép dời hình (trượt, quay, lật) biến hình này thành hình kia */
GeoAnim.register('ch11_phep_bien_hinh', {
  bbox: [-8, 5.2, 9, -5.2],
  build: function (S, K) {
    var P0 = [[-6, -2], [-2, -2], [-5, 1]], A0 = P0[0];
    var tx = S.value(0), rot = S.value(0), fl = S.value(1);
    function img(i, t, r, f) {
      var v = [P0[i][0] - A0[0], P0[i][1] - A0[1]], a = r * Math.PI / 180;
      var x = v[0] * Math.cos(a) - v[1] * Math.sin(a), y = v[0] * Math.sin(a) + v[1] * Math.cos(a);
      return [A0[0] + t + f * x, A0[1] + y];
    }
    var tg = [0, 1, 2].map(function (i) { return img(i, 9, 90, -1); });
    function d(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    var AB = d(P0[0], P0[1]), BC = d(P0[1], P0[2]), CA = d(P0[2], P0[0]);
    var T1 = S.polygon(P0, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var pA = S.point(P0[0], { color: K.blue, label: 'A', labelDir: [-0.4, -0.35] });
    var pB = S.point(P0[1], { color: K.blue, label: 'B', labelDir: [0.4, -0.35] });
    var pC = S.point(P0[2], { color: K.blue, label: 'C', labelDir: [0, 0.45] });
    var T2 = S.polygon(tg, { color: K.grey, dash: 8, width: 2.5 });
    var pD = S.point(tg[0], { color: K.white, label: 'D', labelDir: [-0.4, -0.35] });
    var pE = S.point(tg[1], { color: K.white, label: 'E', labelDir: [0, 0.45] });
    var pF = S.point(tg[2], { color: K.white, label: 'F', labelDir: [0.45, -0.1] });
    var cp = [0, 1, 2].map(function (i) { return S.point(function () { return img(i, tx.s.v, rot.s.v, fl.s.v); }, { color: K.orange, r: 4 }); });
    var cpy = S.polygon(cp, { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 3 });
    var axis = S.line([3, -4.6], [3, 4.6], { color: K.purple, dash: 8, width: 2 });
    var axL = S.tex([3.9, 4.2], 'd', { color: K.purple });
    var cap = S.text([0.5, -4.3], 'Trượt, quay, lật: giữ nguyên mọi khoảng cách', { color: K.muted, size: 0.9 });
    var eq = S.tex([0.5, 4.3], '\\triangle ABC = \\triangle DEF', { size: 1.5, color: K.yellow });
    var cor = S.tex([0.5, 3.4], 'A \\mapsto D,\\; B \\mapsto E,\\; C \\mapsto F', { size: 1.05 });
    var e1 = S.tex([0.5, 4.1], 'AB = DE = ' + S.fmt(AB, 0) + ',\\; BC = EF = ' + S.fmt(BC, 2) + ',\\; CA = FD = ' + S.fmt(CA, 2), { size: 0.95 });
    var e2 = S.tex([0.5, 3.1], '\\text{chu vi} = ' + S.fmt(AB + BC + CA, 2) + ',\\; S = 6', { size: 0.95, color: K.yellow });
    var r1 = S.polygon([[-6, -1], [-3, -1], [-3, 1], [-6, 1]], { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 3 });
    var r2 = S.polygon([[0, -0.5], [6, -0.5], [6, 0.5], [0, 0.5]], { color: K.pink, fill: K.pink, fillOpacity: 0.3, width: 3 });
    var t1 = S.tex([-4.5, 0], '3 \\times 2 = 6', { size: 1 }), t2 = S.tex([3, 0], '6 \\times 1 = 6', { size: 1 });
    var u1 = S.tex([-4.5, -1.8], 'P = 10', { color: K.teal }), u2 = S.tex([3, -1.2], 'P = 14', { color: K.pink });
    var ne = S.tex([0, 2.8], '\\text{cùng } S = 6 \\;\\Rightarrow\\; \\text{không bằng nhau}', { size: 1.1, color: K.yellow });
    var fin = S.tex([0, 0.5], '\\text{Bằng nhau} \\Leftrightarrow \\text{có phép dời hình}', { size: 1.4, color: K.yellow });
    var fin2 = S.text([0, -1.2], 'Tịnh tiến, quay, đối xứng trục: giữ nguyên khoảng cách, góc, diện tích', { color: K.muted, size: 0.9 });

    S.step('Hai tam giác $ABC$ và $DEF$. Chúng có <b>bằng nhau</b> (giống hệt nhau) không?',
      [S.create(T1, { dur: 1.2 }), S.lag([S.create(pA), S.create(pB), S.create(pC)], 0.2), S.create(T2, { delay: 1 }), S.lag([S.create(pD), S.create(pE), S.create(pF)], 0.2)]);
    S.step('Cắt một bản sao của $ABC$ từ tờ giấy trong suốt rồi <b>trượt</b> sang phải: đó là phép tịnh tiến.',
      [S.fadeIn([cpy].concat(cp), { dur: 0.6 }), S.set(tx, { v: 9 }, { dur: 2.2, delay: 0.8 })]);
    S.step('Tiếp theo <b>quay</b> bản sao $90^\\circ$ quanh đỉnh tương ứng với $A$: phép quay.',
      [S.set(rot, { v: 90 }, { dur: 2.2 })]);
    S.step('Hình vẫn chưa khớp: bản sao có hướng ngược lại. Ta <b>lật</b> tờ giấy qua đường thẳng $d$: phép đối xứng trục.',
      [S.create(axis), S.write(axL, { delay: 0.3 }), S.set(fl, { v: -1 }, { dur: 2.2, delay: 1.2 })]);
    S.step('Chồng khít! Có phép dời hình biến $ABC$ thành $DEF$, nên $\\triangle ABC = \\triangle DEF$, với các đỉnh viết đúng thứ tự tương ứng.',
      [S.fadeOut([axis, axL], { dur: 0.4 }), S.set(cpy, { color: K.green, fill: K.green }, { dur: 0.6 }), S.write(eq, { delay: 0.5 }), S.write(cor, { delay: 1.2 })]);
    S.step('Phép dời hình giữ nguyên khoảng cách, nên cạnh tương ứng, góc tương ứng, chu vi và diện tích đều bằng nhau.',
      [S.fadeOut([eq, cor], { dur: 0.4 }), S.write(e1, { delay: 0.5 }), S.write(e2, { delay: 1.6 })]);
    S.step('Chiều ngược lại <b>không đúng</b>: hai hình chữ nhật này cùng diện tích $6$ nhưng chu vi khác nhau.',
      [S.fadeOut([T1, T2, cpy, pA, pB, pC, pD, pE, pF].concat(cp, [e1, e2]), { dur: 0.6 }),
       S.create(r1, { delay: 0.7 }), S.create(r2, { delay: 0.9 }), S.write(t1, { delay: 1.5 }), S.write(t2, { delay: 1.5 }),
       S.write(u1, { delay: 2.2 }), S.write(u2, { delay: 2.2 }), S.write(ne, { delay: 2.6 })]);
    S.step('<b>Hai hình bằng nhau</b> khi và chỉ khi có một phép dời hình biến hình này thành hình kia.',
      [S.fadeOut([r1, r2, t1, t2, u1, u2, ne], { dur: 0.5 }), S.write(fin, { delay: 0.6 }), S.write(fin2, { delay: 1.2 }), S.indicate(fin, { delay: 1.8 })], { wait: 1 });
  }
});
