/* Hoạt hình ch01 bài 3: đọc thuyết minh — tổ hợp tải, Mgh sàn, cắt dầm, PMM cột, phản lực đầu cọc */
GeoAnim.register('ch01_thuyet_minh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var i;
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    // ---- số liệu (tính bằng JS) ----
    var D = 300, SDL = 80, WALL = 60, L = 100, W = 50;
    var uls1 = 1.1 * (D + SDL + WALL) + 1.2 * L, sls1 = D + SDL + WALL + L;
    var uls6 = 1.1 * (D + SDL + WALL) + 1.08 * L + 1.08 * W;
    var As = Math.PI * 64 / 4 * 1000 / 150, h0 = 95, Rs = 225, Rb = 11.5;
    var xi = Rs * As / (Rb * 1000 * h0), Mgh = Rs * As * (1 - 0.5 * xi) * h0 / 1e6;
    var qb = 200, qh0 = 360, Rbt = 0.9, Rsw = 175, Asw = 2 * Math.PI * 36 / 4, ss = 150;
    var qsw = Rsw * Asw / ss, c0 = Math.min(Math.sqrt(2 * Rbt * qb * qh0 * qh0 / qsw), 2 * qh0);
    var Qb = 2 * Rbt * qb * qh0 * qh0 / c0 / 1000, Qsw = qsw * c0 / 1000, Qgh = Qb + Qsw;
    var Wd = 25 * 1.5 * 1.5 * 0.9, P0 = (1228 + Wd) / 4, dx = 12 * 0.45 / 0.81, dy = 9 * 0.45 / 0.81;
    var Pmax = P0 + dx + dy, Pmin = P0 - dx - dy, Ptk = 500;

    // ---- Phần 1: bố cục ----
    var nm = ['1. Tổng quan', '2. Tải trọng, tổ hợp', '3. Mô hình ETABS', '4. Kết quả thiết kế'], nc = [K.blue, K.orange, K.purple, K.green];
    var bx = [], bt = [], ba = [];
    for (i = 0; i < 4; i++) {
      var cx = -5.4 + i * 3.6;
      bx.push(S.polygon(rect(cx - 1.5, 0.6, cx + 1.5, 1.8), { color: nc[i], fill: nc[i], fillOpacity: 0.16, width: 2.5 }));
      bt.push(S.text([cx, 1.2], nm[i], { color: K.text, size: 0.75 }));
      if (i < 3) ba.push(S.arrow([cx + 1.55, 1.2], [cx + 2.05, 1.2], { color: K.muted, width: 2.5 }));
    }
    var intro = S.text([0, 3.4], 'Thuyết minh: chứng minh kết cấu đủ khả năng chịu lực', { color: K.yellow, size: 0.95 });
    var sub = S.text([0, -0.6], 'Mỗi mục trả lời một câu hỏi: tải bao nhiêu? nội lực bao nhiêu? thép đủ chưa?', { color: K.muted, size: 0.75 });

    // ---- Phần 2: tổ hợp, cột chồng ----
    var sc = 0.0042, bY = -4.0, B1 = -3.2, B2 = 0.2, bw = 1.8;
    var segs = [['D', D, K.blue, 1.1], ['SDL', SDL, K.teal, 1.1], ['WALL', WALL, K.purple, 1.1], ['L', L, K.orange, 1.2]];
    var sbars = [], ubars = [], lbl = [];
    var ya = bY, yb = bY;
    for (i = 0; i < 4; i++) {
      var hA = segs[i][1] * sc, hB = segs[i][1] * segs[i][3] * sc;
      sbars.push(S.polygon(rect(B1, ya, B1 + bw, ya + hA), { color: segs[i][2], fill: segs[i][2], fillOpacity: 0.5, width: 2 }));
      ubars.push(S.polygon(rect(B2, yb, B2 + bw, yb + hB), { color: segs[i][2], fill: segs[i][2], fillOpacity: 0.5, width: 2 }));
      lbl.push(S.text([B2 + bw + 0.1, yb + hB / 2], segs[i][0] + ' ×' + String(segs[i][3]).replace('.', ','), { color: segs[i][2], size: 0.6, anchor: 'left' }));
      ya += hA; yb += hB;
    }
    var tSLS = S.tex([B1 + bw / 2, ya + 0.35], 'SLS1 = ' + S.fmt(sls1, 0) + '\\ \\text{kN}', { color: K.white, size: 0.9 });
    var tULS = S.tex([B2 + bw / 2, yb + 0.35], 'ULS1 = ' + S.fmt(uls1, 0) + '\\ \\text{kN}', { color: K.yellow, size: 0.9 });
    var tf = S.tex([4.3, 1.2], '\\text{ULS1} = 1{,}1\\,(D+SDL+WALL) + 1{,}2\\,L', { color: K.yellow, size: 0.7, anchor: 'right' });
    var tg = S.text([4.2, -0.4], 'Hệ số vượt tải làm tải tính toán lớn hơn tải sử dụng', { color: K.muted, size: 0.65, anchor: 'right' });
    var t6 = S.tex([4.3, 2.0], '\\text{ULS6} = ' + S.fmt(uls6, 0) + '\\ \\text{kN (có gió, } 1{,}08\\text{)}', { color: K.orange, size: 0.7, anchor: 'right' });

    // ---- Phần 3: tiết diện sàn ----
    var sx0 = -6.5, sw = 4.2, sh = 0.012 * 120 * 0.1 * 8;     // 120 mm -> 0,96... dùng tỉ lệ riêng
    var sY0 = -1.0, sH = 2.4, sk = sH / 120;                      // 1 mm = sk đơn vị
    var slab = S.polygon(rect(sx0, sY0, sx0 + sw, sY0 + sH), { color: K.grey, fill: K.grey, fillOpacity: 0.18, width: 2.5 });
    var barPts = [], bars = [];
    var barY = sY0 + (120 - h0) * sk * 0 + 25 * sk;
    for (i = 0; i < 6; i++) bars.push(S.point([sx0 + 0.4 + i * (sw - 0.8) / 5, barY], { color: K.red, r: 6 }));
    var tv = S.value(0);
    var comp = S.polygon(function () { var x = tv.s.v * xi * h0 * sk; return rect(sx0, sY0 + sH - x, sx0 + sw, sY0 + sH); }, { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 1.5 });
    var Fc = S.arrow([sx0 + sw + 0.5, sY0 + sH - xi * h0 * sk / 2], [sx0 + sw + 0.05, sY0 + sH - xi * h0 * sk / 2], { color: K.blue, width: 3 });
    var Fs = S.arrow([sx0 + sw + 0.05, barY], [sx0 + sw + 0.5, barY], { color: K.red, width: 3 });
    var tAs = S.tex([-1.6, 2.8], 'A_s = \\dfrac{\\pi 8^2/4 \\cdot 1000}{150} = ' + S.fmt(As, 0) + '\\ \\text{mm}^2/\\text{m}', { color: K.red, size: 0.8, anchor: 'left' });
    var tXi = S.tex([-1.6, 1.5], '\\xi = \\dfrac{R_sA_s}{R_b b h_0} = ' + S.fmt(xi, 3), { color: K.blue, size: 0.85, anchor: 'left' });
    var tM = S.tex([-1.6, 0.2], 'M_{gh} = R_sA_s(1-0{,}5\\xi)h_0 = ' + S.fmt(Mgh, 1) + '\\ \\text{kN}\\cdot\\text{m/m}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var tSl = S.text([sx0 + sw / 2, sY0 - 0.5], 'dải sàn rộng 1 m, dày 120, thép Ø8a150', { color: K.muted, size: 0.62 });

    // ---- Phần 4: cắt dầm ----
    var gx0 = -6.2, gx1 = 1.2, gy = -2.6, gk = 0.032;      // lực cắt: 1 kN = gk
    var qLine = S.polyline([[gx0, gy], [gx0, gy + Qgh * gk], [gx1, gy + Qgh * gk], [gx1, gy]], { color: K.green, width: 3 });
    var qb1 = S.polygon(rect(gx0, gy, gx1, gy + Qb * gk), { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2 });
    var qs1 = S.polygon(rect(gx0, gy + Qb * gk, gx1, gy + Qgh * gk), { color: K.green, fill: K.green, fillOpacity: 0.5, width: 2 });
    var tQb = S.tex([2.0, -0.3], 'Q_b = ' + S.fmt(Qb, 1) + '\\ \\text{kN}', { color: K.blue, size: 0.9, anchor: 'left' });
    var tQs = S.tex([2.0, -1.4], 'Q_{sw} = q_{sw}c_0 = ' + S.fmt(Qsw, 1) + '\\ \\text{kN}', { color: K.green, size: 0.9, anchor: 'left' });
    var tQt = S.tex([2.0, 0.9], 'Q \\le Q_b + Q_{sw} = ' + S.fmt(Qgh, 1) + '\\ \\text{kN}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var tQc = S.text([-2.5, gy - 0.35], 'dầm 200 × 400, đai Ø6a150 (2 nhánh)', { color: K.muted, size: 0.65 });

    // ---- Phần 5: PMM ----
    var ox = -6.2, oy = -3.6, kN = 0.0034, kM = 0.03;
    var Nmax = 1500, Mmax = 150;
    var cur = [[0, 1500], [60, 1380], [105, 1150], [130, 800], [140, 450], [125, 200], [85, 60], [0, -80]];
    function toP(m, n) { return [ox + m * kM * 1.5, oy + (n + 100) * kN * 1.5]; }
    var ptsC = cur.map(function (p) { return toP(p[0], p[1]); });
    var env = S.polyline(ptsC, { color: K.green, width: 3.5 });
    var envFill = S.polygon(ptsC, { color: K.green, fill: K.green, fillOpacity: 0.12, width: 0 });
    var axN = S.arrow(toP(0, -100), toP(0, 1700), { color: K.muted, width: 2 }), axM = S.arrow(toP(0, -100), toP(190, -100), { color: K.muted, width: 2 });
    var aN = S.tex([ox - 0.4, oy + 7.1], 'N', { color: K.muted, size: 0.8 }), aM = S.tex([ox + 8.9, oy - 0.05], 'M', { color: K.muted, size: 0.8 });
    var O = toP(0, 0);
    var A = [95, 390];                                         // điểm nội lực (M, N)
    // giao điểm tia OA với đường bao
    function hit() { var best = 1e9, dm = A[0], dn = A[1]; for (var k = 0; k < cur.length - 1; k++) { var a = cur[k], b = cur[k + 1], ex = b[0] - a[0], ey = b[1] - a[1], det = dm * (-ey) + ex * dn; if (Math.abs(det) < 1e-9) continue; var tt = ((a[0]) * (-ey) + ex * a[1]) / det, uu = (dm * a[1] - dn * a[0]) / det; if (tt > 0 && uu >= 0 && uu <= 1 && tt < best) best = tt; } return best; }
    var tB = hit(), pmm = 1 / tB;
    var pv = S.value(0);
    var Pa = S.point(function () { return toP(A[0] * pv.s.v, A[1] * pv.s.v); }, { color: K.yellow, r: 6 });
    var Pb = S.point(toP(A[0] * tB, A[1] * tB), { color: K.green, r: 5 });
    var ray = S.segment(O, function () { return toP(A[0] * tB, A[1] * tB); }, { color: K.muted, width: 2, dash: 6 });
    var oa = S.segment(O, Pa, { color: K.yellow, width: 4 });
    var tPm = S.tex([1.2, 2.8], function () { return '\\text{PMM} = \\dfrac{OA}{OB} = ' + S.fmt(pv.s.v / tB, 2); }, { color: function () { return pv.s.v / tB < 1 ? K.green : K.red; }, size: 1 });
    var tLb = S.text([3.6, -2.6], 'đường bao khả năng chịu lực', { color: K.green, size: 0.65 });
    var tOk = S.text([3.6, -1.4], 'PMM < 1: cột an toàn', { color: K.green, size: 0.85 });

    // ---- Phần 6: phản lực đầu cọc ----
    var cx = -4.8, cy = -0.4, hx = 1.7, hy = 1.5;
    var pk = [[-1, -1], [1, -1], [-1, 1], [1, 1]], pP = [], pV = [];
    var cap = S.polygon(rect(cx - 2.7, cy - 2.2, cx + 2.7, cy + 2.2), { color: K.yellow, fill: K.yellow, fillOpacity: 0.12, width: 2.5 });
    var colSq = S.polygon(rect(cx - 0.3, cy - 0.3, cx + 0.3, cy + 0.3), { color: K.purple, fill: K.purple, fillOpacity: 0.6, width: 2 });
    var Pf = function (sx, sy) { return P0 + sx * dx + sy * dy; };
    var pv2 = S.value(0), pb = [], pt = [];
    pk.forEach(function (q, j) {
      var px = cx + q[0] * hx, py = cy + q[1] * hy;
      pP.push(S.circle([px, py], 0.38, { color: K.yellow, width: 3 }));
      var val = Pf(q[0], q[1]);
      pb.push(S.polygon(function () { var h = (val - 200) * 0.012 * pv2.s.v; return rect(px + 0.5, py - 0.6, px + 0.8, py - 0.6 + h); }, { color: val > P0 ? K.red : K.teal, fill: val > P0 ? K.red : K.teal, fillOpacity: 0.55, width: 2 }));
      pt.push(S.tex([px + 0.65, py - 0.6 + (val - 200) * 0.012 + 0.3], S.fmt(val, 0), { color: val > P0 ? K.red : K.teal, size: 0.65 }));
    });
    var tP0 = S.tex([-1.2, 3.0], 'P_0 = \\dfrac{N + W}{n} = \\dfrac{1228 + ' + S.fmt(Wd, 0) + '}{4} = ' + S.fmt(P0, 0) + '\\ \\text{kN}', { color: K.white, size: 0.7, anchor: 'left' });
    var tPm2 = S.tex([-1.2, 1.6], 'P_{\\max} = P_0 + \\Delta_x + \\Delta_y = ' + S.fmt(Pmax, 0) + '\\ \\text{kN}', { color: K.red, size: 0.85, anchor: 'left' });
    var tPn = S.tex([-1.2, 0.3], 'P_{\\min} = ' + S.fmt(Pmin, 0) + '\\ \\text{kN} > 0', { color: K.teal, size: 0.8, anchor: 'left' });
    var tPk = S.tex([-1.2, -0.9], 'P_{\\max} \\le P_{tk} = ' + Ptk + '\\ \\text{kN: đạt}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var tPn2 = S.text([cx, cy - 2.6], 'đài 4 cọc, nhìn từ trên', { color: K.muted, size: 0.65 });

    // ---- Tổng kết ----
    var chain = ['Tải', 'Tổ hợp', 'Nội lực', 'Khả năng', 'Đạt'], chc = [K.blue, K.orange, K.purple, K.green, K.yellow], cb = [], ct = [], ca = [];
    for (i = 0; i < 5; i++) {
      var qx = -6.2 + i * 3.1;
      cb.push(S.polygon(rect(qx - 1.1, -0.4, qx + 1.1, 0.6), { color: chc[i], fill: chc[i], fillOpacity: 0.18, width: 2.5 }));
      ct.push(S.text([qx, 0.1], chain[i], { color: K.text, size: 0.8 }));
      if (i < 4) ca.push(S.arrow([qx + 1.15, 0.1], [qx + 1.95, 0.1], { color: K.muted, width: 2.5 }));
    }
    var fin = S.text([0, 1.9], 'Mọi so sánh: nội lực ≤ khả năng chịu lực', { color: K.yellow, size: 1 });

    // ---- bước ----
    S.step('Thuyết minh tính toán gồm <b>bốn mục</b>: tổng quan, tải trọng và tổ hợp, mô hình, rồi kết quả thiết kế.',
      [S.write(intro), S.lag(S.create(bx), 0.3, 0.6), S.lag(S.fadeIn(bt), 0.3, 0.9), S.lag(S.create(ba), 0.3, 1.5), S.fadeIn(sub, { delay: 2.4 })]);
    S.step('Mục 2: cộng tải theo <b>tổ hợp</b>. Cột trái là tải sử dụng, cột phải nhân hệ số ($1{,}1$ và $1{,}2$); có gió thì thêm tổ hợp ULS6…ULS9 hệ số $1{,}08$.',
      [S.fadeOut([intro, sub].concat(bx, bt, ba), { dur: 0.5 }), S.lag(S.create(sbars), 0.3, 0.7), S.write(tSLS, { delay: 1.8 }), S.lag(S.create(ubars), 0.3, 2.2), S.lag(S.fadeIn(lbl), 0.3, 2.8), S.write(tULS, { delay: 3.5 }), S.write(tf, { delay: 3.8 }), S.fadeIn(tg, { delay: 4.6 }), S.write(t6, { delay: 5.6 })], { wait: 1 });
    S.step('Mục 4, <b>sàn</b>: một dải rộng $1$ m, thép Ø8a150. Thép chịu kéo $R_sA_s$, vùng nén bê tông $x = \\xi h_0$ giữ cân bằng.',
      [S.fadeOut([tSLS, tULS, tf, tg, t6].concat(sbars, ubars, lbl), { dur: 0.5 }), S.fadeIn(slab, { delay: 0.6 }), S.create(bars, { delay: 0.9 }), S.set(tv, { v: 1 }, { dur: 1.6, delay: 1.2 }), S.fadeIn(comp, { delay: 1.2 }), S.create([Fc, Fs], { delay: 2.4 }), S.fadeIn(tSl, { delay: 1 }), S.write(tAs, { delay: 1.6 }), S.write(tXi, { delay: 2.6 })]);
    S.step('Cân bằng mô men cho $M_{gh}$. Mô men từ ETABS (M11, M22) phải <b>nhỏ hơn</b> trị số này thì sàn đạt.',
      [S.write(tM), S.indicate(tM, { delay: 1.2 })]);
    S.step('<b>Dầm</b>: lực cắt do bê tông $Q_b$ cộng thêm phần của cốt đai $Q_{sw}$. Cột xanh dương rồi xanh lá xếp chồng thành khả năng chịu cắt.',
      [S.fadeOut([slab, comp, Fc, Fs, tSl, tAs, tXi, tM].concat(bars), { dur: 0.5 }), S.fadeIn(qb1, { delay: 0.6 }), S.write(tQb, { delay: 0.8 }), S.fadeIn(qs1, { delay: 1.8 }), S.write(tQs, { delay: 2 }), S.create(qLine, { delay: 2.8 }), S.write(tQt, { delay: 3 }), S.fadeIn(tQc, { delay: 1 })]);
    S.step('<b>Cột</b> chịu nén lệch tâm: ta vẽ đường bao khả năng $N$–$M$. Nội lực là điểm vàng; cột an toàn khi điểm nằm trong đường bao.',
      [S.fadeOut([qb1, qs1, qLine, tQb, tQs, tQt, tQc], { dur: 0.5 }), S.fadeIn([envFill], { delay: 0.6 }), S.create([axN, axM], { delay: 0.6 }), S.fadeIn([aN, aM], { delay: 1 }), S.create(env, { delay: 1, dur: 1.8 }), S.fadeIn(tLb, { delay: 1.8 }), S.create(Pa, { delay: 2.8 })]);
    S.step('Tăng tải dần, điểm vàng đi ra theo tia $OA$. Hệ số <b>PMM</b> $= OA/OB$ cho biết còn cách đường bao bao xa.',
      [S.create(oa, { delay: 0.2 }), S.create(ray, { delay: 0.2 }), S.create(Pb, { delay: 0.5 }), S.write(tPm, { delay: 0.5 }), S.set(pv, { v: 1 }, { dur: 3, delay: 1 }), S.fadeIn(tOk, { delay: 4.2 })], { wait: 1 });
    S.step('<b>Móng</b>: đài 4 cọc chịu lực dọc và mô men. Phản lực đầu cọc thay đổi theo vị trí; cọc cạnh lực lớn hơn, cọc đối diện nhỏ hơn.',
      [S.fadeOut([env, envFill, axN, axM, aN, aM, tLb, tOk, tPm, oa, ray, Pa, Pb], { dur: 0.5 }), S.fadeIn(cap, { delay: 0.6 }), S.create(colSq, { delay: 0.8 }), S.lag(S.create(pP), 0.25, 1), S.fadeIn(tPn2, { delay: 1 }), S.write(tP0, { delay: 1.8 }), S.fadeIn(pb, { delay: 2 }), S.set(pv2, { v: 1 }, { dur: 1.6, delay: 2 }), S.fadeIn(pt, { delay: 3.4 })]);
    S.step('Cọc chịu lớn nhất $P_{max}$ vẫn nhỏ hơn sức chịu tải thiết kế $500$ kN; cọc nhỏ nhất vẫn nén. Móng đạt.',
      [S.write(tPm2), S.write(tPn, { delay: 1 }), S.write(tPk, { delay: 2 }), S.indicate(tPk, { delay: 3 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> tải, tổ hợp, nội lực rồi so với khả năng chịu lực. Thuyết minh tốt để người khác kiểm lại từng bước.',
      [S.fadeOut([cap, colSq, tPn2, tP0, tPm2, tPn, tPk].concat(pP, pb, pt), { dur: 0.5 }), S.lag(S.create(cb), 0.25, 0.6), S.lag(S.fadeIn(ct), 0.25, 0.8), S.lag(S.create(ca), 0.25, 1.4), S.write(fin, { delay: 2.4 }), S.indicate(fin, { delay: 3.2 })], { wait: 1.5 });
  }
});
