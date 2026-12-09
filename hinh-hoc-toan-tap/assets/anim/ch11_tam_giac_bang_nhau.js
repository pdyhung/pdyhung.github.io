/* Hoạt hình ch11 bài 2: c.c.c, c.g.c, g.c.g, g.g.c quyết định duy nhất một tam giác; c.c.g thì chưa */
GeoAnim.register('ch11_tam_giac_bang_nhau', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D2R = Math.PI / 180;
    /* --- 1. khung bốn thanh và khung ba thanh --- */
    var th = S.value(90);
    var P = [-6.5, -3.5], Q = [-2.5, -3.5];
    var R4 = S.point(function () { return [Q[0] + 3 * Math.cos(th.s.v * D2R), Q[1] + 3 * Math.sin(th.s.v * D2R)]; }, { color: K.orange });
    var S4 = S.point(function () { return [P[0] + 3 * Math.cos(th.s.v * D2R), P[1] + 3 * Math.sin(th.s.v * D2R)]; }, { color: K.orange });
    var pP = S.point(P, { color: K.orange }), pQ = S.point(Q, { color: K.orange });
    var frame = S.polygon([pP, pQ, R4, S4], { color: K.orange, fill: K.orange, fillOpacity: 0.12, width: 4 });
    var X = [2, -3.5], Y = [6, -3.5], Z = [4.2, 0];
    var tri0 = S.polygon([X, Y, Z], { color: K.green, fill: K.green, fillOpacity: 0.15, width: 4 });
    var tp = [S.point(X, { color: K.green }), S.point(Y, { color: K.green }), S.point(Z, { color: K.green })];
    var l1 = S.text([-4.5, 1.6], 'Khung 4 thanh: xô lệch', { color: K.orange, size: 0.95 });
    var l2 = S.text([4, 1.6], 'Khung 3 thanh: cứng', { color: K.green, size: 0.95 });
    var s1 = [frame, pP, pQ, R4, S4, tri0].concat(tp, [l1, l2]);
    /* --- 2. c.c.c --- */
    var B = [-2, -0.8], C = [2, -0.8], r1 = 3, r2 = 2.5, dd = 4;
    var xx = (dd * dd + r1 * r1 - r2 * r2) / (2 * dd), hh = Math.sqrt(r1 * r1 - xx * xx);
    var A = [B[0] + xx, B[1] + hh], A2 = [B[0] + xx, B[1] - hh];
    var aB = Math.atan2(hh, xx) / D2R, aC = Math.atan2(hh, dd - xx) / D2R;
    var bc = S.segment(B, C, { color: K.white, width: 4 });
    var pB = S.point(B, { color: K.white, label: 'B', labelDir: [-0.4, 0.1] }), pC = S.point(C, { color: K.white, label: 'C', labelDir: [0.4, 0.1] });
    var arcB = S.arc(B, r1, -aB - 30, aB + 30, { color: K.blue, width: 2.5, dash: 6 });
    var arcC = S.arc(C, r2, 180 - aC - 30, 180 + aC + 30, { color: K.green, width: 2.5, dash: 6 });
    var tB = S.tex([-5.2, 1.2], 'AB = 3', { color: K.blue }), tC = S.tex([5.2, 1.2], 'AC = 2{,}5', { color: K.green });
    var tBC = S.tex([5.2, -0.8], 'BC = 4', { color: K.white, size: 0.9 });
    var pA = S.point(A, { color: K.yellow, label: 'A', labelDir: [0, 0.45] }), pA2 = S.point(A2, { color: K.red, label: "A'", labelDir: [0, -0.5] });
    var triU = S.polygon([B, C, A], { color: K.yellow, fill: K.yellow, fillOpacity: 0.18, width: 3 });
    var triL = S.polygon([B, C, A2], { color: K.red, fill: K.red, fillOpacity: 0.12, width: 3, dash: 8 });
    var ccc = S.tex([5.5, 3.8], '\\text{c.c.c}', { color: K.yellow, size: 1.5 });
    var s2 = [bc, pB, pC, arcB, arcC, tB, tC, tBC, pA, pA2, triU, triL, ccc];
    /* --- 3. c.g.c --- */
    var tA = S.value(60);
    var A3 = [-5, -2.2], B3 = [-1, -2.2];
    var pA3 = S.point(A3, { color: K.white, label: 'A', labelDir: [-0.4, -0.4] }), pB3 = S.point(B3, { color: K.white, label: 'B', labelDir: [0.4, -0.4] });
    var C3 = S.point(function () { return [A3[0] + 3 * Math.cos(tA.s.v * D2R), A3[1] + 3 * Math.sin(tA.s.v * D2R)]; }, { color: K.yellow, label: 'C', labelDir: [0, 0.45] });
    var sAB = S.segment(pA3, pB3, { color: K.blue, width: 4 }), sAC = S.segment(pA3, C3, { color: K.green, width: 4 }), sBC = S.segment(pB3, C3, { color: K.yellow, width: 3 });
    var an3 = S.angle(B3, A3, C3, { r: 0.8, color: K.purple, fill: K.purple, fillOpacity: 0.3 });
    var tx3 = S.tex([4.3, 1.8], 'AB = 4,\\; AC = 3', { size: 1 });
    var ta3 = S.tex([4.3, 0.6], function () { return '\\widehat{A} = ' + S.fmt(tA.s.v, 0) + '^\\circ'; }, { color: K.purple });
    var tb3 = S.tex([4.3, -0.6], function () { var a = tA.s.v * D2R; return 'BC = ' + S.fmt(Math.sqrt(16 + 9 - 24 * Math.cos(a)), 2); }, { color: K.yellow });
    var cgc = S.tex([4.3, 3.8], '\\text{c.g.c}', { color: K.yellow, size: 1.5 });
    var s3 = [pA3, pB3, C3, sAB, sAC, sBC, an3, tx3, ta3, tb3, cgc];
    /* --- 4. g.c.g --- */
    var gB = S.value(25), gC = S.value(25), BCg = 5;
    var B4 = [-4, -3], C4 = [1, -3];
    var pB4 = S.point(B4, { color: K.white, label: 'B', labelDir: [-0.4, -0.4] }), pC4 = S.point(C4, { color: K.white, label: 'C', labelDir: [0.4, -0.4] });
    var A4 = S.point(function () {
      var b = gB.s.v * D2R, c = gC.s.v * D2R, d = BCg * Math.sin(c) / Math.sin(b + c);
      return [B4[0] + d * Math.cos(b), B4[1] + d * Math.sin(b)];
    }, { color: K.yellow, label: 'A', labelDir: [0, 0.45] });
    var sBC4 = S.segment(pB4, pC4, { color: K.white, width: 4 }), sBA4 = S.segment(pB4, A4, { color: K.blue, width: 3 }), sCA4 = S.segment(pC4, A4, { color: K.green, width: 3 });
    var aB4 = S.angle(C4, B4, A4, { r: 0.9, color: K.blue, fill: K.blue, fillOpacity: 0.3 }), aC4 = S.angle(A4, C4, B4, { r: 0.8, color: K.green, fill: K.green, fillOpacity: 0.3 });
    var tg1 = S.tex([5, 1.8], 'BC = 5', { size: 1 });
    var tg2 = S.tex([5, 0.6], function () { return '\\widehat{B} = ' + S.fmt(gB.s.v, 0) + '^\\circ'; }, { color: K.blue });
    var tg3 = S.tex([5, -0.6], function () { return '\\widehat{C} = ' + S.fmt(gC.s.v, 0) + '^\\circ'; }, { color: K.green });
    var gcg = S.tex([5, 3.8], '\\text{g.c.g}', { color: K.yellow, size: 1.5 });
    var tg4 = S.tex([5, -1.9], '\\widehat{A} = 180^\\circ - 50^\\circ - 65^\\circ = 65^\\circ', { size: 0.85, color: K.yellow });
    var ggc = S.tex([5, 2.9], '\\Rightarrow \\text{g.g.c}', { color: K.yellow, size: 1.1 });
    var s4 = [pB4, pC4, A4, sBC4, sBA4, sCA4, aB4, aC4, tg1, tg2, tg3, gcg, tg4, ggc];
    /* --- 5. c.c.g: hai tam giác --- */
    var a5 = 35, AB5 = 6, rr = 4;
    var A5 = [-6.5, -3], B5 = [A5[0] + AB5 * Math.cos(a5 * D2R), A5[1] + AB5 * Math.sin(a5 * D2R)];
    var h5 = B5[1] - A5[1], dx = Math.sqrt(rr * rr - h5 * h5);
    var C1 = [B5[0] - dx, A5[1]], C2 = [B5[0] + dx, A5[1]];
    var gr = S.segment(A5, [4.5, A5[1]], { color: K.grey, width: 2 });
    var pA5 = S.point(A5, { color: K.white, label: 'A', labelDir: [-0.4, -0.4] }), pB5 = S.point(B5, { color: K.white, label: 'B', labelDir: [0, 0.45] });
    var ab5 = S.segment(A5, B5, { color: K.white, width: 3 });
    var an5 = S.angle([A5[0] + 3, A5[1]], A5, B5, { r: 1, color: K.purple, fill: K.purple, fillOpacity: 0.3 });
    var tab = S.tex([-4.9, -0.9], 'AB = 6', { size: 0.9 }), tan = S.tex([-4.1, -2.4], '35^\\circ', { color: K.purple, size: 0.8 });
    var arc5 = S.arc(B5, rr, -135, -45, { color: K.pink, width: 2.5, dash: 6 });
    var p1 = S.point(C1, { color: K.orange, label: 'C_1', labelDir: [-0.2, -0.5] }), p2 = S.point(C2, { color: K.pink, label: 'C_2', labelDir: [0.1, -0.5] });
    var t5a = S.polygon([A5, B5, C1], { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 3 });
    var t5b = S.polygon([A5, B5, C2], { color: K.pink, fill: K.pink, fillOpacity: 0.12, width: 3 });
    var bc1 = S.tex([1.6, 2.2], 'BC = 4 \\text{ cho cả hai}', { size: 0.95, color: K.pink });
    var no = S.tex([4.2, 3.6], '\\text{c.c.g} \\;\\times', { color: K.red, size: 1.5 });
    var s5 = [gr, pA5, pB5, ab5, an5, tab, tan, arc5, p1, p2, t5a, t5b, bc1, no];
    /* --- 6. tổng kết --- */
    var f1 = S.tex([0, 2.6], '\\text{c.c.c} \\quad \\text{c.g.c} \\quad \\text{g.c.g} \\quad \\text{g.g.c}', { size: 1.5, color: K.yellow });
    var f2 = S.text([0, 1.2], 'Ba yếu tố tương ứng bằng nhau: đủ để tam giác bằng nhau', { size: 1 });
    var f3 = S.tex([0, -0.4], '\\text{c.c.g} \\;\\times\\; \\text{(góc không xen giữa)}', { size: 1.3, color: K.red });
    var f4 = S.text([0, -1.6], 'Chỉ nhớ: góc phải xen giữa hai cạnh', { color: K.muted, size: 0.9 });

    S.step('Khung gỗ bốn thanh xê dịch được thành hình bình hành, còn khung ba thanh thì <b>không bao giờ xô lệch</b>.',
      [S.create(frame), S.create(tri0, { delay: 0.3 }), S.fadeIn(tp.concat([pP, pQ, R4, S4]), { delay: 0.8 }), S.write(l1, { delay: 1 }), S.write(l2, { delay: 1.2 }),
       S.set(th, { v: 55 }, { dur: 2, delay: 2.2 }), S.set(th, { v: 90 }, { dur: 1.5, delay: 4.3 })]);
    S.step('Ba cạnh đã “khóa” hình dạng. Với $AB = 3$, $AC = 2{,}5$, $BC = 4$: hai đường tròn chỉ cắt nhau tại <b>hai điểm</b>.',
      [S.fadeOut(s1, { dur: 0.5 }), S.create(bc, { delay: 0.6 }), S.create([pB, pC], { delay: 0.7 }), S.write(tBC, { delay: 1 }),
       S.create(arcB, { delay: 1.4, dur: 1.2 }), S.create(arcC, { delay: 1.6, dur: 1.2 }), S.write([tB, tC], { delay: 2.4 }), S.create([pA, pA2], { delay: 3 })]);
    S.step('Hai điểm đối xứng nhau qua $BC$, nên hai tam giác đối xứng nhau, tức là bằng nhau: <b>c.c.c</b>.',
      [S.create(triU), S.create(triL, { delay: 0.8 }), S.write(ccc, { delay: 1.2 })]);
    S.step('Cho hai cạnh $AB = 4$, $AC = 3$ và kéo góc $A$ xen giữa: cạnh $BC$ thay đổi theo. Cố định $\\widehat{A} = 60^\\circ$ thì $BC$ hoàn toàn xác định: <b>c.g.c</b>.',
      [S.fadeOut(s2, { dur: 0.5 }), S.create([pA3, pB3, C3, sAB, sAC, sBC], { delay: 0.6 }), S.create(an3, { delay: 1 }), S.write([tx3, ta3, tb3], { delay: 1.2 }),
       S.set(tA, { v: 100 }, { dur: 2, delay: 2.2 }), S.set(tA, { v: 30 }, { dur: 2.2, delay: 4.3 }), S.set(tA, { v: 60 }, { dur: 1.5, delay: 6.6 }), S.write(cgc, { delay: 8 })]);
    S.step('Cho cạnh $BC = 5$ và hai góc kề $\\widehat{B} = 50^\\circ$, $\\widehat{C} = 65^\\circ$: hai tia chỉ gặp nhau tại một điểm $A$: <b>g.c.g</b>.',
      [S.fadeOut(s3, { dur: 0.5 }), S.create([pB4, pC4, sBC4], { delay: 0.6 }), S.create([A4, sBA4, sCA4], { delay: 0.8 }), S.create([aB4, aC4], { delay: 1 }), S.write([tg1, tg2, tg3], { delay: 1.2 }),
       S.set(gB, { v: 50 }, { dur: 2.5, delay: 1.5 }), S.set(gC, { v: 65 }, { dur: 2.5, delay: 1.5 }), S.write(gcg, { delay: 4.2 })]);
    S.step('Hai góc bằng nhau thì góc thứ ba cũng bằng nhau (tổng $180^\\circ$), nên trường hợp <b>g.g.c</b> quy về g.c.g.',
      [S.write(tg4), S.write(ggc, { delay: 1 }), S.indicate(aB4, { delay: 1.5 }), S.indicate(aC4, { delay: 1.8 })]);
    S.step('Nhưng hai cạnh và góc <b>không xen giữa</b>: $AB = 6$, $BC = 4$, $\\widehat{A} = 35^\\circ$ cho tới <b>hai</b> tam giác khác nhau!',
      [S.fadeOut(s4, { dur: 0.5 }), S.create([gr, ab5, pA5, pB5], { delay: 0.6 }), S.create(an5, { delay: 1 }), S.write([tab, tan], { delay: 1.2 }),
       S.create(arc5, { delay: 2, dur: 1.2 }), S.create([p1, p2], { delay: 3.2 }), S.create(t5a, { delay: 3.5 }), S.create(t5b, { delay: 4.2 }), S.write(bc1, { delay: 4.6 }), S.write(no, { delay: 5 })]);
    S.step('Ghi nhớ: muốn bằng nhau cần ba yếu tố <b>đúng chỗ</b>: c.c.c, c.g.c (góc xen giữa), g.c.g (cạnh kề), g.g.c.',
      [S.fadeOut(s5, { dur: 0.5 }), S.write(f1, { delay: 0.6 }), S.write(f2, { delay: 1.3 }), S.write(f3, { delay: 2 }), S.write(f4, { delay: 2.6 }), S.indicate(f1, { delay: 3 })], { wait: 1 });
  }
});
