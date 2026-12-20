/* Hoạt hình ch03 bài 2: tách nút dàn Pratt có thanh đầu xiên, nhịp 12 m (4 khoang × 3 m), cao 4 m, lực 20 kN ở B, C, D */
GeoAnim.register('ch03_tach_nut', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var s = 0.88, x0 = -8.0, y0 = 0.15;
    function P(x, y) { return [x0 + s * x, y0 + s * y]; }
    var N = { A: P(0, 0), B: P(3, 0), C: P(6, 0), D: P(9, 0), E: P(12, 0), F: P(3, 4), G: P(6, 4), H: P(9, 4) };
    var names = ['AB', 'BC', 'CD', 'DE', 'FG', 'GH', 'AF', 'EH', 'BF', 'CG', 'DH', 'FC', 'CH'];
    var bars = {};
    names.forEach(function (n) { bars[n] = S.segment(N[n[0]], N[n[1]], { color: K.grey, width: 4 }); });
    var dots = Object.keys(N).map(function (k) {
      var below = N[k][1] < y0 + 0.1;
      return S.point(N[k], { color: K.white, r: 5, label: k, labelDir: below ? [-0.35, -0.42] : [-0.3, 0.42] });
    });
    var sA = S.polygon([N.A, [N.A[0] - 0.35, N.A[1] - 0.6], [N.A[0] + 0.35, N.A[1] - 0.6]], { color: K.white, width: 2 });
    var sE = S.polygon([N.E, [N.E[0] - 0.35, N.E[1] - 0.55], [N.E[0] + 0.35, N.E[1] - 0.55]], { color: K.white, width: 2 });
    var sE2 = S.circle([N.E[0], N.E[1] - 0.72], 0.14, { color: K.white, width: 2 });
    var loads = ['B', 'C', 'D'].map(function (k) { return S.arrow([N[k][0], N[k][1] - 0.2], [N[k][0], N[k][1] - 1.55], { color: K.red, width: 3 }); });
    var lLoad = S.tex([N.C[0] + 0.55, N.C[1] - 1.2], '20', { color: K.red, size: 0.75 });
    var RA = S.arrow([N.A[0], N.A[1] - 2.2], [N.A[0], N.A[1] - 0.75], { color: K.green, width: 3 });
    var RE = S.arrow([N.E[0], N.E[1] - 2.2], [N.E[0], N.E[1] - 0.95], { color: K.green, width: 3 });
    var lRA = S.tex([N.A[0] + 0.75, N.A[1] - 1.7], '30', { color: K.green, size: 0.75 });
    var lRE = S.tex([N.E[0] + 0.75, N.E[1] - 1.7], '30', { color: K.green, size: 0.75 });
    /* sơ đồ nút phóng to bên phải */
    var O = [5.6, 1.6], u = 1.7;
    function fbd(list) {   // list: [ [hướng x, hướng y, nhãn, màu] ]
      var objs = [S.point(O, { color: K.yellow, r: 7 })];
      list.forEach(function (f) {
        var d = Math.hypot(f[0], f[1]), e = [O[0] + f[0] / d * u, O[1] + f[1] / d * u];
        var a = f[4] === 'in' ? S.arrow(e, [O[0] + f[0] / d * 0.25, O[1] + f[1] / d * 0.25], { color: f[3], width: 3 }) : S.arrow([O[0] + f[0] / d * 0.2, O[1] + f[1] / d * 0.2], e, { color: f[3], width: 3 });
        objs.push(a, S.tex([O[0] + f[0] / d * (u + 0.6), O[1] + f[1] / d * (u + 0.45)], f[2], { color: f[3], size: 0.75 }));
      });
      return objs;
    }
    var fA = fbd([[0, -1, '30', K.green, 'in'], [3, 4, 'F_{AF}', K.white], [1, 0, 'F_{AB}', K.white]]);
    var fB = fbd([[-1, 0, '22{,}5', K.orange], [1, 0, 'F_{BC}', K.white], [0, 1, 'F_{BF}', K.white], [0, -1, '20', K.red]]);
    var fF = fbd([[-3, -4, '37{,}5\\ (\\text{nén})', K.blue, 'in'], [0, -1, '20', K.orange], [3, -4, 'F_{FC}', K.white], [1, 0, 'F_{FG}', K.white]]);
    var fG = fbd([[-1, 0, '30\\ (\\text{nén})', K.blue, 'in'], [1, 0, 'F_{GH}', K.white], [0, -1, 'F_{CG}', K.white]]);
    var e1 = S.tex([0, -3.0], '\\textstyle\\sum F_y = 0:\\ 30 + 0{,}8F_{AF} = 0 \\Rightarrow F_{AF} = -37{,}5\\ \\text{kN}', { color: K.white, size: 0.8 });
    var e2 = S.tex([0, -3.9], '\\textstyle\\sum F_x = 0:\\ F_{AB} + 0{,}6F_{AF} = 0 \\Rightarrow F_{AB} = 22{,}5\\ \\text{kN}', { color: K.white, size: 0.8 });
    var e3 = S.tex([0, -3.0], '\\textstyle\\sum F_y = 0:\\ F_{BF} = 20\\ \\text{kN (kéo)}', { color: K.white, size: 0.8 });
    var e4 = S.tex([0, -3.9], '\\textstyle\\sum F_x = 0:\\ F_{BC} = F_{AB} = 22{,}5\\ \\text{kN (kéo)}', { color: K.white, size: 0.8 });
    var e5 = S.tex([0, -3.0], '\\textstyle\\sum F_y = 0:\\ 0{,}8\\cdot 37{,}5 - 20 - 0{,}8F_{FC} = 0 \\Rightarrow F_{FC} = 12{,}5\\ \\text{kN}', { color: K.white, size: 0.8 });
    var e6 = S.tex([0, -3.9], '\\textstyle\\sum F_x = 0:\\ 0{,}6\\cdot 37{,}5 + 0{,}6\\cdot 12{,}5 + F_{FG} = 0 \\Rightarrow F_{FG} = -30\\ \\text{kN}', { color: K.white, size: 0.8 });
    var e7 = S.tex([0, -3.0], '\\textstyle F_{GH} = F_{FG} = -30\\ \\text{kN}, \\qquad F_{CG} = 0', { color: K.white, size: 0.8 });
    var e8 = S.tex([0, -3.4], '\\text{Đối xứng: } F_{DE} = F_{CD} = 22{,}5,\\ F_{DH} = 20,\\ F_{CH} = 12{,}5,\\ F_{EH} = -37{,}5', { color: K.white, size: 0.75, math: true });
    function val(n, t, c) { var a = N[n[0]], b = N[n[1]]; return S.tex([(a[0] + b[0]) / 2 + (a[1] === b[1] ? 0 : 0.42), (a[1] + b[1]) / 2 + (a[1] === b[1] ? (a[1] > y0 + 1 ? 0.35 : -0.35) : 0)], t, { color: c, size: 0.62 }); }
    var vAF = val('AF', '-37{,}5', K.blue), vAB = val('AB', '22{,}5', K.orange), vBF = val('BF', '20', K.orange), vBC = val('BC', '22{,}5', K.orange);
    var vFC = val('FC', '12{,}5', K.orange), vFG = val('FG', '-30', K.blue), vGH = val('GH', '-30', K.blue), vCG = val('CG', '0', K.green);
    var vCD = val('CD', '22{,}5', K.orange), vDE = val('DE', '22{,}5', K.orange), vDH = val('DH', '20', K.orange), vCH = val('CH', '12{,}5', K.orange), vEH = val('EH', '-37{,}5', K.blue);
    var ring = S.circle(N.A, 0.45, { color: K.yellow, width: 2.5 });
    S.step('Dàn Pratt nhịp 12 m, bốn khoang 3 m, cao 4 m. Ba lực 20 kN đặt ở các nút biên dưới $B$, $C$, $D$. Mỗi thanh xiên dài 5 m, nên $\\sin\\theta = 0{,}8$ và $\\cos\\theta = 0{,}6$.',
      [S.create(names.map(function (n) { return bars[n]; })), S.create([sA, sE, sE2], { delay: 0.6 }), S.create(dots, { delay: 0.9 }), S.create(loads, { delay: 1.3 }), S.write(lLoad, { delay: 1.6 })], { wait: 0.3 });
    S.step('Trước hết tìm phản lực. Dàn và tải đối xứng nên $R_A = R_E = 60/2 = 30$ kN, hướng lên.',
      [S.create([RA, RE]), S.write([lRA, lRE], { delay: 0.5 })]);
    S.step('Bắt đầu ở nút $A$: chỉ có hai thanh chưa biết lực là $AF$ và $AB$. Tách nút, giả định mọi thanh đều <b>kéo</b> (mũi tên hướng ra xa nút).',
      [S.create(ring), S.create(fA, { delay: 0.5 })]);
    S.step('Hai phương trình cân bằng cho hai ẩn. Kết quả âm nghĩa là thanh $AF$ bị <b>nén</b> 37,5 kN; thanh $AB$ kéo 22,5 kN.',
      [S.write(e1), S.write(e2, { delay: 1.2 }), S.set(bars.AF, { color: K.blue }, { delay: 2 }), S.set(bars.AB, { color: K.orange }, { delay: 2 }), S.write([vAF, vAB], { delay: 2.3 })], { wait: 0.5 });
    S.step('Sang nút $B$: lực $F_{AB}$ đã biết, còn hai ẩn $F_{BC}$ và $F_{BF}$. Thanh đứng $BF$ phải đỡ đúng lực 20 kN.',
      [S.fadeOut(fA), S.fadeOut([e1, e2]), S.shift(ring, [N.B[0] - N.A[0], N.B[1] - N.A[1]], { dur: 0.8 }), S.create(fB, { delay: 0.6 }), S.write(e3, { delay: 1.2 }), S.write(e4, { delay: 2 }),
        S.set([bars.BF, bars.BC], { color: K.orange }, { delay: 2.6 }), S.write([vBF, vBC], { delay: 2.8 })], { wait: 0.4 });
    S.step('Lên nút $F$: đã biết $F_{AF}$ (nén) và $F_{BF}$ (kéo), còn $F_{FC}$ và $F_{FG}$. Lực nén đẩy vào nút, lực kéo kéo ra khỏi nút.',
      [S.fadeOut(fB), S.fadeOut([e3, e4]), S.shift(ring, [N.F[0] - N.B[0], N.F[1] - N.B[1]], { dur: 0.8 }), S.create(fF, { delay: 0.6 }), S.write(e5, { delay: 1.2 }), S.write(e6, { delay: 2.2 }),
        S.set(bars.FC, { color: K.orange }, { delay: 3 }), S.set(bars.FG, { color: K.blue }, { delay: 3 }), S.write([vFC, vFG], { delay: 3.2 })], { wait: 0.4 });
    S.step('Nút $G$ không có tải, hai thanh biên trên $FG$ và $GH$ thẳng hàng. Lực theo phương đứng chỉ còn của thanh $CG$, nên $F_{CG} = 0$: một <b>thanh không lực</b>.',
      [S.fadeOut(fF), S.fadeOut([e5, e6]), S.shift(ring, [N.G[0] - N.F[0], N.G[1] - N.F[1]], { dur: 0.8 }), S.create(fG, { delay: 0.6 }), S.write(e7, { delay: 1.2 }),
        S.set(bars.GH, { color: K.blue }, { delay: 2 }), S.set(bars.CG, { color: K.green, dash: 6 }, { delay: 2 }), S.write([vGH, vCG], { delay: 2.2 })], { wait: 0.4 });
    S.step('Nửa phải lấy theo đối xứng. Biên dưới và thanh xiên chịu kéo (cam), biên trên và thanh đầu xiên chịu nén (xanh). Luôn kiểm tra lại ở một nút chưa dùng, ví dụ nút $C$.',
      [S.fadeOut(fG), S.fadeOut([e7, ring]), S.set([bars.CD, bars.DE, bars.DH, bars.CH], { color: K.orange }, { delay: 0.4 }), S.set(bars.EH, { color: K.blue }, { delay: 0.4 }),
        S.write([vCD, vDE, vDH, vCH, vEH], { delay: 0.8 }), S.write(e8, { delay: 1.4 })], { wait: 1.2 });
  }
});
