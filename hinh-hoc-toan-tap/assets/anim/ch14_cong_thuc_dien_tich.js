/* Hoạt hình ch14: diện tích tam giác — S = ½bc sin A (ghép hình bình hành), công thức Heron, S = abc/4R */
GeoAnim.register('ch14_cong_thuc_dien_tich', {
  bbox: [-7.5, 5, 7.5, -4.5],
  build: function (S, K) {
    var D2R = Math.PI / 180, bb = 4, cc = 6;
    var Ap = [-3.5, -1.5], Bp = [Ap[0] + cc, Ap[1]];
    var tA = S.value(60), rv = S.value(0);
    function lagAt(list, gap, d) { S.lag(list, gap).forEach(function (x) { x.delay = (x.delay || 0) + d; }); return list; }
    function Cp() { var g = tA.s.v * D2R; return [Ap[0] + bb * Math.cos(g), Ap[1] + bb * Math.sin(g)]; }
    function Hp() { return [Cp()[0], Ap[1]]; }
    function hh() { return bb * Math.sin(tA.s.v * D2R); }
    function area() { return 0.5 * cc * hh(); }
    function sideLab(P, Q, Opp, txt, col, k) {
      return S.tex(function () {
        var p = P(), q = Q(), o = Opp(), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = mx - o[0], dy = my - o[1], d = Math.hypot(dx, dy) || 1;
        return [mx + dx / d * k, my + dy / d * k];
      }, txt, { color: col, size: 0.9 });
    }
    function gate(list, fn) { S.always(function () { var g = fn(); list.forEach(function (m) { m.s.opacity *= g; }); }); }

    /* ===== Phần 1: S = ½ b c sin A ===== */
    var A = S.point(Ap, { color: K.white, label: 'A', labelDir: [-0.4, -0.45] });
    var B = S.point(Bp, { color: K.white, label: 'B', labelDir: [0.4, -0.45] });
    var C = S.point(Cp, { color: K.white, label: 'C', labelDir: [0, 0.45] });
    var sc = S.segment(A, B, { color: K.yellow, width: 4 });
    var sb = S.segment(A, C, { color: K.green, width: 4 });
    var sa = S.segment(B, C, { color: K.blue, width: 4 });
    var fillT = S.polygon([A, B, C], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 1 });
    var angA = S.angle(B, A, C, { r: 0.8, color: K.pink, fill: K.pink, fillOpacity: 0.3 });
    var lc = S.tex([(Ap[0] + Bp[0]) / 2, Ap[1] - 0.85], 'c = ' + cc, { color: K.yellow, size: 0.9 });
    var lb = sideLab(function () { return Ap; }, Cp, function () { return Bp; }, 'b = ' + bb, K.green, 1.15);
    var la = sideLab(function () { return Bp; }, Cp, function () { return Ap; }, 'a', K.blue, 0.5);
    var H = S.point(Hp, { color: K.orange, r: 4, label: 'H', labelDir: [0, -0.5] });
    var hs = S.segment(C, H, { color: K.orange, width: 3, dash: 7 });
    var ext = S.segment(A, H, { color: K.grey, width: 2, dash: 6 });
    gate([ext], function () { return Hp()[0] < Ap[0] - 0.02 ? 1 : 0; });
    var rH = S.angle(Bp, H, C, { right: true, r: 0.3, color: K.orange, width: 2 });
    var px = 3.2;
    var u0 = S.tex([px, 4.1], function () { return 'A = ' + S.fmt(tA.s.v, 0) + '^\\circ'; }, { color: K.pink, anchor: 'left' });
    var u1 = S.tex([px, 2.9], function () { return 'h = b\\sin A = ' + S.fmt(hh(), 2); }, { color: K.orange, anchor: 'left' });
    var u2 = S.tex([px, 1.5], function () { return 'S = \\dfrac{1}{2}\\,c\\,h = ' + S.fmt(area(), 2); }, { color: K.yellow, anchor: 'left' });
    var u3 = S.tex([px, 0.1], 'S = \\dfrac{1}{2}\\,bc\\sin A', { anchor: 'left', size: 1.15 });
    var u4 = S.tex([px, -1.4], 'S_{hbh} = bc\\sin A = 2S', { anchor: 'left', color: K.purple });
    function rot(p, M, ph) { var dx = p[0] - M[0], dy = p[1] - M[1], c = Math.cos(ph), s = Math.sin(ph); return [M[0] + dx * c - dy * s, M[1] + dx * s + dy * c]; }
    var copy = S.polygon(function () {
      var cq = Cp(), M = [(Bp[0] + cq[0]) / 2, (Bp[1] + cq[1]) / 2], ph = Math.PI * rv.s.v;
      return [rot(Ap, M, ph), rot(Bp, M, ph), rot(cq, M, ph)];
    }, { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 3 });
    var part1 = [A, B, C, sc, sb, sa, fillT, angA, lc, lb, la, H, hs, ext, rH, u0, u1, u2, u3, u4, copy];

    /* ===== Phần 2: tam giác 13–14–15 ===== */
    var k = 0.5, Bq = [-6.5, -1.8], Cq = [Bq[0] + 14 * k, Bq[1]], Aq = [Bq[0] + 5 * k, Bq[1] + 12 * k];
    var Pa = S.point(Aq, { color: K.white, label: 'A', labelDir: [0, 0.45] });
    var Pb = S.point(Bq, { color: K.white, label: 'B', labelDir: [-0.4, -0.4] });
    var Pc = S.point(Cq, { color: K.white, label: 'C', labelDir: [0.4, -0.4] });
    var qa = S.segment(Pb, Pc, { color: K.blue, width: 4 });
    var qb = S.segment(Pc, Pa, { color: K.green, width: 4 });
    var qc = S.segment(Pa, Pb, { color: K.yellow, width: 4 });
    var qf = S.polygon([Pa, Pb, Pc], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 1 });
    var qla = S.tex([(Bq[0] + Cq[0]) / 2, Bq[1] - 0.6], 'a = 14', { color: K.blue, size: 0.9 });
    var qlb = S.tex([(Aq[0] + Cq[0]) / 2 + 0.9, (Aq[1] + Cq[1]) / 2 + 0.2], 'b = 15', { color: K.green, size: 0.9 });
    var qlc = S.tex([(Aq[0] + Bq[0]) / 2 - 0.9, (Aq[1] + Bq[1]) / 2 + 0.2], 'c = 13', { color: K.yellow, size: 0.9 });
    var Fq = [Aq[0], Bq[1]];
    var qh = S.segment(Pa, Fq, { color: K.orange, width: 3, dash: 7 });
    var qr = S.angle(Cq, Fq, Aq, { right: true, r: 0.3, color: K.orange, width: 2 });
    var qlh = S.tex([Aq[0] + 0.25, (Aq[1] + Fq[1]) / 2], 'h = 12', { color: K.orange, anchor: 'left', size: 0.9 });
    var qx = 1.7;
    var p1 = S.tex([qx, 4.1], 'S = \\dfrac{1}{2}\\cdot 14\\cdot 12 = 84', { color: K.orange, anchor: 'left', size: 0.9 });
    var pp = 21, S84 = Math.sqrt(pp * (pp - 13) * (pp - 14) * (pp - 15)), prod = pp * (pp - 13) * (pp - 14) * (pp - 15);
    var p2 = S.tex([qx, 2.7], 'p = \\dfrac{13 + 14 + 15}{2} = ' + pp, { anchor: 'left', size: 0.9 });
    var p3 = S.tex([qx, 1.5], 'S = \\sqrt{p(p-a)(p-b)(p-c)}', { anchor: 'left', size: 0.85 });
    var p4 = S.tex([qx, 0.4], '= \\sqrt{21\\cdot 7\\cdot 6\\cdot 8}', { anchor: 'left', size: 0.9 });
    var p5 = S.tex([qx, -0.7], '= \\sqrt{' + prod + '} = ' + S.fmt(S84, 0), { anchor: 'left', size: 0.9, color: K.yellow });
    var Rr = 13 * 14 * 15 / (4 * S84);
    var ax = Aq[0], ay = Aq[1], bx = Bq[0], by = Bq[1], cx = Cq[0], cy = Cq[1];
    var dd = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
    var Oq = [((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / dd,
              ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / dd];
    var circ = S.circle(Oq, Rr * k, { color: K.purple, width: 3 });
    var Op = S.point(Oq, { color: K.purple, r: 4, label: 'O', labelDir: [0.1, 0.4] });
    var rr1 = S.tex([qx, -2.0], 'S = \\dfrac{abc}{4R}\\ \\Rightarrow\\ R = \\dfrac{abc}{4S}', { anchor: 'left', size: 0.9, color: K.purple });
    var rr2 = S.tex([qx, -3.4], '= \\dfrac{' + (13 * 14 * 15) + '}{' + (4 * S84) + '} = ' + S.fmt(Rr, 3), { anchor: 'left', size: 0.9, color: K.purple });
    var part2 = [Pa, Pb, Pc, qa, qb, qc, qf, qla, qlb, qlc, qh, qr, qlh, p1, p2, p3, p4, p5, circ, Op, rr1, rr2];

    S.step('Tam giác $ABC$ có hai cạnh $c = 6$, $b = 4$ cùng xuất phát từ $A$ và góc $A$ xen giữa. Muốn có diện tích, ta thiếu mất đường cao.',
      [S.create([sc, sb], { dur: 1.2 }), S.create(sa, { delay: 0.8 }), S.lag([S.create(A), S.create(B), S.create(C)], 0.2, 0), S.fadeIn(fillT, { delay: 1 }),
       S.create(angA, { delay: 1.4 }), S.write([lc, lb, la], { delay: 1.6 }), S.write(u0, { delay: 2 })]);
    S.step('Hạ đường cao $CH$ xuống $AB$. Trong tam giác vuông $ACH$: $h = b\\sin A$. Diện tích $S = \\dfrac{1}{2}\\,c\\,h$.',
      [S.create(hs), S.create(H, { delay: 0.4 }), S.create(rH, { delay: 0.7 }), S.write(u1, { delay: 1 }), S.write(u2, { delay: 2 })]);
    S.step('Thay $h = b\\sin A$ vào: <b>$S = \\dfrac{1}{2}\\,bc\\sin A$</b>. Chỉ cần hai cạnh và góc xen giữa!',
      [S.write(u3), S.indicate(u3, { delay: 1.2 })], { wait: 1 });
    S.step('Giữ nguyên $b$, $c$ và xoay cạnh $AC$: $S$ lớn nhất khi $A = 90^\\circ$ (đường cao dài nhất). Hai góc bù nhau như $60^\\circ$ và $120^\\circ$ cho cùng diện tích vì $\\sin(180^\\circ - A) = \\sin A$.',
      [S.set(tA, { v: 90 }, { dur: 1.8 }), S.set(tA, { v: 30 }, { dur: 2.5, delay: 2 }), S.set(tA, { v: 150 }, { dur: 4, delay: 4.7 }), S.set(tA, { v: 120 }, { dur: 1.5, delay: 8.9 }), S.indicate(u2, { delay: 4.5, dur: 1 })], { wait: 0.5 });
    S.step('Cách nhớ: ghép hai tam giác bằng nhau (quay $180^\\circ$ quanh trung điểm $BC$) thành một <b>hình bình hành</b> có diện tích $bc\\sin A$ — gấp đôi $S$.',
      [S.fadeIn(copy, { dur: 0.4 }), S.set(rv, { v: 1 }, { dur: 2.5, delay: 0.5 }), S.write(u4, { delay: 3 })], { wait: 1 });
    S.step('Bây giờ biết cả ba cạnh $13$, $14$, $15$. Lấy cạnh $14$ làm đáy, đường cao ứng với nó bằng $12$, nên $S = \\dfrac{1}{2}\\cdot 14\\cdot 12 = 84$.',
      [S.fadeOut(part1), lagAt([S.create(qa), S.create(qb), S.create(qc)], 0.4, 0.8), lagAt([S.create(Pa), S.create(Pb), S.create(Pc)], 0.15, 1.2), S.fadeIn(qf, { delay: 1.8 }),
       lagAt([S.write(qla), S.write(qlb), S.write(qlc)], 0.3, 2), S.create(qh, { delay: 3.2 }), S.create(qr, { delay: 3.6 }), S.write(qlh, { delay: 3.8 }), S.write(p1, { delay: 4.2 })]);
    S.step('Không cần đường cao: dùng <b>công thức Heron</b>. Nửa chu vi $p = 21$ và $S = \\sqrt{p(p-a)(p-b)(p-c)} = \\sqrt{21\\cdot 7\\cdot 6\\cdot 8} = 84$ — khớp với cách trên.',
      [S.write(p2), S.write(p3, { delay: 1.4 }), S.write(p4, { delay: 2.6 }), S.write(p5, { delay: 3.8 }), S.indicate(p5, { delay: 5, dur: 1 })], { wait: 1 });
    S.step('Vẽ đường tròn ngoại tiếp tâm $O$: từ $S = \\dfrac{1}{2}ab\\sin C$ và $\\sin C = \\dfrac{c}{2R}$ suy ra $S = \\dfrac{abc}{4R}$, nên $R = \\dfrac{13\\cdot 14\\cdot 15}{4\\cdot 84} = 8{,}125$.',
      [S.create(circ, { dur: 2 }), S.create(Op, { delay: 1.6 }), S.write(rr1, { delay: 1.8 }), S.write(rr2, { delay: 3.2 }), S.indicate([p5, rr2], { delay: 4.5, dur: 1.2 })], { wait: 1.5 });
  }
});
