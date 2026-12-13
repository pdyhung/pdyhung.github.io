/* Hoạt hình ch07 bài 8: các loại phóng xạ trên bảng nuclit (N, Z): alpha, beta-, beta+, gamma, chuỗi phân rã, khả năng đâm xuyên */
GeoAnim.register('ch07_cac_loai_phong_xa', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var DX = 0.88, DY = 0.9, h = 0.38;
    function C(N, Z) { return [-6.9 + (N - 138) * DX, -2.0 + (Z - 88) * DY]; }
    function box(N, Z, o) { var c = C(N, Z); return S.polygon([[c[0] - h, c[1] - h], [c[0] + h, c[1] - h], [c[0] + h, c[1] + h], [c[0] - h, c[1] + h]], o); }
    var grid = [], N, Z;
    for (N = 138; N <= 148; N++) for (Z = 88; Z <= 93; Z++) grid.push(box(N, Z, { color: K.grey, width: 1, fillOpacity: 0 }));
    var tkN = [138, 142, 146].map(function (n) { return S.tex([C(n, 88)[0], -2.9], '' + n, { color: K.muted, size: 0.6 }); });
    var tkZ = [88, 90, 92].map(function (z) { return S.tex([-7.75, C(138, z)[1]], '' + z, { color: K.muted, size: 0.6 }); });
    var axN = S.tex([2.9, -2.9], 'N', { color: K.muted, size: 0.8 });
    var axZ = S.tex([-7.75, 3.2], 'Z', { color: K.muted, size: 0.8 });
    var nuc = { U238: [146, 92, 'U', 238], Th234: [144, 90, 'Th', 234], Pa234: [143, 91, 'Pa', 234], U234: [142, 92, 'U', 234], Th230: [140, 90, 'Th', 230], Ra226: [138, 88, 'Ra', 226] };
    var fillc = {}, lab = {};
    Object.keys(nuc).forEach(function (k) {
      var d = nuc[k];
      fillc[k] = box(d[0], d[1], { color: K.white, fill: K.white, fillOpacity: 0.2, width: 2 });
      lab[k] = S.tex(C(d[0], d[1]), '^{' + d[3] + '}\\text{' + d[2] + '}', { color: K.white, size: 0.55 });
    });
    function arrowBetween(a, b, col) {
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), u = [dx / L, dy / L];
      return S.arrow([a[0] + 0.5 * u[0], a[1] + 0.5 * u[1]], [b[0] - 0.5 * u[0], b[1] - 0.5 * u[1]], { color: col, width: 3.5 });
    }
    function dec(from, to, col) { return arrowBetween(C(nuc[from][0], nuc[from][1]), C(nuc[to][0], nuc[to][1]), col); }
    // lệch số khối/điện tích tính bằng JS
    var U = nuc.U238, T = nuc.Th234;
    var aA = U[3] - 4, aZ = U[1] - 2;                 // alpha
    var bZ = T[1] + 1;                                  // beta-
    var aU = dec('U238', 'Th234', K.red), aB = dec('Th234', 'Pa234', K.blue), aC = dec('Pa234', 'U234', K.blue), aD = dec('U234', 'Th230', K.red), aE = dec('Th230', 'Ra226', K.red);
    var alp = S.point([C(146, 92)[0], C(146, 92)[1]], { color: K.red, r: 7 });
    var cX = box(147, 91, { color: K.green, fill: K.green, fillOpacity: 0.2, width: 2, dash: 5 }), lX = S.tex(C(147, 91), '\\text{X}', { color: K.green, size: 0.6 });
    var cY = box(148, 90, { color: K.green, fill: K.green, fillOpacity: 0.2, width: 2 }), lY = S.tex(C(148, 90), '\\text{Y}', { color: K.green, size: 0.6 });
    var aG = arrowBetween(C(147, 91), C(148, 90), K.green);
    var cS = box(141, 89, { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 2 }), lS = S.tex(C(141, 89), '\\text{X}^*', { color: K.yellow, size: 0.6 });
    var gw = (function () { var pts = [], i, y0 = C(141, 89)[1] + 0.45, x0 = C(141, 89)[0]; for (i = 0; i <= 40; i++) pts.push([x0 + 0.14 * Math.sin(i * 1.3), y0 + i * 0.05]); return S.path(pts, { color: K.yellow, width: 3 }); })();
    var q1 = S.tex([0, -3.7], '^{238}_{92}\\text{U} \\to {}^{' + aA + '}_{' + aZ + '}\\text{Th} + {}^{4}_{2}\\text{He}', { color: K.red, size: 0.95 });
    var q2 = S.tex([0, -4.5], '\\text{A: } 238 \\to ' + aA + ',\\quad \\text{Z: } 92 \\to ' + aZ, { color: K.white, size: 0.8 });
    var r1 = S.tex([0, -3.7], '^{234}_{90}\\text{Th} \\to {}^{234}_{' + bZ + '}\\text{Pa} + e^- + \\bar\\nu', { color: K.blue, size: 0.95 });
    var r2 = S.tex([0, -4.5], '\\text{n} \\to \\text{p} + e^- + \\bar\\nu:\\quad \\text{A không đổi, Z tăng 1}', { color: K.white, size: 0.8 });
    var g1 = S.tex([0, -3.7], '^{A}_{Z}\\text{X} \\to {}^{A}_{Z-1}\\text{Y} + e^+ + \\nu', { color: K.green, size: 0.95 });
    var g2 = S.tex([0, -4.5], '\\text{p} \\to \\text{n} + e^+ + \\nu:\\quad \\text{A không đổi, Z giảm 1}', { color: K.white, size: 0.8 });
    var m1 = S.tex([0, -3.7], '^{A}_{Z}\\text{X}^* \\to {}^{A}_{Z}\\text{X} + \\gamma', { color: K.yellow, size: 0.95 });
    var m2 = S.tex([0, -4.5], '\\text{không đổi A, Z; chỉ giải phóng năng lượng}', { color: K.white, size: 0.8 });
    var ch = S.tex([0, -3.7], '\\alpha \\times 3,\\ \\beta^- \\times 2:\\quad A:\\ 238 \\to ' + (238 - 12) + ',\\quad Z:\\ 92 \\to ' + (92 - 6 + 2) + '', { color: K.white, size: 0.9 });
    var dl = [S.tex([5.3, 2.2], '\\alpha:\\ \\Delta A = -4,\\ \\Delta Z = -2', { color: K.red, size: 0.8 }), S.tex([5.3, 1.2], '\\beta^-:\\ \\Delta A = 0,\\ \\Delta Z = +1', { color: K.blue, size: 0.8 }), S.tex([5.3, 0.2], '\\beta^+:\\ \\Delta A = 0,\\ \\Delta Z = -1', { color: K.green, size: 0.8 }), S.tex([5.3, -0.8], '\\gamma:\\ \\Delta A = 0,\\ \\Delta Z = 0', { color: K.yellow, size: 0.8 })];
    var sm = [['\\alpha:\\ A - 4,\\ Z - 2', K.red], ['\\beta^-:\\ A,\\ Z + 1', K.blue], ['\\beta^+:\\ A,\\ Z - 1', K.green], ['\\gamma:\\ A,\\ Z\\ (\\text{không đổi})', K.yellow]].map(function (r, i) { return S.tex([0, 2.4 - 1.5 * i], r[0], { color: r[1], size: 1.2 }); });
    // đâm xuyên
    var yA = 2.4, yB = 0.2, yG = -2.0;
    var bar = [[-2.2, 0.12, K.white, 0.55], [0.5, 0.2, K.grey, 0.7], [3.2, 0.5, K.orange, 0.55]].map(function (b) { return S.polygon([[b[0] - b[1], -3.4], [b[0] + b[1], -3.4], [b[0] + b[1], 3.6], [b[0] - b[1], 3.6]], { color: b[2], fill: b[2], fillOpacity: b[3], width: 2 }); });
    var barT = [S.text([-2.2, 4.3], 'tờ giấy', { color: K.white, size: 0.8 }), S.text([0.5, 4.3], 'nhôm vài mm', { color: K.grey, size: 0.8 }), S.text([3.2, 4.3], 'chì dày', { color: K.orange, size: 0.8 })];
    var srcT = [S.tex([-7.4, yA], '\\alpha', { color: K.red, size: 1.0 }), S.tex([-7.4, yB], '\\beta^-', { color: K.blue, size: 1.0 }), S.tex([-7.4, yG], '\\gamma', { color: K.yellow, size: 1.0 })];
    var pa = S.arrow([-6.8, yA], [-2.5, yA], { color: K.red, width: 4 }), pb = S.arrow([-6.8, yB], [0.2, yB], { color: K.blue, width: 4 });
    var pg1 = S.arrow([-6.8, yG], [2.6, yG], { color: K.yellow, width: 4 }), pg2 = S.arrow([3.9, yG], [6.9, yG], { color: K.yellow, width: 2, dash: 8 });
    var pt = [S.text([-6.8, yA - 0.6], 'bị tờ giấy chặn lại', { color: K.red, size: 0.7, anchor: 'left' }), S.text([-6.8, yB - 0.6], 'bị tấm nhôm chặn lại', { color: K.blue, size: 0.7, anchor: 'left' }), S.text([-6.8, yG - 0.6], 'xuyên qua, chỉ giảm bởi chì dày', { color: K.yellow, size: 0.7, anchor: 'left' })];
    var ion = S.text([5.6, yA], 'ion hóa mạnh nhất', { color: K.red, size: 0.75 });

    S.step('Mỗi hạt nhân là một ô trên bảng $(N, Z)$ với $N$ nơtron và $Z$ proton. Hạt nhân không bền tự biến đổi thành hạt nhân khác và phóng ra bức xạ: đó là <b>phóng xạ</b>.',
      [S.lag(S.fadeIn(grid, { dur: 0.3 }), 0.01), S.write([axN, axZ].concat(tkN, tkZ), { delay: 1.2 }), S.fadeIn(fillc.U238, { delay: 1.8 }), S.write(lab.U238, { delay: 2 })]);
    S.step('<b>Phân rã $\\alpha$:</b> hạt nhân phóng ra hạt $^{4}_{2}\\text{He}$ (2 proton + 2 nơtron), nên $A$ giảm 4, $Z$ giảm 2: $^{238}_{92}\\text{U} \\to {}^{' + aA + '}_{' + aZ + '}\\text{Th}$.',
      [S.create(aU, { delay: 0.2 }), S.fadeIn(alp, { delay: 0.2 }), S.move(alp, [C(146, 92)[0] + 3.2, C(146, 92)[1] + 1.4], { delay: 0.4, dur: 1.6 }), S.fadeOut(alp, { delay: 1.6, dur: 0.4 }), S.fadeIn(fillc.Th234, { delay: 1.2 }), S.write(lab.Th234, { delay: 1.4 }), S.write(q1, { delay: 1.6 }), S.write(q2, { delay: 2.3 }), S.write(dl[0], { delay: 2.6 })]);
    S.step('<b>Phân rã $\\beta^-$:</b> một nơtron biến thành proton, phóng ra electron và phản neutrino. $A$ không đổi, $Z$ tăng 1: $^{234}_{90}\\text{Th} \\to {}^{234}_{' + bZ + '}\\text{Pa}$.',
      [S.fadeOut([q1, q2], { dur: 0.4 }), S.create(aB, { delay: 0.4 }), S.fadeIn(fillc.Pa234, { delay: 1 }), S.write(lab.Pa234, { delay: 1.2 }), S.write(r1, { delay: 1.2 }), S.write(r2, { delay: 1.9 }), S.write(dl[1], { delay: 2.2 })]);
    S.step('<b>Phân rã $\\beta^+$:</b> một proton biến thành nơtron, phóng ra pozitron và neutrino. $A$ không đổi, $Z$ giảm 1 — mũi tên đi ngược hướng $\\beta^-$.',
      [S.fadeOut([r1, r2], { dur: 0.4 }), S.fadeIn([cX, lX], { delay: 0.4 }), S.create(aG, { delay: 0.9 }), S.fadeIn([cY, lY], { delay: 1.5 }), S.write(g1, { delay: 1.6 }), S.write(g2, { delay: 2.3 }), S.write(dl[2], { delay: 2.6 })]);
    S.step('<b>Phân rã $\\gamma$:</b> hạt nhân kích thích $\\text{X}^*$ hạ xuống mức thấp hơn và phát photon. Số nuclôn và điện tích không đổi, ô trên bảng đứng yên.',
      [S.fadeOut([g1, g2], { dur: 0.4 }), S.fadeIn([cS, lS], { delay: 0.4 }), S.create(gw, { delay: 0.9, dur: 1.3 }), S.write(m1, { delay: 1.2 }), S.write(m2, { delay: 1.9 }), S.write(dl[3], { delay: 2.2 })]);
    S.step('Nối các phân rã liên tiếp ta được <b>chuỗi phân rã</b>: U-238 qua 3 lần $\\alpha$ và 2 lần $\\beta^-$ thành Ra-226 ($A$: $238 \\to 226$, $Z$: $92 \\to 88$).',
      [S.fadeOut([m1, m2, cX, lX, cY, lY, cS, lS, gw, aG].concat(dl), { dur: 0.4 }), S.fadeIn([fillc.U234, fillc.Th230, fillc.Ra226], { delay: 0.4 }), S.write([lab.U234, lab.Th230, lab.Ra226], { delay: 0.6 }),
       S.create(aC, { delay: 0.8 }), S.create(aD, { delay: 1.4 }), S.create(aE, { delay: 2 }), S.write(ch, { delay: 2.6 })]);
    S.step('Các bức xạ khác nhau về khả năng xuyên: $\\alpha$ bị tờ giấy chặn, $\\beta^-$ bị tấm nhôm mỏng chặn, còn $\\gamma$ xuyên rất sâu, cần chì dày.',
      [S.fadeOut([ch, axN, axZ].concat(grid, tkN, tkZ, [aU, aB, aC, aD, aE]).concat(Object.keys(fillc).map(function (k) { return fillc[k]; }), Object.keys(lab).map(function (k) { return lab[k]; })), { dur: 0.5 }),
       S.lag(S.create(bar), 0.2, 0.5), S.write(barT, { delay: 0.8 }), S.write(srcT, { delay: 1 }), S.create(pa, { delay: 1.4 }), S.create(pb, { delay: 2.4 }), S.create([pg1, pg2], { delay: 3.4 }), S.write(pt, { delay: 3.6 }), S.write(ion, { delay: 4 })]);
    S.step('<b>Tóm lại:</b> $\\alpha$: $A-4$, $Z-2$; $\\beta^-$: $Z+1$; $\\beta^+$: $Z-1$; $\\gamma$: không đổi. Luôn bảo toàn số khối và điện tích.',
      [S.fadeOut([ion].concat(pt, barT, bar, srcT, [pa, pb, pg1, pg2]), { dur: 0.4 }), S.lag(S.write(sm), 0.5, 0.5), S.indicate(sm[0], { delay: 3 })], { wait: 1.5 });
  }
});
