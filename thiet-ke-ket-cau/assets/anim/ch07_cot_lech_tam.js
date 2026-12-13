/* Hoạt hình ch07 bài 2: cột nén lệch tâm theo TCVN 5574:2018 — e0, uốn dọc η, vùng nén x, D/C = N.e/[M] */
GeoAnim.register('ch07_cot_lech_tam', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    // ---- số liệu: cột 200x450, B20 + CB300-T, 10Φ16, l0 = 2800, a = 35 (ví dụ 4 của bài)
    var b = 200, a = 35, Rb = 11.5, Eb = 27500, Rs = 260, Rsc = 260, Es = 200000;
    var N = 1105.28, M = 18.88, Af = 3 * Math.PI * 64, nb = 10, Atot = nb * Math.PI * 64;
    var memo = {};
    function calc(h, l0) {
      var key = Math.round(h * 10) + '_' + Math.round(l0), r = memo[key];
      if (r) return r;
      var h0 = h - a, e1 = M * 1000 / N, ea = Math.max(l0 / 600, h / 30, 10), e0 = Math.max(e1, ea);
      var Ib = b * Math.pow(h, 3) / 12, Is = 2 * Atot * Math.pow(h / 2 - a, 2);
      var de = Math.min(Math.max(0.15, e0 / h), 1.5), kb = 0.15 / (1.8 * (0.3 + de));
      var D = kb * Eb * Ib + 0.7 * Es * Is, Ncr = Math.PI * Math.PI * D / (l0 * l0) / 1000;
      var lam = l0 / (0.288 * h), eta = lam <= 14 ? 1 : 1 / (1 - N / Ncr);
      var e = e0 * eta + 0.5 * (h - 2 * a), xiR = 0.8 / (1 + (Rs / Es) / 0.0035);
      var x1 = (N * 1000 + Rs * Af - Rsc * Af) / (Rb * b);
      var x2 = (N * 1000 + Rs * Af * (1 + xiR) / (1 - xiR) - Rsc * Af) / (Rb * b + 2 * Rs * Af / (h0 * (1 - xiR)));
      var x = x1 / h0 <= xiR ? x1 : x2;
      var Mg = (Rb * b * x * (h - a - 0.5 * x) + Rsc * Af * (h - 2 * a)) / 1e6, Mu = N * e / 1000;
      r = { e1: e1, ea: ea, e0: e0, lam: lam, Ncr: Ncr, eta: eta, e: e, xiR: xiR, x1: x1, x: x, Mg: Mg, Mu: Mu, DC: Mu / Mg, h0: h0 };
      memo[key] = r; return r;
    }
    var L0 = 2800, c0 = calc(450, L0), c4 = calc(400, L0);
    var hv = S.value(450), nu = S.value(0), mu = S.value(0), lv = S.value(2.8), gu = S.value(0), xu = S.value(0), fu = S.value(0);
    function cur() { return calc(hv.s.v, L0); }
    // ---- mặt cắt (bên trái)
    var sc = 0.0075, C = [-4.9, 0.5], W = b * sc;
    function top() { return C[1] + cur().h0 * sc / 2 + a * sc / 2 + 0; }
    function yTop() { return C[1] + hv.s.v * sc / 2; }
    function yBot() { return C[1] - hv.s.v * sc / 2; }
    function yRowT() { return yTop() - a * sc; }
    function yRowB() { return yBot() + a * sc; }
    var sec = S.polygon(function () { return [[C[0] - W / 2, yBot()], [C[0] + W / 2, yBot()], [C[0] + W / 2, yTop()], [C[0] - W / 2, yTop()]]; },
      { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3 });
    var bars = [], dx = (b / 2 - a) * sc;
    [[-1, -1], [0, -1], [1, -1], [-1, 1], [0, 1], [1, 1], [-1, -1 / 3], [1, -1 / 3], [-1, 1 / 3], [1, 1 / 3]].forEach(function (q) {
      bars.push(S.point(function () { return [C[0] + q[0] * dx, C[1] + q[1] * (hv.s.v / 2 - a) * sc]; }, { color: K.orange, r: 5 }));
    });
    var ttl = S.tex([C[0], 2.95], '\\text{C20X45},\\ 10\\Phi 16', { color: K.white, size: 0.8 });
    var lb = S.tex([C[0], -1.65], 'b = 200', { color: K.green, size: 0.75 });
    var lh = S.tex([C[0] + W / 2 + 0.75, C[1]], function () { return 'h = ' + S.fmt(hv.s.v, 0); }, { color: K.blue, size: 0.75 });
    var tN = S.tex([C[0], -2.35], 'N = ' + S.fmt(N, 0) + '\\ \\text{kN}', { color: K.yellow, size: 0.8 });
    var tM = S.tex([C[0], -3.0], 'M = ' + S.fmt(M, 2) + '\\ \\text{kN}\\!\\cdot\\!\\text{m}', { color: K.teal, size: 0.8 });
    // điểm đặt lực N (nén, vuông góc mặt cắt) lệch tâm về phía vùng nén
    function nMm() { var c = cur(); return nu.s.v * c.e0 * (1 + mu.s.v * (c.eta - 1)); }
    function nPos() { return [C[0], C[1] + nMm() * sc]; }
    var pN = S.point(nPos, { color: K.yellow, r: 7 });
    var e0seg = S.segment([C[0], C[1]], nPos, { color: K.green, width: 4 });
    var e0lab = S.tex([C[0] + 0.3, C[1] + 0.32], 'e_0', { color: K.green, size: 0.8 });
    var tNlab = S.tex([C[0] - 0.3, C[1] - 0.3], 'N', { color: K.yellow, size: 0.8 });
    // ---- bước 2: độ lệch tâm
    var t1 = S.tex([0.9, 3.9], 'e_1 = \\dfrac{M}{N} = ' + S.fmt(c0.e1, 1) + '\\ \\text{mm}', { color: K.teal, size: 0.8, anchor: 'left' });
    var t2 = S.tex([0.9, 2.8], 'e_a = \\max\\!\\left(\\tfrac{l}{600},\\tfrac{h}{30},10\\right) = ' + S.fmt(c0.ea, 1) + '\\ \\text{mm}', { color: K.green, size: 0.8, anchor: 'left' });
    var t3 = S.tex([0.9, 1.7], 'e_0 = \\max(e_1,\\ e_a) = ' + S.fmt(c0.e0, 1) + '\\ \\text{mm}', { color: K.yellow, size: 0.85, anchor: 'left' });
    // ---- bước 3: uốn dọc, đồ thị η(l0)
    var u1 = S.tex([0.9, 3.9], '\\lambda = \\dfrac{l_0}{0{,}288h} = ' + S.fmt(c0.lam, 1) + ' < 100', { color: K.teal, size: 0.8, anchor: 'left' });
    var u2 = S.tex([0.9, 2.8], 'N_{cr} = \\dfrac{\\pi^2 D}{l_0^2} = ' + S.fmt(c0.Ncr, 0) + '\\ \\text{kN}', { color: K.blue, size: 0.8, anchor: 'left' });
    var u3 = S.tex([0.9, 1.7], '\\eta = \\dfrac{1}{1 - N/N_{cr}} = ' + S.fmt(c0.eta, 3), { color: K.yellow, size: 0.85, anchor: 'left' });
    var O = [1.5, -4.1], sxg = 0.85, syg = 6.2;
    function GP(l, eta) { return [O[0] + (l - 2) * sxg, O[1] + (eta - 1) * syg]; }
    var gA = S.arrow(O, [O[0] + 6.3, O[1]], { color: K.muted, width: 2 });
    var gB = S.arrow(O, [O[0], O[1] + 3.5], { color: K.muted, width: 2 });
    var glx = S.tex([O[0] + 5.8, O[1] - 0.45], 'l_0\\ (\\text{m})', { color: K.muted, size: 0.7 });
    var gly = S.tex([O[0] - 0.4, O[1] + 3.5], '\\eta', { color: K.yellow, size: 0.8 });
    var gt = [2, 4, 6, 8].map(function (v) { return S.tex([GP(v, 1)[0], O[1] - 0.4], String(v), { color: K.muted, size: 0.65 }); });
    var g1 = S.tex([O[0] - 0.4, O[1]], '1', { color: K.muted, size: 0.65 }), g15 = S.tex([O[0] - 0.55, GP(2, 1.5)[1]], '1{,}5', { color: K.muted, size: 0.65 });
    var gc = S.path(function () {
      var n = Math.max(2, Math.round(gu.s.v * 70)), out = [], i, l;
      for (i = 0; i <= n; i++) { l = 2 + 7 * i / 70; out.push(GP(l, calc(450, l * 1000).eta)); }
      return out;
    }, { color: K.blue, width: 3.5 });
    var gP = S.point(function () { var l = lv.s.v; return GP(l, calc(450, l * 1000).eta); }, { color: K.yellow, r: 7 });
    var gTxt = S.tex([O[0] + 0.3, O[1] + 3.0], function () { var l = lv.s.v; return 'l_0 = ' + S.fmt(l, 1) + '\\ \\text{m}:\\ \\eta = ' + S.fmt(calc(450, l * 1000).eta, 3); }, { color: K.yellow, size: 0.8, anchor: 'left' });
    // ---- bước 4: cánh tay đòn e
    var dE = -6.5, xe = -5.9;
    function eSeg() { return [[dE, yRowB()], [dE, C[1] + nMm() * sc]]; }
    var eLine = S.segment(function () { return eSeg()[0]; }, function () { return eSeg()[1]; }, { color: K.purple, width: 3 });
    var eT1 = S.segment(function () { return [dE - 0.12, yRowB()]; }, function () { return [dE + 0.12, yRowB()]; }, { color: K.purple, width: 3 });
    var eT2 = S.segment(function () { return [dE - 0.12, C[1] + nMm() * sc]; }, function () { return [dE + 0.12, C[1] + nMm() * sc]; }, { color: K.purple, width: 3 });
    var eGuide = S.segment(function () { return [dE, C[1] + nMm() * sc]; }, function () { return [C[0] - 0.1, C[1] + nMm() * sc]; }, { color: K.purple, width: 1.5, dash: 6 });
    var eGuide2 = S.segment(function () { return [dE, yRowB()]; }, function () { return [C[0] - W / 2, yRowB()]; }, { color: K.purple, width: 1.5, dash: 6 });
    var eLab = S.tex([dE - 0.35, C[1] - 0.35], 'e', { color: K.purple, size: 0.9 });
    var v1 = S.tex([0.9, 3.9], 'e = \\eta e_0 + 0{,}5(h - 2a)', { color: K.purple, size: 0.8, anchor: 'left' });
    var v2 = S.tex([0.9, 2.8], '\\ \\ = ' + S.fmt(c0.eta, 3) + '\\cdot ' + S.fmt(c0.e0, 1) + ' + 190 = ' + S.fmt(c0.e, 1) + '\\ \\text{mm}', { color: K.purple, size: 0.85, anchor: 'left' });
    var v3 = S.tex([0.9, 1.5], 'e \\approx 0{,}5(h - 2a)\\ \\Rightarrow\\ \\text{lệch tâm bé}', { color: K.muted, size: 0.7, anchor: 'left' });
    // ---- bước 5: vùng nén x và các lực
    var comp = S.polygon(function () { var c = cur(), t = yTop(), d = c.x * xu.s.v * sc; return [[C[0] - W / 2, t], [C[0] + W / 2, t], [C[0] + W / 2, t - d], [C[0] - W / 2, t - d]]; },
      { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2 });
    var xdx = -5.95;
    var xLine = S.segment(function () { return [xdx, yTop()]; }, function () { return [xdx, yTop() - cur().x * xu.s.v * sc]; }, { color: K.blue, width: 3 });
    var xLab = S.tex([xdx - 0.3, C[1] + 1.1], 'x', { color: K.blue, size: 0.9 });
    function fb() { return [[-3.1, yTop() - cur().x * sc / 2], [-3.95, yTop() - cur().x * sc / 2]]; }
    function fc() { return [[-3.1, yRowT()], [-3.95, yRowT()]]; }
    function ft() { return [[-3.95, yRowB()], [-3.1, yRowB()]]; }
    var fBa = S.arrow(function () { return fb()[0]; }, function () { return fb()[1]; }, { color: K.blue, width: 4 });
    var fCa = S.arrow(function () { return fc()[0]; }, function () { return fc()[1]; }, { color: K.orange, width: 3 });
    var fTa = S.arrow(function () { return ft()[0]; }, function () { return ft()[1]; }, { color: K.orange, width: 3 });
    var fBl = S.tex(function () { return [-2.9, fb()[0][1]]; }, 'R_b b x', { color: K.blue, size: 0.7, anchor: 'left' });
    var fCl = S.tex(function () { return [-2.9, yRowT() + 0.1]; }, 'R_{sc}A_s\'', { color: K.orange, size: 0.7, anchor: 'left' });
    var fTl = S.tex(function () { return [-2.9, yRowB()]; }, 'R_s A_s', { color: K.orange, size: 0.7, anchor: 'left' });
    var w1 = S.tex([0.9, 3.9], '\\xi_R = \\dfrac{0{,}8}{1 + \\frac{R_s/E_s}{0{,}0035}} = ' + S.fmt(c0.xiR, 3), { color: K.teal, size: 0.8, anchor: 'left' });
    var w2 = S.tex([0.9, 2.7], 'x_1 = \\dfrac{N}{R_b b} = ' + S.fmt(c0.x1, 0) + ' > \\xi_R h_0 = ' + S.fmt(c0.xiR * c0.h0, 0), { color: K.muted, size: 0.75, anchor: 'left' });
    var w3 = S.tex([0.9, 1.6], '\\Rightarrow\\ x = x_2 = ' + S.fmt(c0.x, 1) + '\\ \\text{mm}', { color: K.blue, size: 0.85, anchor: 'left' });
    // ---- bước 6: so M_u với [M]
    var bx0 = 0.9, bs = 0.016, bu = S.value(0);
    function barPoly(y, f) { return function () { var v = f() * bs * bu.s.v; return [[bx0, y], [bx0 + v, y], [bx0 + v, y - 0.55], [bx0, y - 0.55]]; }; }
    var bMu = S.polygon(barPoly(0.4, function () { return cur().Mu; }), { color: K.purple, fill: K.purple, fillOpacity: 0.5, width: 2 });
    var bMg = S.polygon(barPoly(-0.5, function () { return cur().Mg; }), { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2 });
    var lMu = S.tex(function () { return [bx0 + cur().Mu * bs * bu.s.v + 0.15, 0.12]; }, function () { return 'N e = ' + S.fmt(cur().Mu, 1); }, { color: K.purple, size: 0.75, anchor: 'left' });
    var lMg = S.tex(function () { return [bx0 + cur().Mg * bs * bu.s.v + 0.15, -0.78]; }, function () { return '[M] = ' + S.fmt(cur().Mg, 1); }, { color: K.blue, size: 0.75, anchor: 'left' });
    var lU = S.text([bx0, 0.95], 'kN·m', { color: K.muted, size: 0.7 });
    var tDC = S.tex([0.9, -1.9], function () { return '\\dfrac{M_u^{tt}}{[M]} = ' + S.fmt(cur().DC, 3) + (cur().DC < 1 ? ' < 1' : ' > 1'); },
      { color: function () { return cur().DC < 1 ? K.yellow : K.red; }, size: 1.0, anchor: 'left' });
    var tOK = S.text([0.9, -3.0], function () { return cur().DC < 1 ? 'D/C < 1: cột đạt khả năng chịu lực' : 'D/C > 1: không đạt'; },
      { color: function () { return cur().DC < 1 ? K.green : K.red; }, size: 0.85, anchor: 'left' });
    var tH = S.tex([0.9, -3.9], function () { return 'h = ' + S.fmt(hv.s.v, 0) + '\\ \\text{mm}:\\ D/C = ' + S.fmt(cur().DC, 3); }, { color: K.white, size: 0.8, anchor: 'left' });

    S.step('Cột <b>200 × 450</b> của nhà phố: 10 thanh $\\Phi 16$, $a = 35$ mm. Mặt cắt này sẽ chịu lực nén $N$ kèm moment $M$ theo phương cạnh 450.',
      [S.create(sec, { dur: 1.2 }), S.lag(S.fadeIn(bars, { scale: 0.3 }), 0.1, 0.8), S.write(ttl, { delay: 0.6 }), S.write(lb, { delay: 1.2 }), S.write(lh, { delay: 1.4 })]);
    S.step('Lực $N$ không đặt đúng tâm: nội lực cho độ lệch tâm tĩnh học $e_1 = M/N$, còn độ lệch tâm ngẫu nhiên $e_a$ lấy theo $l/600$, $h/30$, $10$ mm. Lấy $e_0 = \\max(e_1, e_a) = ' + S.fmt(c0.e0, 1) + '$ mm — rất nhỏ so với $h$.',
      [S.write(tN), S.write(tM, { delay: 0.5 }), S.create(pN, { delay: 0.9 }), S.fadeIn(tNlab, { delay: 1.1 }),
        S.tween(function (t) { nu.s.v = t; }, { dur: 1.5, delay: 1.2, ease: 'inOut' }), S.create(e0seg, { delay: 1.4 }), S.write(e0lab, { delay: 2.4 }),
        S.write(t1, { delay: 1 }), S.write(t2, { delay: 1.8 }), S.write(t3, { delay: 2.6 })]);
    S.step('Cột có độ mảnh $\\lambda = ' + S.fmt(c0.lam, 1) + '$ nên bị <b>uốn dọc</b>: độ lệch tâm tăng lên $\\eta e_0$. Với $l_0 = 2{,}8$ m, $\\eta = ' + S.fmt(c0.eta, 3) + '$ chỉ lớn hơn 1 chút; cột càng cao thì $N_{cr}$ càng giảm và $\\eta$ tăng nhanh.',
      [S.fadeOut([t1, t2, t3, lh], { dur: 0.4 }), S.write(u1, { delay: 0.5 }), S.write(u2, { delay: 1.1 }), S.write(u3, { delay: 1.7 }),
        S.tween(function (t) { mu.s.v = t; }, { dur: 1.2, delay: 1.8, ease: 'inOut' }),
        S.create(gA, { delay: 1 }), S.create(gB, { delay: 1.1 }), S.write([glx, gly, g1, g15], { delay: 1.4 }), S.write(gt, { delay: 1.4 }),
        S.fadeIn(gc, { delay: 2, dur: 0.1 }), S.tween(function (t) { gu.s.v = t; }, { dur: 2, delay: 2, ease: 'inOut' }), S.create(gP, { delay: 2.4 }), S.write(gTxt, { delay: 2.6 }),
        S.tween(function (t) { lv.s.v = 2.8 + 5.2 * t; }, { dur: 2, delay: 4, ease: 'inOut' }),
        S.tween(function (t) { lv.s.v = 8 - 5.2 * t; }, { dur: 1.6, delay: 6.3, ease: 'inOut' })], { wait: 1 });
    S.step('Từ trọng tâm thép chịu kéo đến điểm đặt lực $N$ là cánh tay đòn $e = \\eta e_0 + 0{,}5(h - 2a) = ' + S.fmt(c0.e, 1) + '$ mm. Moment đối với thép chịu kéo là $N e$.',
      [S.fadeOut([u1, u2, u3, gA, gB, glx, gly, g1, g15, gt, gc, gP, gTxt, e0seg, e0lab], { dur: 0.5 }),
        S.create([eLine, eT1, eT2, eGuide, eGuide2], { delay: 0.6 }), S.write(eLab, { delay: 1.2 }), S.write(v1, { delay: 0.8 }), S.write(v2, { delay: 1.5 }), S.write(v3, { delay: 2.2 })], { wait: 1 });
    S.step('Bê tông chịu nén trong vùng cao $x$ từ mép trên. Cân bằng lực dọc cho $x_1 = N/(R_b b) = ' + S.fmt(c0.x1, 0) + '$ mm, lớn hơn $\\xi_R h_0$, nên phải dùng công thức thứ hai: $x = ' + S.fmt(c0.x, 1) + '$ mm.',
      [S.fadeOut([v1, v2, v3], { dur: 0.4 }), S.write(w1, { delay: 0.5 }), S.write(w2, { delay: 1.2 }), S.write(w3, { delay: 2.0 }),
        S.fadeIn(comp, { delay: 1.8 }), S.tween(function (t) { xu.s.v = t; }, { dur: 1.6, delay: 1.8, ease: 'inOut' }), S.create(xLine, { delay: 2 }), S.write(xLab, { delay: 2.4 }),
        S.create([fBa, fCa, fTa], { delay: 3 }), S.write([fBl, fCl, fTl], { delay: 3.3 })], { wait: 1 });
    S.step('Lấy moment các lực đối với thép chịu kéo, ta được khả năng chịu moment $[M] = R_b b x (h - a - 0{,}5x) + R_{sc}A_s\'(h - 2a) = ' + S.fmt(c0.Mg, 1) + '$ kN·m, so với moment tác dụng $N e = ' + S.fmt(c0.Mu, 1) + '$ kN·m.',
      [S.fadeOut([w1, w2, w3], { dur: 0.4 }), S.fadeIn([lU], { delay: 0.5 }), S.fadeIn([bMu, bMg], { delay: 0.5 }),
        S.tween(function (t) { bu.s.v = t; }, { dur: 1.8, delay: 0.6, ease: 'inOut' }), S.write([lMu, lMg], { delay: 1.5 })], { wait: 0.5 });
    S.step('Hệ số sử dụng $D/C = N e/[M] = ' + S.fmt(c0.DC, 3) + ' < 1$: cột <b>đạt</b>. Tiết diện còn dự trữ khoảng ' + S.fmt((1 - c0.DC) * 100, 0) + ' %.',
      [S.write(tDC), S.fadeIn(tOK, { delay: 0.8 }), S.indicate(tDC, { delay: 1.2, dur: 1.0 })], { wait: 1 });
    S.step('Thử giảm tiết diện xuống $200 \\times 400$: $[M]$ giảm nhanh hơn $N e$ nên $D/C$ tăng lên $' + S.fmt(c4.DC, 3) + '$ — sát 1. Đổi tiết diện thì phải chạy lại ETABS vì chuyển vị của nhà thay đổi.',
      [S.fadeIn(tH, { dur: 0.4 }), S.tween(function (t) { hv.s.v = 450 - 50 * t; }, { dur: 3, delay: 0.4, ease: 'inOut' })], { wait: 1 });
    S.step('<b>Tóm lại:</b> $e_0 = \\max(e_1, e_a)$, $\\eta = 1/(1 - N/N_{cr})$, $e = \\eta e_0 + 0{,}5(h - 2a)$, tìm $x$ rồi so $N e$ với $[M]$; đạt khi $D/C < 1$. Làm cho từng phương của cột.',
      [S.tween(function (t) { hv.s.v = 400 + 50 * t; }, { dur: 1.5, ease: 'inOut' }), S.indicate([tDC, tOK], { delay: 1.6, dur: 1.2 })], { wait: 1.5 });
  }
});
