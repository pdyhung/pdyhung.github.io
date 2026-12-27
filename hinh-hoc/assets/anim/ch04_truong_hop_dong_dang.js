/* Hoạt hình ch04: ba trường hợp đồng dạng c.c.c, c.g.c, g.g */
GeoAnim.register('ch04_truong_hop_dong_dang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var k = 1.6;
    var A = [-7, -3.4], B = [-3, -3.4], C = [-5.4, -0.4];
    var A2 = [0.3, -3.4];
    function sc(P) { return [A2[0] + k * (P[0] - A[0]), A2[1] + k * (P[1] - A[1])]; }
    var B2 = sc(B), C2 = sc(C);
    function dist(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
    function mid(P, Q, dx, dy) { return [(P[0] + Q[0]) / 2 + dx, (P[1] + Q[1]) / 2 + dy]; }
    var t1 = S.polygon([A, B, C], { color: K.blue, fill: K.blue, fillOpacity: 0.15, width: 3 });
    var t2 = S.polygon([A2, B2, C2], { color: K.yellow, fill: K.yellow, fillOpacity: 0.12, width: 3 });
    var lab = [
      S.point(A, { color: K.blue, label: 'A', labelDir: [-0.4, -0.3] }), S.point(B, { color: K.blue, label: 'B', labelDir: [0.3, -0.3] }),
      S.point(C, { color: K.blue, label: 'C', labelDir: [-0.4, 0.2] }),
      S.point(A2, { color: K.yellow, label: "A'", labelDir: [-0.45, -0.3] }), S.point(B2, { color: K.yellow, label: "B'", labelDir: [0.4, -0.3] }),
      S.point(C2, { color: K.yellow, label: "C'", labelDir: [-0.4, 0.3] })];
    function f(x) { return S.fmt(x, 2); }
    /* độ dài các cạnh (đơn vị: 1 ô = 1) */
    var ab = dist(A, B), ac = dist(A, C), bc = dist(B, C);
    var ab2 = dist(A2, B2), ac2 = dist(A2, C2), bc2 = dist(B2, C2);
    var L1 = [
      S.tex(mid(A, B, 0, -0.55), 'c = ' + f(ab), { color: K.green, size: 0.85 }),
      S.tex(mid(A, C, -0.9, 0), 'b = ' + f(ac), { color: K.red, size: 0.85 }),
      S.tex(mid(B, C, 0.9, 0.1), 'a = ' + f(bc), { color: K.orange, size: 0.85 })];
    var L2 = [
      S.tex(mid(A2, B2, 0, -0.55), "c' = " + f(ab2), { color: K.green, size: 0.85 }),
      S.tex(mid(A2, C2, -0.95, 0), "b' = " + f(ac2), { color: K.red, size: 0.85 }),
      S.tex(mid(B2, C2, 1, 0.1), "a' = " + f(bc2), { color: K.orange, size: 0.85 })];
    var angA = S.angle(B, A, C, { r: 0.6, color: K.pink, fill: K.pink, fillOpacity: 0.35 });
    var angA2 = S.angle(B2, A2, C2, { r: 0.9, color: K.pink, fill: K.pink, fillOpacity: 0.35 });
    var angB = S.angle(C, B, A, { r: 0.6, color: K.teal, fill: K.teal, fillOpacity: 0.35 });
    var angB2 = S.angle(C2, B2, A2, { r: 0.9, color: K.teal, fill: K.teal, fillOpacity: 0.35 });
    var angC = S.angle(A, C, B, { r: 0.5, color: K.purple, fill: K.purple, fillOpacity: 0.35 });
    var angC2 = S.angle(A2, C2, B2, { r: 0.8, color: K.purple, fill: K.purple, fillOpacity: 0.35 });
    var T = [0, 4.1];
    var tCCC = S.tex(T, "\\dfrac{A'B'}{AB} = \\dfrac{B'C'}{BC} = \\dfrac{C'A'}{CA} = " + f(ab2 / ab), { color: K.yellow, size: 1.05 });
    var tCGC = S.tex(T, "\\dfrac{A'B'}{AB} = \\dfrac{A'C'}{AC} = " + f(ab2 / ab) + ',\\quad \\hat A\' = \\hat A = ' + f(angA.measure()) + '^\\circ', { color: K.yellow, size: 1.0 });
    var tGG = S.tex(T, "\\hat A' = \\hat A = " + f(angA.measure()) + "^\\circ,\\quad \\hat B' = \\hat B = " + f(angB.measure()) + '^\\circ', { color: K.yellow, size: 1.0 });
    var tGG3 = S.tex([0, 3.0], "\\Rightarrow\\ \\hat C' = \\hat C = " + f(angC.measure()) + '^\\circ', { color: K.purple, size: 1.0 });
    var tRes = S.tex([0, 3.0], "\\Rightarrow\\ \\triangle A'B'C' \\backsim \\triangle ABC", { color: K.white, size: 1.1 });
    var tRes2 = S.tex([0, 3.0], "\\Rightarrow\\ \\triangle A'B'C' \\backsim \\triangle ABC", { color: K.white, size: 1.1 });
    var tRes3 = S.tex([0, 2.0], "\\Rightarrow\\ \\triangle A'B'C' \\backsim \\triangle ABC", { color: K.white, size: 1.1 });
    var tName1 = S.tex([-4.2, -4.6], '\\triangle ABC', { color: K.blue });
    var tName2 = S.tex([3.7, -4.6], "\\triangle A'B'C'", { color: K.yellow });
    var tSum = S.tex([0, 3.6], '\\text{c.c.c}\\ \\cdot\\ \\text{c.g.c}\\ \\cdot\\ \\text{g.g}', { color: K.yellow, size: 1.3 });

    S.step('Hai tam giác $ABC$ và $A\'B\'C\'$ trông cùng “dáng”. Theo định nghĩa phải kiểm tra 3 góc và 3 tỉ số cạnh. Liệu có cách ngắn hơn?',
      [S.create(t1, { dur: 1.3 }), S.create(t2, { dur: 1.3, delay: 0.5 }), S.lag(S.create(lab), 0.15, 1), S.write(tName1, { delay: 1.5 }), S.write(tName2, { delay: 1.7 })]);
    S.step('<b>Trường hợp c.c.c</b>: đo ba cạnh của mỗi tam giác.',
      [S.write(L1, { dur: 1.2 }), S.write(L2, { dur: 1.2, delay: 0.6 })]);
    S.step('Ba tỉ số cạnh bằng nhau (cùng $' + f(k) + '$) thì hai tam giác đồng dạng, không cần xét góc.',
      [S.write(tCCC), S.write(tRes, { delay: 1 }), S.indicate(tRes, { delay: 1.8 })]);
    S.step('Khi đã đồng dạng, ba cặp góc cũng tự bằng nhau (cùng màu là bằng nhau).',
      [S.fadeOut(L1.concat(L2, [tCCC, tRes]), { dur: 0.6 }), S.create([angA, angA2], { delay: 0.5 }), S.create([angB, angB2], { delay: 0.9 }), S.create([angC, angC2], { delay: 1.3 })]);
    S.step('<b>Trường hợp c.g.c</b>: chỉ cần hai tỉ số cạnh bằng nhau và <b>góc xen giữa</b> hai cạnh ấy bằng nhau.',
      [S.fadeOut([angB, angB2, angC, angC2], { dur: 0.6 }), S.indicate([t1, t2], { delay: 0.8 }), S.write(tCGC, { delay: 0.8 }), S.write(tRes2, { delay: 2 })]);
    S.step('<b>Trường hợp g.g</b>: chỉ cần hai góc của tam giác này bằng hai góc của tam giác kia. Góc thứ ba tự động bằng, vì tổng ba góc là $180^\\circ$.',
      [S.fadeOut([tCGC, tRes2], { dur: 0.6 }), S.create([angB, angB2], { delay: 0.5 }), S.write(tGG, { delay: 0.7 }), S.create([angC, angC2], { delay: 1.8 }), S.write(tGG3, { delay: 2 }), S.write(tRes3, { delay: 3 })]);
    S.step('<b>Tổng kết:</b> chỉ cần kiểm tra ba cạnh (c.c.c), hoặc hai cạnh và góc xen giữa (c.g.c), hoặc hai góc (g.g).',
      [S.fadeOut([tGG, tGG3, tRes3], { dur: 0.6 }), S.write(tSum, { delay: 0.5 }), S.indicate(tSum, { delay: 1.8 })], { wait: 1.2 });
  }
});
