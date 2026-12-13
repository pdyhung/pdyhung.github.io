/* Hoạt hình ch07 bài 5: hiệu ứng quang điện — ngưỡng tần số, hf = A + K_max, đồ thị K_max theo f */
GeoAnim.register('ch07_quang_dien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var HC = 1240, HEV = 4.136e-15;           // eV·nm ; eV·s
    var AZn = 4.3, ANa = 2.3;
    var Eg = HC / 500, Eu = HC / 200, Ku = Eu - AZn;
    var i;
    var plate = S.polygon([[-2.0, -3.6], [-1.4, -3.6], [-1.4, 3.6], [-2.0, 3.6]], { color: K.grey, fill: K.grey, fillOpacity: 0.55, width: 2 });
    var plateT = S.tex([-1.2, 4.3], '\\text{Zn}:\\ A = ' + S.fmt(AZn, 1) + '\\ \\text{eV}', { color: K.orange, size: 0.85, anchor: 'left' });
    var rowsG = [-2.7, -0.9, 0.9, 2.7], pg = [];
    rowsG.forEach(function (y) { [-7.2, -5.8].forEach(function (x) { pg.push(S.arrow([x, y], [x + 0.9, y], { color: K.teal, width: 3 })); }); });
    var gT = S.tex([-5.0, 4.3], '500\\ \\text{nm}:\\ E = ' + S.fmt(Eg, 2) + '\\ \\text{eV} < A', { color: K.teal, size: 0.8 });
    var gN = S.text([-7.6, -4.3], 'không có electron, dù ánh sáng rất mạnh', { color: K.muted, size: 0.8, anchor: 'left' });
    var rowsU = [-1.8, 0, 1.8], pu1 = [], pu2 = [], el1 = [], el2 = [];
    rowsU.forEach(function (y) {
      pu1.push(S.arrow([-7.2, y], [-6.3, y], { color: K.purple, width: 3 }));
      pu2.push(S.arrow([-7.2, y], [-6.3, y], { color: K.purple, width: 3 }));
      el1.push(S.point([-1.2, y], { color: K.green, r: 6 }));
      el2.push(S.point([-1.2, y], { color: K.green, r: 6 }));
    });
    var uT = S.tex([-5.0, 4.3], '200\\ \\text{nm}:\\ E = ' + S.fmt(Eu, 2) + '\\ \\text{eV} > A', { color: K.purple, size: 0.8 });
    var uK = S.tex([3.4, 3.6], 'K_{max} = ' + S.fmt(Ku, 1) + '\\ \\text{eV}', { color: K.green, size: 0.9 });
    var uN = S.text([-7.6, -4.3], 'thêm photon: thêm electron, cùng động năng', { color: K.muted, size: 0.8, anchor: 'left' });
    // thanh năng lượng
    var U = 0.85, bx = 0.8;
    var bE = S.polygon([[bx, 3.0], [bx + Eu * U, 3.0], [bx + Eu * U, 2.2], [bx, 2.2]], { color: K.purple, fill: K.purple, fillOpacity: 0.5, width: 2 });
    var bA = S.polygon([[bx, 1.6], [bx + AZn * U, 1.6], [bx + AZn * U, 0.8], [bx, 0.8]], { color: K.orange, fill: K.orange, fillOpacity: 0.5, width: 2 });
    var bK = S.polygon([[bx + AZn * U, 1.6], [bx + Eu * U, 1.6], [bx + Eu * U, 0.8], [bx + AZn * U, 0.8]], { color: K.green, fill: K.green, fillOpacity: 0.5, width: 2 });
    var tbE = S.tex([bx + Eu * U / 2, 2.6], 'hf = ' + S.fmt(Eu, 1) + '\\ \\text{eV}', { color: K.white, size: 0.8 });
    var tbA = S.tex([bx + AZn * U / 2, 1.2], 'A = ' + S.fmt(AZn, 1), { color: K.white, size: 0.8 });
    var tbK = S.tex([bx + (AZn + Ku / 2) * U, 1.2], S.fmt(Ku, 1), { color: K.white, size: 0.8 });
    var tbq = S.tex([bx + 0.2, -0.3], 'hf = A + K_{max}', { color: K.yellow, size: 1.2, anchor: 'left' });
    var tbq2 = S.tex([bx + 0.2, -1.5], 'K_{max} = hf - A', { color: K.yellow, size: 1.0, anchor: 'left' });
    // đồ thị
    var gx0 = -5.5, gy0 = 0.8;
    function gX(f) { return gx0 + 0.75 * f; }
    function gY(k) { return gy0 + 0.85 * k; }
    var axX = S.arrow([gx0, gy0], [6.4, gy0], { color: K.muted, width: 2 });
    var axY = S.arrow([gx0, gy0 - 3.8], [gx0, 4.6], { color: K.muted, width: 2 });
    var axl = S.tex([7.0, gy0 + 0.4], 'f\\ (10^{14}\\ \\text{Hz})', { color: K.muted, size: 0.65 });
    var ayl = S.tex([gx0 + 1.0, 4.6], 'K_{max}\\ (\\text{eV})', { color: K.muted, size: 0.7 });
    var tk = [5, 10, 15].map(function (f) { return S.tex([gX(f), gy0 + 0.35], '' + f, { color: K.muted, size: 0.6 }); });
    function lineK(A) { return function (f) { return HEV * f * 1e14 - A; }; }
    function fpath(A, f0, f1) { var p = [], f; for (f = f0; f <= f1 + 1e-9; f += 0.25) p.push([gX(f), gY(lineK(A)(f))]); return p; }
    var fZn0 = AZn / HEV / 1e14, fNa0 = ANa / HEV / 1e14;
    var lZnD = S.path(fpath(AZn, 0, fZn0), { color: K.red, width: 3, dash: 7 });
    var lZn = S.path(fpath(AZn, fZn0, 15), { color: K.red, width: 3.5 });
    var lNaD = S.path(fpath(ANa, 0, fNa0), { color: K.blue, width: 3, dash: 7 });
    var lNa = S.path(fpath(ANa, fNa0, 15), { color: K.blue, width: 3.5 });
    var pZn = S.point([gX(fZn0), gy0], { color: K.red, r: 6 });
    var pNa = S.point([gX(fNa0), gy0], { color: K.blue, r: 6 });
    var tZn = S.tex([gX(fZn0) + 0.4, gy0 - 0.55], 'f_0 = ' + S.fmt(fZn0, 1) + '\\ (\\text{Zn})', { color: K.red, size: 0.75, anchor: 'left' });
    var tNa = S.tex([gX(fNa0) + 0.3, gy0 - 0.55], 'f_0 = ' + S.fmt(fNa0, 1) + '\\ (\\text{Na})', { color: K.blue, size: 0.75, anchor: 'left' });
    var tIn = S.tex([gx0 - 0.1, gY(-AZn)], '-A', { color: K.orange, size: 0.8, anchor: 'right' });
    var tSl = S.tex([4.6, -0.9], '\\text{độ dốc} = h', { color: K.yellow, size: 0.8 });
    var f1 = S.tex([-5.2, 3.9], 'K_{max} = hf - A', { color: K.yellow, size: 0.9, anchor: 'left' });
    var f2 = S.tex([-5.2, 3.0], 'f_0 = \\dfrac{A}{h},\\quad \\lambda_0 = \\dfrac{hc}{A}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var f3 = S.tex([-5.2, 1.95], 'eU_h = K_{max}', { color: K.yellow, size: 0.9, anchor: 'left' });

    S.step('Chiếu ánh sáng vào một tấm kim loại, ví dụ kẽm (công thoát $A = ' + S.fmt(AZn, 1) + '$ eV): liệu có electron nào bị bật ra không?',
      [S.create(plate), S.write(plateT, { delay: 0.5 })]);
    S.step('Ánh sáng lục ($500$ nm): mỗi photon chỉ có $' + S.fmt(Eg, 2) + '$ eV, nhỏ hơn $A$. Dù chiếu <b>rất mạnh</b> (nhiều photon), không electron nào thoát ra.',
      [S.write(gT), S.lag(S.fadeIn(pg, { dur: 0.3 }), 0.08), S.lag(pg.map(function (a, k) { return S.shift(a, [k % 2 ? 2.85 : 4.25, 0], { dur: 1.5 }); }), 0.08, 0.4),
       S.fadeOut(pg, { delay: 3.0, dur: 0.4 }), S.write(gN, { delay: 3.2 })]);
    S.step('Tử ngoại ($200$ nm): mỗi photon mang $' + S.fmt(Eu, 1) + '$ eV $> A$. Photon đến là electron bật ra <b>ngay lập tức</b>, với động năng $K_{max} = ' + S.fmt(Eu, 1) + ' - ' + S.fmt(AZn, 1) + ' = ' + S.fmt(Ku, 1) + '$ eV.',
      [S.fadeOut([gT, gN], { dur: 0.3 }), S.write(uT, { delay: 0.3 }), S.lag(S.fadeIn(pu1, { dur: 0.3 }), 0.2, 0.4),
       S.lag(pu1.map(function (a) { return S.shift(a, [4.25, 0], { dur: 1.2 }); }), 0.2, 0.6), S.fadeOut(pu1, { delay: 2.0, dur: 0.3 }),
       S.lag(S.fadeIn(el1, { delay: 2.0, dur: 0.2 }), 0.2), S.lag(el1.map(function (e) { return S.move(e, [2.6, e.s.pos[1]], { dur: 1.5 }); }), 0.2, 2.2), S.write(uK, { delay: 3.2 })]);
    S.step('Chiếu mạnh hơn (nhiều photon hơn) thì có <b>nhiều electron hơn</b>, nhưng mỗi electron vẫn có cùng $K_{max}$: động năng chỉ phụ thuộc tần số.',
      [S.write(uN), S.lag(S.fadeIn(pu2, { dur: 0.3 }), 0.2), S.lag(pu2.map(function (a) { return S.shift(a, [4.25, 0], { dur: 1.2 }); }), 0.2, 0.2), S.fadeOut(pu2, { delay: 1.8, dur: 0.3 }),
       S.lag(S.fadeIn(el2, { delay: 1.8, dur: 0.2 }), 0.2), S.lag(el2.map(function (e, k) { return S.move(e, [1.6, e.s.pos[1] + (k === 1 ? 0 : 0.0) + 0.0], { dur: 1.2 }); }), 0.2, 2.0)]);
    S.step('Năng lượng một photon được dùng hết: một phần thắng công thoát $A$, phần còn lại là động năng: $hf = A + K_{max}$ (Einstein).',
      [S.fadeOut([uT, uN, uK].concat(el1, el2), { dur: 0.4 }), S.create(bE, { delay: 0.4 }), S.write(tbE, { delay: 0.8 }), S.create(bA, { delay: 1.4 }), S.write(tbA, { delay: 1.8 }),
       S.create(bK, { delay: 2.4 }), S.write(tbK, { delay: 2.8 }), S.write(tbq, { delay: 3.2 }), S.write(tbq2, { delay: 3.8 })]);
    S.step('Vẽ $K_{max}$ theo $f$: đường thẳng $K_{max} = hf - A$. Chỉ khi $f \\ge f_0 = A/h \\approx ' + S.fmt(fZn0, 1) + '\\cdot 10^{14}$ Hz (tức $\\lambda_0 = ' + S.fmt(HC / AZn, 0) + '$ nm) mới có electron.',
      [S.fadeOut([plate, plateT, bE, bA, bK, tbE, tbA, tbK, tbq, tbq2], { dur: 0.5 }), S.create([axX, axY], { delay: 0.5 }), S.write([axl, ayl], { delay: 0.8 }), S.write(tk, { delay: 1 }),
       S.create(lZnD, { delay: 1.2, dur: 1.2 }), S.create(lZn, { delay: 2.3, dur: 1.5 }), S.fadeIn(pZn, { delay: 3.5, scale: 0.3 }), S.write(tZn, { delay: 3.7 }), S.write(tIn, { delay: 1.8 })]);
    S.step('Với natri ($A = ' + S.fmt(ANa, 1) + '$ eV): ngưỡng thấp hơn, $f_0 \\approx ' + S.fmt(fNa0, 1) + '\\cdot 10^{14}$ Hz, nhưng đường thẳng <b>song song</b> — độ dốc luôn bằng $h$, không phụ thuộc kim loại.',
      [S.create(lNaD, { dur: 1.2 }), S.create(lNa, { delay: 1.1, dur: 1.5 }), S.fadeIn(pNa, { delay: 2.4, scale: 0.3 }), S.write(tNa, { delay: 2.6 }), S.write(tSl, { delay: 3.2 })]);
    S.step('<b>Tổng kết:</b> $K_{max} = hf - A$; ngưỡng $f_0 = A/h$, $\\lambda_0 = hc/A$; hiệu điện thế hãm $eU_h = K_{max}$. Ánh sáng là các photon, mỗi photon trao hết năng lượng cho một electron.',
      [S.write(f1), S.write(f2, { delay: 0.7 }), S.write(f3, { delay: 1.4 }), S.indicate(f1, { delay: 2.2 })], { wait: 1.5 });
  }
});
