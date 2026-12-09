/* Hoạt hình ch13 bài 3: tìm cạnh bằng sin/cos, tìm góc bằng hàm ngược (thang dựa tường) */
GeoAnim.register('ch13_giai_tam_giac', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180;
    /* ---- Phần 1: huyền 12, góc 35° -> tìm cạnh đối và cạnh kề ---- */
    var s = 0.55, P0 = [-7, -3.5], al = 35, c1 = 12;
    var a1 = c1 * Math.sin(al * D), b1 = c1 * Math.cos(al * D);
    var B1 = [P0[0], P0[1]], A1 = [P0[0] + b1 * s, P0[1]], C1 = [P0[0] + b1 * s, P0[1] + a1 * s];
    var pB = S.point(B1, { color: K.white, label: 'B', labelDir: [-0.4, -0.35] });
    var pA = S.point(A1, { color: K.white, label: 'A', labelDir: [0.4, -0.35] });
    var pC = S.point(C1, { color: K.white, label: 'C', labelDir: [0.1, 0.45] });
    var tri = S.polygon([pB, pA, pC], { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2.5 });
    var sK = S.segment(pB, pA, { color: K.green, width: 5 });
    var sD = S.segment(pA, pC, { color: K.blue, width: 5 });
    var sH = S.segment(pB, pC, { color: K.yellow, width: 5 });
    var r1 = S.angle(pC, pA, pB, { right: true, r: 0.45, color: K.white, width: 2 });
    var an1 = S.angle(pA, pB, pC, { r: 1.2, color: K.orange, fill: K.orange, fillOpacity: 0.25, label: '35^\\circ' });
    var lH = S.tex([B1[0] + b1 * s / 2 - 0.7, B1[1] + a1 * s / 2 + 0.4], '12', { color: K.yellow, size: 0.95 });
    var lD = S.tex([A1[0] + 1.3, B1[1] + a1 * s / 2], 'x = ?', { color: K.blue, size: 0.95 });
    var lK = S.tex([B1[0] + b1 * s / 2, B1[1] - 0.6], 'y = ?', { color: K.green, size: 0.95 });
    var px = 0.8;
    var f1 = S.tex([px, 3.4], '\\sin 35^\\circ = \\dfrac{x}{12}', { color: K.blue, size: 1.0, anchor: 'left' });
    var f2 = S.tex([px, 1.8], 'x = 12\\sin 35^\\circ \\approx ' + S.fmt(a1, 2), { color: K.blue, size: 1.0, anchor: 'left' });
    var f3 = S.tex([px, 0.1], '\\cos 35^\\circ = \\dfrac{y}{12} \\Rightarrow y \\approx ' + S.fmt(b1, 2), { color: K.green, size: 1.0, anchor: 'left' });
    var f4 = S.tex([px, -1.6], 'x^2 + y^2 = ' + S.fmt(a1 * a1 + b1 * b1, 1) + ' = 12^2 \\ \\checkmark', { color: K.white, size: 0.95, anchor: 'left' });
    var f5 = S.text([px, -3.0], 'Kiểm tra bằng Pythagore', { color: K.muted, size: 0.8, anchor: 'left' });
    /* ---- Phần 2: thang dài 5 m, chân thang cách tường 1,4 m -> tìm góc ---- */
    var W = [0.5, -3.5], LL = 6, k = LL / 5;
    var tA = S.value(90);
    var F = S.point(function () { return [W[0] - LL * Math.cos(tA.s.v * D), W[1]]; }, { color: K.white, label: 'F', labelDir: [-0.2, -0.45] });
    var T = S.point(function () { return [W[0], W[1] + LL * Math.sin(tA.s.v * D)]; }, { color: K.white, label: 'T', labelDir: [0.4, 0.3] });
    var Wp = S.point(W, { color: K.white, label: 'W', labelDir: [0.4, -0.4] });
    var ground = S.segment([-7.5, W[1]], [3, W[1]], { color: K.grey, width: 2 });
    var wall = S.polygon([[W[0], W[1]], [W[0] + 0.5, W[1]], [W[0] + 0.5, 4.4], [W[0], 4.4]], { color: K.grey, fill: K.grey, fillOpacity: 0.25, width: 2 });
    var ladder = S.segment(F, T, { color: K.yellow, width: 6 });
    var foot = S.segment(F, Wp, { color: K.green, width: 5 });
    var r2 = S.angle(T, Wp, F, { right: true, r: 0.4, color: K.white, width: 2 });
    var an2 = S.angle(Wp, F, T, { r: 1.1, color: K.orange, fill: K.orange, fillOpacity: 0.25, label: '\\alpha' });
    var lL = S.tex(function () { var a = tA.s.v * D; return [W[0] - LL * Math.cos(a) / 2 - 0.7, W[1] + LL * Math.sin(a) / 2 + 0.2]; }, '5\\text{ m}', { color: K.yellow, size: 0.9 });
    var lF = S.tex(function () { var a = tA.s.v * D; return [W[0] - LL * Math.cos(a) / 2, W[1] - 0.6]; }, function () { return S.fmt(5 * Math.cos(tA.s.v * D), 1) + '\\text{ m}'; }, { color: K.green, size: 0.9 });
    var g1 = S.tex([-7.5, 3.6], '\\cos\\alpha = \\dfrac{\\text{kề}}{\\text{huyền}} = \\dfrac{1{,}4}{5} = 0{,}28', { color: K.white, size: 1.0, anchor: 'left' });
    var al2 = Math.acos(1.4 / 5) / D;
    var g2 = S.tex([-7.5, 2.2], '\\alpha = \\cos^{-1}(0{,}28) \\approx ' + S.fmt(al2, 1) + '^\\circ', { color: K.orange, size: 1.0, anchor: 'left' });
    var g3 = S.tex([-7.5, 0.8], function () { return '\\text{góc đang vẽ: } ' + S.fmt(tA.s.v, 1) + '^\\circ'; }, { color: K.muted, size: 0.8, anchor: 'left' });

    S.step('<b>Bài toán 1</b> — biết cạnh huyền $12$ và góc $35^\\circ$. Hãy tìm cạnh đối $x$ và cạnh kề $y$ của góc đó.',
      [S.create(tri, { dur: 1.2 }), S.lag([S.create(pB), S.create(pA), S.create(pC)], 0.2), S.create(r1, { delay: 1 }), S.create(sH, { delay: 0.8 }), S.create(sD, { delay: 1.2 }), S.create(sK, { delay: 1.6 }), S.create(an1, { delay: 1.8 }), S.lag([S.write(lH), S.write(lD), S.write(lK)], 0.3, { delay: 1 })]);
    S.step('Đề cho <b>huyền</b>, cần <b>đối</b>: tỉ số chứa cả hai là $\\sin$. Ta viết $\\sin 35^\\circ = \\dfrac{x}{12}$.',
      [S.indicate(sD), S.indicate(sH, { delay: 0.5 }), S.write(f1, { delay: 0.8 })]);
    S.step('Nhân hai vế với $12$: $x = 12\\sin 35^\\circ \\approx ' + S.fmt(a1, 2) + '$.',
      [S.write(f2), S.retex(lD, 'x \\approx ' + S.fmt(a1, 2), { delay: 1 })]);
    S.step('Cạnh kề $y$ dùng $\\cos$ (kề / huyền): $y = 12\\cos 35^\\circ \\approx ' + S.fmt(b1, 2) + '$.',
      [S.indicate(sK), S.write(f3, { delay: 0.5 }), S.retex(lK, 'y \\approx ' + S.fmt(b1, 2), { delay: 1.2 })]);
    S.step('Kiểm tra: $x^2 + y^2 = 12^2$, đúng như định lý Pythagore.',
      [S.write(f4), S.write(f5, { delay: 0.8 })], { wait: 1 });
    S.step('<b>Bài toán 2</b> (ngược lại) — thang dài $5$ m dựa tường. Ta kéo chân thang ra xa tường dần.',
      [S.fadeOut([tri, pB, pA, pC, sK, sD, sH, r1, an1, lH, lD, lK, f1, f2, f3, f4, f5], { dur: 0.8 }),
       S.create(ground, { delay: 0.8 }), S.create(wall, { delay: 0.8 }), S.create(Wp, { delay: 1 }), S.create(F, { delay: 1 }), S.create(T, { delay: 1 }), S.create(ladder, { delay: 1.2 }), S.write(lL, { delay: 1.6 }), S.write(lF, { delay: 1.6 })], { wait: 0.3 });
    S.step('Kéo chân thang cách tường $1{,}4$ m: thang nghiêng đi, tạo với mặt đất góc $\\alpha$. Góc này là bao nhiêu?',
      [S.create(foot, { dur: 0.6 }), S.set(tA, { v: Math.acos(1.4 / 5) / D }, { dur: 3 }), S.create(r2, { delay: 2.5 }), S.create(an2, { delay: 2.8 })], { wait: 0.5 });
    S.step('Biết kề $=1{,}4$ và huyền $=5$ nên dùng $\\cos$: $\\cos\\alpha = \\dfrac{1{,}4}{5} = 0{,}28$.',
      [S.write(g1)]);
    S.step('Dùng <b>hàm ngược</b> (SHIFT + cos): $\\alpha = \\cos^{-1}(0{,}28) \\approx ' + S.fmt(al2, 1) + '^\\circ$. Góc đang vẽ khớp với kết quả.',
      [S.write(g2), S.write(g3, { delay: 0.8 }), S.indicate(an2, { delay: 0.8 })]);
    S.step('<b>Tóm lại:</b> biết góc và một cạnh thì dùng $\\sin$, $\\cos$, $\\tan$ để tìm cạnh; biết hai cạnh thì dùng hàm ngược $\\sin^{-1}$, $\\cos^{-1}$, $\\tan^{-1}$ để tìm góc.',
      [S.indicate(g1), S.indicate(g2, { delay: 0.5 })], { wait: 1.5 });
  }
});
