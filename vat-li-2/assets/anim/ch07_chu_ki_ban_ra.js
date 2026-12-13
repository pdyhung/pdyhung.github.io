/* Hoạt hình ch07 bài 9: chu kì bán rã — N = N0 (1/2)^(t/T) = N0 e^(−λt), định tuổi bằng C-14 */
GeoAnim.register('ch07_chu_ki_ban_ra', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var NTOT = 128, COLS = 16, i;
    var seed = 12345; function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    var order = []; for (i = 0; i < NTOT; i++) order.push(i);
    for (i = NTOT - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), tmp = order[i]; order[i] = order[j]; order[j] = tmp; }
    var dots = [];
    for (i = 0; i < NTOT; i++) dots.push(S.point([-7.4 + (i % COLS) * 0.4, 4.3 - Math.floor(i / COLS) * 0.4], { color: K.blue, r: 5.5 }));
    function grp(a, b) { return order.slice(a, b).map(function (k) { return dots[k]; }); }
    function decay(a, b, gap, delay) { return S.lag(grp(a, b).map(function (d) { return S.set(d, { color: K.grey, opacity: 0.35, dur: 0.4 }); }), gap, delay || 0); }
    var nTr = S.value(NTOT), tTr = S.value(0);
    var tN = S.tex([0.2, 3.8], function () { return 'N = ' + Math.round(nTr.s.v) + '\\quad (N_0 = ' + NTOT + ')'; }, { color: K.blue, size: 0.95, anchor: 'left' });
    var tT = S.tex([0.2, 2.7], function () { return 't = ' + String(Math.round(tTr.s.v * 10) / 10).replace('.', '{,}') + '\\,T'; }, { color: K.white, size: 0.95, anchor: 'left' });
    var tR = S.text([0.2, 1.7], 'mỗi hạt nhân phân rã ngẫu nhiên', { color: K.muted, size: 0.75, anchor: 'left' });
    // đồ thị
    var gx0 = -6.5, gy0 = -4.3;
    function gX(t) { return gx0 + 2.4 * t; }
    function gY(r) { return gy0 + 3.7 * r; }
    var axX = S.arrow([gx0, gy0], [6.4, gy0], { color: K.muted, width: 2 });
    var axY = S.arrow([gx0, gy0], [gx0, -0.1], { color: K.muted, width: 2 });
    var axl = S.tex([6.9, gy0 + 0.3], 't', { color: K.muted, size: 0.8 });
    var ayl = S.tex([gx0 + 0.9, -0.2], 'N/N_0', { color: K.muted, size: 0.75 });
    var tkx = [1, 2, 3, 4, 5].map(function (k) { return S.tex([gX(k), gy0 - 0.35], (k === 1 ? '' : k) + 'T', { color: K.muted, size: 0.65 }); });
    var tky = [[1, '1'], [0.5, '\\tfrac{1}{2}'], [0.25, '\\tfrac{1}{4}'], [0.125, '\\tfrac{1}{8}']].map(function (a) { return S.tex([gx0 - 0.3, gY(a[0])], a[1], { color: K.muted, size: 0.65, anchor: 'right' }); });
    var cp = []; for (i = 0; i <= 100; i++) cp.push([gX(i * 0.05), gY(Math.pow(0.5, i * 0.05))]);
    var curve = S.path(cp, { color: K.teal, width: 3.5 });
    var pts = [1, 2, 3, 4].map(function (k) { return S.point([gX(k), gY(Math.pow(0.5, k))], { color: K.yellow, r: 6 }); });
    var gd = [1, 2, 3, 4].map(function (k) { return S.polyline([[gx0, gY(Math.pow(0.5, k))], [gX(k), gY(Math.pow(0.5, k))], [gX(k), gy0]], { color: K.muted, width: 1.5, dash: 5 }); });
    var f1 = S.tex([1.2, 0.7], 'N = N_0\\left(\\dfrac{1}{2}\\right)^{t/T}', { color: K.yellow, size: 1.0, anchor: 'left' });
    var LAM = Math.LN2;
    var f2 = S.tex([1.2, -0.8], 'N = N_0\\,e^{-\\lambda t},\\quad \\lambda = \\dfrac{\\ln 2}{T} \\approx \\dfrac{' + S.fmt(LAM, 3) + '}{T}', { color: K.white, size: 0.9, anchor: 'left' });
    var Tc = 5730, tc = Tc * Math.log(1 / 0.25) / Math.log(2);
    var marker = S.point([gX(2), gY(0.25)], { color: K.red, r: 8 });
    var mline = S.polyline([[gx0, gY(0.25)], [gX(2), gY(0.25)], [gX(2), gy0]], { color: K.red, width: 2.5, dash: 6 });
    var c1 = S.tex([1.2, 0.7], '\\text{C-14}:\\ T = 5730\\ \\text{năm}', { color: K.white, size: 0.9, anchor: 'left' });
    var c2 = S.tex([1.2, -0.6], '\\dfrac{N}{N_0} = 25\\%\\ \\Rightarrow\\ t = T\\log_2\\dfrac{N_0}{N} = 2T', { color: K.red, size: 0.9, anchor: 'left' });
    var c3 = S.tex([1.2, -1.9], 't = ' + String(Math.round(tc)).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\,') + '\\ \\text{năm}', { color: K.red, size: 1.0, anchor: 'left' });
    var s1 = S.tex([1.2, 0.7], 'N = N_0\\,2^{-t/T} = N_0\\,e^{-\\lambda t}', { color: K.yellow, size: 1.0, anchor: 'left' });
    var s2 = S.tex([1.2, -0.6], '\\lambda = \\dfrac{\\ln 2}{T},\\qquad H = \\lambda N', { color: K.yellow, size: 1.0, anchor: 'left' });

    S.step('Một mẫu có $128$ hạt nhân phóng xạ (chấm xanh). Mỗi hạt nhân phân rã <b>ngẫu nhiên</b>, không thể đoán hạt nào phân rã trước hay lúc nào.',
      [S.lag(S.fadeIn(dots, { scale: 0.3, dur: 0.3 }), 0.01), S.write([tN, tT]), S.write(tR, { delay: 1.5 }), decay(0, 6, 0.7, 2.2), S.set(nTr, { v: NTOT - 6, dur: 3.5, delay: 2.2, ease: 'linear' })]);
    S.step('Nhưng với số lớn hạt nhân, có quy luật: sau mỗi khoảng $T$ (<b>chu kì bán rã</b>) số hạt nhân chưa phân rã giảm đúng một nửa — còn $64$.',
      [S.fadeOut(tR, { dur: 0.3 }), decay(6, 64, 0.04, 0.3), S.set(tTr, { v: 1, dur: 2.8, delay: 0.3 }), S.set(nTr, { v: 64, dur: 2.8, delay: 0.3 }),
       S.create([axX, axY]), S.write([axl, ayl].concat(tkx, tky), { delay: 0.4 }), S.fadeIn(pts[0], { delay: 3, scale: 0.3 }), S.create(gd[0], { delay: 3 })]);
    S.step('Thêm khoảng $T$ nữa: còn $32$; thêm nữa: còn $16$. Cứ mỗi chu kì $T$, số hạt nhân còn lại lại giảm một nửa: $\\tfrac{1}{2}, \\tfrac{1}{4}, \\tfrac{1}{8}, \\dots$',
      [decay(64, 96, 0.05, 0.2), S.set(tTr, { v: 2, dur: 2, delay: 0.2 }), S.set(nTr, { v: 32, dur: 2, delay: 0.2 }), S.fadeIn(pts[1], { delay: 2.2, scale: 0.3 }), S.create(gd[1], { delay: 2.2 }),
       decay(96, 112, 0.06, 3.2), S.set(tTr, { v: 3, dur: 1.6, delay: 3.2 }), S.set(nTr, { v: 16, dur: 1.6, delay: 3.2 }), S.fadeIn(pts[2], { delay: 4.8, scale: 0.3 }), S.create(gd[2], { delay: 4.8 })]);
    S.step('Nối các điểm ta được đường cong giảm dần theo hàm mũ, và không bao giờ về đúng $0$: sau $4T$ còn $8$ hạt, sau $5T$ còn $4$ hạt…',
      [S.create(curve, { dur: 2.2 }), decay(112, 120, 0.1, 0.5), S.set(tTr, { v: 4, dur: 1.2, delay: 0.5 }), S.set(nTr, { v: 8, dur: 1.2, delay: 0.5 }), S.fadeIn(pts[3], { delay: 1.8, scale: 0.3 }), S.create(gd[3], { delay: 1.8 })]);
    S.step('<b>Định luật phân rã:</b> $N = N_0 (1/2)^{t/T} = N_0 e^{-\\lambda t}$, với <b>hằng số phóng xạ</b> $\\lambda = \\ln 2 / T \\approx ' + S.fmt(LAM, 3) + ' / T$.',
      [S.write(f1), S.write(f2, { delay: 1.2 }), S.indicate(f1, { delay: 2.4 })]);
    S.step('Ứng dụng: sinh vật sống luôn hấp thụ cacbon-14; chết đi thì C-14 phân rã với $T = 5730$ năm. Mẫu còn $25\\%$ nghĩa là đã trải qua $2T = ' + String(Math.round(tc)).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ' ') + '$ năm.',
      [S.fadeOut([f1, f2], { dur: 0.4 }), S.write(c1, { delay: 0.5 }), S.create(mline, { delay: 1 }), S.fadeIn(marker, { delay: 1.8, scale: 0.3 }), S.write(c2, { delay: 2 }), S.write(c3, { delay: 2.8 })]);
    S.step('<b>Tóm lại:</b> $N = N_0 2^{-t/T} = N_0 e^{-\\lambda t}$ với $\\lambda = \\ln 2 / T$; độ phóng xạ $H = \\lambda N$ cũng giảm một nửa sau mỗi chu kì $T$.',
      [S.fadeOut([c1, c2, c3, mline, marker], { dur: 0.4 }), S.write(s1, { delay: 0.5 }), S.write(s2, { delay: 1.2 }), S.indicate(s1, { delay: 2.2 })], { wait: 1.5 });
  }
});
