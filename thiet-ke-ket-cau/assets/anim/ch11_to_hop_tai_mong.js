/* Tải trọng lên móng: giá trị tiêu chuẩn (SLS, hệ số 1) và giá trị tính toán (ULS, có hệ số) */
GeoAnim.register('ch11_to_hop_tai_mong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, x1, ya, yb) { return [[x0, ya], [x1, ya], [x1, yb], [x0, yb]]; }
    var C_SLS = K.teal, C_ULS = K.pink;
    // --- số liệu ---
    var DL = 600, LL = 200, gD = 1.1, gL = 1.2, psi = 0.9, k = 1 / 150, y0 = -3.4;
    var Nsls = DL + LL, Nuls = gD * DL + gL * LL, Nq = Nuls / 1.15;
    var gv1 = S.value(1), gv2 = S.value(1);
    // --- công trình bên trái ---
    var soil = S.polygon(rect(-7.6, -0.4, -4.7, y0), { color: K.orange, fill: K.orange, fillOpacity: 0.15, width: 1.5 });
    var gnd = S.segment([-7.6, y0], [-0.4, y0], { color: K.muted, width: 2 });
    var foot = [S.polygon(rect(-5.9, -4.5, -3.95, y0), { color: K.muted, fill: K.muted, fillOpacity: 0.4, width: 2 }),
      S.polygon(rect(-3.5, -2.1, -3.95, y0), { color: K.muted, fill: K.muted, fillOpacity: 0.4, width: 2 })];
    var cols = [S.segment([-5.2, y0], [-5.2, 2.0], { color: K.white, width: 3 }), S.segment([-2.8, y0], [-2.8, 2.0], { color: K.white, width: 3 })];
    var slabs = [-0.5, 0.8, 2.0].map(function (y) { return S.segment([-5.7, y], [-2.3, y], { color: K.white, width: 3 }); });
    var aDL = [-5.2, -4.4].map(function (x) { return S.arrow([x, 4.0], [x, 2.25], { color: K.blue, width: 3 }); });
    var aLL = [-3.6, -2.8].map(function (x) { return S.arrow([x, 4.0], [x, 2.25], { color: K.green, width: 3 }); });
    var tDL = S.tex([-4.8, 4.5], 'DL', { color: K.blue, size: 0.9 }), tLL = S.tex([-3.2, 4.5], 'LL', { color: K.green, size: 0.9 });
    var aW = S.arrow([-7.6, 0.8], [-5.85, 0.8], { color: K.purple, width: 3.5 });
    var tW = S.tex([-6.9, 1.35], 'W', { color: K.purple, size: 0.9 });
    // --- cột SLS ---
    var sD = S.polygon(rect(0.8, 2.4, y0, y0 + DL * k), { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 2 });
    var sL = S.polygon(rect(0.8, 2.4, y0 + DL * k, y0 + Nsls * k), { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2 });
    var sDt = S.tex([1.6, y0 + DL * k / 2], 'DL = ' + DL, { color: K.white, size: 0.75 });
    var sLt = S.tex([1.6, y0 + DL * k + LL * k / 2], 'LL = ' + LL, { color: K.white, size: 0.75 });
    var sNt = S.tex([1.6, y0 + Nsls * k + 0.45], 'N^{tc} = ' + Nsls, { color: C_SLS, size: 0.85 });
    var base = S.segment([0.4, y0], [5.5, y0], { color: K.muted, width: 2 });
    var sLab = S.tex([1.6, -3.95], '\\text{SLS}', { color: C_SLS, size: 0.85 });
    var sLab2 = S.text([1.6, -4.5], 'tiêu chuẩn', { color: K.muted, size: 0.62 });
    // --- cột ULS (hệ số tăng dần) ---
    var hD = function () { return DL * gv1.s.v * k; }, hL = function () { return LL * gv2.s.v * k; };
    var uD = S.polygon(function () { return rect(3.4, 5.0, y0, y0 + hD()); }, { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 2 });
    var uL = S.polygon(function () { return rect(3.4, 5.0, y0 + hD(), y0 + hD() + hL()); }, { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2 });
    var uDt = S.tex(function () { return [4.2, y0 + hD() / 2]; }, function () { return S.fmt(DL * gv1.s.v, 0); }, { color: K.white, size: 0.75 });
    var uLt = S.tex(function () { return [4.2, y0 + hD() + hL() / 2]; }, function () { return S.fmt(LL * gv2.s.v, 0); }, { color: K.white, size: 0.75 });
    var uNt = S.tex(function () { return [4.2, y0 + hD() + hL() + 0.45]; }, function () { return 'N^{tt} = ' + S.fmt(DL * gv1.s.v + LL * gv2.s.v, 0); }, { color: C_ULS, size: 0.85 });
    var uLab = S.tex([4.2, -3.95], '\\text{ULS}', { color: C_ULS, size: 0.85 });
    var uLab2 = S.text([4.2, -4.5], 'tính toán', { color: K.muted, size: 0.62 });
    var fD = S.tex([5.25, y0 + DL * gD * k / 2], '\\times 1{,}1', { color: K.blue, size: 0.85, anchor: 'left' });
    var fL = S.tex([5.25, y0 + DL * gD * k + LL * gL * k / 2], '\\times 1{,}2', { color: K.green, size: 0.85, anchor: 'left' });
    // --- nhóm 3: có gió ---
    var c1 = S.text([4.2, 3.9], 'Nhóm 3: tĩnh + hoạt + gió', { color: K.white, size: 0.8 });
    var c2 = S.tex([4.2, 2.6], 'DL + ' + S.fmt(psi, 1) + '\\,LL \\pm ' + S.fmt(psi, 1) + '\\,W', { color: C_SLS, size: 0.85 });
    var c2b = S.text([4.2, 1.9], 'SLS: hệ số 1', { color: C_SLS, size: 0.62 });
    var c3 = S.tex([4.2, 0.6], '1{,}1\\,DL + ' + S.fmt(psi * gL, 2) + '\\,LL \\pm ' + S.fmt(psi * gL, 2) + '\\,W', { color: C_ULS, size: 0.85 });
    var c3b = S.text([4.2, -0.1], 'ULS: có hệ số', { color: C_ULS, size: 0.62 });
    var c4 = S.tex([4.2, -1.6], S.fmt(psi * gL, 2) + ' = ' + S.fmt(psi, 1) + ' \\times ' + S.fmt(gL, 1), { color: K.yellow, size: 0.9 });
    var c4b = S.text([4.2, -2.35], 'hai tải ngắn hạn: nhân thêm 0,9', { color: K.text, size: 0.6 });
    // --- dùng cho việc gì ---
    var bx1 = S.polygon(rect(0.4, 7.7, 0.9, 3.9), { color: C_SLS, fill: C_SLS, fillOpacity: 0.12, width: 2.5 });
    var bx2 = S.polygon(rect(0.4, 7.7, -2.7, 0.3), { color: C_ULS, fill: C_ULS, fillOpacity: 0.12, width: 2.5 });
    var b1a = S.text([0.7, 3.3], '<b>SLS</b> (hệ số 1)', { color: C_SLS, size: 0.8, anchor: 'left' });
    var b1b = S.text([0.7, 2.5], 'áp lực đáy móng $p \\le R$', { color: K.text, size: 0.72, anchor: 'left' });
    var b1c = S.text([0.7, 1.7], 'độ lún, chuyển vị, độ cứng', { color: K.text, size: 0.72, anchor: 'left' });
    var b2a = S.text([0.7, -0.3], '<b>ULS</b> (có hệ số)', { color: C_ULS, size: 0.8, anchor: 'left' });
    var b2b = S.text([0.7, -1.1], 'tính thép móng, cột, dầm', { color: K.text, size: 0.72, anchor: 'left' });
    var b2c = S.text([0.7, -1.9], 'chọc thủng, cắt, uốn', { color: K.text, size: 0.72, anchor: 'left' });
    // --- đổi nhanh ---
    var q1 = S.tex([4.2, 3.6], 'N^{tc} \\approx \\dfrac{N^{tt}}{1{,}15}', { color: K.yellow, size: 1.05 });
    var q2 = S.tex([4.2, 1.9], '\\dfrac{' + S.fmt(Nuls, 0) + '}{1{,}15} = ' + S.fmt(Nq, 0) + '\\ \\mathrm{kN}', { color: K.white, size: 0.95 });
    var q3 = S.tex([4.2, 0.3], '\\text{so với } N^{tc} = ' + Nsls + '\\ \\mathrm{kN}', { color: C_SLS, size: 0.85 });
    var q4 = S.text([4.2, -0.9], 'sai lệch ' + Math.abs(Math.round((Nq - Nsls) / Nsls * 100)) + '%: đủ cho tính sơ bộ', { color: K.text, size: 0.68 });

    S.step('Móng nhận từ ETABS: <b>tĩnh tải</b> $DL$ (xanh dương), <b>hoạt tải</b> $LL$ (xanh lá) và <b>gió</b> $W$ (tím). Mỗi tải có hai loại giá trị.',
      [S.create(soil), S.create(gnd, { delay: 0.2 }), S.create(foot, { delay: 0.3 }), S.create(cols, { delay: 0.5 }), S.lag(slabs.map(function (s) { return S.create(s); }), 0.2, 0.7),
        S.lag(aDL.concat(aLL).map(function (a) { return S.create(a); }), 0.15, 1.3), S.write(tDL, { delay: 1.5 }), S.write(tLL, { delay: 1.7 }), S.create(aW, { delay: 2 }), S.write(tW, { delay: 2.2 })]);
    S.step('<b>Giá trị tiêu chuẩn</b> (hệ số 1, SLS): $DL = ' + DL + '$ và $LL = ' + LL + '$ kN ở chân cột, cộng lại $N^{tc} = ' + Nsls + '$ kN.',
      [S.create(base), S.create(sD), S.create(sL, { delay: 0.5 }), S.write(sDt, { delay: 0.7 }), S.write(sLt, { delay: 1.1 }), S.write(sNt, { delay: 1.5 }), S.write(sLab, { delay: 1.7 }), S.fadeIn(sLab2, { delay: 1.8 })]);
    S.step('<b>Giá trị tính toán</b> (ULS): nhân hệ số độ tin cậy, $1{,}1\\,DL$ và $1{,}2\\,LL$. Tổng lên $N^{tt} = ' + S.fmt(Nuls, 0) + '$ kN, lớn hơn $N^{tc}$.',
      [S.create([uD, uL]), S.write(uDt, { delay: 0.3 }), S.write(uLt, { delay: 0.3 }), S.write(uNt, { delay: 0.4 }), S.write(uLab, { delay: 0.5 }), S.fadeIn(uLab2, { delay: 0.6 }),
        S.set(gv1, { v: gD }, { dur: 1.8, delay: 1.2 }), S.set(gv2, { v: gL }, { dur: 1.8, delay: 1.2 }), S.write(fD, { delay: 1.6 }), S.write(fL, { delay: 1.8 })], { wait: 1 });
    S.step('Khi có <b>gió</b>: gió và hoạt tải đều là tải ngắn hạn nên mỗi tải nhân thêm $0{,}9$. Hệ số của ULS thành $0{,}9\\times1{,}2 = ' + S.fmt(psi * gL, 2) + '$.',
      [S.fadeOut([sD, sL, sDt, sLt, sNt, sLab, sLab2, uD, uL, uDt, uLt, uNt, uLab, uLab2, fD, fL, base], { dur: 0.7 }), S.write(c1, { delay: 0.8 }), S.write(c2, { delay: 1.2 }), S.fadeIn(c2b, { delay: 1.5 }),
        S.write(c3, { delay: 1.8 }), S.fadeIn(c3b, { delay: 2.1 }), S.write(c4, { delay: 2.5 }), S.fadeIn(c4b, { delay: 2.8 }), S.indicate(aW, { color: K.yellow, delay: 1.2 })], { wait: 1 });
    S.step('Vậy dùng tổ hợp nào cho việc gì? <b>SLS</b> kiểm tra trạng thái <b>lâu dài</b>: áp lực nền, lún. <b>ULS</b> kiểm tra khả năng chịu lực: tính thép, chọc thủng.',
      [S.fadeOut([c1, c2, c2b, c3, c3b, c4, c4b], { dur: 0.6 }), S.create(bx1, { delay: 0.7 }), S.create(bx2, { delay: 1.1 }), S.write(b1a, { delay: 1.0 }), S.write(b1b, { delay: 1.3 }), S.write(b1c, { delay: 1.6 }),
        S.write(b2a, { delay: 1.5 }), S.write(b2b, { delay: 1.8 }), S.write(b2c, { delay: 2.1 })], { wait: 1 });
    S.step('Muốn đổi nhanh từ tải tính toán về tiêu chuẩn: chia cho hệ số tải bình quân $1{,}15$. Ở đây $' + S.fmt(Nuls, 0) + '/1{,}15 \\approx ' + S.fmt(Nq, 0) + '$ kN, gần $' + Nsls + '$ kN.',
      [S.fadeOut([bx1, bx2, b1a, b1b, b1c, b2a, b2b, b2c], { dur: 0.6 }), S.write(q1, { delay: 0.7 }), S.write(q2, { delay: 1.4 }), S.write(q3, { delay: 2 }), S.write(q4, { delay: 2.5 })], { wait: 1 });
    S.step('Tóm lại: <b>tiêu chuẩn (hệ số 1) cho SLS</b> — áp lực đáy móng, lún; <b>tính toán (có hệ số) cho ULS</b> — thép, chọc thủng.',
      [S.indicate(q1, { dur: 1.2 }), S.indicate(q3, { dur: 1.2, delay: 0.3 })], { wait: 1.5 });
  }
});
