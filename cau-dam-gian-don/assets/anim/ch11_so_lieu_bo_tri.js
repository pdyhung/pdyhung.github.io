/* Hoạt hình ch11 bài 1: số liệu, bố trí chung và nội lực giữa nhịp của dầm giữa cầu I33 m */
GeoAnim.register('ch11_so_lieu_bo_tri', {
  bbox: [-8, 6, 8, -4.5],
  build: function (S, K) {
    var B = 8 + 2 * 1 + 2 * 0.5, Sp = 2.2, de = (B - 4 * Sp) / 2, nl = Math.floor(8000 / 3500);
    var Ltt = 33 - 2 * 0.3, L8 = Ltt * Ltt / 8;
    var DW = Math.round(0.075 * 22.5 * 8 / 5 * 100) / 100;
    var Mdc = 13.84 * L8 + 1632.8 + 3.87 * L8, Mdw = DW * L8, MLL = 2655.7;
    var Msd = Mdc + Mdw + MLL, Mu = 1.25 * Mdc + 1.5 * Mdw + 1.75 * MLL;
    var f = S.fmt;
    /* ---- mặt cắt ngang ---- */
    var gx = [-4.4, -2.2, 0, 2.2, 4.4], girders = [], i;
    for (i = 0; i < 5; i++) {
      var x = gx[i];
      girders.push(S.polygon([[x - 0.35, -0.75], [x + 0.35, -0.75], [x + 0.35, -0.5], [x + 0.1, -0.35], [x + 0.1, 0.6], [x + 0.4, 0.7], [x + 0.4, 0.9], [x - 0.4, 0.9], [x - 0.4, 0.7], [x - 0.1, 0.6], [x - 0.1, -0.35], [x - 0.35, -0.5]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2.5 }));
    }
    var slab = S.polygon([[-5.5, 0.9], [5.5, 0.9], [5.5, 1.1], [-5.5, 1.1]], { color: K.white, fill: K.white, fillOpacity: 0.25, width: 2.5 });
    var railL = S.polygon([[-5.5, 1.1], [-5, 1.1], [-5, 1.7], [-5.5, 1.7]], { color: K.grey, fill: K.grey, fillOpacity: 0.5, width: 2 });
    var railR = S.polygon([[5, 1.1], [5.5, 1.1], [5.5, 1.7], [5, 1.7]], { color: K.grey, fill: K.grey, fillOpacity: 0.5, width: 2 });
    var lane1 = S.polygon([[-4, 1.1], [0, 1.1], [0, 1.3], [-4, 1.3]], { color: K.teal, fill: K.teal, fillOpacity: 0.45, width: 2 });
    var lane2 = S.polygon([[0, 1.1], [4, 1.1], [4, 1.3], [0, 1.3]], { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2 });
    var lt1 = S.text([-2, 2.0], 'làn 1', { color: K.teal, size: 0.9 });
    var lt2 = S.text([2, 2.0], 'làn 2', { color: K.orange, size: 0.9 });
    var lanes = S.tex([0, 3.1], 'n_l = \\lfloor 8000/3500 \\rfloor = ' + nl, { color: K.yellow, size: 1 });
    var dB = S.segment([-5.5, -2.6], [5.5, -2.6], { color: K.yellow, width: 2 });
    var dB1 = S.segment([-5.5, -2.4], [-5.5, -2.8], { color: K.yellow, width: 2 });
    var dB2 = S.segment([5.5, -2.4], [5.5, -2.8], { color: K.yellow, width: 2 });
    var tB = S.tex([0, -3.3], 'B = 8 + 2\\cdot 1 + 2\\cdot 0{,}5 = ' + f(B, 0) + '\\ \\mathrm{m}', { color: K.yellow, size: 0.95 });
    var dS = S.segment([-2.2, -1.2], [0, -1.2], { color: K.green, width: 2 });
    var dS1 = S.segment([-2.2, -1.0], [-2.2, -1.4], { color: K.green, width: 2 });
    var dS2 = S.segment([0, -1.0], [0, -1.4], { color: K.green, width: 2 });
    var tS = S.tex([-1.1, -1.7], 'S = 2{,}2\\ \\mathrm{m}', { color: K.green, size: 0.85 });
    var dE = S.segment([4.4, -1.2], [5.5, -1.2], { color: K.pink, width: 2 });
    var dE1 = S.segment([4.4, -1.0], [4.4, -1.4], { color: K.pink, width: 2 });
    var dE2 = S.segment([5.5, -1.0], [5.5, -1.4], { color: K.pink, width: 2 });
    var tE = S.tex([4.95, -1.8], 'd_e = ' + f(de, 1) + '\\ \\mathrm{m}', { color: K.pink, size: 0.85 });
    var tE2 = S.tex([4.95, -2.2], '= 0{,}5S', { color: K.pink, size: 0.85 });
    var sec = [slab, railL, railR].concat(girders);
    var secAll = sec.concat([lane1, lane2, lt1, lt2, lanes, dB, dB1, dB2, tB, dS, dS1, dS2, tS, dE, dE1, dE2, tE, tE2]);
    /* ---- sơ đồ nhịp ---- */
    var sc = 16 / 33, xa = -8 + 0.3 * sc, xb = 8 - 0.3 * sc;
    var beam = S.polygon([[-8, 2.2], [8, 2.2], [8, 2.9], [-8, 2.9]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var supA = S.polygon([[xa, 2.2], [xa - 0.3, 1.7], [xa + 0.3, 1.7]], { color: K.white, fill: K.white, fillOpacity: 0.3, width: 2 });
    var supB = S.polygon([[xb, 2.2], [xb - 0.3, 1.7], [xb + 0.3, 1.7]], { color: K.white, fill: K.white, fillOpacity: 0.3, width: 2 });
    var dL = S.segment([xa, 1.3], [xb, 1.3], { color: K.yellow, width: 2 });
    var dL1 = S.segment([xa, 1.1], [xa, 1.5], { color: K.yellow, width: 2 });
    var dL2 = S.segment([xb, 1.1], [xb, 1.5], { color: K.yellow, width: 2 });
    var tL = S.tex([0, 0.85], 'L_{tt} = 33 - 2\\cdot 0{,}3 = ' + f(Ltt, 1) + '\\ \\mathrm{m}', { color: K.yellow, size: 0.9 });
    var span = [beam, supA, supB, dL, dL1, dL2, tL];
    var dcA = [], dwA = [];
    for (i = 0; i < 13; i++) {
      var xx = xa + (xb - xa) * (i + 0.5) / 13;
      dcA.push(S.arrow([xx, 3.9], [xx, 3.0], { color: K.blue, width: 2 }));
      dwA.push(S.arrow([xx, 4.6], [xx, 4.0], { color: K.teal, width: 2 }));
    }
    var dcT = S.tex([-5.2, 5.4], 'DC:\\ 26{,}28 + 3{,}87\\ \\mathrm{kN/m}', { color: K.blue, size: 0.8 });
    var dwT = S.tex([-5.2, 4.6], 'DW:\\ ' + f(DW, 2) + '\\ \\mathrm{kN/m}', { color: K.teal, size: 0.8 });
    var axs = [[-2.3, 35], [-0.2, 145], [1.9, 145]], llA = [];
    axs.forEach(function (a) { llA.push(S.arrow([a[0], 3.0 + 0.5 + a[1] / 145 * 1.1], [a[0], 3.0], { color: K.red, width: 3 })); });
    var llT = S.tex([5.2, 5.4], 'LL+IM:\\ \\text{xe HL-93}', { color: K.red, size: 0.8 });
    var mv = S.value(0), base = -0.3, H = 4.1;
    var mpts = function () { var p = [[xa, base]], n = 40, j, u; for (j = 0; j <= n; j++) { u = j / n; p.push([xa + u * (xb - xa), base - H * (mv.s.v / Mu) * 4 * u * (1 - u)]); } p.push([xb, base]); return p; };
    var mdiag = S.polygon(mpts, { color: function () { return mv.s.v <= Mdc + 0.5 ? K.blue : (mv.s.v <= Msd + 0.5 ? K.purple : K.yellow); }, fill: K.purple, fillOpacity: 0.25, width: 3 });
    var mbase = S.segment([xa, base], [xb, base], { color: K.grey, width: 1.5 });
    var mtxt = S.tex([5.2, -3.6], function () { return 'M = ' + f(mv.s.v, 0) + '\\ \\mathrm{kN{\\cdot}m}'; }, { color: K.white, size: 1.05 });
    var f1 = S.tex([-5.6, -3.6], 'M = wL^2/8,\\ \\ L^2/8 = ' + f(L8, 2), { color: K.blue, size: 0.8 });
    var f2 = S.tex([-5.6, -4.2], 'M_{sd} = \\sum M = ' + f(Msd, 0), { color: K.purple, size: 0.8 });
    var f3 = S.tex([-5.6, -4.2], 'M_u = 1{,}25\\,DC + 1{,}5\\,DW + 1{,}75\\,LL', { color: K.yellow, size: 0.8 });
    var f4 = S.tex([-5.6, -3.6], 'M_u = ' + f(Mu, 1) + '\\ \\mathrm{kN{\\cdot}m}', { color: K.yellow, size: 1.1 });

    S.step('Cầu ví dụ: <b>5 dầm I33</b> đặt cách nhau $S = 2{,}2$ m, đỡ bản mặt cầu và hai lan can.',
      [S.lag(S.create(girders, { dur: 0.8 }), 0.15), S.create(slab, { delay: 0.8 }), S.create([railL, railR], { delay: 1.2 })]);
    S.step('Bề rộng cầu cộng từ ngoài vào: xe chạy 8 m, hai lề 1 m, hai lan can 0,5 m, được $B = ' + f(B, 0) + '$ m.',
      [S.create([dB, dB1, dB2]), S.write(tB, { delay: 0.6 })]);
    S.step('Phần xe chạy 8 m chia được $\\lfloor 8000/3500 \\rfloor = ' + nl + '$ làn thiết kế, hệ số làn $m = 1{,}0$.',
      [S.create([lane1, lane2]), S.fadeIn([lt1, lt2], { delay: 0.5 }), S.write(lanes, { delay: 0.8 })]);
    S.step('Dầm giữa cách nhau $S = 2{,}2$ m; phần hẫng mỗi bên $d_e = (11 - 4\\cdot 2{,}2)/2 = ' + f(de, 1) + '$ m $= 0{,}5S$, hợp lý.',
      [S.create([dS, dS1, dS2]), S.write(tS, { delay: 0.5 }), S.create([dE, dE1, dE2], { delay: 1 }), S.write([tE, tE2], { delay: 1.4 })]);
    S.step('Nhìn dọc cầu: dầm dài 33 m, gối cách đầu dầm 0,3 m nên nhịp tính toán $L_{tt} = ' + f(Ltt, 1) + '$ m.',
      [S.fadeOut(secAll, { dur: 0.6 }), S.create(beam, { delay: 0.7 }), S.create([supA, supB], { delay: 1 }), S.create([dL, dL1, dL2], { delay: 1.4 }), S.write(tL, { delay: 1.8 })]);
    S.step('Tĩnh tải DC của dầm, bản, lan can tác dụng trước. Mô men giữa nhịp $M = wL^2/8$ với $L^2/8 = ' + f(L8, 2) + '$.',
      [S.fadeOut([dL, dL1, dL2, tL]), S.lag(S.create(dcA, { dur: 0.5 }), 0.05), S.write(dcT, { delay: 0.8 }), S.fadeIn([mbase, mdiag, mtxt, f1], { delay: 1 }), S.set(mv, { v: Mdc, dur: 2.5, delay: 1.2, ease: 'inOut' })]);
    S.step('Thêm lớp phủ DW và hoạt tải xe HL-93: mô men sử dụng cộng mọi thành phần với hệ số 1, được $M_{sd} = ' + f(Msd, 0) + '$ kN·m.',
      [S.lag(S.create(dwA, { dur: 0.5 }), 0.05), S.write(dwT, { delay: 0.6 }), S.lag(S.create(llA, { dur: 0.6 }), 0.2, 0.6), S.write(llT, { delay: 0.9 }), S.fadeOut(f1, { delay: 0.4 }), S.fadeIn(f2, { delay: 1.2 }), S.set(mv, { v: Msd, dur: 2.5, delay: 1.2, ease: 'inOut' })]);
    S.step('Trạng thái Cường độ I nhân tải với hệ số lớn hơn: $M_u = 1{,}25\\,DC + 1{,}5\\,DW + 1{,}75\\,LL$. Hoạt tải chiếm phần lớn.',
      [S.fadeOut(f2, { dur: 0.4 }), S.fadeIn(f3, { delay: 0.4 }), S.set(mv, { v: Mu, dur: 2.5, delay: 0.8, ease: 'inOut' })]);
    S.step('Tổng kết: số liệu gom một lần, rồi mỗi bước tính ra nhu cầu. Giữa nhịp dầm giữa có $M_u = ' + f(Mu, 1) + '$ kN·m, $M_{sd} = ' + f(Msd, 0) + '$ kN·m.',
      [S.fadeOut(f3, { dur: 0.4 }), S.write(f4, { delay: 0.4 }), S.indicate(mdiag, { delay: 1, dur: 1.2 }), S.indicate(f4, { delay: 1 })], { wait: 1.5 });
  }
});
