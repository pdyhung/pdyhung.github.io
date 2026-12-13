/* Hoạt hình ch06 bài 2: kiểu thanh, shape, móc và chiều dài/khối lượng thanh thép */
GeoAnim.register('ch06_thuoc_tinh_thanh_thep', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function kgm(d) { return 0.00617 * d * d; }
    function rad(Db, d) { return (Db + d) / 2; }
    function stirL(b, h, c, d, Db, hl) { return 2 * ((b - 2 * c - d) + (h - 2 * c - d)) - 4 * (2 - Math.PI / 2) * rad(Db, d) + 2 * hl; }
    function nStir(L, a, s1, s2) { var nE = Math.floor((a - 50) / s1) + 1, iv = Math.ceil((L - 2 * a) / s2 - 1e-9); return { nE: nE, iv: iv, nM: iv - 1, n: 2 * nE + iv - 1 }; }
    var L = 4200, d = 20, Db = 80, hl = 120, r = rad(Db, d);
    var Lh = function (deg) { return L + 2 * (deg * Math.PI / 180 * r + hl); };
    var xa = -5.2, xb = 5.2, yb = 2.6, rd = 0.45, ld = 1.0;
    var T = S.value(0);
    function hook(sg, th) {
      var pts = [], n = 18, i, ph, e, dx, dy;
      for (i = 0; i <= n; i++) { ph = Math.PI / 2 - th * i / n; pts.push([(sg < 0 ? xa : xb) + sg * rd * Math.cos(ph), yb - rd + rd * Math.sin(ph)]); }
      ph = Math.PI / 2 - th; e = pts[n]; dx = sg * Math.sin(ph); dy = -Math.cos(ph);
      pts.push([e[0] + ld * dx, e[1] + ld * dy]);
      return pts;
    }
    function th() { return T.s.v * Math.PI / 180; }
    var bar = S.segment([xa, yb], [xb, yb], { color: K.blue, width: 7 });
    var hkR = S.polyline(function () { return hook(1, th()); }, { color: K.orange, width: 7 });
    var hkL = S.polyline(function () { return hook(-1, th()); }, { color: K.orange, width: 7 });
    var dim = S.arrow([xa, 0.3], [xb, 0.3], { color: K.white, width: 2 });
    var dim2 = S.arrow([xb, 0.3], [xa, 0.3], { color: K.white, width: 2 });
    var tDim = S.tex([0, -0.15], 'L = 4200', { size: 0.85 });
    var tD = S.tex([0, 3.3], '\\varnothing 20', { color: K.blue, size: 0.9 });
    var tShape = S.tex([-6.2, 4.3], '\\text{Shape M\\_00}', { color: K.muted, size: 0.75 });
    var tTh = S.tex([6.4, 3.7], function () { return '\\theta = ' + Math.round(T.s.v) + '^\\circ'; }, { color: K.orange, size: 0.95 });
    var tEll = S.tex(function () { var p = hook(1, th()), e = p[p.length - 1]; return T.s.v > 100 ? [e[0], e[1] - 0.45] : [e[0] + 0.75, e[1]]; }, '\\ell = 120', { color: K.orange, size: 0.8 });
    var f1 = S.tex([0, -1.0], 'r = \\dfrac{D_b + d}{2} = \\dfrac{80 + 20}{2} = ' + S.fmt(r, 0), { color: K.orange, size: 0.95 });
    var f2 = S.tex([0, -2.1], 'L_{\\text{thanh}} = L + 2(\\theta\\, r + \\ell)', { size: 1 });
    var f3 = S.tex([0, -3.2], function () { return 'L_{\\text{thanh}} = 4200 + 2(' + S.fmt(th() * r, 1) + ' + 120) = ' + S.fmt(Lh(T.s.v), 1); }, { color: K.yellow, size: 1 });
    var m0 = kgm(d), mb = m0 * Lh(90) / 1000;
    var f4 = S.tex([0, -1.0], 'm_0 = 0{,}00617\\cdot 20^2 = ' + S.fmt(m0, 3) + '\\ \\text{kg/m}', { color: K.green, size: 1 });
    var f5 = S.tex([0, -2.2], 'm = ' + S.fmt(m0, 3) + '\\cdot ' + S.fmt(Lh(90) / 1000, 3) + ' = ' + S.fmt(mb, 2) + '\\ \\text{kg}', { color: K.green, size: 1.05 });
    var cmp = S.tex([0, -3.4], '90^\\circ: ' + S.fmt(Lh(90), 1) + '\\ \\ \\ 135^\\circ: ' + S.fmt(Lh(135), 1) + '\\ \\ \\ 180^\\circ: ' + S.fmt(Lh(180), 1), { size: 0.85 });
    /* cốt đai */
    var b = 220, h = 400, c = 25, ds = 8, kS = 0.0085, cx = -4.6, cy = 0.4;
    function Q(x, y) { return [cx + (x - b / 2) * kS, cy + (y - h / 2) * kS]; }
    var stir = S.polygon([Q(c, c), Q(b - c, c), Q(b - c, h - c), Q(c, h - c)], { color: K.green, width: 5 });
    var hk1 = S.segment(Q(c, h - c), Q(c + 45, h - c - 45), { color: K.orange, width: 5 });
    var hk2 = S.segment(Q(b - c, h - c), Q(b - c - 45, h - c - 45), { color: K.orange, width: 5 });
    var tT1 = S.tex([-4.6, 3.1], '\\text{Shape M\\_T1}', { color: K.green, size: 0.8 });
    var tH = S.tex([-4.6, -3.7], '\\text{móc } 135^\\circ', { color: K.orange, size: 0.85 });
    var Bs = b - 2 * c - ds, Hs = h - 2 * c - ds, rs = rad(32, ds), Ls = stirL(b, h, c, ds, 32, 75);
    var g1 = S.tex([2.4, 2.8], 'B = 220 - 2\\cdot 25 - 8 = ' + Bs + ',\\ \\ H = ' + Hs, { size: 0.9 });
    var g2 = S.tex([2.4, 1.5], 'L_{\\text{đai}} = 2(B + H) - 4\\left(2 - \\tfrac{\\pi}{2}\\right) r + 2\\ell', { size: 0.9 });
    var g3 = S.tex([2.4, 0.2], 'r = \\dfrac{32 + 8}{2} = ' + rs + ',\\ \\ \\ell = 75', { size: 0.9, color: K.orange });
    var g4 = S.tex([2.4, -1.2], 'L_{\\text{đai}} = ' + S.fmt(Ls, 1) + '\\ \\text{mm}', { size: 1.15, color: K.yellow });
    var g5 = S.tex([2.4, -2.6], 'm = 0{,}00617\\cdot 8^2\\cdot ' + S.fmt(Ls / 1000, 3) + ' = ' + S.fmt(kgm(8) * Ls / 1000, 3) + '\\ \\text{kg}', { size: 0.95, color: K.green });

    S.step('Một thanh thép chủ Ø20, phần thẳng giữa hai chỗ uốn dài $L = 4200$ mm. Đường kính $d$ nằm trong <b>Bar Type</b>, hình dạng thanh thẳng là <b>Rebar Shape M_00</b>.',
      [S.create(bar, { dur: 1.2 }), S.write(tD, { delay: 0.6 }), S.write(tShape, { delay: 0.8 }), S.create(dim, { delay: 1 }), S.create(dim2, { delay: 1 }), S.write(tDim, { delay: 1.4 })]);
    S.step('Thêm <b>móc 90°</b> hai đầu: một đoạn cong có bán kính tim $r = (D_b + d)/2 = 50$ mm, rồi đoạn thẳng $\\ell = 120$ mm (hình vẽ phóng đại).',
      [S.show([hkL, hkR]), S.set(T, { v: 90 }, { dur: 1.6 }), S.write(tTh, { delay: 0.6 }), S.write(tEll, { delay: 1.5 }), S.write(f1, { delay: 1.8 })]);
    S.step('Móc làm thanh dài thêm. Chiều dài thanh cần cắt: $L_{\\text{thanh}} = L + 2(\\theta r + \\ell)$ với $\\theta$ tính bằng radian. Với $90^\\circ$ ra $' + S.fmt(Lh(90), 1) + '$ mm.',
      [S.write(f2), S.write(f3, { delay: 1 })], { wait: 1 });
    S.step('Gập móc thành <b>135°</b>: cung dài hơn nên thanh dài thêm, $L_{\\text{thanh}} = ' + S.fmt(Lh(135), 1) + '$ mm.',
      [S.set(T, { v: 135 }, { dur: 1.6 }), S.indicate(f3, { delay: 1.6 })]);
    S.step('Móc <b>180°</b> quay ngược hẳn lại: $L_{\\text{thanh}} = ' + S.fmt(Lh(180), 1) + '$ mm. Góc móc càng lớn, thanh càng dài.',
      [S.set(T, { v: 180 }, { dur: 1.6 }), S.indicate(f3, { delay: 1.6 })]);
    S.step('Khối lượng: thép Ø20 nặng $m_0 = 0{,}00617\\,d^2 = ' + S.fmt(m0, 3) + '$ kg/m. Thanh móc $90^\\circ$ dài ' + S.fmt(Lh(90) / 1000, 3).replace('{,}', ',') + ' m nặng khoảng $' + S.fmt(mb, 2) + '$ kg.',
      [S.fadeOut([f1, f2, f3], { dur: 0.4 }), S.set(T, { v: 90 }, { dur: 1, delay: 0.2 }), S.write(f4, { delay: 0.6 }), S.write(f5, { delay: 1.6 }), S.write(cmp, { delay: 2.4 })], { wait: 1.2 });
    S.step('Cốt đai dùng <b>Shape M_T1</b>: khung kín 220×400 (c = 25, Ø8) với móc $135^\\circ$ (dài 75). $L_{\\text{đai}} = ' + S.fmt(Ls, 1) + '$ mm, nặng $' + S.fmt(kgm(8) * Ls / 1000, 3) + '$ kg.',
      [S.fadeOut([bar, hkL, hkR, dim, dim2, tDim, tD, tShape, tTh, tEll, f4, f5, cmp], { dur: 0.5 }),
       S.create(stir, { delay: 0.6, dur: 1.2 }), S.create([hk1, hk2], { delay: 1.6 }), S.write(tT1, { delay: 1.6 }), S.write(tH, { delay: 1.8 }),
       S.write(g1, { delay: 1.2 }), S.write(g2, { delay: 2 }), S.write(g3, { delay: 2.8 }), S.write(g4, { delay: 3.6 }), S.write(g5, { delay: 4.4 })], { wait: 1.5 });
    S.step('<b>Tóm lại:</b> Bar Type cho $d$, $D_b$; Shape và Hook quyết định hình dạng; từ đó có chiều dài và khối lượng $m = 0{,}00617\\,d^2 L$.',
      [S.indicate([g4, g5], { dur: 1.2 })], { wait: 1.2 });
  }
});
