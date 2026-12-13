/* Cường độ tiêu chuẩn của nền R theo TCVN 9362:2012 và kiểm tra áp lực đáy móng */
GeoAnim.register('ch11_suc_chiu_tai_nen_r', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, x1, ya, yb) { return [[x0, ya], [x1, ya], [x1, yb], [x0, yb]]; }
    function vn(x, d) { return S.fmt(x, d).replace('{,}', ','); }
    var rad = Math.PI / 180;
    // --- số liệu của bài (lớp cát, đáy móng trên mực nước ngầm) ---
    var gt = 19, gd = 19.04, gsat = 19.04, gw = 10, phi = 31.51, cII = 2.1, m1 = 1.3, m2 = 1.3, ktc = 1, b0 = 1.5, h0 = 1.5;
    var p = phi * rad, den = 1 / Math.tan(p) + p - Math.PI / 2;
    var cA = 0.25 * Math.PI / den, cB = 1 + Math.PI / den, cD = Math.PI / Math.tan(p) / den, mm = m1 * m2 / ktc;
    // wl: mực nước ngầm so với đáy móng (dương: cao hơn đáy móng)
    function soilPar(b, h, wl) {
      var q, g2;
      if (wl >= 0) { var D1 = Math.min(wl, h); q = (h - D1) * gt + D1 * (gsat - gw); g2 = gsat - gw; }
      else {
        var d = -wl; q = h * gt;
        if (d / b > 1) g2 = gd; else g2 = (gd * d + (gsat - gw) * (b - d)) / b;
      }
      return { q: q, g2: g2 };
    }
    function Rf(b, h, wl) { var s = soilPar(b, h, wl); return mm * (cA * b * s.g2 + cB * s.q + cD * cII); }
    var q0 = soilPar(b0, h0, -1.9).q, g20 = soilPar(b0, h0, -1.9).g2;
    var tA = cA * b0 * g20, tB = cB * q0, tD = cD * cII, sum = tA + tB + tD, R0 = Rf(b0, h0, -1.9);
    var wet = soilPar(b0, h0, 0.5), Rw = Rf(b0, h0, 0.5);
    // chọn móng
    var Nn = 800, Mm = 100, Areq = Nn / (R0 - q0), A12 = Areq * 1.2, Bc = Math.sqrt(A12), Bs = 1.7;
    var R17 = Rf(Bs, h0, -1.9), Wf = 20 * Bs * Bs * h0, ptb = (Nn + Wf) / (Bs * Bs), dP = 6 * Mm / (Bs * Bs * Bs), pmax = ptb + dP, pmin = ptb - dP;
    // --- hình bên trái (1 m = 1,2 đơn vị) ---
    var sc = 1.2, yG = 1.5, yB = yG - h0 * sc;
    var soil = S.polygon(rect(-7.6, -0.4, -3.9, yG), { color: K.orange, fill: K.orange, fillOpacity: 0.15, width: 1.5 });
    var foot = S.polygon(rect(-5.9, -4.1, yB, yB + 0.6), { color: K.muted, fill: K.muted, fillOpacity: 0.45, width: 2.5 });
    var colm = S.polygon(rect(-5.2, -4.8, yB + 0.6, 3.7), { color: K.white, fill: K.white, fillOpacity: 0.12, width: 2.5 });
    var gl = S.segment([-7.6, yG], [-0.4, yG], { color: K.muted, width: 2 });
    var aN = S.arrow([-5, 4.8], [-5, 3.8], { color: K.white, width: 3.5 }), tN = S.tex([-4.55, 4.35], 'N', { color: K.white, size: 0.9 });
    var dh1 = S.arrow([-7.3, yG], [-7.3, yB], { color: K.white, width: 2 }), dh2 = S.arrow([-7.3, yB], [-7.3, yG], { color: K.white, width: 2 });
    var th = S.tex([-7.1, yG - 0.5], 'h = ' + S.fmt(h0, 1), { color: K.white, size: 0.8, anchor: 'left' });
    var db1 = S.arrow([-5.9, yB - 0.45], [-4.1, yB - 0.45], { color: K.blue, width: 2 }), db2 = S.arrow([-4.1, yB - 0.45], [-5.9, yB - 0.45], { color: K.blue, width: 2 });
    var tb = S.tex([-5, yB - 0.95], 'b = ' + S.fmt(b0, 1), { color: K.blue, size: 0.8 });
    var qa = [-6.2, -3.8].map(function (x) { return S.arrow([x, yB + 0.9], [x, yB + 0.05], { color: K.green, width: 3 }); });
    var tq = S.tex([-3.4, yB + 0.65], 'q = \\gamma h', { color: K.green, size: 0.85, anchor: 'left' });
    var qv = S.tex([-3.4, yB - 0.05], '= ' + S.fmt(gt, 0) + '\\cdot' + S.fmt(h0, 1) + ' = ' + S.fmt(q0, 1) + '\\ \\mathrm{kPa}', { color: K.green, size: 0.75, anchor: 'left' });
    var qask = S.tex([-2.2, 3.4], 'R = ?', { color: K.yellow, size: 1.2 });
    // mực nước ngầm
    var wlv = S.value(-1.9);
    var wline = S.polyline(function () { var y = yB + wlv.s.v * sc; return [[-7.6, y], [-0.4, y]]; }, { color: K.blue, width: 2.5, dash: 9 });
    var wtx = S.text(function () { return [-0.5, yB + wlv.s.v * sc + 0.3]; }, 'MNN', { color: K.blue, size: 0.7, anchor: 'right' });
    // --- phải: A, B, D ---
    var y0 = -3.4, k = 0.01;
    var fphi = S.tex([4.2, 4.3], '\\varphi = ' + S.fmt(phi, 2) + '^\\circ', { color: K.purple, size: 0.95 });
    var fabd = S.tex([4.2, 3.4], 'A = ' + S.fmt(cA, 3) + ',\\ B = ' + S.fmt(cB, 3) + ',\\ D = ' + S.fmt(cD, 3), { color: K.white, size: 0.85 });
    var fnote = S.text([4.2, 2.7], 'tra bảng hoặc tính theo công thức giải tích', { color: K.muted, size: 0.62 });
    var base = S.segment([0.6, y0], [7.6, y0], { color: K.muted, width: 2 });
    var s1 = S.polygon(rect(1.0, 2.4, y0, y0 + tA * k), { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2 });
    var s2 = S.polygon(rect(1.0, 2.4, y0 + tA * k, y0 + (tA + tB) * k), { color: K.green, fill: K.green, fillOpacity: 0.5, width: 2 });
    var s3 = S.polygon(rect(1.0, 2.4, y0 + (tA + tB) * k, y0 + sum * k), { color: K.orange, fill: K.orange, fillOpacity: 0.5, width: 2 });
    var l1 = S.tex([2.65, y0 + tA * k / 2 + 0.1], 'A\\,b\\,\\gamma_2 = ' + S.fmt(tA, 1), { color: K.blue, size: 0.7, anchor: 'left' });
    var l2 = S.tex([2.65, y0 + (tA + tB / 2) * k], 'B\\,q = ' + S.fmt(tB, 1), { color: K.green, size: 0.7, anchor: 'left' });
    var l3 = S.tex([2.65, y0 + (tA + tB + tD / 2) * k + 0.1], 'D\\,c_{II} = ' + S.fmt(tD, 1), { color: K.orange, size: 0.7, anchor: 'left' });
    var tsum = S.tex([1.7, y0 + sum * k + 0.45], S.fmt(sum, 1), { color: K.white, size: 0.8 });
    var hv = S.value(sum);
    var bar2 = S.polygon(function () { return rect(5.5, 7.0, y0, y0 + hv.s.v * k); }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.35, width: 2.5 });
    var tR = S.tex(function () { return [6.25, y0 + hv.s.v * k + 0.45]; }, function () { return 'R = ' + S.fmt(hv.s.v, 1); }, { color: K.yellow, size: 0.9 });
    var fm = S.tex([4.0, 0.3], '\\times\\dfrac{m_1 m_2}{k_{tc}} = ' + S.fmt(mm, 2), { color: K.yellow, size: 0.8 });
    var wq = S.tex([4.2, 4.2], function () { var s = soilPar(b0, h0, wlv.s.v); return 'q = ' + S.fmt(s.q, 1) + '\\ \\mathrm{kPa},\\quad \\gamma_2 = ' + S.fmt(s.g2, 2); }, { color: K.blue, size: 0.85 });
    var wq2 = S.text([4.2, 3.4], 'nước ngầm làm $\\gamma$ giảm đi $\\gamma_w = 10$ kN/m³', { color: K.text, size: 0.65 });
    // --- chọn kích thước móng ---
    var ch1 = S.tex([0, 3.2], 'A = \\dfrac{N^{tc}}{R - q} = \\dfrac{' + Nn + '}{' + S.fmt(R0, 1) + ' - ' + S.fmt(q0, 1) + '} = ' + S.fmt(Areq, 2) + '\\ \\mathrm{m^2}', { color: K.white, size: 1 });
    var ch2 = S.tex([0, 1.5], '\\times 1{,}2\\ (\\text{có mô men}) = ' + S.fmt(A12, 2) + '\\ \\mathrm{m^2}\\ \\Rightarrow\\ B = ' + S.fmt(Bc, 2) + '\\ \\mathrm{m}', { color: K.white, size: 0.95 });
    var ch3 = S.tex([0, -0.3], '\\text{chọn } B \\times L = 1{,}7 \\times 1{,}7\\ \\mathrm{m}', { color: K.yellow, size: 1.1 });
    var ch4 = S.text([0, -1.5], 'chọn lại <b>một lần</b>: tăng $b$, $h$ thì $R$ cũng tăng, dễ lặp mãi', { color: K.text, size: 0.7 });
    // --- áp lực đáy móng ---
    var gv = S.value(0), mv = S.value(0), ps = 1 / 110, pyB = 2.6, px0 = -1.7, px1 = 1.7;
    var ft = S.polygon(rect(px0, px1, pyB, pyB + 0.4), { color: K.muted, fill: K.muted, fillOpacity: 0.45, width: 2.5 });
    var fc = S.polygon(rect(-0.35, 0.35, pyB + 0.4, pyB + 1.3), { color: K.white, fill: K.white, fillOpacity: 0.12, width: 2.5 });
    var pL = function () { return gv.s.v * (ptb - mv.s.v * dP); }, pR = function () { return gv.s.v * (ptb + mv.s.v * dP); };
    var press = S.polygon(function () { return [[px0, pyB], [px1, pyB], [px1, pyB - pR() * ps], [px0, pyB - pL() * ps]]; }, { color: K.red, fill: K.red, fillOpacity: 0.3, width: 2.5 });
    var psc = ps;
    var lR = S.segment([1.8, pyB - R17 * psc], [2.3, pyB - R17 * psc], { color: K.green, width: 4 });
    var l12 = S.segment([1.8, pyB - 1.2 * R17 * psc], [2.3, pyB - 1.2 * R17 * psc], { color: K.orange, width: 4 });
    var tlR = S.tex([2.45, pyB - R17 * psc], 'R = ' + S.fmt(R17, 1), { color: K.green, size: 0.8, anchor: 'left' });
    var tl12 = S.tex([2.45, pyB - 1.2 * R17 * psc], '1{,}2R = ' + S.fmt(1.2 * R17, 1), { color: K.orange, size: 0.8, anchor: 'left' });
    var tpm = S.tex(function () { return [px1 - 0.1, pyB - pR() * psc - 0.45]; }, function () { return 'p_{max} = ' + S.fmt(pR(), 0); }, { color: K.red, size: 0.78, anchor: 'right' });
    var tpn = S.tex(function () { return [px0 - 0.15, pyB - pL() * psc]; }, function () { return 'p_{min} = ' + S.fmt(pL(), 0); }, { color: K.red, size: 0.78, anchor: 'right' });
    var ok1 = S.tex([0, -2.9], 'p_{tb} = ' + S.fmt(ptb, 1) + ' \\le R = ' + S.fmt(R17, 1) + '\\ \\checkmark', { color: K.green, size: 0.9 });
    var ok2 = S.tex([0, -3.9], 'p_{max} = ' + S.fmt(pmax, 1) + ' \\le 1{,}2R = ' + S.fmt(1.2 * R17, 1) + '\\ \\checkmark', { color: K.green, size: 0.9 });
    var fin = S.tex([0, 4.45], 'R = \\dfrac{m_1 m_2}{k_{tc}}\\left(A\\,b\\,\\gamma_2 + B\\,q + D\\,c_{II}\\right)', { color: K.yellow, size: 1 });

    S.step('Móng rộng $b = 1{,}5$ m đặt sâu $h = 1{,}5$ m trên nền cát. Câu hỏi: nền chịu được áp lực tối đa bao nhiêu? Đó là <b>cường độ tiêu chuẩn</b> $R$.',
      [S.create(soil), S.create(gl, { delay: 0.2 }), S.create(foot, { delay: 0.4 }), S.create(colm, { delay: 0.7 }), S.create(aN, { delay: 1 }), S.write(tN, { delay: 1.2 }), S.create([dh1, dh2], { delay: 1.5 }), S.write(th, { delay: 1.7 }),
        S.create([db1, db2], { delay: 2 }), S.write(tb, { delay: 2.2 }), S.write(qask, { delay: 2.6 })], { wait: 1 });
    S.step('Đất bên cạnh đáy móng đè xuống như <b>tải chất thêm</b>, giúp nền chịu được nhiều hơn: $q = \\gamma h = ' + S.fmt(gt, 0) + '\\cdot' + S.fmt(h0, 1) + ' = ' + S.fmt(q0, 1) + '$ kPa.',
      [S.lag(qa.map(function (a) { return S.create(a); }), 0.2), S.write(tq, { delay: 0.6 }), S.write(qv, { delay: 1.2 })], { wait: 1 });
    S.step('Với góc ma sát $\\varphi = ' + S.fmt(phi, 2) + '^\\circ$ ta có ba hệ số không thứ nguyên $A, B, D$ — đất ma sát càng lớn, ba hệ số này càng lớn.',
      [S.fadeOut(qask, { dur: 0.4 }), S.write(fphi, { delay: 0.4 }), S.write(fabd, { delay: 1.1 }), S.fadeIn(fnote, { delay: 1.6 })], { wait: 1 });
    S.step('Ba số hạng của $R$: $A b \\gamma_2$ (do bề rộng, dung trọng đất dưới đáy), $B q$ (do tải chất thêm — lớn nhất) và $D c_{II}$ (do lực dính $' + S.fmt(cII, 1) + '$ kPa).',
      [S.create(base), S.create(s1), S.write(l1, { delay: 0.5 }), S.create(s2, { delay: 1 }), S.write(l2, { delay: 1.5 }), S.create(s3, { delay: 2 }), S.write(l3, { delay: 2.5 }), S.write(tsum, { delay: 2.8 })], { wait: 1 });
    S.step('Nhân hệ số điều kiện làm việc $m_1 m_2 / k_{tc} = 1{,}3\\cdot1{,}3/1 = ' + S.fmt(mm, 2) + '$: $R = ' + S.fmt(mm, 2) + '\\cdot' + S.fmt(sum, 1) + ' = ' + S.fmt(R0, 1) + '$ kPa.',
      [S.create(bar2), S.write(tR, { delay: 0.3 }), S.write(fm, { delay: 0.6 }), S.set(hv, { v: R0 }, { dur: 2, delay: 1 })], { wait: 1 });
    S.step('Nếu <b>nước ngầm dâng cao hơn đáy móng</b> $0{,}5$ m: $\\gamma_2$ giảm, $q$ giảm, và $R$ tụt từ $' + S.fmt(R0, 0) + '$ xuống $' + S.fmt(Rw, 0) + '$ kPa (giảm ' + Math.round((1 - Rw / R0) * 100) + '%).',
      [S.fadeOut([s1, s2, s3, l1, l2, l3, tsum, fm, fphi, fabd, fnote, tq, qv].concat(qa), { dur: 0.6 }), S.create(wline, { delay: 0.6 }), S.fadeIn(wtx, { delay: 0.8 }), S.write(wq, { delay: 1 }), S.fadeIn(wq2, { delay: 1.3 }),
        S.tween(function (t) { var w = -1.9 + 2.4 * t; wlv.s.v = w; hv.s.v = Rf(b0, h0, w); }, { dur: 4, delay: 1.6, ease: 'linear' })], { wait: 1 });
    S.step('Chọn kích thước móng: $A = N^{tc}/(R - q)$, nhân $1{,}2$ vì có mô men. Với $N^{tc} = 800$ kN được $A = ' + vn(Areq, 2) + '$ m², cạnh $' + vn(Bc, 2) + '$ m, chọn móng vuông $1{,}7$ m.',
      [S.fadeOut([soil, foot, colm, gl, aN, tN, dh1, dh2, th, db1, db2, tb, wline, wtx, wq, wq2, base, bar2, tR], { dur: 0.7 }), S.write(ch1, { delay: 0.8 }), S.write(ch2, { delay: 1.7 }), S.write(ch3, { delay: 2.6 }), S.fadeIn(ch4, { delay: 3.2 })], { wait: 1 });
    S.step('Kiểm tra <b>áp lực đáy móng</b> (tải tiêu chuẩn $N = 800$ kN, $M = 100$ kN·m): trước hết áp lực đều $p_{tb}$, rồi mô men làm lệch thành hình thang $p_{min}$ – $p_{max}$.',
      [S.fadeOut([ch1, ch2, ch3, ch4], { dur: 0.6 }), S.create([ft, fc], { delay: 0.7 }), S.create(press, { delay: 1 }), S.set(gv, { v: 1 }, { dur: 1.4, delay: 1 }), S.set(mv, { v: 1 }, { dur: 2, delay: 2.6 }), S.write(tpm, { delay: 2.8 }), S.write(tpn, { delay: 2.8 }),
        S.create(lR, { delay: 3 }), S.write(tlR, { delay: 3.2 }), S.create(l12, { delay: 3.4 }), S.write(tl12, { delay: 3.6 }), S.write(ok1, { delay: 4 }), S.write(ok2, { delay: 4.6 })], { wait: 1 });
    S.step('Tóm lại: $R = \\dfrac{m_1 m_2}{k_{tc}}(A b\\gamma_2 + B q + D c_{II})$; yêu cầu $p_{tb} \\le R$ và $p_{max} \\le 1{,}2R$ (tải lệch tâm một phương).',
      [S.write(fin), S.indicate(ok1, { dur: 1.2, delay: 0.6 }), S.indicate(ok2, { dur: 1.2, delay: 0.9 })], { wait: 1.5 });
  }
});
