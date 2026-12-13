/* Hoạt hình ch09 bài 1: trọng tâm nhóm cọc, độ lệch tâm e và sức chịu tải vật liệu P_VL của cọc */
GeoAnim.register('ch09_ly_thuyet_coc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var f = function (x, d) { return S.fmt(x, d); };
    var u = 4 / 0.75;                                   // đơn vị vẽ trên mét
    var A = [-6, -3], B = [-2, -3], C = [-4, -3 + 4 * Math.sqrt(3) / 2];
    var G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    var eU = 1.5, Cc = [G[0] - eU, G[1]], eM = eU / u;
    var m = [[0, 0], [0.75, 0], [0.375, 0.75 * Math.sqrt(3) / 2]];
    var xg = (m[0][0] + m[1][0] + m[2][0]) / 3, yg = (m[0][1] + m[1][1] + m[2][1]) / 3;
    function sq(c, h) { return [[c[0] - h, c[1] - h], [c[0] + h, c[1] - h], [c[0] + h, c[1] + h], [c[0] - h, c[1] + h]]; }
    var pileOpt = { color: K.teal, fill: K.teal, fillOpacity: 0.45, width: 2.5 };
    var pA = S.circle(A, 0.4, pileOpt), pB = S.circle(B, 0.4, pileOpt), pC = S.circle(C, 0.4, pileOpt);
    var col = S.polygon(sq(Cc, 0.7), { color: K.white, fill: K.white, fillOpacity: 0.18, width: 3 });
    var cp = S.point(Cc, { color: K.white, r: 4 });
    var gp = S.point(G, { color: K.yellow, r: 6, label: 'G', labelDir: [0.35, 0.4] });
    var eSeg = S.segment(Cc, G, { color: K.red, width: 3 });
    var eTex = S.tex([G[0] - eU / 2, G[1] + 0.6], 'e = ' + f(eM, 2) + '\\ \\text{m}', { color: K.red, size: 0.85 });
    var e0 = S.tex([G[0] - eU / 2, G[1] + 0.6], 'e = 0', { color: K.green, size: 0.85 });
    var capL = S.text([-4, 2.2], 'Móng lệch tâm', { color: K.red });
    var capD = S.text([-4, 2.2], 'Móng đúng tâm', { color: K.green });
    var tx = S.tex([3.8, 3.4], 'x_G=\\dfrac{0+0{,}75+0{,}375}{3}=' + f(xg, 3) + '\\ \\text{m}', { size: 0.8, color: K.yellow });
    var ty = S.tex([3.8, 2.2], 'y_G=\\dfrac{0+0+' + f(m[2][1], 3) + '}{3}=' + f(yg, 3) + '\\ \\text{m}', { size: 0.8, color: K.yellow });
    // tiết diện cọc 200x200, 4Ø14
    var D = 200, d = 14, Rb = 11.5, Rs = 260, phi = 0.8;
    var AD = D * D, As = 4 * Math.PI * d * d / 4, mu = As / AD * 100;
    var Nb = Rb * AD / 1000, Ns = Rs * As / 1000, Pvl = phi * (Nb + Ns), Ptk = Pvl / 2;
    var sec = S.polygon([[1.5, 0.5], [5.5, 0.5], [5.5, 4.5], [1.5, 4.5]], { color: K.blue, fill: K.blue, fillOpacity: 0.22, width: 3 });
    var bars = [[2.2, 1.2], [4.8, 1.2], [4.8, 3.8], [2.2, 3.8]].map(function (p) { return S.circle(p, 0.22, { color: K.orange, fill: K.orange, fillOpacity: 0.9, width: 2 }); });
    var secT = S.tex([3.5, -0.15], 'D=200\\ \\text{mm},\\ 4\\varnothing14', { size: 0.8 });
    var L1 = S.tex([-0.9, -0.9], 'R_bA_D=11{,}5\\cdot40000=' + f(Nb, 1) + '\\ \\text{kN}', { color: K.blue, size: 0.85, anchor: 'left' });
    var L2 = S.tex([-0.9, -1.7], 'A_s=' + f(As, 2) + '\\ \\text{mm}^2,\\ \\mu=' + f(mu, 2) + '\\%', { color: K.orange, size: 0.85, anchor: 'left' });
    var L3 = S.tex([-0.9, -2.5], 'R_sA_s=260\\cdot' + f(As, 2) + '=' + f(Ns, 1) + '\\ \\text{kN}', { color: K.orange, size: 0.85, anchor: 'left' });
    var L4 = S.tex([-0.9, -3.4], 'P_{VL}=0{,}8\\,(' + f(Nb, 1) + '+' + f(Ns, 1) + ')=' + f(Pvl, 1) + '\\ \\text{kN}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var L5 = S.tex([-0.9, -4.3], 'P_{tk}=\\dfrac{P_{VL}}{2}=' + f(Ptk, 1) + '\\ \\text{kN}', { color: K.green, size: 0.95, anchor: 'left' });

    S.step('Móng cọc dưới một cột: ba cọc (tròn xanh) xếp hình tam giác, cột là hình vuông trắng. Cột đang nằm lệch về một phía.',
      [S.lag([S.create(pA), S.create(pB), S.create(pC)], 0.25), S.create(col, { delay: 0.9 }), S.create(cp, { delay: 1.2 }), S.fadeIn(capL, { delay: 1.4 })]);
    S.step('Trọng tâm nhóm cọc $G$ là trung bình cộng tọa độ tim cọc. Khoảng cách từ tâm cột tới $G$ là <b>độ lệch tâm $e$</b>.',
      [S.create(gp), S.create(eSeg, { delay: 0.6 }), S.write(eTex, { delay: 1 }), S.write(tx, { delay: 1.4 }), S.write(ty, { delay: 2 })]);
    S.step('Dời cột về đúng $G$: $e = 0$, đó là <b>móng đúng tâm</b>. Cột biên sát ranh không dời được nên mới sinh móng lệch tâm.',
      [S.fadeOut([tx, ty, eTex, capL, eSeg], { dur: 0.4 }), S.transform(col, sq(G, 0.7), { dur: 1.5, delay: 0.3 }), S.move(cp, G, { dur: 1.5, delay: 0.3 }), S.fadeIn(capD, { delay: 1.3 }), S.write(e0, { delay: 1.6 })]);
    S.step('Sang sức chịu tải của chính cây cọc. Mặt cắt cọc ép vuông $200\\times200$ mm, bê tông B20: phần bê tông chịu $R_bA_D$.',
      [S.fadeOut([capD, e0], { dur: 0.4 }), S.create(sec), S.write(secT, { delay: 0.8 }), S.write(L1, { delay: 1.2 })]);
    S.step('Thép dọc $4\\varnothing14$ ($R_s=260$ MPa) cho $A_s=' + f(As, 2) + '$ mm², hàm lượng $\\mu=' + f(mu, 2) + '\\%$; phần thép chịu $R_sA_s$.',
      [S.lag(S.create(bars), 0.2), S.write(L2, { delay: 0.8 }), S.write(L3, { delay: 1.5 })]);
    S.step('Cộng hai phần rồi nhân hệ số uốn dọc $\\varphi=0{,}8$: $P_{VL}=\\varphi(R_bA_D+R_sA_s)=' + f(Pvl, 1) + '$ kN. Đây là lực làm vỡ thân cọc.',
      [S.indicate([sec, bars[0]], { dur: 1 }), S.write(L4, { delay: 0.5 })]);
    S.step('Cọc ép không được dùng tới sức vỡ; tải thiết kế lấy một nửa: $P_{tk}=P_{VL}/2=' + f(Ptk, 1) + '$ kN.',
      [S.write(L5)]);
    S.step('<b>Tóm lại:</b> bố trí đúng tâm để $e$ nhỏ nhất; sức chịu tải cọc theo vật liệu $P_{VL}=\\varphi(R_bA_D+R_sA_s)$ và $P_{tk}=P_{VL}/2$.',
      [S.indicate([L4, L5], { dur: 1.2 })], { wait: 1.5 });
  }
});
