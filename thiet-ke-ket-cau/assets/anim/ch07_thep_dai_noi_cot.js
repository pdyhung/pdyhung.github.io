/* Hoạt hình ch07 bài 3: cột — hàm lượng thép 1% ≤ μ ≤ 4%, đai Φ6 a100/a150/a200, nối so le ≤ 50% */
GeoAnim.register('ch07_thep_dai_noi_cot', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var b = 200, h = 450, a = 35, Rbt = 0.9, Q2 = 28.679, H = 2800;
    var Abh = b * h, h0 = h - a, Qbmin = 0.5 * Rbt * b * h0 / 1000;
    function As(d) { return 10 * Math.PI * d * d / 4; }
    function mu(d) { return As(d) / Abh * 100; }
    var dv = S.value(16);
    // ---- phần A: mặt cắt và thước đo hàm lượng
    var sc = 0.0075, C = [-4.6, 0.7], W = b * sc, Hh = h * sc;
    var sec = S.polygon([[C[0] - W / 2, C[1] - Hh / 2], [C[0] + W / 2, C[1] - Hh / 2], [C[0] + W / 2, C[1] + Hh / 2], [C[0] - W / 2, C[1] + Hh / 2]],
      { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3 });
    var dx = (b / 2 - a) * sc, dy = (h / 2 - a) * sc, bars = [];
    [[-1, -1], [0, -1], [1, -1], [-1, 1], [0, 1], [1, 1], [-1, -1 / 3], [1, -1 / 3], [-1, 1 / 3], [1, 1 / 3]].forEach(function (q) {
      bars.push(S.circle([C[0] + q[0] * dx, C[1] + q[1] * dy], function () { return dv.s.v * 0.5 * sc * 2.2; }, { color: K.orange, fill: K.orange, fillOpacity: 0.9, width: 1 }));
    });
    var ttl = S.tex([C[0], C[1] + Hh / 2 + 0.5], '\\text{C20X45}', { color: K.white, size: 0.8 });
    var tAs = S.tex([C[0], -1.95], function () { return '10\\Phi ' + S.fmt(dv.s.v, 0) + ':\\ A_s = ' + S.fmt(As(dv.s.v), 0) + '\\ \\text{mm}^2'; }, { color: K.orange, size: 0.8 });
    var tAb = S.tex([C[0], -2.7], 'bh = 200 \\cdot 450 = ' + S.fmt(Abh, 0) + '\\ \\text{mm}^2', { color: K.blue, size: 0.8 });
    var gx0 = 0.4, gs = 1.15, gy = 0.6, gh = 0.5;
    function zone(m0, m1, col) { return S.polygon([[gx0 + m0 * gs, gy], [gx0 + m1 * gs, gy], [gx0 + m1 * gs, gy + gh], [gx0 + m0 * gs, gy + gh]], { color: col, fill: col, fillOpacity: 0.45, width: 2 }); }
    var zl = zone(0, 1, K.red), zg = zone(1, 4, K.green), zh = zone(4, 6.2, K.red);
    var gl1 = S.tex([gx0 + 1 * gs, gy - 0.45], '\\mu_{\\min}\\approx 1\\%', { color: K.red, size: 0.7 });
    var gl2 = S.tex([gx0 + 4 * gs, gy - 0.45], '\\mu_{\\max} = 4\\%', { color: K.red, size: 0.7 });
    var gl3 = S.text([gx0 + 2.5 * gs, gy + gh + 0.35], 'vùng cho phép', { color: K.green, size: 0.75 });
    function mk() { return [gx0 + mu(dv.s.v) * gs, gy + gh + 0.05]; }
    function ok() { var m = mu(dv.s.v); return m >= 1 && m <= 4; }
    var mStem = S.segment(function () { return [mk()[0], gy + gh]; }, function () { return [mk()[0], gy + gh + 1.0]; }, { color: function () { return ok() ? K.yellow : K.red; }, width: 3 });
    var mPt = S.point(function () { return [mk()[0], gy + gh + 1.0]; }, { color: function () { return ok() ? K.yellow : K.red; }, r: 7 });
    var mTx = S.tex(function () { return [mk()[0], gy + gh + 1.55]; }, function () { return '\\mu = \\dfrac{A_s}{bh} = ' + S.fmt(mu(dv.s.v), 2) + '\\%'; }, { color: function () { return ok() ? K.yellow : K.red; }, size: 0.8 });
    var mOk = S.text([gx0 + 3.1 * gs, -1.3], function () { return ok() ? 'Đạt: 1% ≤ μ ≤ 4%' : 'μ > 4%: không đạt, bê tông khó đổ, co ngót lớn'; }, { color: function () { return ok() ? K.green : K.red; }, size: 0.8 });
    // ---- phần B: mặt đứng cột một tầng
    var X0 = -3.6, cw = 1.125, zs = 0.0023, y0 = -3.2;
    function Y(z) { return y0 + z * zs; }
    var col = S.polygon([[X0 - cw / 2, Y(0)], [X0 + cw / 2, Y(0)], [X0 + cw / 2, Y(H)], [X0 - cw / 2, Y(H)]], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var beamT = S.polygon([[X0 - 1.3, Y(H)], [X0 + 1.3, Y(H)], [X0 + 1.3, Y(H) + 0.7], [X0 - 1.3, Y(H) + 0.7]], { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 });
    var beamB = S.polygon([[X0 - 1.3, Y(0)], [X0 + 1.3, Y(0)], [X0 + 1.3, Y(0) - 0.7], [X0 - 1.3, Y(0) - 0.7]], { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 });
    var lblB = S.text([X0 + 1.5, Y(H) + 0.35], 'dầm', { color: K.muted, size: 0.7, anchor: 'left' });
    var bxs = [-0.43, -0.15, 0.15, 0.43].map(function (f) { return X0 + f * cw / 1.0 * 0.95; });
    var longBars = bxs.map(function (x) { return S.segment([x, Y(-250)], [x, Y(H + 250)], { color: K.orange, width: 3 }); });
    var lblL = S.tex([X0, Y(H) + 1.15], '10\\Phi 16', { color: K.orange, size: 0.8 });
    // thông số lực cắt
    var qx0 = -1.3, qs = 0.1, qu = S.value(0);
    function qp(y, v) { return function () { var l = v * qs * qu.s.v; return [[qx0, y], [qx0 + l, y], [qx0 + l, y - 0.55], [qx0, y - 0.55]]; }; }
    var qA = S.polygon(qp(3.2, Q2), { color: K.red, fill: K.red, fillOpacity: 0.5, width: 2 });
    var qB = S.polygon(qp(2.2, Qbmin), { color: K.green, fill: K.green, fillOpacity: 0.5, width: 2 });
    var qlA = S.tex(function () { return [qx0 + Q2 * qs * qu.s.v + 0.15, 2.92]; }, 'Q = ' + S.fmt(Q2, 1) + '\\ \\text{kN}', { color: K.red, size: 0.8, anchor: 'left' });
    var qlB = S.tex(function () { return [qx0 + Qbmin * qs * qu.s.v + 0.15, 1.92]; }, 'Q_{b,\\min} = 0{,}5R_{bt}bh_0 = ' + S.fmt(Qbmin, 1), { color: K.green, size: 0.75, anchor: 'left' });
    var qOk = S.text([qx0, 0.9], '$Q < Q_{b,\\min}$: lực cắt cột nhỏ, đai gần như cấu tạo', { color: K.yellow, size: 0.8, anchor: 'left' });
    // đai: vị trí theo bước
    var zt = [], z = 50;
    while (z <= 700) { zt.push(z); z += 100; }
    z = 850; zt.push(z); z += 150; while (z < H / 2 + 1) { zt.push(z); z += 200; }
    var half = zt.slice(), full = half.slice();
    half.forEach(function (v) { if (Math.abs(H - v - v) > 1) full.push(H - v); });
    full.sort(function (p, q) { return p - q; });
    function zoneCol() { return K.green; }
    var ties = full.map(function (zz) { return S.segment([X0 - cw / 2, Y(zz)], [X0 + cw / 2, Y(zz)], { color: zoneCol(zz), width: 2.5 }); });
    function brace(z0, z1, txt) {
      var x = X0 + cw / 2 + 0.3;
      return [S.segment([x, Y(z0) + 0.04], [x, Y(z1) - 0.04], { color: K.teal, width: 2.5 }), S.tex([x + 0.2, (Y(z0) + Y(z1)) / 2], txt, { color: K.teal, size: 0.7, anchor: 'left' })];
    }
    var br = [].concat(brace(0, 700, '\\Phi 6\\ a100'), brace(700, 1000, 'a150'), brace(1000, 1800, 'a200'), brace(1800, 2100, 'a150'), brace(2100, H, 'a100'));
    // mặt cắt nhỏ: đai kín + đai phụ
    var C2 = [3.8, 0.9];
    var s2 = S.polygon([[C2[0] - W / 2, C2[1] - Hh / 2], [C2[0] + W / 2, C2[1] - Hh / 2], [C2[0] + W / 2, C2[1] + Hh / 2], [C2[0] - W / 2, C2[1] + Hh / 2]], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var tie2 = S.polygon([[C2[0] - dx, C2[1] - dy], [C2[0] + dx, C2[1] - dy], [C2[0] + dx, C2[1] + dy], [C2[0] - dx, C2[1] + dy]], { color: K.green, width: 3 });
    var cross = [-1 / 3, 1 / 3].map(function (q) { return S.segment([C2[0] - dx, C2[1] + q * dy], [C2[0] + dx, C2[1] + q * dy], { color: K.teal, width: 3 }); });
    var bars2 = [];
    [[-1, -1], [0, -1], [1, -1], [-1, 1], [0, 1], [1, 1], [-1, -1 / 3], [1, -1 / 3], [-1, 1 / 3], [1, 1 / 3]].forEach(function (q) {
      bars2.push(S.point([C2[0] + q[0] * dx, C2[1] + q[1] * dy], { color: K.orange, r: 5 }));
    });
    var l2a = S.text([C2[0], C2[1] + Hh / 2 + 0.4], 'đai kín', { color: K.green, size: 0.75 });
    var l2b = S.text([C2[0] + W / 2 + 0.2, C2[1] + dy / 3 + 0.35], 'đai phụ', { color: K.teal, size: 0.75, anchor: 'left' });
    var l2c = S.tex([C2[0], C2[1] - Hh / 2 - 0.5], '\\Phi 6\\ \\text{(nhánh đứng mới tính)}', { color: K.muted, size: 0.65 });
    // nối thép
    var d16 = 16, lap = 35 * d16, zA = 150, zB = 150 + lap + 500;
    var gap = 0.09;
    function lapPair(i, z0) {
      var x = bxs[i];
      return [S.segment([x - gap, Y(-250)], [x - gap, Y(z0 + lap)], { color: K.orange, width: 3 }), S.segment([x + gap, Y(z0)], [x + gap, Y(H + 250)], { color: K.yellow, width: 3 })];
    }
    var lapSegs = [].concat(lapPair(0, zA), lapPair(2, zA), lapPair(1, zB), lapPair(3, zB));
    var lapA = S.polygon([[X0 - cw / 2 - 0.05, Y(zA)], [X0 + cw / 2 + 0.05, Y(zA)], [X0 + cw / 2 + 0.05, Y(zA + lap)], [X0 - cw / 2 - 0.05, Y(zA + lap)]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.15, width: 1.5, dash: 5 });
    var lapB = S.polygon([[X0 - cw / 2 - 0.05, Y(zB)], [X0 + cw / 2 + 0.05, Y(zB)], [X0 + cw / 2 + 0.05, Y(zB + lap)], [X0 - cw / 2 - 0.05, Y(zB + lap)]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.15, width: 1.5, dash: 5 });
    var pS1 = S.tex([1.0, 3.3], 'l_{\\text{nối}} = 35\\Phi = ' + S.fmt(lap, 0) + '\\ \\text{mm}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var pS2 = S.tex([1.0, 2.2], '\\text{nối }(35\\text{–}40)\\Phi\\ \\ (\\Phi 20:\\ 40\\Phi = ' + S.fmt(40 * 20, 0) + ')', { color: K.muted, size: 0.7, anchor: 'left' });
    var pS3 = S.tex([1.0, 0.8], '\\text{mỗi mặt cắt nối }\\dfrac{5}{10} = 50\\%\\ \\le 50\\%', { color: K.green, size: 0.85, anchor: 'left' });
    var pS4 = S.text([1.0, -0.3], 'Hai nhóm nối so le theo chiều cao', { color: K.white, size: 0.8, anchor: 'left' });
    var pS5 = S.text([1.0, -1.1], 'Muốn nối quá 50%: hàn hoặc măng sông', { color: K.muted, size: 0.75, anchor: 'left' });
    // tóm tắt
    var f1 = S.tex([0.2, 3.3], '1\\% \\le \\mu \\le 4\\%', { color: K.orange, size: 1.0, anchor: 'left' });
    var f2 = S.tex([0.2, 1.6], '\\Phi 6:\\ a100 \\to a150 \\to a200', { color: K.green, size: 1.0, anchor: 'left' });
    var f3 = S.tex([0.2, -0.1], '\\text{nối }(35\\text{–}40)\\Phi,\\ \\le 50\\%', { color: K.yellow, size: 1.0, anchor: 'left' });

    S.step('Cột <b>200 × 450</b> của nhà phố với 10 thanh $\\Phi 16$. Thép dọc của cột nhiều bao nhiêu là vừa? Ta đo bằng hàm lượng $\\mu = A_s/(bh)$.',
      [S.create(sec, { dur: 1.1 }), S.lag(S.fadeIn(bars, { scale: 0.3 }), 0.1, 0.8), S.write(ttl, { delay: 0.6 }), S.write(tAs, { delay: 1.3 }), S.write(tAb, { delay: 1.8 })]);
    S.step('Hàm lượng của cột này là $\\mu = ' + S.fmt(mu(16), 2) + ' \\%$. Cột cần thép tối thiểu cỡ $1\\%$ để chịu được moment bất ngờ, và không quá $\\mu_{\\max} = 4\\%$.',
      [S.fadeIn([zl, zg, zh], { delay: 0.2 }), S.write([gl1, gl2], { delay: 0.8 }), S.fadeIn(gl3, { delay: 1 }), S.create(mStem, { delay: 1.2 }), S.create(mPt, { delay: 1.5 }), S.write(mTx, { delay: 1.7 }), S.fadeIn(mOk, { delay: 2 })]);
    S.step('Muốn "cho chắc" nên tăng thép? Với $10\\Phi 20$: $\\mu = ' + S.fmt(mu(20), 2) + '\\%$ vẫn đạt. Nhưng $10\\Phi 25$ cho $\\mu = ' + S.fmt(mu(25), 2) + '\\% > 4\\%$: thép quá dày, bê tông khó đổ và co ngót lớn. <b>Càng nhiều thép càng tốt là sai.</b>',
      [S.tween(function (t) { dv.s.v = 16 + 4 * t; }, { dur: 1.5, ease: 'inOut' }), S.tween(function (t) { dv.s.v = 20 + 5 * t; }, { dur: 1.5, delay: 2.5, ease: 'inOut' })], { wait: 1.5 });
    S.step('Chuyển sang mặt đứng cột của một tầng cao $2{,}8$ m. Lực cắt trong cột nhỏ: $Q = ' + S.fmt(Q2, 1) + '$ kN, nhỏ hơn $Q_{b,\\min} = 0{,}5R_{bt}bh_0 = ' + S.fmt(Qbmin, 1) + '$ kN nên bê tông gần như tự chịu đủ.',
      [S.fadeOut([sec, bars, ttl, tAs, tAb, zl, zg, zh, gl1, gl2, gl3, mStem, mPt, mTx, mOk], { dur: 0.5 }),
        S.create([col, beamT, beamB], { delay: 0.6, dur: 1 }), S.fadeIn(lblB, { delay: 1.2 }), S.create(longBars, { delay: 1.2 }), S.write(lblL, { delay: 1.8 }),
        S.fadeIn([qA, qB], { delay: 2.2 }), S.tween(function (t) { qu.s.v = t; }, { dur: 1.5, delay: 2.3, ease: 'inOut' }), S.write([qlA, qlB], { delay: 3.2 }), S.fadeIn(qOk, { delay: 3.8 })], { wait: 1 });
    S.step('Đai cột dùng $\\Phi 6$ với bước thưa dần từ đầu cột vào giữa: <b>a100</b> gần dầm, <b>a150</b>, rồi <b>a200</b> ở giữa. Thêm <b>đai phụ</b> giữ các thanh giữa cạnh dài; chỉ nhánh đứng mới tính, nhánh xiên chỉ cấu tạo.',
      [S.fadeOut([qA, qB, qlA, qlB, qOk], { dur: 0.4 }), S.lag(S.create(ties, { dur: 0.35 }), 0.12, 0.5), S.write(br, { delay: 2.5 }),
        S.create([s2, tie2], { delay: 2.8 }), S.fadeIn(bars2, { delay: 3.2 }), S.create(cross, { delay: 3.6 }), S.write([l2a, l2b, l2c], { delay: 4.0 })], { wait: 1 });
    S.step('Thép dọc phải nối ở đâu đó. Đoạn nối khoảng $35\\Phi$ (với $\\Phi 16$ là ' + S.fmt(lap, 0) + ' mm) và chỉ nối <b>so le</b>: mỗi mặt cắt nối không quá $50\\%$, tức 5 trong 10 thanh.',
      [S.fadeOut([s2, tie2, cross, bars2, l2a, l2b, l2c, longBars], { dur: 0.5 }),
        S.create(lapSegs, { delay: 0.5, dur: 1 }), S.fadeIn([lapA, lapB], { delay: 1.2 }), S.write(pS1, { delay: 1.4 }), S.write(pS2, { delay: 2.0 }), S.write(pS3, { delay: 2.6 }), S.fadeIn(pS4, { delay: 3.2 }), S.fadeIn(pS5, { delay: 3.8 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> thép dọc $1\\% \\le \\mu \\le 4\\%$; đai $\\Phi 6$ a100 – a150 – a200 cùng đai phụ; nối $35$–$40\\Phi$, so le, không quá $50\\%$ thép trong một mặt cắt. Kiểm cả chuyển vị trước khi chốt tiết diện.',
      [S.fadeOut([pS1, pS2, pS3, pS4, pS5, lapA, lapB], { dur: 0.5 }), S.write(f1, { delay: 0.6 }), S.write(f2, { delay: 1.3 }), S.write(f3, { delay: 2.0 }), S.indicate([f1, f2, f3], { delay: 3, dur: 1.2 })], { wait: 1.5 });
  }
});
