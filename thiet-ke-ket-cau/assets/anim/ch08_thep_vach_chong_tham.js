/* Hoạt hình ch08 bài 3: từ moment 18,66 kN.m/m đến As, Φ12a200, thép ngang, kiểm tra cắt và băng cản nước */
GeoAnim.register('ch08_thep_vach_chong_tham', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    function vc(x, d) { return x.toFixed(d).replace('.', ','); }
    var i, j;
    // ---- số liệu: B20, CB300-T, h = 200, a = 25, M = 18,66 kN.m/m ----
    var M = 18.66, Rb = 11.5, g2 = 0.9, Rs = 260, hh = 200, a = 25, h0 = (hh - a) / 1000;
    var am = M / (Rb * g2 * 1000 * h0 * h0), zeta = 0.5 * (1 + Math.sqrt(1 - 2 * am));
    var xi = 1 - Math.sqrt(1 - 2 * am), xmm = xi * h0 * 1000, zmm = zeta * h0 * 1000;
    var As = M / (Rs * 1000 * zeta * h0) * 1e4;                     // cm2/m
    function bar(d, s) { return Math.PI * d * d / 4 * 1000 / s / 100; }
    var opts = [['\\Phi10a200', bar(10, 200)], ['\\Phi12a300', bar(12, 300)], ['\\Phi12a200', bar(12, 200)], ['\\Phi18a200', bar(18, 200)]];
    var mu12 = bar(12, 200) / (100 * 20) * 100;
    var Vb = 0.4 * 45 * 2.5, Qb = 0.5 * 0.9 * 1000 * 175 / 1000;
    // ---- 1. biểu đồ moment từ bài 1 ----
    var sy = 1.4, top = 1.3, base = top - 2.5 * sy, TH = 2.5 * sy, cx = -3.5, sc = 0.1;
    var wall = S.polygon(rect(cx - 0.15, base, cx + 0.15, top), { color: K.white, fill: K.grey, fillOpacity: 0.5, width: 2.5 });
    var foot = S.polygon(rect(cx - 0.9, base - 0.4, cx + 0.9, base), { color: K.grey, fill: K.grey, fillOpacity: 0.35, width: 2 });
    var slab = S.polygon(rect(cx - 1.8, top, cx + 0.15, top + 0.3), { color: K.teal, fill: K.teal, fillOpacity: 0.35, width: 2.5 });
    var mt = S.value(0), Rr = 45 * 2.5 / 10, gam = 18;
    var mdia = S.polygon(function () {
      var arr = [[cx, top]];
      for (var k = 0; k <= 40; k++) { var x = k / 40, z = x * 2.5, m = (Rr * z - gam * z * z * z / 6) * (M / 18.75); arr.push([cx - m * sc * mt.s.v, top - x * TH]); }
      arr.push([cx, base]); return arr;
    }, { color: K.red, fill: K.red, fillOpacity: 0.22, width: 3 });
    var mLab = S.tex([cx + 3.8, base + 0.5], 'M = ' + S.fmt(M, 2) + '\\ \\mathrm{kN{\\cdot}m/m}', { color: K.red, size: 0.9, anchor: 'left' });
    var qLab = S.tex([cx + 3.8, 1.6], 'A_s = \\ ?\\ \\mathrm{cm^2/m}', { color: K.orange, size: 1.0, anchor: 'left' });
    var iLab = S.text([cx + 3.8, 0.3], 'dải 1 m, dày 200, B20, CB300-T', { color: K.text, size: 0.72, anchor: 'left' });
    // ---- 2-3. mặt cắt ngang dải (b x h = 1000 x 200) ----
    var u = 0.008, X0 = -4, X1 = 4, Yb = -1.0, Yt = Yb + hh * u;           // đáy, đỉnh mặt cắt
    var sec = S.polygon(rect(X0, Yb, X1, Yt), { color: K.white, fill: K.grey, fillOpacity: 0.25, width: 3 });
    var yBar = Yb + a * u, bars = [], barsT = [];
    for (i = 0; i < 5; i++) {
      bars.push(S.point([X0 + (100 + 200 * i) * u, yBar], { color: K.orange, r: 7 }));
      barsT.push(S.point([X0 + (100 + 200 * i) * u, Yt - a * u], { color: K.orange, r: 7 }));
    }
    var dB = S.arrow([X0, Yt + 0.5], [X1, Yt + 0.5], { color: K.white, width: 2 });
    var dB2 = S.arrow([X1, Yt + 0.5], [X0, Yt + 0.5], { color: K.white, width: 2 });
    var lB = S.tex([0, Yt + 0.95], 'b = 1000\\ \\mathrm{mm}', { color: K.white, size: 0.75 });
    var dH = S.arrow([X0 - 0.5, Yb], [X0 - 0.5, Yt], { color: K.white, width: 2 });
    var dH2 = S.arrow([X0 - 0.5, Yt], [X0 - 0.5, Yb], { color: K.white, width: 2 });
    var lH = S.tex([X0 - 1.5, (Yb + Yt) / 2], 'h = 200', { color: K.white, size: 0.75 });
    var d0 = S.arrow([X1 + 0.5, Yt], [X1 + 0.5, yBar], { color: K.yellow, width: 2 });
    var d02 = S.arrow([X1 + 0.5, yBar], [X1 + 0.5, Yt], { color: K.yellow, width: 2 });
    var l0 = S.tex([X1 + 1.5, (Yt + yBar) / 2], 'h_0 = 175', { color: K.yellow, size: 0.75 });
    var la = S.tex([X1 + 1.5, Yb + 0.08], 'a = 25', { color: K.muted, size: 0.7 });
    var lTen = S.text([0, Yb - 0.6], 'mặt căng (phía đất)', { color: K.orange, size: 0.75 });
        // khối nén
    var blk = S.polygon(rect(X0, Yt - xmm * u, X1, Yt), { color: K.blue, fill: K.blue, fillOpacity: 0.6, width: 2 });
    var Fc = S.arrow([X1 + 3.0, Yt - xmm * u / 2], [X1 + 2.2, Yt - xmm * u / 2], { color: K.blue, width: 3 });
    var Ft = S.arrow([X1 + 2.2, yBar], [X1 + 3.0, yBar], { color: K.orange, width: 3 });
    var zA = S.arrow([X1 + 2.6, yBar], [X1 + 2.6, Yt - xmm * u / 2], { color: K.yellow, width: 2 });
    var lz = S.tex([X1 + 2.6, yBar - 0.55], 'z = ' + vc(zmm, 0), { color: K.yellow, size: 0.7 });
    var lC = S.tex([X1 + 3.5, Yt + 0.3], 'C', { color: K.blue, size: 0.8 });
    var lT = S.tex([X1 + 3.5, yBar - 0.1], 'T', { color: K.orange, size: 0.8 });
    var e1 = S.tex([0, 4.4], '\\alpha_m = \\dfrac{M}{\\gamma_{b2}R_b b h_0^2} = ' + S.fmt(am, 4), { color: K.text, size: 0.85 });
    var e2 = S.tex([0, 3.6], '\\zeta = 0{,}5\\big(1 + \\sqrt{1 - 2\\alpha_m}\\big) = ' + S.fmt(zeta, 3), { color: K.text, size: 0.85 });
    var e3 = S.tex([0, 2.65], 'A_s = \\dfrac{M}{R_s\\,\\zeta\\,h_0} = ' + S.fmt(As, 2) + '\\ \\mathrm{cm^2/m}', { color: K.yellow, size: 0.95 });
    // ---- 4. chọn thép: cột As ----
    var bb = -3.6, bs = 0.25, bx = [-4.8, -2.0, 0.8, 3.6], cols = [], vals = [], names = [], okc = [];
    for (i = 0; i < 4; i++) {
      var ok = opts[i][1] >= As, col = i === 3 ? K.grey : (ok ? K.green : K.red);
      cols.push(S.polygon(rect(bx[i], bb, bx[i] + 1.2, bb + opts[i][1] * bs), { color: col, fill: col, fillOpacity: 0.45, width: 2.5 }));
      vals.push(S.tex([bx[i] + 0.6, bb + opts[i][1] * bs + 0.4], S.fmt(opts[i][1], 2), { color: col, size: 0.8 }));
      names.push(S.tex([bx[i] + 0.6, bb - 0.4], '\\mathrm{' + opts[i][0] + '}', { color: K.text, size: 0.8 }));
    }
    var needL = S.polyline([[-5.2, bb + As * bs], [5.4, bb + As * bs]], { color: K.yellow, width: 2.5, dash: 8 });
    var needT = S.tex([6.3, bb + As * bs + 0.1], S.fmt(As, 2), { color: K.yellow, size: 0.8 });
        var chT = S.tex([0, 3.9], 'A_s \\ \\text{cần} = ' + S.fmt(As, 2) + '\\ \\mathrm{cm^2/m}', { color: K.yellow, size: 0.95 });
    var chN = S.text([0, 3.0], 'Φ12a200 vừa đủ, đồng bộ và dễ thi công; Φ10, Φ18 nên tránh', { color: K.text, size: 0.72 });
    // ---- 5. bố trí thép hai lớp ----
    var hz = [S.polyline([[X0 + 0.15, Yb + 0.07], [X1 - 0.15, Yb + 0.07]], { color: K.green, width: 4 }), S.polyline([[X0 + 0.15, Yt - 0.07], [X1 - 0.15, Yt - 0.07]], { color: K.green, width: 4 })];
    var lVert = S.tex([-6.4, 3.0], '\\mathrm{\\Phi12a200}', { color: K.orange, size: 0.9 });
    var lVert2 = S.text([-6.4, 2.35], 'thép đứng', { color: K.orange, size: 0.7 });
    var lHor = S.tex([6.4, 3.0], '\\mathrm{\\Phi8a200}', { color: K.green, size: 0.9 });
    var lHor2 = S.text([6.4, 2.35], 'thép ngang', { color: K.green, size: 0.7 });
    var aS = S.tex([0, 4.15], 'A_{s,bt} = \\dfrac{\\pi\\cdot12^2}{4}\\cdot\\dfrac{1000}{200} = ' + S.fmt(bar(12, 200), 3) + '\\ \\mathrm{cm^2/m}', { color: K.orange, size: 0.85 });
    var aMu = S.tex([0, -2.6], '\\mu = \\dfrac{A_s}{b\\,h} = ' + S.fmt(mu12, 3) + '\\ \\%', { color: K.text, size: 0.85 });
    var aSh = S.text([0, -3.7], 'Thép ngang không chịu lực chính: chống co ngót và nứt', { color: K.green, size: 0.72 });
    // ---- 6. kiểm tra cắt ----
    var vs = 0.065, v0 = -5.5;
    var vB = S.polygon(rect(v0, 0.6, v0 + Vb * vs, 1.6), { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 2.5 });
    var qB = S.polygon(rect(v0, -1.0, v0 + Qb * vs, 0), { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2.5 });
    var vT = S.tex([v0 + Vb * vs + 0.3, 1.1], 'V = 0{,}4ph = ' + vc(Vb, 0) + '\\ \\mathrm{kN/m}', { color: K.blue, size: 0.85, anchor: 'left' });
    var qT = S.tex([v0 + Qb * vs + 0.3, -0.5], 'Q_{b,\\min} = ' + S.fmt(Qb, 1), { color: K.green, size: 0.85, anchor: 'left' });
    var cT = S.tex([0, -2.4], vc(Vb, 0) + ' < ' + S.fmt(Qb, 1) + '\\ \\Rightarrow\\ \\text{không cần cốt đai}', { color: K.yellow, size: 1.0 });
    // ---- 7. chống thấm: mạch ngừng ----
    var jx = 0, fy0 = -3.0, fy1 = -1.4;
    var fBase = S.polygon(rect(-3.8, fy0, 3.8, fy1), { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2.5 });
    var wBeam = S.polygon(rect(-0.5, fy1, 0.5, 2.6), { color: K.white, fill: K.grey, fillOpacity: 0.4, width: 2.5 });
    var joint = S.polyline([[-0.5, fy1], [0.5, fy1]], { color: K.red, width: 3, dash: 6 });
    var wsPts = []; for (i = 0; i <= 24; i++) wsPts.push([-0.9 + 1.8 * i / 24, fy1 + 0.17 * Math.sin(i * Math.PI / 3)]);
    var ws = S.polyline(wsPts, { color: K.teal, width: 4 });
    var wtr = S.polygon(rect(0.5, fy1, 3.4, 2.0), { color: K.blue, fill: K.blue, fillOpacity: 0.15, width: 2 });
    var seep = S.arrow([1.0, fy1 + 0.7], [0.55, fy1 + 0.05], { color: K.blue, width: 3 });
    var lJ = S.text([-2.8, fy1 + 0.35], 'mạch ngừng thi công', { color: K.red, size: 0.75 });
    var lW = S.text([-2.8, fy1 - 0.45], 'băng cản nước (waterstop)', { color: K.teal, size: 0.75 });
    var lWt = S.text([2.0, 0.3], 'nước', { color: K.blue, size: 0.8 });
    var fin = S.tex([0, 4.0], '\\mathrm{\\Phi12a200}\\ +\\ \\mathrm{\\Phi8a200}\\ +\\ \\text{waterstop}', { color: K.yellow, size: 1.0 });

    S.step('Từ bài 1, moment chân tường hầm là $M = ' + S.fmt(M, 2) + '$ kN·m trên mỗi mét dài. Dải tường 1 m, dày 200 mm cần bao nhiêu thép đứng?',
      [S.create([wall, foot, slab], { dur: 0.8 }), S.create(mdia, { delay: 0.6 }), S.set(mt, { v: 1 }, { delay: 0.6, dur: 1.6 }), S.write(mLab, { delay: 2 }), S.write(qLab, { delay: 2.6 }), S.write(iLab, { delay: 2.8 })]);
    S.step('Cắt ngang dải: mặt cắt chữ nhật $b \\times h = 1000 \\times 200$. Lớp bảo vệ khiến trọng tâm thép cách mặt căng $a = 25$ mm, nên chiều cao làm việc $h_0 = 200 - 25 = 175$ mm.',
      [S.fadeOut([wall, foot, slab, mdia, mLab, qLab, iLab], { dur: 0.6 }), S.create(sec, { delay: 0.7 }), S.create([dB, dB2], { delay: 1 }), S.write(lB, { delay: 1.2 }), S.create([dH, dH2], { delay: 1.3 }), S.write(lH, { delay: 1.5 }),
        S.write(lTen, { delay: 1.6 }), S.create([d0, d02], { delay: 2 }), S.write(l0, { delay: 2.2 }), S.write(la, { delay: 2.4 })]);
    S.step('Mặt căng có cốt thép chịu kéo $T$; bê tông vùng nén chịu $C$. Với $\\alpha_m = ' + S.fmt(am, 4) + '$, vùng nén chỉ dày $x \\approx ' + vc(xmm, 1) + '$ mm, cánh tay đòn $z = \\zeta h_0 \\approx ' + vc(zmm, 0) + '$ mm.',
      [S.create(blk, { delay: 0.3 }), S.lag(S.create(bars), 0.15, 0.3), S.create([Fc, Ft], { delay: 1.2 }), S.create(zA, { delay: 1.5 }), S.write(lz, { delay: 1.7 }), S.write(lC, { delay: 1.5 }), S.write(lT, { delay: 1.5 }),
        S.write(e1, { delay: 1.8 }), S.write(e2, { delay: 2.6 }), S.write(e3, { delay: 3.4 })], { wait: 1 });
    S.step('Thử các phương án thép đứng. Φ10a200 và Φ12a300 đều thấp hơn vạch cần ' + vc(As, 2) + ' cm²/m; Φ12a200 cho ' + vc(bar(12, 200), 2) + ' > ' + vc(As, 2) + ' nên đạt. Φ18 thừa và dễ nhầm với Φ20.',
      [S.fadeOut([sec, blk, bars, dB, dB2, lB, dH, dH2, lH, d0, d02, l0, la, lTen, Fc, Ft, zA, lz, lC, lT, e1, e2, e3], { dur: 0.6 }), S.write(chT, { delay: 0.7 }), S.create(needL, { delay: 0.9 }), S.write(needT, { delay: 1.1 }),
        S.lag(S.create(cols), 0.4, 1.2), S.lag(S.write(vals), 0.4, 1.6), S.lag(S.write(names), 0.4, 1.2), S.write(chN, { delay: 3.2 })], { wait: 1 });
    S.step('Chọn Φ12a200: hàm lượng $\\mu = ' + vc(mu12, 3) + '$ %. Bố trí hai mặt, thép <b>đứng</b> Φ12a200 nằm trong, thép <b>ngang</b> Φ8a200 nằm ngoài cùng để giữ chúng.',
      [S.fadeOut([cols, vals, names, needL, needT, chT, chN], { dur: 0.6 }), S.fadeIn([sec], { delay: 0.7 }), S.fadeIn([bars, barsT], { delay: 0.9 }), S.write(aS, { delay: 1 }), S.create(hz, { delay: 1.6 }), S.write(lVert, { delay: 1.8 }), S.write(lVert2, { delay: 1.8 }), S.write(lHor, { delay: 2 }), S.write(lHor2, { delay: 2 }),
        S.write(aMu, { delay: 2.4 }), S.write(aSh, { delay: 2.8 })], { wait: 1 });
    S.step('Vách cần tính cắt không? Lực cắt chân $V = 0{,}4ph = ' + vc(Vb, 0) + '$ kN/m nhỏ hơn $Q_{b,\\min} = ' + vc(Qb, 2) + '$ kN: bê tông tự chịu được, không cần cốt đai.',
      [S.fadeOut([sec, bars, barsT, hz, lVert, lVert2, lHor, lHor2, aS, aMu, aSh], { dur: 0.6 }), S.create(vB, { delay: 0.8 }), S.write(vT, { delay: 1.1 }), S.create(qB, { delay: 1.5 }), S.write(qT, { delay: 1.8 }), S.write(cT, { delay: 2.6 })]);
    S.step('Chỗ dễ thấm nhất là <b>mạch ngừng</b> giữa dầm móng và tường. Đặt <b>băng cản nước</b> xuyên qua mạch để nước không len được qua.',
      [S.fadeOut([vB, qB, vT, qT, cT], { dur: 0.6 }), S.create([fBase, wBeam], { delay: 0.7 }), S.create(wtr, { delay: 1.1 }), S.write(lWt, { delay: 1.2 }), S.create(joint, { delay: 1.4 }), S.write(lJ, { delay: 1.5 }), S.create(seep, { delay: 2 }), S.create(ws, { delay: 2.6 }), S.write(lW, { delay: 2.8 })]);
    S.step('<b>Tổng kết:</b> $M = ' + S.fmt(M, 2) + ' \\Rightarrow A_s = ' + S.fmt(As, 2) + '$ cm²/m, chọn Φ12a200 đứng, Φ8a200 ngang, vách không cần tính cắt, và luôn có băng cản nước ở mạch ngừng.',
      [S.write(fin), S.indicate(ws, { delay: 0.6, dur: 1.2 })], { wait: 1.5 });
  }
});
