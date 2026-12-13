/* Hoạt hình ch07 bài 7: độ hụt khối, năng lượng liên kết riêng ε(A), phân hạch và nhiệt hạch */
GeoAnim.register('ch07_phan_hach_nhiet_hach', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var MP = 1.007276, MN = 1.008665, MHE = 4.001506;
    var EPS = { H2: 1.112, H3: 2.827, He4: 7.074, Fe56: 8.790, Kr92: 8.512, Ba141: 8.327, U235: 7.591 };
    var dm = 2 * MP + 2 * MN - MHE, Elk = dm * 931.5, eHe = Elk / 4;
    var Qf = 141 * EPS.Ba141 + 92 * EPS.Kr92 - 235 * EPS.U235;
    var Qd = 4 * EPS.He4 - 2 * EPS.H2 - 3 * EPS.H3;
    var perF = Qf / 236, perD = Qd / 5;
    var X0 = -5.8, Y0 = -3.5;
    function X(A) { return X0 + 11.6 * Math.log(A / 2) / Math.log(120); }
    function Y(e) { return Y0 + 0.8 * e; }
    // bước 1: nuclôn kết hợp
    var C = [-3.4, 0.8];
    var cl = [[-0.32, 0.32, 'p'], [0.32, 0.32, 'n'], [-0.32, -0.32, 'n'], [0.32, -0.32, 'p']];
    var st = [[-6.8, 2.9], [-5.0, -2.4], [-1.2, 3.3], [-1.0, -2.2]];
    var nuc = cl.map(function (c, i) { return S.point(st[i], { color: c[2] === 'p' ? K.red : K.blue, r: 15 }); });
    var key = S.tex([-6.8, -4.3], '\\bullet\\ \\text{proton}\\quad \\bullet\\ \\text{nơtron}', { color: K.muted, size: 0.7, anchor: 'left' });
    var t1 = S.tex([1.2, 3.4], '\\Delta m = 2m_p + 2m_n - m_{He} = ' + S.fmt(dm, 4) + '\\ \\text{u}', { color: K.white, size: 0.85, anchor: 'left' });
    var t2 = S.tex([1.2, 2.0], 'E_{lk} = 931{,}5\\,\\Delta m = ' + S.fmt(Elk, 1) + '\\ \\text{MeV}', { color: K.orange, size: 0.85, anchor: 'left' });
    var t3 = S.tex([1.2, 0.6], '\\varepsilon = \\dfrac{E_{lk}}{A} = ' + S.fmt(eHe, 2) + '\\ \\text{MeV/nuclôn}', { color: K.yellow, size: 0.9, anchor: 'left' });
    // đồ thị
    var data = [[2, 1.112], [3, 2.827], [4, 7.074], [6, 5.33], [7, 5.61], [9, 6.46], [12, 7.68], [16, 7.976], [20, 8.03], [24, 8.26], [32, 8.49], [40, 8.55], [56, 8.79], [64, 8.74], [80, 8.69], [92, 8.512], [100, 8.58], [120, 8.5], [141, 8.327], [160, 8.2], [180, 8.0], [200, 7.87], [220, 7.73], [238, 7.57]];
    var cur = S.path(data.map(function (d) { return [X(d[0]), Y(d[1])]; }), { color: K.teal, width: 3.5 });
    var axX = S.arrow([X0 - 0.4, Y0], [6.9, Y0], { color: K.muted, width: 2 });
    var axY = S.arrow([X0 - 0.4, Y0], [X0 - 0.4, 4.6], { color: K.muted, width: 2 });
    var axl = S.tex([7.3, Y0 + 0.4], 'A', { color: K.muted, size: 0.8 });
    var ayl = S.tex([X0 + 1.4, 4.6], '\\varepsilon\\ (\\text{MeV/nuclôn})', { color: K.muted, size: 0.7 });
    var tkx = [5, 10, 20, 50, 100, 200].map(function (a) { return S.tex([X(a), Y0 - 0.35], '' + a, { color: K.muted, size: 0.6 }); });
    var tky = [2, 4, 6, 8].map(function (e) { return S.tex([X0 - 0.65, Y(e)], '' + e, { color: K.muted, size: 0.6, anchor: 'right' }); });
    function P(A, k, col) { return S.point([X(A), Y(EPS[k])], { color: col, r: 6 }); }
    var pHe = P(4, 'He4', K.white), pFe = P(56, 'Fe56', K.yellow), pU = P(235, 'U235', K.red), pBa = P(141, 'Ba141', K.red), pKr = P(92, 'Kr92', K.red), pH2 = P(2, 'H2', K.orange), pH3 = P(3, 'H3', K.orange);
    var lHe = S.tex([X(4) + 0.25, Y(EPS.He4) + 0.35], '^{4}\\text{He}', { color: K.white, size: 0.7, anchor: 'left' });
    var lFe = S.tex([X(56), Y(EPS.Fe56) + 0.5], '^{56}\\text{Fe}:\\ 8{,}79', { color: K.yellow, size: 0.75 });
    var lU = S.tex([X(235), Y(EPS.U235) - 0.5], '^{235}\\text{U}', { color: K.red, size: 0.75 });
    var lBa = S.tex([X(141), Y(EPS.Ba141) - 0.5], '^{141}\\text{Ba}', { color: K.red, size: 0.7 });
    var lKr = S.tex([X(92), Y(EPS.Kr92) - 0.5], '^{92}\\text{Kr}', { color: K.red, size: 0.7 });
    var lH2 = S.tex([X(2) + 0.35, Y(EPS.H2)], '^{2}\\text{H}', { color: K.orange, size: 0.7, anchor: 'left' });
    var lH3 = S.tex([X(3) + 0.35, Y(EPS.H3) - 0.05], '^{3}\\text{H}', { color: K.orange, size: 0.7, anchor: 'left' });
    var aF1 = S.arrow([X(235) - 0.1, Y(EPS.U235) + 0.5], [X(141) + 0.1, Y(EPS.Ba141) + 0.5], { color: K.red, width: 3 });
    var aF2 = S.arrow([X(235) - 0.1, Y(EPS.U235) + 1.0], [X(92) + 0.1, Y(EPS.Kr92) + 1.0], { color: K.red, width: 3 });
    var fi1 = S.tex([-2.0, -0.6], '^{1}_{0}\\text{n} + {}^{235}_{92}\\text{U} \\to {}^{141}_{56}\\text{Ba} + {}^{92}_{36}\\text{Kr} + 3\\,{}^{1}_{0}\\text{n}', { color: K.red, size: 0.8, anchor: 'left' });
    var fi2 = S.tex([-2.0, -1.8], 'Q = ' + S.fmt(Qf, 0) + '\\ \\text{MeV}\\ (\\approx 170\\text{–}200)', { color: K.yellow, size: 0.9, anchor: 'left' });
    var ch1 = S.tex([-2.0, -2.9], '1\\to 3 \\to 9 \\to 27 \\to \\dots\\ \\text{(dây chuyền)}', { color: K.white, size: 0.85, anchor: 'left' });
    var aD1 = S.arrow([X(2) + 0.05, Y(EPS.H2) + 0.2], [X(4) - 0.05, Y(EPS.He4) - 0.2], { color: K.orange, width: 3 });
    var aD2 = S.arrow([X(3) + 0.2, Y(EPS.H3) + 0.2], [X(4) + 0.1, Y(EPS.He4) - 0.2], { color: K.orange, width: 3 });
    var fu1 = S.tex([-2.0, -0.6], '^{2}_{1}\\text{H} + {}^{3}_{1}\\text{H} \\to {}^{4}_{2}\\text{He} + {}^{1}_{0}\\text{n}', { color: K.orange, size: 0.8, anchor: 'left' });
    var fu2 = S.tex([-2.0, -1.8], 'Q = ' + S.fmt(Qd, 1) + '\\ \\text{MeV}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var cp1 = S.tex([-2.0, -0.6], '\\text{phân hạch: } ' + S.fmt(perF, 2) + '\\ \\text{MeV/nuclôn}', { color: K.red, size: 0.85, anchor: 'left' });
    var cp2 = S.tex([-2.0, -1.8], '\\text{nhiệt hạch: } ' + S.fmt(perD, 2) + '\\ \\text{MeV/nuclôn}', { color: K.orange, size: 0.85, anchor: 'left' });
    var cp3 = S.tex([-2.0, -3.0], '4\\,{}^{1}_{1}\\text{H} \\to {}^{4}_{2}\\text{He} + \\dots + 26{,}7\\ \\text{MeV}\\ (\\text{Mặt Trời})', { color: K.white, size: 0.8, anchor: 'left' });
    var fin = S.tex([-2.0, -1.8], 'E_{lk} = \\Delta m\\,c^2,\\quad Q = \\sum E_{lk,sau} - \\sum E_{lk,trước}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var fz = S.tex([-2.0, -3.0], '\\text{Fe-56 bền nhất: } \\varepsilon_{max} \\approx 8{,}8\\ \\text{MeV}', { color: K.yellow, size: 0.8, anchor: 'left' });

    S.step('Hạt nhân $^{4}_{2}\\text{He}$ gồm 2 proton và 2 nơtron. Khi các nuclôn kết hợp, khối lượng hạt nhân <b>nhỏ hơn</b> tổng khối lượng các nuclôn riêng lẻ.',
      [S.lag(S.fadeIn(nuc, { scale: 0.3 }), 0.2), S.write(key, { delay: 0.6 }), S.lag(nuc.map(function (n, i) { return S.move(n, [C[0] + cl[i][0], C[1] + cl[i][1]], { dur: 1.6 }); }), 0.15, 1.5), S.write(t1, { delay: 3 })]);
    S.step('Độ hụt khối $\\Delta m = ' + S.fmt(dm, 4) + '$ u ứng với năng lượng liên kết $E_{lk} = \\Delta m\\,c^2 = ' + S.fmt(Elk, 1) + '$ MeV. Chia cho $A = 4$ được năng lượng liên kết riêng $\\varepsilon$.',
      [S.write(t2), S.write(t3, { delay: 1.2 })]);
    S.step('Vẽ $\\varepsilon$ theo số khối $A$: tăng nhanh rồi đạt cực đại ở $^{56}\\text{Fe}$ (khoảng $8{,}8$ MeV/nuclôn), sau đó giảm chậm. Hạt nhân có $\\varepsilon$ càng lớn càng bền.',
      [S.fadeOut([t1, t2, t3, key].concat(nuc), { dur: 0.5 }), S.create([axX, axY], { delay: 0.5 }), S.write([axl, ayl].concat(tkx, tky), { delay: 0.8 }), S.create(cur, { delay: 1.2, dur: 3 }),
       S.fadeIn([pHe, pFe], { delay: 3.5, scale: 0.3 }), S.write([lHe, lFe], { delay: 3.8 })]);
    S.step('<b>Phân hạch:</b> hạt nhân nặng như $^{235}\\text{U}$ vỡ thành hai hạt nhân trung bình ($\\varepsilon$ lớn hơn) nên tỏa năng lượng $Q \\approx ' + S.fmt(Qf, 0) + '$ MeV.',
      [S.fadeIn([pU, pBa, pKr], { scale: 0.3 }), S.write([lU, lBa, lKr], { delay: 0.3 }), S.create([aF1, aF2], { delay: 0.8 }), S.write(fi1, { delay: 1.5 }), S.write(fi2, { delay: 2.2 })]);
    S.step('Mỗi phân hạch phóng ra thêm 3 nơtron, mỗi nơtron này gây phân hạch tiếp: số phân hạch tăng $1, 3, 9, 27\\dots$ — <b>phản ứng dây chuyền</b>.',
      [S.write(ch1), S.indicate(ch1, { delay: 1.2 })]);
    S.step('<b>Nhiệt hạch:</b> hai hạt nhân nhẹ như $^{2}\\text{H}$ và $^{3}\\text{H}$ hợp lại thành $^{4}\\text{He}$ ($\\varepsilon$ lớn hơn nhiều), tỏa $Q = ' + S.fmt(Qd, 1) + '$ MeV.',
      [S.fadeOut([aF1, aF2, fi1, fi2, ch1], { dur: 0.5 }), S.fadeIn([pH2, pH3], { delay: 0.5, scale: 0.3 }), S.write([lH2, lH3], { delay: 0.8 }), S.create([aD1, aD2], { delay: 1.3 }), S.write(fu1, { delay: 2 }), S.write(fu2, { delay: 2.7 })]);
    S.step('Tính trên mỗi nuclôn: nhiệt hạch tỏa khoảng $' + S.fmt(perD, 2) + '$ MeV, phân hạch chỉ khoảng $' + S.fmt(perF, 2) + '$ MeV, gấp ' + S.fmt(perD / perF, 1).replace('{,}', ',') + ' lần. Mặt Trời phát sáng nhờ nhiệt hạch hidro.',
      [S.fadeOut([fu1, fu2], { dur: 0.4 }), S.write(cp1, { delay: 0.5 }), S.write(cp2, { delay: 1.2 }), S.write(cp3, { delay: 2 })]);
    S.step('<b>Tóm lại:</b> năng lượng giải phóng bằng hiệu năng lượng liên kết sau và trước phản ứng; hạt nhân quanh Fe-56 bền nhất nên nặng thì phân hạch, nhẹ thì nhiệt hạch.',
      [S.fadeOut([cp1, cp2, cp3], { dur: 0.4 }), S.write(fin, { delay: 0.5 }), S.write(fz, { delay: 1.2 }), S.indicate(pFe, { delay: 1.8 })], { wait: 1.5 });
  }
});
