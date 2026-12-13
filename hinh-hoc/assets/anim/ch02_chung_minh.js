/* Hoạt hình ch02 b6: chứng minh tam giác cân có hai góc đáy bằng nhau bằng phép đối xứng trục */
GeoAnim.register('ch02_chung_minh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A = [0, 2.4], B = [-3, -1.6], C = [3, -1.6], M = [0, -1.6];
    function d(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    var w = S.value(0);
    function fl(p) { return [p[0] * Math.cos(Math.PI * w.s.v), p[1]]; }
    var tri = S.polygon([A, B, C], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var pA = S.point(A, { color: K.white, label: 'A', labelDir: [0.2, 0.4] }), pB = S.point(B, { color: K.blue, label: 'B', labelDir: [-0.5, -0.3] }), pC = S.point(C, { color: K.green, label: 'C', labelDir: [0.3, -0.3] }), pM = S.point(M, { color: K.yellow, label: 'M', labelDir: [0.1, -0.7] });
    var tAB = S.tex([-2.7, 0.5], function () { return 'AB = ' + S.fmt(d(A, B), 0); }, { color: K.blue, size: 0.95 });
    var tAC = S.tex([2.7, 0.5], function () { return 'AC = ' + S.fmt(d(A, C), 0); }, { color: K.green, size: 0.95 });
    var ticksB = S.ticks(A, B, 1, { color: K.blue }), ticksC = S.ticks(A, C, 1, { color: K.green });
    var axis = S.segment([0, 3.3], [0, -2.1], { color: K.yellow, dash: 8, width: 2 });
    var dl = S.tex([0.5, 3.3], 'd', { color: K.yellow, size: 1.1 });
    var a1 = S.angle(B, A, M, { r: 1.1, color: K.blue, fill: K.blue, fillOpacity: 0.25 }), a2 = S.angle(M, A, C, { r: 1.1, color: K.green, fill: K.green, fillOpacity: 0.25 });
    var Bm = S.point(function () { return fl(B); }, { color: K.pink, r: 6 });
    var trace = S.arc([0, B[1]], 3, 180, 180, { color: K.pink, width: 0 });
    var half = S.polygon(function () { return [A, fl(B), M]; }, { color: K.pink, fill: K.pink, fillOpacity: 0.3, width: 3 });
    var bmL = S.tex([0, -3.6], "D_d(A) = A,\\quad D_d(B) = C,\\quad D_d(M) = M", { color: K.pink, size: 1.05 });
    var aB = S.angle(A, B, C, { r: 0.9, color: K.blue, fill: K.blue, fillOpacity: 0.3 }), aC = S.angle(B, C, A, { r: 0.9, color: K.green, fill: K.green, fillOpacity: 0.3 });
    var eqT = S.tex([0, -4.3], function () { return '\\widehat{B} = ' + S.fmt(aB.measure(), 1) + '^\\circ,\\quad \\widehat{C} = ' + S.fmt(aC.measure(), 1) + '^\\circ'; }, { color: K.yellow, size: 1.1 });
    var cosB = Math.acos((d(B, M)) / d(A, B)) * 180 / Math.PI;
    var num = S.tex([4.6, 1.6], 'MB = MC = ' + S.fmt(d(B, M), 0) + ',\\ \\widehat{AMB} = 90^\\circ', { color: K.yellow, size: 0.95 });
    var num2 = S.tex([4.6, 0.4], '\\cos\\widehat{B} = \\tfrac{3}{5} \\Rightarrow \\widehat{B} \\approx ' + S.fmt(cosB, 1) + '^\\circ', { color: K.yellow, size: 0.95 });
    var steps4 = [S.tex([0, 3.2], '1.\\ \\text{Chọn phép: } D_d,\\ d \\text{ là phân giác}', { color: K.yellow, size: 1.1 }),
      S.tex([0, 1.9], '2.\\ \\text{Tìm ảnh: } B \\mapsto C', { color: K.pink, size: 1.1 }),
      S.tex([0, 0.6], '3.\\ \\text{Ảnh của hình này là hình kia}', { color: K.blue, size: 1.1 }),
      S.tex([0, -0.7], '4.\\ \\text{Phép dời hình giữ góc} \\Rightarrow \\widehat{B} = \\widehat{C}', { color: K.green, size: 1.1 })];

    S.step('Cho tam giác $ABC$ có $AB = AC$. Ta muốn chứng minh $\\widehat{B} = \\widehat{C}$ <b>mà không dùng tam giác bằng nhau</b>.',
      [S.create(tri, { dur: 1.2 }), S.lag([S.fadeIn(pA), S.fadeIn(pB), S.fadeIn(pC)], 0.2, 1), S.write([tAB, tAC], { delay: 1.8 }), S.create([ticksB, ticksC], { delay: 2 })]);
    S.step('<b>Bước 1 — chọn phép.</b> Hình có trục: ta lấy $d$ là phân giác của $\\widehat{BAC}$ (cắt $BC$ tại $M$) và xét phép đối xứng trục $D_d$.',
      [S.create(axis, { dur: 1 }), S.write(dl, { delay: 0.6 }), S.fadeIn(pM, { delay: 0.8 }), S.create([a1, a2], { delay: 1.2 })], { wait: 1 });
    S.step('<b>Bước 2 — tìm ảnh.</b> $D_d$ biến tia $AB$ thành tia $AC$; mà $AB = AC$ nên điểm $B$ biến thành đúng $C$. Hãy xem $B$ chạy sang $C$.',
      [S.fadeOut([tAB, tAC, ticksB, ticksC], { dur: 0.4 }), S.fadeIn([Bm, half], { delay: 0.4 }), S.set(w, { v: 1, dur: 3, delay: 0.8 }), S.write(bmL, { delay: 3.8 })], { wait: 1 });
    S.step('<b>Bước 3.</b> Vậy $D_d$ biến góc $\\widehat{ABC}$ thành góc $\\widehat{ACB}$ (vì $A \\mapsto A$, $B \\mapsto C$, $C \\mapsto B$).',
      [S.fadeOut([a1, a2, half, Bm, bmL], { dur: 0.4 }), S.create([aB, aC], { delay: 0.5 })], { wait: 1 });
    S.step('<b>Bước 4.</b> Phép dời hình bảo toàn góc, nên $\\widehat{B} = \\widehat{C}$. Số đo tính trực tiếp cho thấy hai góc bằng nhau.',
      [S.write(eqT), S.indicate([aB, aC], { delay: 0.6 })], { wait: 1 });
    S.step('Kiểm tra bằng số: $AB = AC = 5$, $BC = 6$ thì $M$ là trung điểm, $MB = MC = 3$, $AM \\perp BC$ và $\\cos\\widehat{B} = \\tfrac{3}{5}$.',
      [S.write([num, num2], { delay: 0.2 }), S.indicate(pM, { delay: 0.6 })], { wait: 1 });
    S.step('<b>Tổng kết — bốn bước:</b> chọn phép, tìm ảnh, suy ra hình này thành hình kia, dùng tính bảo toàn.',
      [S.fadeOut([tri, pA, pB, pC, pM, axis, dl, aB, aC, eqT, num, num2], { dur: 0.6 }), S.lag(steps4.map(function (s) { return S.write(s); }), 0.6, 0.6)], { wait: 1.5 });
  }
});
