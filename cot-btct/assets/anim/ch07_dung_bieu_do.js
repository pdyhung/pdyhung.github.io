/* Hoạt hình ch07 bài 1: dựng biểu đồ tương tác N–M từng điểm cho tiết diện 400×600, 3Φ25 mỗi phía, B30, CB400-V
   (giả thiết TCVN: khối Rb trên 0,8c, εb2 = 0,0035). Số liệu tính sẵn bằng cot-lib.js. */
GeoAnim.register('ch07_dung_bieu_do', {
  bbox: [-8.5, 5, 8.5, -5],
  build: function (S, K) {
    // --- tiết diện và biểu đồ biến dạng (bên trái) ---
    var yT = 2.2, yB = -2.2, sx0 = -8.2, sx1 = -5.6, ax = -3.3, ke = 320; // 1 đơn vị = 1/320 biến dạng
    var Y = function (t) { return yT - (yT - yB) * t / 600; }; // t: chiều sâu từ mép trên (mm)
    var sect = S.polygon([[sx0, yB], [sx1, yB], [sx1, yT], [sx0, yT]], { color: K.white, width: 2 });
    var bars = [];
    [50, 550].forEach(function (t) { [0.2, 0.5, 0.8].forEach(function (u) { bars.push(S.point([sx0 + (sx1 - sx0) * u, Y(t)], { color: K.yellow, r: 4 })); }); });
    var tSec = S.text([(sx0 + sx1) / 2, yB - 0.45], '400 × 600', { color: K.grey, size: 0.7 });
    var eAx = S.segment([ax, yT + 0.3], [ax, yB - 0.3], { color: K.grey, width: 1.5 });
    var tEps = S.tex([ax, yT + 0.65], '\\varepsilon', { color: K.white, size: 0.9 });
    var eyL = S.segment([ax - 0.00175 * ke, yT], [ax - 0.00175 * ke, yB], { color: K.orange, width: 1, dash: 6 });
    var eyR = S.segment([ax + 0.00175 * ke, yT], [ax + 0.00175 * ke, yB], { color: K.orange, width: 1, dash: 6 });
    var tEy = S.tex([ax - 0.00175 * ke, yB - 0.4], '-\\varepsilon_{s,el}', { color: K.orange, size: 0.6 });
    var tKeo = S.text([ax - 1.6, yT + 0.65], 'kéo', { color: K.grey, size: 0.65 });
    var tNen = S.text([ax + 1.3, yT + 0.65], 'nén', { color: K.grey, size: 0.65 });
    var emin = -0.0055;
    function prof(eTop, c) { // đa giác biến dạng: thớ trên eTop; c = chiều cao vùng nén (Infinity: đều)
      var eBot = c === Infinity ? eTop : eTop * (c - 600) / c, tEnd = 600;
      if (eBot < emin) { tEnd = c * (1 - emin / eTop); eBot = emin; }
      return [[ax, Y(0)], [ax + eTop * ke, Y(0)], [ax + eBot * ke, Y(tEnd)], [ax, Y(tEnd)]];
    }
    var pr = S.polygon(prof(0.002, Infinity), { color: K.purple, fill: K.purple, fillOpacity: 0.25, width: 2 });
    var tTop = S.tex([ax + 0.0035 * ke + 0.15, yT + 0.25], '0{,}0035', { color: K.purple, size: 0.6, anchor: 'left' });
    var block = S.polygon([[sx0, yT], [sx1, yT], [sx1, yB], [sx0, yB]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 1 });
    function blk(a) { return [[sx0, yT], [sx1, yT], [sx1, Y(a)], [sx0, Y(a)]]; }
    // --- trục N–M (bên phải) ---
    var X0 = -0.6, Y0 = -2.9, kM = 0.0118, kN = 0.00122;
    var P = function (M, N) { return [X0 + M * kM, Y0 + N * kN]; };
    var axM = S.arrow([X0 - 0.3, Y0], [X0 + 7.9, Y0], { color: K.grey, width: 1.5 });
    var axN = S.arrow([X0, Y0 - 1.6], [X0, Y0 + 7.6], { color: K.grey, width: 1.5 });
    var tM = S.tex([X0 + 7.7, Y0 - 0.4], 'M', { color: K.white, size: 0.85 });
    var tN = S.tex([X0 - 0.4, Y0 + 7.4], 'N', { color: K.white, size: 0.85 });
    var pts = [
      { M: 0, N: 5111, lab: '1', txt: '(0;\\ 5111)', dx: 0.3, dy: 0.25 },
      { M: 368, N: 3507, lab: '2', txt: '(368;\\ 3507)', dx: 0.25, dy: 0.3 },
      { M: 564, N: 1995, lab: '3', txt: '(564;\\ 1995)', dx: 0.3, dy: 0.25 },
      { M: 266, N: 0, lab: '4', txt: '(266;\\ 0)', dx: 0.2, dy: 0.35 },
      { M: 0, N: -1031, lab: '5', txt: '(0;\\ -1031)', dx: 0.3, dy: -0.25 }
    ];
    var dots = pts.map(function (p) { return S.point(P(p.M, p.N), { color: K.yellow, r: 6 }); });
    var labs = pts.map(function (p) { var q = P(p.M, p.N); return S.tex([q[0] + p.dx, q[1] + p.dy], p.lab + '\\ ' + p.txt, { color: K.yellow, size: 0.62, anchor: 'left' }); });
    var CUR = [[0, -1031], [19, -965], [39, -897], [63, -805], [86, -715], [107, -631], [127, -552], [146, -478], [169, -385], [191, -299], [211, -218], [230, -143], [252, -55], [273, 27], [292, 104], [314, 190], [334, 271], [352, 348], [373, 433], [392, 513], [411, 598], [430, 689], [448, 786], [466, 888], [483, 995], [501, 1114], [517, 1247], [533, 1394], [546, 1555], [557, 1742], [563, 1956], [549, 2129], [533, 2279], [517, 2425], [500, 2570], [483, 2712], [465, 2853], [448, 2977], [431, 3100], [413, 3223], [395, 3344], [375, 3465], [357, 3571], [339, 3676], [320, 3781], [299, 3885], [281, 3975], [263, 4064], [243, 4154], [223, 4243], [202, 4332], [181, 4422], [162, 4496], [143, 4571], [123, 4645], [103, 4720], [82, 4795], [60, 4869], [41, 4945], [23, 5021], [0, 5111]];
    var curve = S.polyline(CUR.map(function (q) { return P(q[0], q[1]); }), { color: K.blue, width: 3 });
    var balLine = S.segment([X0, P(0, 1995)[1]], [P(564, 1995)[0], P(0, 1995)[1]], { color: K.grey, width: 1, dash: 6 });
    var tUp = S.text([X0 + 4.2, Y0 + 5.2], 'lệch tâm bé: thép As chưa chảy', { color: K.white, size: 0.62, anchor: 'left' });
    var tDn = S.text([X0 + 4.2, Y0 + 1.0], 'lệch tâm lớn: thép As chảy', { color: K.white, size: 0.62, anchor: 'left' });

    S.step('Tiết diện cột 400 × 600 mm, mỗi phía 3 thanh Φ25, bê tông B30, thép CB400-V. Mỗi điểm của biểu đồ tương tác ứng với một vị trí của trục trung hoà: ta chọn biểu đồ biến dạng, tính hợp lực của bê tông và thép, được một cặp lực dọc và mômen.',
      [S.create(sect), S.lag(bars.map(function (b) { return S.create(b, { dur: 0.3 }); }), 0.08, 0.4), S.write(tSec, { delay: 0.6 }), S.create([eAx, axM, axN], { delay: 0.8 }), S.write([tEps, tM, tN, tKeo, tNen], { delay: 1.2 })]);
    S.step('Điểm 1, nén đúng tâm: toàn tiết diện co đều. Bê tông làm việc với cường độ Rb trên cả tiết diện, cốt thép đạt Rsc. Lực dọc lớn nhất bằng Rb nhân A cộng Rsc nhân As, khoảng 5111 kN, mômen bằng không.',
      [S.create(pr), S.create([eyL, eyR], { delay: 0.3 }), S.write(tEy, { delay: 0.5 }), S.fadeIn(block, { delay: 0.6 }), S.create(dots[0], { delay: 1.2 }), S.write(labs[0], { delay: 1.4 })]);
    S.step('Điểm 2: thớ trên đạt biến dạng cực hạn 0,0035, biến dạng giảm tuyến tính và bằng không đúng tại hàng thép dưới, tức c bằng h0 bằng 550 mm. Khối nén cao 0,8c bằng 440 mm. Ta được N khoảng 3507 kN và M khoảng 368 kN·m.',
      [S.set(pr, { pts: prof(0.0035, 550) }), S.set(block, { pts: blk(440) }), S.write(tTop, { delay: 0.4 }), S.create(dots[1], { delay: 1 }), S.write(labs[1], { delay: 1.2 })]);
    S.step('Điểm 3, điểm cân bằng: thép dưới vừa chảy, biến dạng bằng 0,00175, đúng lúc bê tông đạt 0,0035. Khi đó c bằng 0,667 h0, khoảng 367 mm, và 0,8c chia h0 đúng bằng ξR bằng 0,533. Mômen đạt lớn nhất, khoảng 564 kN·m.',
      [S.set(pr, { pts: prof(0.0035, 366.7) }), S.set(block, { pts: blk(293.3) }), S.create(dots[2], { delay: 1 }), S.write(labs[2], { delay: 1.2 }), S.create(balLine, { delay: 1.5 })]);
    S.step('Điểm 4, uốn thuần tuý: giảm c đến khi tổng lực bằng không. Ở đây c chỉ khoảng 61 mm, thép trên chưa chảy, thép dưới kéo chảy. Khả năng chịu mômen còn khoảng 266 kN·m.',
      [S.set(pr, { pts: prof(0.0035, 60.9) }), S.set(block, { pts: blk(48.7) }), S.create(dots[3], { delay: 1 }), S.write(labs[3], { delay: 1.2 })]);
    S.step('Điểm 5, kéo đúng tâm: bê tông nứt hết, chỉ còn toàn bộ cốt thép kéo chảy. N bằng trừ Rs nhân As, khoảng trừ 1031 kN.',
      [S.fadeOut([block, tTop]), S.set(pr, { pts: [[ax, Y(0)], [ax + emin * ke, Y(0)], [ax + emin * ke, Y(600)], [ax, Y(600)]] }), S.create(dots[4], { delay: 1 }), S.write(labs[4], { delay: 1.2 })]);
    S.step('Cho c chạy liên tục từ 0 đến vô cùng, các điểm nối thành đường cong khép kín với trục N: đó là biểu đồ tương tác. Phía trên điểm cân bằng là nhánh lệch tâm bé, phía dưới là nhánh lệch tâm lớn. Mọi cặp nội lực nằm bên trong đường cong thì tiết diện đủ khả năng chịu lực.',
      [S.create(curve, { dur: 2.5 }), S.write(tUp, { delay: 1.8 }), S.write(tDn, { delay: 2.1 })], { wait: 1 });
  }
});
