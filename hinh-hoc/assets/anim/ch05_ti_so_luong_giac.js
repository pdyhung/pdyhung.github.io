/* Hoạt hình ch05: tỉ số lượng giác - từ tam giác vuông tới đường tròn đơn vị */
GeoAnim.register('ch05_ti_so_luong_giac', {
  bbox: [-8.5, 5, 9.5, -5],
  build: function (S, K) {
    var R = 2.8, O = [-5, -3.6];
    var th = S.value(Math.atan2(3, 4) * 180 / Math.PI), rr = S.value(4.5);
    function rad() { return th.s.v * Math.PI / 180; }
    function P() { return [O[0] + rr.s.v * Math.cos(rad()), O[1] + rr.s.v * Math.sin(rad())]; }
    function H() { return [P()[0], O[1]]; }
    function T() { return [O[0] + R, O[1] + R * Math.tan(rad())]; }
    function mid(p, q, dx, dy) { return function () { var a = p(), b = q(); return [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy]; }; }
    function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    var pO = S.point(O, { color: K.white, label: 'O', labelDir: [-0.4, -0.4] });
    var pH = S.point(H, { color: K.green, label: 'H', labelDir: [0.1, -0.5] });
    var pP = S.point(P, { color: K.yellow, label: 'P', labelDir: [-0.4, 0.4] });
    var hyp = S.segment(pO, pP, { color: K.yellow, width: 4 });
    var opp = S.segment(pH, pP, { color: K.blue, width: 4 });
    var adj = S.segment(pO, pH, { color: K.green, width: 4 });
    var rt = S.angle(pO, pH, pP, { right: true, r: 0.35, color: K.white, width: 2 });
    var alpha = S.angle(pH, pO, pP, { r: 0.8, color: K.purple, label: '\\alpha', fill: K.purple, fillOpacity: 0.3 });
    var wOpp = S.text(mid(H, P, 0.8, 0), 'đối', { color: K.blue });
    var wAdj = S.text(mid(function () { return O; }, H, 0, -0.5), 'kề', { color: K.green });
    var wHyp = S.text(mid(function () { return O; }, P, -0.75, 0.55), 'huyền', { color: K.yellow });
    var tOpp = S.tex(mid(H, P, 1.1, 0), '\\sin\\alpha', { color: K.blue });
    var tAdj = S.tex(mid(function () { return O; }, H, 0, -0.6), '\\cos\\alpha', { color: K.green });
    var tHyp = S.tex(mid(function () { return O; }, P, -0.5, 0.45), '1', { color: K.yellow });
    var arc = S.arc(O, R, 0, 90, { color: K.grey, width: 2.5 });
    var tline = S.segment([O[0] + R, O[1]], [O[0] + R, O[1] + 5.2], { color: K.grey, dash: 8, width: 2 });
    var ext = S.segment(pO, T, { color: K.yellow, dash: 8, width: 2 });
    var tanS = S.segment([O[0] + R, O[1]], T, { color: K.orange, width: 5 });
    var tTan = S.tex(function () { return [O[0] + R + 0.9, (O[1] + T()[1]) / 2]; }, '\\tan\\alpha', { color: K.orange });
    var px = 5.6;
    function f(x) { return S.fmt(x, 3); }
    var r1 = S.tex([px, 3.6], function () { return '\\sin\\alpha=\\dfrac{HP}{OP}=' + f(dist(H(), P()) / dist(O, P())); }, { color: K.blue, size: 0.95 });
    var r2 = S.tex([px, 2.3], function () { return '\\cos\\alpha=\\dfrac{OH}{OP}=' + f(dist(O, H()) / dist(O, P())); }, { color: K.green, size: 0.95 });
    var r3 = S.tex([px, 1.0], function () { return '\\tan\\alpha=\\dfrac{HP}{OH}=' + f(dist(H(), P()) / dist(O, H())); }, { color: K.orange, size: 0.95 });
    var r4 = S.tex([px, -0.4], function () { var s = dist(H(), P()) / dist(O, P()), c = dist(O, H()) / dist(O, P()); return '\\sin^2\\alpha+\\cos^2\\alpha=' + f(s * s + c * c); }, { color: K.white, size: 0.95 });
    var ang = S.tex([px, -1.6], function () { return '\\alpha = ' + S.fmt(th.s.v, 1) + '^\\circ'; }, { color: K.purple, size: 0.95 });
    var e30 = S.tex([px, -2.6], '30^\\circ:\\ \\sin=\\tfrac12,\\ \\cos=\\tfrac{\\sqrt3}{2},\\ \\tan=\\tfrac{\\sqrt3}{3}', { size: 0.72 });
    var e45 = S.tex([px, -3.5], '45^\\circ:\\ \\sin=\\cos=\\tfrac{\\sqrt2}{2},\\ \\tan=1', { size: 0.72 });
    var e60 = S.tex([px, -4.4], '60^\\circ:\\ \\sin=\\tfrac{\\sqrt3}{2},\\ \\cos=\\tfrac12,\\ \\tan=\\sqrt3', { size: 0.72 });

    S.step('Tam giác $OHP$ vuông tại $H$, góc nhọn $\\alpha$ ở đỉnh $O$. Đối với $\\alpha$: $HP$ là cạnh <b>đối</b>, $OH$ là cạnh <b>kề</b>, $OP$ là cạnh <b>huyền</b>.',
      [S.create([pO, pH, pP]), S.create([hyp, adj, opp], { delay: 0.3, dur: 1.2 }), S.create(rt, { delay: 1.3 }), S.create(alpha, { delay: 1.5 }),
       S.lag([S.fadeIn(wOpp), S.fadeIn(wAdj), S.fadeIn(wHyp)], 0.3, 1.8)]);
    S.step('Ba tỉ số: $\\sin\\alpha$ = đối / huyền, $\\cos\\alpha$ = kề / huyền, $\\tan\\alpha$ = đối / kề. Ở đây ta được $0{,}6$; $0{,}8$; $0{,}75$.',
      [S.lag([S.write(r1), S.write(r2), S.write(r3)], 0.6)]);
    S.step('Thu nhỏ tam giác: cạnh huyền đổi từ $4{,}5$ xuống $2{,}8$, các tỉ số <b>không đổi</b> (đồng dạng).',
      [S.set(rr, { v: R }, { dur: 2.5 })], { wait: 0.5 });
    S.step('Đến khi cạnh huyền bằng $1$ (đường tròn đơn vị): cạnh đối <b>chính là</b> $\\sin\\alpha$, cạnh kề <b>chính là</b> $\\cos\\alpha$.',
      [S.create(arc, { dur: 1.4 }), S.fadeOut([wOpp, wAdj, wHyp], { dur: 0.4 }), S.fadeIn([tOpp, tAdj, tHyp], { delay: 0.5 }), S.write(r4, { delay: 1.2 })]);
    S.step('Dựng tiếp tuyến tại điểm $(1; 0)$: kéo dài cạnh huyền cắt nó, đoạn chắn được dài $\\tan\\alpha$.',
      [S.fadeOut(tOpp, { dur: 0.3 }), S.create(tline), S.create(ext, { delay: 0.5 }), S.create(tanS, { delay: 1 }), S.write(tTan, { delay: 1.4 })]);
    S.step('Quay $P$ trên cung tròn: $\\sin$ và $\\tan$ tăng, $\\cos$ giảm, nhưng $\\sin^2\\alpha+\\cos^2\\alpha$ luôn bằng $1$.',
      [S.fadeIn(tOpp), S.write(ang), S.set(th, { v: 15 }, { dur: 2 }), S.set(th, { v: 60 }, { dur: 3, delay: 2.2 })], { wait: 0.4 });
    S.step('Ba góc đặc biệt: $30^\\circ$, $45^\\circ$, $60^\\circ$ cho các giá trị chính xác.',
      [S.set(th, { v: 30 }, { dur: 1.2 }), S.write(e30, { delay: 1 }), S.set(th, { v: 45 }, { dur: 1.2, delay: 3 }), S.write(e45, { delay: 4 }),
       S.set(th, { v: 60 }, { dur: 1.2, delay: 6 }), S.write(e60, { delay: 7 })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> $\\sin\\alpha = \\dfrac{\\text{đối}}{\\text{huyền}}$, $\\cos\\alpha = \\dfrac{\\text{kề}}{\\text{huyền}}$, $\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}$.',
      [S.indicate([r1, r2, r3], { dur: 1.3 })], { wait: 1.5 });
  }
});
