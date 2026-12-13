/* Hoạt hình ch09 bài 6: thép đài, kiểm tra cắt Q1 = alpha L1 h0 Rbt và chọc thủng đài cọc */
GeoAnim.register('ch09_dai_coc', {
  bbox: [-8, 5.2, 8, -5.2],
  build: function (S, K) {
    var f = function (x, d) { return S.fmt(x, d); };
    var alpha = 0.5, L1 = 3, Rbt = 900, a = 0.05, SP = 281 + 695 + 306, Rs = 280;       // kN, m; Rbt = 0,9 MPa = 900 kN/m2
    var hReq = SP / (alpha * L1 * Rbt) + a;
    var yb = -1.0, sc = 3, x1 = -7.7, x2 = -0.3, hv = S.value(0.9);
    function Q(h) { return alpha * L1 * (h - a) * Rbt; }
    function top() { return yb + sc * hv.s.v; }
    var cap = S.polygon(function () { var t = top(); return [[x1, yb], [x2, yb], [x2, t], [x1, t]]; }, { color: K.white, fill: K.white, fillOpacity: 0.14, width: 3 });
    var col = S.polygon(function () { var t = top(); return [[-4.8, t], [-3.2, t], [-3.2, t + 1.6], [-4.8, t + 1.6]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var pile = function (x) { return S.polygon([[x - 0.35, -3.6], [x + 0.35, -3.6], [x + 0.35, yb], [x - 0.35, yb]], { color: K.teal, fill: K.teal, fillOpacity: 0.45, width: 2.5 }); };
    var pl = pile(-6.5), pr = pile(-1.5);
    var hT = S.tex([0.9, -1.4], function () { return 'h=' + f(hv.s.v, 2) + '\\ \\text{m}'; }, { size: 0.85 });
    var plane = S.segment(function () { return [-4.8, top()]; }, function () { return [-6.0, yb]; }, { color: K.orange, dash: 8, width: 3 });
    var sPa = S.arrow([-6.5, -4.7], [-6.5, -3.65], { color: K.red, width: 4.5 });
    var sPt = S.tex([-4.4, -4.5], '\\Sigma P=' + SP + '\\ \\text{kN}', { color: K.red, size: 0.85 });
    // biểu đồ so sánh
    var bs = -3.2, k4 = 400;
    function okc() { return Q(hv.s.v) >= SP ? K.green : K.red; }
    var barQ = S.polygon(function () { return [[2.6, bs], [4.2, bs], [4.2, bs + Q(hv.s.v) / k4], [2.6, bs + Q(hv.s.v) / k4]]; }, { color: okc, fill: K.blue, fillOpacity: 0.45, width: 2.5 });
    var barP = S.polygon([[5.2, bs], [6.8, bs], [6.8, bs + SP / k4], [5.2, bs + SP / k4]], { color: K.red, fill: K.red, fillOpacity: 0.45, width: 2.5 });
    var base = S.segment([2.2, bs], [7.2, bs], { color: K.muted, width: 2 });
    var lbQ = S.tex([3.4, bs - 0.4], 'Q_1', { size: 0.9, color: K.blue }), lbP = S.tex([6.0, bs - 0.4], '\\Sigma P', { size: 0.9, color: K.red });
    var vQ = S.tex(function () { return [3.4, bs + Q(hv.s.v) / k4 + 0.4]; }, function () { return f(Q(hv.s.v), 1); }, { size: 0.8, color: okc });
    var vP = S.tex([6.0, bs + SP / k4 + 0.4], String(SP), { size: 0.8, color: K.red });
    var fm = S.tex([4.6, 4.5], 'Q_1=\\alpha\\,L_1\\,h_0\\,R_{bt}', { size: 1, color: K.blue });
    var fn = S.tex([4.6, 3.6], function () { return 'Q_1=0{,}5\\cdot3\\cdot' + f(hv.s.v - a, 2) + '\\cdot900=' + f(Q(hv.s.v), 1) + '\\ \\text{kN}'; }, { size: 0.8 });
    var cmp = S.tex([4.6, 2.7], function () { return Q(hv.s.v) >= SP ? 'Q_1\\ge\\Sigma P\\ \\text{(đạt)}' : 'Q_1<\\Sigma P\\ \\text{(chưa đạt)}'; }, { size: 0.9, color: okc });
    var chart = [barQ, barP, base, lbQ, lbP, vQ, vP, fm, fn, cmp];
    // chọc thủng
    var pyr = S.polygon(function () { var t = top(), sp = t - yb - 0.15; return [[-4.8, t], [-4.8 - sp, yb + 0.15], [-3.2 + sp, yb + 0.15], [-3.2, t]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 2.5 });
    var pt1 = S.tex([4.6, 4.2], '\\alpha_1=1{,}5\\sqrt{1+\\dfrac{h_0}{c_1}}', { size: 0.9, color: K.yellow });
    var pt2 = S.tex([4.6, 2.9], 'P\\le P_c=\\left[\\alpha_1(b_c+c_2)+\\alpha_2(l_c+c_1)\\right]h_0R_{bt}', { size: 0.7, color: K.yellow });
    // thép đáy
    var M = SP * 0.45, h0 = hReq - a, As = M * 1e6 / (0.9 * Rs * 1000 * h0 / 1000 * 1000) * 1000 / 1000;
    As = M * 1e6 / (0.9 * Rs * h0 * 1000);                       // mm2 (M kN.m -> N.mm, h0 m -> mm)
    var nb = Math.ceil(As / (Math.PI * 20 * 20 / 4)), Asb = nb * Math.PI * 100;
    var rb = S.polyline(function () { return [[x1 + 0.3, yb + 0.7], [x1 + 0.3, yb + 0.25], [x2 - 0.3, yb + 0.25], [x2 - 0.3, yb + 0.7]]; }, { color: K.orange, width: 4.5 });
    var rbd = [-7.0, -5.8, -4.6, -3.4, -2.2, -1.0].map(function (x) { return S.circle([x, yb + 0.25], 0.12, { color: K.orange, fill: K.orange, fillOpacity: 1, width: 1 }); });
    var s1 = S.tex([4.6, 4.2], 'M=\\Sigma P\\cdot0{,}45=' + f(M, 0) + '\\ \\text{kN}\\cdot\\text{m}', { size: 0.85, color: K.orange });
    var s2 = S.tex([4.6, 3.1], 'A_s=\\dfrac{M}{0{,}9\\,R_s\\,h_0}=' + f(As, 0) + '\\ \\text{mm}^2', { size: 0.9, color: K.orange });
    var s3 = S.tex([4.6, 1.9], '\\Rightarrow\\ ' + nb + '\\varnothing20\\ (' + f(Asb, 0) + '\\ \\text{mm}^2)', { size: 0.9, color: K.yellow });
    var z1 = S.tex([4.6, 4.2], '\\text{Thép đáy: }A_s=\\dfrac{M}{0{,}9R_sh_0}', { size: 0.85, color: K.orange });
    var z2 = S.tex([4.6, 3.2], '\\text{Cắt: }Q_1=\\alpha L_1h_0R_{bt}\\ge\\Sigma P', { size: 0.85, color: K.blue });
    var z3 = S.tex([4.6, 2.2], '\\text{Chọc thủng: }P\\le P_c', { size: 0.85, color: K.yellow });

    S.step('Đài cọc nhìn từ bên cạnh: cột đặt trên đài dày $h=900$ mm, dưới là các cọc. Chiều cao hữu ích $h_0=h-a$ ($a=50$ mm lớp bảo vệ).',
      [S.create(cap), S.create(col, { delay: 0.3 }), S.lag([S.create(pl), S.create(pr)], 0.2, 0.6), S.write(hT, { delay: 1 })]);
    S.step('Kiểm tra cắt: lấy một tiết diện nghiêng sát chân cột (nét cam). Các cọc nằm ngoài tiết diện này đẩy đài lên với tổng $\\Sigma P=281+695+306=' + SP + '$ kN.',
      [S.create(plane), S.create(sPa, { delay: 0.8 }), S.write(sPt, { delay: 1.2 })]);
    S.step('Khả năng chịu cắt của bê tông đài: $Q_1=\\alpha L_1h_0R_{bt}$. Với $\\alpha=0{,}5$, $L_1=3$ m, $h_0=0{,}85$ m, $R_{bt}=0{,}9$ MPa thì $Q_1=' + f(Q(0.9), 1) + '$ kN.',
      [S.fadeIn([base, lbQ, lbP]), S.fadeIn(barQ, { delay: 0.3 }), S.fadeIn(barP, { delay: 0.8 }), S.write(fm, { delay: 0.3 }), S.write(fn, { delay: 1 }), S.fadeIn([vQ, vP], { delay: 1.4 })]);
    S.step('$Q_1=' + f(Q(0.9), 1) + '$ kN nhỏ hơn $\\Sigma P=' + SP + '$ kN: đài <b>chưa đủ</b> chịu cắt. Phải tăng chiều cao đài.',
      [S.fadeIn(cmp), S.indicate([barQ, barP], { dur: 1.2, delay: 0.4 })]);
    S.step('Tăng $h$ lên ' + f(hReq, 2) + ' m, bê tông chịu cắt nhiều hơn: $Q_1=' + f(Q(1.0), 1) + '$ kN, đã vượt $\\Sigma P$. Giảng viên dùng $\\alpha=0{,}5$ thay vì $0{,}7$ để dự phòng sau này nâng tầng.',
      [S.set(hv, { v: 1.0, dur: 3, delay: 0.3, ease: 'inOut' })]);
    S.step('Chọc thủng: cột ép xuyên đài theo tháp nghiêng $45^\\circ$ (vùng vàng). Đài càng dày, tháp càng rộng và càng khó bị xuyên thủng.',
      [S.fadeOut(chart, { dur: 0.4 }), S.fadeIn(pyr, { delay: 0.5 }), S.write(pt1, { delay: 0.9 }), S.write(pt2, { delay: 1.6 })]);
    S.step('Thép đáy đài chịu moment do phản lực cọc (giả sử cánh tay đòn $0{,}45$ m): $M=' + f(M, 0) + '$ kN·m, $A_s=M/(0{,}9R_sh_0)=' + f(As, 0) + '$ mm², chọn $' + nb + '\\varnothing20$.',
      [S.fadeOut([pt1, pt2, pyr], { dur: 0.4 }), S.create(rb, { delay: 0.5, dur: 1.5 }), S.fadeIn(rbd, { delay: 1.8 }), S.write(s1, { delay: 0.7 }), S.write(s2, { delay: 1.4 }), S.write(s3, { delay: 2.1 })]);
    S.step('<b>Tóm lại:</b> đài cọc phải đạt ba điều: thép đáy theo moment, cắt $Q_1\\ge\\Sigma P$ và chọc thủng $P\\le P_c$; chiều cao đài là biến số quyết định.',
      [S.fadeOut([s1, s2, s3], { dur: 0.4 }), S.write(z1, { delay: 0.5 }), S.write(z2, { delay: 1.2 }), S.write(z3, { delay: 1.9 })], { wait: 1.5 });
  }
});
