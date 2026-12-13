/* Hoạt hình ch09 bài 3: móng lệch tâm, moment M = N.e, phản lực cọc và dầm giằng móng */
GeoAnim.register('ch09_mong_lech_tam', {
  bbox: [-8, 5.5, 8, -6],
  build: function (S, K) {
    var f = function (x, d) { return S.fmt(x, d); };
    var N = 400, e = 0.6, s = 0.75, M = N * e, Ptk = 350;
    var P1n = N / 2 + M / s, P2n = N / 2 - M / s, P0 = N / 2;      // không dầm / có dầm giữ moment
    var kx = 4, xc = -e * kx, xp = s / 2 * kx, base = -5.0, ks = 0.0035;
    var th = S.value(0), p1 = S.value(P0), p2 = S.value(P0);
    function rot(p) { var a = th.s.v * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a); return [p[0] * c - p[1] * sn, p[0] * sn + p[1] * c]; }
    function rp(pts) { return function () { return pts.map(rot); }; }
    var cap = S.polygon(rp([[-3.2, -0.5], [2.4, -0.5], [2.4, 0.5], [-3.2, 0.5]]), { color: K.white, fill: K.white, fillOpacity: 0.14, width: 3 });
    var col = S.polygon(rp([[xc - 0.4, 0.5], [xc + 0.4, 0.5], [xc + 0.4, 3.6], [xc - 0.4, 3.6]]), { color: K.white, fill: K.white, fillOpacity: 0.14, width: 3 });
    var pileF = function (x) { return S.polygon([[x - 0.3, -3.3], [x + 0.3, -3.3], [x + 0.3, -0.5], [x - 0.3, -0.5]], { color: K.teal, fill: K.teal, fillOpacity: 0.4, width: 2.5 }); };
    var pl = pileF(-xp), pr = pileF(xp);
    var Narr = S.arrow(function () { return rot([xc, 5.2]); }, function () { return rot([xc, 3.7]); }, { color: K.blue, width: 4 });
    var Nt = S.tex([xc + 1.7, 4.5], 'N=400\\ \\text{kN}', { color: K.blue, size: 0.85 });
    var gl = S.line([0, -3.3], [0, 3.0], { color: K.yellow, dash: 8, width: 2 });
    var gp = S.point([0, 0], { color: K.yellow, r: 6, label: 'G', labelDir: [0.35, 0.4] });
    var eA = S.arrow([xc, 0], [0, 0], { color: K.red, width: 3 });
    var eT = S.tex([-0.6, 0.95], 'e=0{,}6\\ \\text{m}', { color: K.red, size: 0.8 });
    var cx = 0.6, cy = 2.2, cr = 1.1, a1 = 30, a2 = 150;
    var arc = S.arc([cx, cy], cr, a1, a2, { color: K.orange, width: 3.5 });
    var tip = [cx + cr * Math.cos(a2 * Math.PI / 180), cy + cr * Math.sin(a2 * Math.PI / 180)], dir = [-Math.sin(a2 * Math.PI / 180), Math.cos(a2 * Math.PI / 180)];
    var arcH = S.arrow([tip[0] - 0.3 * dir[0], tip[1] - 0.3 * dir[1]], [tip[0] + 0.02 * dir[0], tip[1] + 0.02 * dir[1]], { color: K.orange, width: 3.5 });
    var Mt = S.tex([1.4, 3.75], 'M=N\\cdot e=' + f(M, 0) + '\\ \\text{kN}\\cdot\\text{m}', { color: K.orange, size: 0.85 });
    function rcol(v) { return v < 0 || v > Ptk ? K.red : K.green; }
    function rArr(x, p) { return S.arrow([x, base], function () { return [x, base + ks * p.s.v]; }, { color: function () { return rcol(p.s.v); }, width: 4.5 }); }
    function rTex(x, p, nm) { return S.tex([x, -5.65], function () { return nm + '=' + f(p.s.v, 0) + '\\ \\text{kN}'; }, { size: 0.8, color: function () { return rcol(p.s.v); } }); }
    var r1 = rArr(-xp, p1), r2 = rArr(xp, p2), t1 = rTex(-xp, p1, 'P_1'), t2 = rTex(xp, p2, 'P_2');
    var cap2 = S.polygon([[5.0, -0.5], [7.6, -0.5], [7.6, 0.5], [5.0, 0.5]], { color: K.white, fill: K.white, fillOpacity: 0.14, width: 3 });
    var pile2 = S.polygon([[6.0, -3.3], [6.6, -3.3], [6.6, -0.5], [6.0, -0.5]], { color: K.teal, fill: K.teal, fillOpacity: 0.4, width: 2.5 });
    var beam = S.polygon([[2.4, -0.1], [5.0, -0.1], [5.0, 0.5], [2.4, 0.5]], { color: K.purple, fill: K.purple, fillOpacity: 0.4, width: 3 });
    var beamT = S.text([3.7, -1.1], 'dầm giằng', { color: K.purple });
    var bar = S.polyline([[7.1, 0.3], [-xp, 0.3], [-xp, -0.9]], { color: K.orange, width: 4 });
    var barT = S.text([3.2, 1.6], 'thép dầm tới đầu cọc xa, neo $40d$', { color: K.orange });
    var warn = S.text([2.9, -2.7], 'cọc bị nhổ, móng xoay', { color: K.red });

    S.step('Móng 2 cọc dưới cột biên sát ranh, nhìn từ bên cạnh. Lực dọc chân cột $N=400$ kN nằm lệch khỏi giữa nhóm cọc.',
      [S.create(cap), S.create(col, { delay: 0.3 }), S.lag([S.create(pl), S.create(pr)], 0.2, 0.5), S.create(Narr, { delay: 1 }), S.write(Nt, { delay: 1.3 })]);
    S.step('Trọng tâm nhóm cọc là $G$ (giữa hai cọc). Khoảng cách từ tâm cột tới $G$ là độ lệch tâm $e=0{,}6$ m.',
      [S.create(gl), S.create(gp, { delay: 0.5 }), S.create(eA, { delay: 0.8 }), S.write(eT, { delay: 1.4 })]);
    S.step('Dời lực $N$ về $G$ thì phải thêm một moment <b>$M=N\\cdot e=' + f(M, 0) + '$ kN·m</b>. Nếu chỉ có $N$ đặt giữa, mỗi cọc nhận $N/2=' + f(P0, 0) + '$ kN.',
      [S.create(arc), S.create(arcH, { delay: 0.8 }), S.write(Mt, { delay: 0.9 }), S.fadeIn([r1, r2, t1, t2], { delay: 1.4 })]);
    S.step('Nhưng moment làm đài xoay: $P_{1,2}=\\dfrac{N}{2}\\pm\\dfrac{M}{s}$ với $s=0{,}75$ m, cho $P_1=' + f(P1n, 0) + '$ kN (vượt $P_{tk}=350$) và $P_2=' + f(P2n, 0) + '$ kN, cọc bị <b>nhổ</b>.',
      [S.set(th, { v: 8, dur: 1.8 }), S.set(p1, { v: P1n, dur: 1.8 }), S.set(p2, { v: P2n, dur: 1.8 }), S.fadeIn(warn, { delay: 1.5 })]);
    S.step('Cách giữ móng: nối <b>dầm giằng</b> sang một móng khác đủ cứng. Đừng bao giờ nối vào một cột trơn, vì cột đơn không giữ nổi moment.',
      [S.fadeOut(warn, { dur: 0.3 }), S.create(cap2), S.create(pile2, { delay: 0.3 }), S.create(beam, { delay: 0.7 }), S.fadeIn(beamT, { delay: 1.3 })]);
    S.step('Dầm giằng giữ lại đúng moment $M$: đài hết xoay, hai cọc lại chịu đều $N/2=' + f(P0, 0) + '$ kN, nằm trong giới hạn $P_{tk}$.',
      [S.set(th, { v: 0, dur: 1.8 }), S.set(p1, { v: P0, dur: 1.8 }), S.set(p2, { v: P0, dur: 1.8 })]);
    S.step('Cấu tạo: thép dầm móng phải đi qua cột, vào đài tới tận đầu cọc phía xa rồi neo $40d$, nếu không dầm không giữ được moment.',
      [S.create(bar, { dur: 2 }), S.fadeIn(barT, { delay: 1.2 })]);
    S.step('<b>Tóm lại:</b> móng lệch tâm sinh $M=N\\cdot e$; cần dầm giằng nối vào móng có độ cứng, thép dầm tới đầu cọc xa, neo $40d$.',
      [S.indicate([Mt, bar], { dur: 1.2 })], { wait: 1.5 });
  }
});
