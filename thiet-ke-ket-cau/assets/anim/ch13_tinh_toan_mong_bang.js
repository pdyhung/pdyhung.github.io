/* Hoạt hình ch13 bài 1: tính toán móng băng — mặt cắt, chọn B, áp lực đáy, moment dầm móng, thép ngang bản móng */
GeoAnim.register('ch13_tinh_toan_mong_bang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function asf(M, b, h0, Rb, Rs) { var am = M * 1e6 / (Rb * b * h0 * h0), xi = 1 - Math.sqrt(1 - 2 * am); return { am: am, xi: xi, As: Rb * b * h0 * xi / Rs }; }
    var L = 9, B = 1.7, xs = [0.5, 4.5, 8.5], N = [550, 850, 650], kk = 1.15, R = 150, gh = 30;
    var SN = N[0] + N[1] + N[2], Ntc = SN / kk, Bmin = Ntc / (L * (R - gh));
    var xc = (N[0] * xs[0] + N[1] * xs[1] + N[2] * xs[2]) / SN, e = xc - L / 2, M0 = SN * e;
    var qa = SN / (B * L), dq = 6 * M0 / (B * L * L), g = 12 * M0 / Math.pow(L, 3), c0 = B * qa - g * L / 2;
    var qmax = qa + dq, qmin = qa - dq, tmax = qmax / kk + gh, tavg = qa / kk + gh;
    function Mx(x) { var m = c0 * x * x / 2 + g * x * x * x / 6; xs.forEach(function (xi, i) { if (xi < x) m -= N[i] * (x - xi); }); return m; }
    var Mmin = 1e18, xb = 0, i;
    for (i = 0; i <= 900; i++) { var xx = L * i / 900, mm = Mx(xx); if (mm < Mmin) { Mmin = mm; xb = xx; } }
    var dT = asf(-Mmin, 400, 830, 11.5, 260), As6 = 6 * Math.PI * 625 / 4;
    var c = (B - 0.4) / 2, Mb = qmax * c * c / 2, bT = asf(Mb, 1000, 350, 11.5, 260), Amin = 400, A12 = Math.PI * 36 * 5;

    /* ---- mặt cắt ngang (tỉ lệ 3 đơn vị / m) ---- */
    var outline = S.polygon([[-2.55, -2], [2.55, -2], [2.55, -0.8], [0.6, -0.8], [0.6, 0.7], [-0.6, 0.7], [-0.6, -0.8], [-2.55, -0.8]], { color: K.white, width: 3 });
    var fBeam = S.polygon([[-0.6, -2], [0.6, -2], [0.6, 0.7], [-0.6, 0.7]], { color: K.blue, fill: K.blue, fillOpacity: 0.28, width: 0 });
    var fFlange = S.polygon([[-2.55, -2], [2.55, -2], [2.55, -0.8], [-2.55, -0.8]], { color: K.teal, fill: K.teal, fillOpacity: 0.22, width: 0 });
    var soil = S.polygon([[-4.2, -2], [4.2, -2], [4.2, -3.5], [-4.2, -3.5]], { color: K.orange, fill: K.orange, fillOpacity: 0.12, width: 0 });
    var soilT = S.text([-3.3, -3.0], 'đất nền', { color: K.orange, size: 0.75 });
    var lBeam = S.text([-1.9, 0.3], 'dầm móng', { color: K.blue, size: 0.85 });
    var lFl = S.text([-4.3, -0.35], 'bản móng (cánh)', { color: K.teal, size: 0.85 });
    var dB1 = S.arrow([-0.9, -4.1], [-2.55, -4.1], { color: K.muted, width: 2 }), dB2 = S.arrow([0.9, -4.1], [2.55, -4.1], { color: K.muted, width: 2 });
    var dBt = S.tex([0, -4.1], 'B = ' + S.fmt(B, 1) + '\\ \\text{m}', { color: K.text, size: 0.8 });
    var secBase = [outline, fBeam, fFlange, soil, soilT, lBeam, lFl, dB1, dB2, dBt];
    var topD = [], botD = [];
    for (i = 0; i < 6; i++) topD.push(S.point([-0.45 + i * 0.18, 0.35], { color: K.green, r: 4.5 }));
    for (i = 0; i < 3; i++) botD.push(S.point([-0.3 + i * 0.3, -1.65], { color: K.teal, r: 4.5 }));
    var stir = S.polygon([[-0.5, -1.8], [0.5, -1.8], [0.5, 0.5], [-0.5, 0.5]], { color: K.grey, width: 1.5 });
    var trans = S.segment([-2.4, -1.88], [2.4, -1.88], { color: K.pink, width: 3.5 });
    var lTop = S.text([3.3, 0.6], '6Ø25 lớp trên', { color: K.green, size: 0.75 });
    var lkTop = S.segment([1.7, 0.5], [0.55, 0.37], { color: K.green, width: 1.5 });
    var lBot = S.text([4.3, -0.9], '3Ø16 lớp dưới', { color: K.teal, size: 0.75 });
    var lkBot = S.segment([3.3, -1.0], [0.35, -1.62], { color: K.teal, width: 1.5 });
    var lTr = S.text([-4.6, -1.45], 'thép ngang lớp dưới', { color: K.pink, size: 0.75 });
    var lkTr = S.segment([-3.0, -1.55], [-2.2, -1.84], { color: K.pink, width: 1.5 });
    var rebar = [topD, botD, stir, trans, lTop, lkTop, lBot, lkBot, lTr, lkTr];

    /* ---- mặt đứng dọc móng (1,3 đơn vị / m) ---- */
    function X(x) { return (x - 4.5) * 1.3; }
    var qA = 0.012, mA = 0.0042, X0 = X(0), X9 = X(9);
    var beamE = S.polygon([[X0, 0], [X9, 0], [X9, 0.7], [X0, 0.7]], { color: K.white, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var cols = [], arr = [], nl = [];
    xs.forEach(function (xi, k) {
      cols.push(S.polygon([[X(xi) - 0.2, 0.7], [X(xi) + 0.2, 0.7], [X(xi) + 0.2, 1.5], [X(xi) - 0.2, 1.5]], { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 }));
      arr.push(S.arrow([X(xi), 3.2], [X(xi), 1.6], { color: K.red, width: 3.5 }));
      nl.push(S.tex([X(xi), 3.65], N[k] + '\\ \\text{kN}', { color: K.red, size: 0.8 }));
    });
    var dL1 = S.arrow([-0.9, 4.6], [X0, 4.6], { color: K.muted, width: 2 }), dL2 = S.arrow([0.9, 4.6], [X9, 4.6], { color: K.muted, width: 2 });
    var dLt = S.tex([0, 4.6], 'L = 9\\ \\text{m}', { color: K.text, size: 0.8 });
    function qf(x) { return qa + dq * (2 * x / L - 1); }
    var pres = S.polygon([[X0, 0], [X9, 0], [X9, -qf(9) * qA], [X0, -qf(0) * qA]], { color: K.orange, fill: K.orange, fillOpacity: 0.22, width: 2.5 });
    var pArr = [];
    for (i = 0; i < 9; i++) { var xa = 0.5 + i; pArr.push(S.arrow([X(xa), -qf(xa) * qA], [X(xa), -0.06], { color: K.orange, width: 1.8 })); }
    var lqmin = S.tex([X0 + 0.6, -2.2], 'q_{min} = ' + S.fmt(qmin, 1), { color: K.orange, size: 0.8 });
    var lqmax = S.tex([X9 - 0.6, -2.4], 'q_{max} = ' + S.fmt(qmax, 1), { color: K.orange, size: 0.8 });
    var pts = [];
    for (i = 0; i <= 60; i++) { var xm = L * i / 60; pts.push([X(xm), -0.35 + Mx(xm) * mA]); }
    var mPoly = S.polygon([[X0, -0.35]].concat(pts, [[X9, -0.35]]), { color: K.purple, fill: K.purple, fillOpacity: 0.25, width: 3 });
    var mPt = S.point([X(xb), -0.35 + Mmin * mA], { color: K.yellow, r: 6 });
    var mLb = S.tex([4.7, -2.15], '|M|_{max} = ' + S.fmt(-Mmin, 0) + '\\ \\text{kN}\\cdot\\text{m}', { color: K.yellow, size: 0.8 });
    var elev = [beamE, cols, arr, nl, dL1, dL2, dLt];

    /* ---- công thức ---- */
    var f1 = S.tex([0, -3.3], '\\sum N = 550 + 850 + 650 = ' + SN + '\\ \\text{kN}', { color: K.red, size: 0.9 });
    var f2a = S.tex([0, -3.3], 'N^{tc} = ' + SN + '/1{,}15 = ' + S.fmt(Ntc, 1) + '\\ \\text{kN}', { color: K.red, size: 0.85 });
    var f2b = S.tex([0, -4.2], 'B \\ge \\dfrac{N^{tc}}{L\\,(R - \\gamma_{tb}h)} = ' + S.fmt(Bmin, 2) + '\\ \\text{m}\\ \\Rightarrow\\ B = 1{,}7\\ \\text{m}', { color: K.yellow, size: 0.8 });
    var f3a = S.tex([0, -3.3], 'e = ' + S.fmt(e, 2) + '\\ \\text{m} < L/6 = 1{,}5\\ \\text{m}\\ \\Rightarrow\\ \\text{toàn đáy chịu nén}'.replace('\\text{toàn đáy chịu nén}', '\\text{đáy chịu nén hết}'), { color: K.orange, size: 0.75 });
    var f3b = S.tex([0, -4.2], '\\sigma_{max} = ' + S.fmt(tmax, 1) + ' \\le 1{,}2R = 180\\ ;\\ \\ \\sigma_{tb} = ' + S.fmt(tavg, 1) + ' \\le 150\\ \\text{kPa}', { color: K.yellow, size: 0.8 });
    var f4a = S.tex([0, -3.5], '\\alpha_m = \\dfrac{' + S.fmt(-Mmin, 0) + '\\cdot10^6}{11{,}5\\cdot400\\cdot830^2} = ' + S.fmt(dT.am, 3) + ',\\ \\ \\xi = ' + S.fmt(dT.xi, 3), { color: K.purple, size: 0.75 });
    var f4b = S.tex([0, -4.4], 'A_s = ' + S.fmt(dT.As, 0) + '\\ \\text{mm}^2\\ \\Rightarrow\\ 6\\phi25\\ (' + S.fmt(As6, 0) + '\\ \\text{mm}^2)', { color: K.yellow, size: 0.85 });

    /* ---- bước bản móng ---- */
    var edge = S.segment([0.6, -2], [0.6, -0.8], { color: K.yellow, dash: 6, width: 3 });
    var cD1 = S.arrow([1.5, -0.5], [0.6, -0.5], { color: K.yellow, width: 2 }), cD2 = S.arrow([1.7, -0.5], [2.55, -0.5], { color: K.yellow, width: 2 });
    var cT = S.tex([1.6, -0.5], 'c', { color: K.yellow, size: 0.8 });
    var up = [];
    [0.9, 1.4, 1.9, 2.4, -0.9, -1.4, -1.9, -2.4].forEach(function (x) { up.push(S.arrow([x, -3.1], [x, -2.06], { color: K.orange, width: 2.2 })); });
    var qT = S.tex([3.6, -2.7], 'q = ' + S.fmt(qmax, 1), { color: K.orange, size: 0.8 });
    var g1 = S.tex([0, 3.6], 'c = (B - 0{,}4)/2 = ' + S.fmt(c, 2) + '\\ \\text{m},\\ \\ M = \\dfrac{qc^2}{2} = ' + S.fmt(Mb, 1) + '\\ \\text{kN}\\cdot\\text{m/m}', { color: K.purple, size: 0.8 });
    var g2 = S.tex([0, 2.55], 'A_s = ' + S.fmt(bT.As, 0) + ' < A_{s,min} = 0{,}1\\%\\cdot1000\\cdot400 = ' + Amin + '\\ \\text{mm}^2/\\text{m}', { color: K.pink, size: 0.75 });
    var g3 = S.tex([0, 1.6], '\\Rightarrow\\ \\phi12@200\\ (' + S.fmt(A12, 0) + '\\ \\text{mm}^2/\\text{m})', { color: K.yellow, size: 0.85 });
    var s1 = S.tex([0, 3.7], 'B:\\ \\ \\sigma_{tb} \\le R,\\ \\ \\sigma_{max} \\le 1{,}2R', { color: K.yellow, size: 0.9 });
    var s2 = S.text([0, 2.8], 'Dầm móng: moment âm lớn nhất → thép lớp trên', { color: K.green, size: 0.8 });
    var s3 = S.tex([0, 1.9], 'M = qc^2/2\\ \\to\\ \\text{thép ngang lớp dưới}'.replace('\\text{thép ngang lớp dưới}', '\\phi12@200'), { color: K.pink, size: 0.85 });

    S.step('Móng băng nhìn ngang: một <b>dầm móng</b> (sườn) ở giữa gom lực từ các cột, hai bên là <b>bản móng</b> (cánh) trải lực xuống đất. Bề rộng cả móng là $B$.',
      [S.create(outline, { dur: 1.4 }), S.fadeIn([fBeam, fFlange], { delay: 0.8 }), S.fadeIn(soil, { delay: 1 }), S.fadeIn([soilT, lBeam, lFl], { delay: 1.4 }),
       S.create([dB1, dB2], { delay: 1.6 }), S.write(dBt, { delay: 1.8 })]);
    S.step('Ba nhóm thép: lớp trên và lớp dưới của dầm chạy dọc móng; &lt;b&gt;thép ngang&lt;/b&gt; đặt ở lớp dưới bản móng vì đất đẩy lên làm cánh uốn như công xôn.'.replace(/&lt;/g, '<').replace(/&gt;/g, '>'),
      [S.create(stir, { dur: 0.8 }), S.lag(S.create(topD), 0.1, 0.4), S.lag(S.create(botD), 0.1, 0.9), S.create(trans, { delay: 1.2, dur: 1.2 }),
       S.fadeIn([lTop, lkTop, lBot, lkBot, lTr, lkTr], { delay: 1.8 })], { wait: 1 });
    S.step('Giờ nhìn dọc: ba cột $550$, $850$, $650$ kN đè lên đoạn móng dài $L = 9$ m. Tổng tải tính toán $\\sum N = ' + SN + '$ kN.',
      [S.fadeOut([secBase, rebar], { dur: 0.6 }), S.create(beamE, { delay: 0.6 }), S.fadeIn(cols, { delay: 0.9 }), S.lag(S.create(arr, { dur: 0.7 }), 0.25, 1.1),
       S.lag(S.write(nl), 0.25, 1.4), S.create([dL1, dL2], { delay: 1.6 }), S.write(dLt, { delay: 1.8 }), S.write(f1, { delay: 2 })]);
    S.step('Chọn $B$ sơ bộ: đổi về tải tiêu chuẩn (chia $1{,}15$), rồi chia cho diện tích đất chịu được, với $R = 150$ kPa và $\\gamma_{tb}h = 30$ kPa. Được $B \\ge ' + S.fmt(Bmin, 2) + '$ m, chọn $B = 1{,}7$ m.',
      [S.fadeOut(f1, { dur: 0.4 }), S.write(f2a, { delay: 0.5 }), S.write(f2b, { delay: 1.5 })], { wait: 1 });
    S.step('Kiểm tra áp lực đáy (móng cứng): hợp lực lệch tâm $e = ' + S.fmt(e, 2) + '$ m nên đất đỡ lệch về bên phải, $q_{max} = ' + S.fmt(qmax, 1) + '$, $q_{min} = ' + S.fmt(qmin, 1) + '$ kPa. Đổi về tiêu chuẩn: đạt $\\sigma_{tb} \\le R$ và $\\sigma_{max} \\le 1{,}2R$.',
      [S.fadeOut([f2a, f2b], { dur: 0.4 }), S.create(pres, { delay: 0.4, dur: 1.4 }), S.lag(S.create(pArr, { dur: 0.5 }), 0.1, 1), S.write([lqmin, lqmax], { delay: 1.8 }),
       S.write(f3a, { delay: 2.2 }), S.write(f3b, { delay: 3 })], { wait: 1 });
    S.step('Dầm móng như thanh chịu tải cột xuống và đất đẩy lên: moment <b>âm</b> lớn nhất ' + S.fmt(-Mmin, 0).replace(/\{,\}/g, ',') + ' kN·m giữa hai cột kéo thớ trên, nên cần thép lớp trên $6\\phi25$.',
      [S.fadeOut([pres, pArr, lqmin, lqmax, f3a, f3b], { dur: 0.5 }), S.create(mPoly, { delay: 0.5, dur: 2 }), S.create(mPt, { delay: 2.3 }), S.write(mLb, { delay: 2.5 }),
       S.write(f4a, { delay: 2.8 }), S.write(f4b, { delay: 3.6 })], { wait: 1 });
    S.step('Bản móng: lấy dải 1 m, ngàm tại mép dầm, công xôn dài $c = ' + S.fmt(c, 2) + '$ m chịu áp lực $q$ từ đất. $M = qc^2/2$ nhỏ, nên $A_{s,min}$ khống chế: chọn $\\phi12@200$.',
      [S.fadeOut([elev, mPoly, mPt, mLb, f4a, f4b, beamE], { dur: 0.6 }), S.fadeIn([outline, fBeam, fFlange, soil, dB1, dB2, dBt, trans], { delay: 0.7 }),
       S.fadeIn(trans, { delay: 0.7 }), S.create(edge, { delay: 1.4 }), S.lag(S.create(up, { dur: 0.5 }), 0.1, 1.6), S.write(qT, { delay: 2.3 }),
       S.create([cD1, cD2], { delay: 2.4 }), S.write(cT, { delay: 2.6 }), S.write(g1, { delay: 2.8 }), S.write(g2, { delay: 3.6 }), S.write(g3, { delay: 4.4 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> chọn $B$ để áp lực đáy đạt; lấy moment dầm móng tính thép dọc; lấy dải 1 m ngàm tại mép dầm tính thép ngang. Không cần kiểm tra xuyên thủng, trượt, lật.',
      [S.fadeOut([edge, cD1, cD2, cT, up, qT, g1, g2, g3], { dur: 0.5 }), S.fadeIn([lBeam, lFl], { delay: 0.5 }), S.fadeIn([stir, topD, botD], { delay: 0.6 }),
       S.write(s1, { delay: 0.8 }), S.write(s2, { delay: 1.5 }), S.write(s3, { delay: 2.2 }), S.indicate(s1, { delay: 3 })], { wait: 1.5 });
  }
});
