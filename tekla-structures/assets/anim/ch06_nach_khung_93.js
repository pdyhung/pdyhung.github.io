/* Hoạt hình ch06 b4: nách khung 93 (bản mã đầu PL12, bu lông, sườn) và đỉnh kèo 200 */
GeoAnim.register('ch06_nach_khung_93', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var d = 20, minE = 1.5 * d, minP = 2.5 * d, Wp = 200, Hp = 500, tp = 12;
    var exs = [50, 100, 50], eys = [90, 80, 80, 80, 80, 90];
    var kg = Wp * Hp * tp * 7850e-9, kgNet = kg - 10 * Math.PI / 4 * 22 * 22 * tp * 7850e-9;
    function R(x0, y0, x1, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    /* --- mặt đứng nách khung --- */
    var col = R(-6.4, -4.6, -5.0, 3.0, { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var raf = S.polygon([[-5, 0.5], [-5, 2.5], [1.5, 3.3], [1.5, 1.6]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var tCol = S.text([-5.7, -3.9], 'Cột', { color: K.text, size: 0.9 });
    var tRaf = S.text([-1.6, 3.95], 'Kèo', { color: K.text, size: 0.9 });
    var plate = R(-5.15, -0.9, -4.95, 2.7, { color: K.blue, fill: K.blue, fillOpacity: 0.8, width: 2 });
    var rowsY = [], yy = -0.9 + 0.45;
    for (var i = 0; i < 5; i++) { rowsY.push(yy + i * 0.72); }
    var evol = rowsY.map(function (y) { return S.point([-5.05, y], { color: K.orange, r: 5 }); });
    var tPl = S.tex([-3.3, -1.7], 'P12\\text{-}1: PL12', { color: K.blue, size: 0.85, anchor: 'left' });
    var ldPl = S.segment([-5.05, -0.9], [-3.4, -1.7], { color: K.blue, width: 1.5 });
    var stf = S.polygon([[-4.95, -0.9], [-4.95, 0.5], [-3.6, 0.7]], { color: K.teal, fill: K.teal, fillOpacity: 0.45, width: 2.5 });
    var tSt = S.tex([-3.0, -0.4], 'S8\\text{-}1:\\ 100\\times100\\times8', { color: K.teal, size: 0.8, anchor: 'left' });
    var ldSt = S.segment([-4.3, 0.1], [-3.1, -0.4], { color: K.teal, width: 1.5 });
    /* --- mặt bản mã: 1 đơn vị = 100 mm --- */
    var px = 3.8, py0 = -2.3, W = Wp / 100, H = Hp / 100;
    var face = R(px, py0, px + W, py0 + H, { color: K.blue, fill: K.blue, fillOpacity: 0.15, width: 3 });
    var holes = [], bxs = [px + exs[0] / 100, px + (exs[0] + exs[1]) / 100], bys = [], a = 0;
    for (i = 0; i < 5; i++) { a += eys[i]; bys.push(py0 + a / 100); }
    bys.forEach(function (y) { bxs.forEach(function (x) { holes.push(S.circle([x, y], 0.17, { color: K.orange, width: 3, fill: K.orange, fillOpacity: 0.35 })); }); });
    var tFace = S.tex([px + W / 2, py0 + H + 0.55], 'PL12 \\times 200 \\times 500', { color: K.blue, size: 0.9 });
    var dimX = [], dimXt = [], acc = 0;
    exs.forEach(function (v, j) {
      var x0 = px + acc / 100, x1 = px + (acc + v) / 100; acc += v;
      var c = j == 1 ? K.yellow : K.green;
      dimX.push(S.arrow([x0, py0 - 0.4], [x1, py0 - 0.4], { color: c, width: 2 }), S.arrow([x1, py0 - 0.4], [x0, py0 - 0.4], { color: c, width: 2 }));
      dimXt.push(S.tex([(x0 + x1) / 2, py0 - 0.9], String(v), { color: c, size: 0.85 }));
    });
    var dimY = [], dimYt = [], XR = px + W + 0.4; acc = 0;
    [eys[0], eys[1], eys[5]].forEach(function (v, j) {
      var y0 = j == 2 ? py0 + H - eys[5] / 100 : py0 + (j == 0 ? 0 : eys[0] / 100), y1 = y0 + v / 100;
      var c = j == 1 ? K.yellow : K.pink;
      dimY.push(S.arrow([XR, y0], [XR, y1], { color: c, width: 2 }), S.arrow([XR, y1], [XR, y0], { color: c, width: 2 }));
      dimYt.push(S.tex([XR + 0.55, (y0 + y1) / 2], String(v), { color: c, size: 0.85 }));
    });
    var chk1 = S.tex([-0.6, -3.6], '\\text{mép: } 50,\\,90 \\ge 1{,}5d = ' + minE + ' \\;\\checkmark', { color: K.green, size: 0.85 });
    var chk2 = S.tex([-0.6, -4.3], '\\text{giữa: } 100,\\,80 \\ge 2{,}5d = ' + minP + ' \\;\\checkmark', { color: K.green, size: 0.85 });
    var tMass = S.tex([-0.6, -2.9], 'm = 200\\cdot500\\cdot12\\cdot7850\\cdot10^{-9} \\approx ' + S.fmt(kg, 2) + '\\ \\text{kg}', { color: K.text, size: 0.85 });
    /* --- làm tròn bằng ô kéo dài --- */
    var u = 20, bx0 = -4.25, by = 0.6, L0 = 165.97, ext = 170 - L0;
    var bar = R(bx0, by, bx0 + L0 / u, by + 0.6, { color: K.blue, fill: K.blue, fillOpacity: 0.55, width: 2 });
    var barE = R(bx0 + L0 / u, by, bx0 + 170 / u, by + 0.6, { color: K.yellow, fill: K.yellow, fillOpacity: 0.7, width: 2 });
    var tL0 = S.tex([bx0 + L0 / u / 2, by - 0.6], S.fmt(L0, 2), { color: K.blue, size: 1 });
    var tE = S.tex([bx0 + 170 / u - 0.1, by + 1.3], S.fmt(ext, 2), { color: K.yellow, size: 1 });
    var ldE = S.segment([bx0 + L0 / u + 0.1, by + 0.65], [bx0 + 170 / u - 0.1, by + 1.0], { color: K.yellow, width: 1.5 });
    var tTot = S.tex([0, -2.4], S.fmt(L0, 2) + ' + ' + S.fmt(ext, 2) + ' = 170', { color: K.yellow, size: 1.2 });
    var tNote = S.text([0, 3.4], 'Đo bằng lệnh D, rồi điền phần lẻ vào ô kéo dài', { color: K.text, size: 0.9 });
    /* --- đỉnh kèo 200 --- */
    var th = Math.atan(940 / 5900), tn = Math.tan(th), deg = th * 180 / Math.PI, ax = 0, ay = 1.9, dep = 1.1;
    var rl = S.polygon([[ax, ay], [-6.5, ay - 6.5 * tn], [-6.5, ay - 6.5 * tn - dep], [ax, ay - dep]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var rr = S.polygon([[ax, ay], [6.5, ay - 6.5 * tn], [6.5, ay - 6.5 * tn - dep], [ax, ay - dep]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var ap1 = R(ax - 0.2, ay - dep - 0.15, ax, ay + 0.05, { color: K.blue, fill: K.blue, fillOpacity: 0.8, width: 2 });
    var ap2 = R(ax, ay - dep - 0.15, ax + 0.2, ay + 0.05, { color: K.blue, fill: K.blue, fillOpacity: 0.8, width: 2 });
    var apb = [];
    for (i = 0; i < 4; i++) apb.push(S.point([ax, ay - 0.1 - i * 0.3], { color: K.orange, r: 5 }));
    var tAp = S.tex([0, 3.75], '\\text{Tapered beam to tapered beam (200)}', { color: K.yellow, size: 0.95 });
    var tAp2 = S.tex([0, -2.5], '\\text{hai kèo giao nhau đúng đỉnh},\\quad \\text{dốc } \\approx ' + S.fmt(deg, 2) + '^\\circ', { color: K.text, size: 0.9 });
    var tAp3 = S.tex([0, -3.5], 'PL12 \\;\\text{ở mỗi đầu kèo, bu lông M20 Site}', { color: K.blue, size: 0.9 });
    var tSum = S.tex([0, -4.4], '93: \\text{ cột–kèo}\\qquad 200: \\text{ kèo–kèo}', { color: K.yellow, size: 1.1 });
    var kneeAll = [col, raf, tCol, tRaf, plate, evol, tPl, ldPl, stf, tSt, ldSt];
    var faceAll = [face, holes, tFace, dimX, dimXt, dimY, dimYt];

    S.step('Nách khung là nút <b>cột–kèo</b> chịu momen lớn nhất. Ta nhìn nó từ bên cạnh: cột đứng, kèo vát nghiêng lên.',
      [S.create([col, raf], { dur: 1.2 }), S.write([tCol, tRaf], { delay: 1 })]);
    S.step('Component <b>93</b> bịt đầu kèo bằng <b>bản mã đầu</b> $PL' + tp + '$ rồi bắt bu lông (chấm cam) vào cánh cột.',
      [S.create(plate, { dur: 0.8 }), S.lag(S.create(evol), 0.15, 0.7), S.write(tPl, { delay: 1 }), S.create(ldPl, { delay: 1 })]);
    S.step('Thêm <b>sườn tam giác</b> $100\\times100\\times8$ để cánh kèo không bị oằn; sườn cách mép trong góc $100+10=110$.',
      [S.create(stf, { dur: 0.8 }), S.write(tSt, { delay: 0.6 }), S.create(ldSt, { delay: 0.6 })]);
    S.step('Nhìn thẳng vào mặt bản mã: $' + Wp + '\\times' + Hp + '$ với <b>2 cột × 5 hàng = 10 bu lông</b> M20. Bu lông ngoài cánh cách nhau $50-100-50$, cộng lại đúng $' + Wp + '$.',
      [S.fadeOut(kneeAll, { dur: 0.6 }), S.create(face, { delay: 0.7 }), S.lag(S.create(holes), 0.08, 1.2), S.write(tFace, { delay: 1.2 }),
       S.lag(S.create(dimX), 0.1, 2.2), S.write(dimXt, { delay: 2.6 }), S.lag(S.create(dimY), 0.1, 2.6), S.write(dimYt, { delay: 3 })], { wait: 0.5 });
    S.step('Kiểm tra với $d=' + d + '$: mép $\\ge 1{,}5d=' + minE + '$, giữa hai bu lông $\\ge 2{,}5d=' + minP + '$. Cả bốn khoảng đều đạt. Bản mã nặng khoảng $' + S.fmt(kgNet, 2) + '$ kg sau khi trừ lỗ.',
      [S.write(chk1, { delay: 0.2 }), S.write(chk2, { delay: 1 }), S.write(tMass, { delay: 1.8 }), S.indicate([dimXt[1], dimYt[1]], { delay: 2.4 })], { wait: 0.8 });
    S.step('Lệnh <b>D</b> đo đoạn tấm được $' + S.fmt(L0, 2) + '$ mm. Muốn tròn $170$ thì điền phần thiếu $' + S.fmt(ext, 2) + '$ vào ô kéo dài (extension).',
      [S.fadeOut([faceAll, chk1, chk2, tMass], { dur: 0.6 }), S.write(tNote, { delay: 0.6 }), S.create(bar, { delay: 0.8 }), S.write(tL0, { delay: 1.3 }),
       S.create(barE, { delay: 1.8 }), S.create(ldE, { delay: 2 }), S.write(tE, { delay: 2.2 }), S.write(tTot, { delay: 2.8 })], { wait: 0.6 });
    S.step('Đỉnh kèo dùng <b>200</b>: hai nửa kèo gặp nhau đúng tại đỉnh và nối bằng hai bản mã đầu bắt bu lông.',
      [S.fadeOut([bar, barE, tL0, tE, ldE, tTot, tNote], { dur: 0.6 }), S.create([rl, rr], { delay: 0.7, dur: 1.2 }), S.create([ap1, ap2], { delay: 1.6 }),
       S.lag(S.create(apb), 0.15, 2), S.write(tAp, { delay: 1.4 }), S.write([tAp2, tAp3], { delay: 2.4 })], { wait: 0.6 });
    S.step('<b>Ghi nhớ:</b> 93 nối cột với kèo, 200 nối kèo với kèo; luôn đo bằng D và kiểm tra mép $\\ge 1{,}5d$, giữa $\\ge 2{,}5d$.',
      [S.write(tSum), S.indicate([ap1, ap2], { delay: 0.6, dur: 1.2 })], { wait: 1.5 });
  }
});
