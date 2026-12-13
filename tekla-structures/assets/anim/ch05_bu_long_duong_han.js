/* Hoạt hình ch05 b2: nhóm bu lông (lỗ = d + tolerance, tim–mép ≥ 1,5d, giữa hai tim ≥ 2,5d) và đường hàn góc */
GeoAnim.register('ch05_bu_long_duong_han', {
  bbox: [-8, 5.2, 8, -5.2],
  build: function (S, K) {
    var d = 20, tol = 2, edge = 40, sp = 60;
    var sc = 1 / 25;                                          /* 1 đơn vị = 25 mm */
    var minE = 1.5 * d, minS = 2.5 * d, hole = d + tol;
    var ok = edge >= minE && sp >= minS;
    var weldA = 6, kgm = 0.5 * weldA * weldA * 1000 * 7850e-9;
    function f(x, dd) { return S.fmt(x, dd); }
    var xc = -4.6, yc = [edge * sc + sp * sc, 0, -(edge * sc + sp * sc)].map(function (v, i) { return [0, sp * sc, 0][0]; });
    var ys = [sp * sc, 0, -sp * sc];
    var top = (edge + sp) * sc + edge * sc - (edge + sp) * sc;  /* giữ rõ ràng */
    var H = (2 * edge + 2 * sp) * sc / 2;                      /* nửa chiều cao bản = 4 */
    var col = S.polygon([[-8, -4.8], [-6.6, -4.8], [-6.6, 4.8], [-8, 4.8]], { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 });
    var colT = S.text([-7.3, 4.4], 'cột', { color: K.muted, size: 0.8 });
    var pl = S.polygon([[-6.6, -H], [-2.6, -H], [-2.6, H], [-6.6, H]], { color: K.blue, fill: K.blue, fillOpacity: 0.22, width: 3 });
    var plT = S.text([-4.6, -4.55], 'bản mã', { color: K.blue, size: 0.85 });
    var holes = ys.map(function (y) { return S.circle([xc, y], hole * sc / 2, { color: K.white, width: 2, dash: 5 }); });
    var bolts = ys.map(function (y) { return S.circle([xc, y], d * sc / 2, { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.55 }); });
    var hTex = S.tex([2.2, 3.7], '\\varnothing_{\\text{lỗ}} = d + \\text{tol} = ' + d + ' + ' + tol + ' = ' + hole + '\\ \\text{mm}', { color: K.white, size: 0.85, anchor: 'left' });
    var eSeg = S.segment([-2.2, H], [-2.2, ys[0]], { color: K.orange, width: 3 });
    var eTx = S.tex([-1.2, (H + ys[0]) / 2], edge.toString(), { color: K.orange, size: 0.85 });
    var eChk = S.tex([2.2, 2.4], edge + ' \\ge 1{,}5d = ' + f(minE, 0) + ' \\ \\checkmark', { color: K.orange, size: 0.85, anchor: 'left' });
    var sSeg = S.segment([-2.2, ys[0]], [-2.2, ys[1]], { color: K.green, width: 3 });
    var sTx = S.tex([-1.2, ys[0] / 2], sp.toString(), { color: K.green, size: 0.85 });
    var sChk = S.tex([2.2, 1.1], sp + ' \\ge 2{,}5d = ' + f(minS, 0) + ' \\ \\checkmark', { color: K.green, size: 0.85, anchor: 'left' });
    var weld = S.segment([-6.6, H], [-6.6, -H], { color: K.orange, width: 7 });
    var wTx = S.text([-7.3, -4.4], 'hàn', { color: K.orange, size: 0.8 });
    var wa = 1.6;
    var tri = S.polygon([[3, -1.2], [3 + wa, -1.2], [3, -1.2 + wa]], { color: K.orange, fill: K.orange, fillOpacity: 0.55, width: 3 });
    var wTop = S.segment([3, -1.2], [3 + 2.6, -1.2], { color: K.grey, width: 3 });
    var wSide = S.segment([3, -1.2], [3, -1.2 + 2.6], { color: K.grey, width: 3 });
    var wa1 = S.tex([3 + wa / 2, -1.7], 'a = ' + weldA, { color: K.orange, size: 0.8 });
    var wEq = S.tex([2.2, -3.0], 'S = \\tfrac12 a^2 = ' + f(0.5 * weldA * weldA, 0) + '\\ \\text{mm}^2', { color: K.white, size: 0.85, anchor: 'left' });
    var wKg = S.tex([2.2, -4.2], '\\Rightarrow ' + f(kgm, 4) + '\\ \\text{kg/m hàn}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var wT = S.text([5.9, -0.7], 'mặt cắt mối hàn góc', { color: K.muted, size: 0.8 });

    S.step('Một <b>bản mã</b> đã vẽ xong mới chỉ là tấm thép. Nó cần được hàn vào cột và bắt bu lông thì mới thành liên kết.',
      [S.create(col), S.write(colT), S.create(pl, { delay: 0.5 }), S.write(plT, { delay: 1 })]);
    S.step('Lệnh <b>Bolt</b> đặt ba bu lông M' + d + ' và tự khoan lỗ trong bản mã. Bolt distances: <b>' + sp + ' ' + sp + '</b>.',
      [S.lag(bolts.map(function (b) { return S.create(b); }), 0.5)]);
    S.step('Lỗ lớn hơn bu lông một chút: đường kính lỗ $= d + \\text{tolerance}$ = ' + hole + ' mm. Nếu Tolerance = 0 bu lông khít, rất khó lắp.',
      [S.lag(holes.map(function (b) { return S.create(b); }), 0.3), S.write(hTex, { delay: 0.8 })]);
    S.step('Khoảng cách <b>tim bu lông đến mép</b> bản phải $\\ge 1{,}5d$. Ở đây ' + edge + ' mm so với ' + f(minE, 0) + ' mm.',
      [S.create(eSeg), S.write(eTx, { delay: 0.5 }), S.write(eChk, { delay: 1 })]);
    S.step('Khoảng cách <b>giữa hai tim</b> phải $\\ge 2{,}5d$: ' + sp + ' mm so với ' + f(minS, 0) + ' mm. Kiểm tra nhanh bằng phím <b>D</b> (Measure).',
      [S.create(sSeg), S.write(sTx, { delay: 0.5 }), S.write(sChk, { delay: 1 })]);
    S.step('Bản mã được <b>hàn</b> vào cột bằng lệnh Weld. Hai part hàn tại xưởng hợp thành một assembly.',
      [S.create(weld, { dur: 1.4 }), S.write(wTx, { delay: 0.8 })]);
    S.step('Mối hàn góc cạnh $a = ' + weldA + '$ có tiết diện là tam giác vuông cân, diện tích $\\tfrac12 a^2$.',
      [S.write(wT), S.create(wTop), S.create(wSide, { delay: 0.2 }), S.create(tri, { delay: 0.6 }), S.write(wa1, { delay: 1.2 }), S.write(wEq, { delay: 1.6 })]);
    S.step('Nhân với khối lượng riêng thép 7850 kg/m³: mỗi mét hàn nặng khoảng <b>' + (+kgm.toFixed(4)).toString().replace('.', ',') + ' kg</b>.',
      [S.write(wKg), S.indicate(tri)]);
    S.step('<b>Tóm lại:</b> lỗ $= d + \\text{tol}$; tim–mép $\\ge 1{,}5d$; giữa hai tim $\\ge 2{,}5d$; mối hàn góc $\\tfrac12 a^2$.',
      [S.indicate([eChk, sChk, hTex], { dur: 1.2 }), S.indicate(wEq, { delay: 0.6 })], { wait: 1.5 });
  }
});
