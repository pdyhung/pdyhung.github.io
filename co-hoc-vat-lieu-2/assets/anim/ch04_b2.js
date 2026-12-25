/* Hoạt hình ch04 bài 2: góc xoắn từng đoạn cộng dồn thành biểu đồ φ. */
GeoAnim.register('ch04_b2', {
  bbox: [-7.2, 4.8, 7.2, -5.2],
  build: function (S, K) {
    var L = [0.4, 0.5, 0.3], M = [0, 0.9, -2.0, 0.6], q = CH4.tinh({ L: L, D: [45, 45, 45], M: M });
    var X = [-5.4, -1.6, 3.0, 5.6], r = 0.5, y = 2.4, yT = 0.05, yP = -1.9, g = CH4.deg;
    var phi = q.phi.map(function (p) { return p * g; }), kP = 1.55 / Math.max.apply(null, phi.map(Math.abs));
    var truc = CH4.anTruc(S, K, X, [r, r, r], y), ng = CH4.anNgam(S, K, X[0], y, 0.85), mm = [], nhan = [];
    [1, 2, 3].forEach(function (i) { mm = mm.concat(CH4.anMM(S, K, X[i] + (i === 3 ? 0.12 : 0), r + 0.3, M[i], y)); nhan.push(S.tex([X[i], y + r + 0.8], (M[i] > 0 ? '+' : '') + S.fmt(M[i], 1), { color: K.purple })); });
    var ten = ['A', 'B', 'C', 'D'].map(function (t, i) { return S.tex([X[i] - 0.35, y - 0.9], t, { color: K.white, size: 0.95 }); });
    var gT = S.segment([X[0], yT], [X[3] + 0.3, yT], { color: K.white, width: 2 }), tT = S.tex([X[3] + 0.8, yT], 'T', { color: K.purple, size: 1.2 });
    var bt = q.T.map(function (v, i) { var h = v * 0.5; return [S.polygon([[X[i], yT], [X[i], yT + h], [X[i + 1], yT + h], [X[i + 1], yT]], { color: K.purple, fill: K.purple, fillOpacity: 0.25, width: 2.5 }), S.tex([(X[i] + X[i + 1]) / 2, yT + h + (h > 0 ? 0.3 : -0.32)], (v > 0 ? '+' : '') + S.fmt(v, 1), { color: K.purple, size: 0.95 })]; });
    var gP = S.segment([X[0], yP], [X[3] + 0.3, yP], { color: K.white, width: 2 }), tP = S.tex([X[3] + 0.9, yP], '\\varphi', { color: K.green, size: 1.3 });
    var P = phi.map(function (v, i) { return [X[i], yP + v * kP]; });
    var doan = [0, 1, 2].map(function (i) { return S.segment(P[i], P[i + 1], { color: K.green, width: 5 }); });
    var cham = [1, 2, 3].map(function (i) { return [S.point(P[i], { color: K.green }), S.tex([X[i] + (i === 3 ? 0.6 : 0.1), P[i][1] + (i === 3 ? 0.4 : -0.45)], S.fmt(phi[i], 2) + '^\\circ', { color: K.green })]; });
    var ct = S.tex([0, 4.1], '\\varphi = \\dfrac{TL}{GJ}', { color: K.yellow, size: 1.2 });
    var cuoi = S.tex([0, -4.45], '\\varphi_{D/A} = ' + q.dphi.map(function (d) { return (d < 0 ? '(' : '') + S.fmt(d * g, 2) + (d < 0 ? ')' : ''); }).join(' + ') + ' = ' + S.fmt(phi[3], 2) + '^\\circ', { color: K.yellow, size: 1.15 });
    S.step('Trục thép ngàm tại A. Muốn biết đầu D xoay bao nhiêu, ta đi từng đoạn.', [S.create(truc), S.create(ng), S.fadeIn(ten), S.create(mm, { delay: 0.8 }), S.fadeIn(nhan, { delay: 1 })]);
    S.step('Trước hết dựng biểu đồ $T$: mỗi đoạn một giá trị, kèm dấu.', [S.create(gT), S.fadeIn(tT), S.create(bt.map(function (b) { return b[0]; }), { delay: 0.5 }), S.fadeIn(bt.map(function (b) { return b[1]; }), { delay: 1.2 })]);
    S.step('Ngàm không xoay, nên $\\varphi_A = 0$. Đoạn AB có $T<0$: góc giảm đều.', [S.write(ct), S.create(gP), S.fadeIn(tP), S.create(doan[0], { delay: 0.8 }), S.fadeIn(cham[0], { delay: 1.6 })]);
    S.step('Đoạn BC có $T$ âm và lớn: đồ thị đi xuống dốc hơn.', [S.indicate(bt[1][0]), S.create(doan[1], { delay: 0.4 }), S.fadeIn(cham[1], { delay: 1.2 })]);
    S.step('Đoạn CD có $T>0$: trục vặn ngược lại, đồ thị đi lên.', [S.indicate(bt[2][0]), S.create(doan[2], { delay: 0.4 }), S.fadeIn(cham[2], { delay: 1.2 })]);
    S.step('Góc xoay của D là <b>tổng đại số</b> góc của ba đoạn.', [S.write(cuoi), S.indicate(cham[2][0], { delay: 1 })], { wait: 1.5 });
  }
});
