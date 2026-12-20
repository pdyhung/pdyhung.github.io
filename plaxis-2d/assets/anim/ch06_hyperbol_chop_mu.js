/* Đường hyperbol (q_a, Rf, Ei, E50) rồi mặt dẻo trong mặt phẳng p–q: mặt dẻo cắt mở rộng tới đường phá hoại, chóp mũ (cap) dịch phải khi nén. Hình p–q chỉ định tính. */
GeoAnim.register('ch06_hyperbol_chop_mu', {
  bbox: [-2.6, 11.6, 13.4, -2.4],
  build: function (S, K) {
    var D = Math.PI / 180, c = 1, phi = 30, s3 = 100, Rf = 0.9, sn = Math.sin(phi * D), cs = Math.cos(phi * D), f = Math.pow((c * cs + s3 * sn) / (c * cs + 100 * sn), 0.5);
    var E50 = 30000 * f, qf = (2 * c * cs + 2 * s3 * sn) / (1 - sn), qa = qf / Rf, Ei = 2 * E50 / (2 - Rf), ef = qf / (Ei * (1 - Rf));
    var q = function (e) { return Math.min(qf, e * Ei / (1 + e * Ei / qa)); }, X = function (ep) { return ep * 2.6; }, Y = function (v) { return v / 20; };
    var nf = function (v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); };
    var ax = S.arrow([0, 0], [12.2, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 11], { color: K.grey, width: 2 });
    var tx = S.tex([12.6, -0.7], '\\varepsilon_1', { color: K.grey }), ty = S.tex([-0.7, 10.9], 'q', { color: K.grey });
    var lf = S.segment([0, Y(qf)], [12, Y(qf)], { color: K.red, dash: 8, width: 2 }), tf = S.tex([12.7, Y(qf) - 0.1], 'q_f', { color: K.red });
    var la = S.segment([0, Y(qa)], [12, Y(qa)], { color: K.grey, dash: 3, width: 2 }), ta = S.tex([12.7, Y(qa) + 0.5], 'q_a', { color: K.grey });
    var hy = S.graph(function (x) { return Y(q(x / 2.6 / 100)); }, 0, X(ef * 100), { color: K.blue, width: 4 }), hz = S.segment([X(ef * 100), Y(qf)], [11.4, Y(qf)], { color: K.blue, width: 4 });
    var pf = S.point([X(ef * 100), Y(qf)], { color: K.blue, r: 6 }), tef = S.tex([X(ef * 100), -0.9], '\\varepsilon_f=' + (ef * 100).toFixed(1).replace('.', '{,}') + '\\%', { color: K.blue, size: 0.9 });
    var br = S.segment([10.6, Y(qf)], [10.6, Y(qa)], { color: K.orange, width: 3 }), tr = S.tex([9.2, (Y(qf) + Y(qa)) / 2 + 0.2], 'R_f=\\dfrac{q_f}{q_a}=' + String(Rf).replace('.', '{,}'), { color: K.orange, size: 0.9, anchor: 'right' });
    var xT = X(qa / Ei * 100), tg = S.segment([0, 0], [xT, Y(qa)], { color: K.teal, width: 3, dash: 3 }), tEi = S.tex([1.5, Y(qf) + 0.75], 'E_i=2E_{50}/(2-R_f)', { color: K.teal, size: 0.85, anchor: 'left' });
    var e5 = 0.5 * qf / E50, sc = S.segment([0, 0], [X(e5 * 100), Y(0.5 * qf)], { color: K.purple, width: 3.5 }), p5 = S.point([X(e5 * 100), Y(0.5 * qf)], { color: K.purple, r: 6 }), tE5 = S.tex([X(e5 * 100) + 0.3, Y(0.5 * qf) - 0.9], 'E_{50}', { color: K.purple, anchor: 'left' });
    /* p–q */
    var M = 6 * sn / (3 - sn);
    var px = S.arrow([0, 0], [12, 0], { color: K.grey, width: 2 }), py = S.arrow([0, 0], [0, 10.8], { color: K.grey, width: 2 }), tpx = S.tex([12.5, -0.7], 'p', { color: K.grey }), tpy = S.tex([0.8, 11.0], 'q', { color: K.grey });
    var fail = S.segment([0, 0], [9, 9 * M], { color: K.red, width: 3.5 }), tfl = S.text([4.2, 4.2 * M + 1.5], 'đường phá hoại MC', { color: K.red, size: 0.95, anchor: 'right' });
    var shear = [0.35, 0.62, 0.86].map(function (k, i) { return S.polyline(function () { var a = [], j; for (j = 0; j <= 20; j++) { var p = 0.5 + 7.5 * j / 20; a.push([p, k * M * p * (1 - 0.2 * (1 - k) * Math.pow(p / 8, 2))]); } return a; }, { color: [K.teal, K.green, K.yellow][i], width: 3 }); });
    var tsh = S.text([0.5, 8.9], 'mặt dẻo cắt mở rộng dần', { color: K.green, size: 0.95, anchor: 'left' });
    var pc = S.value(6.2);
    var cap = S.polyline(function () { var a = [], j, aa = 0.75 * M * pc.s.v; for (j = 0; j <= 80; j++) { var th = Math.PI / 2 * j / 80, p = pc.s.v * Math.cos(th), qq = aa * Math.sin(th); if (qq <= M * p + 1e-9) a.push([p, qq]); } return a; }, { color: K.orange, width: 3.5 });
    var tcap = S.text([8.9, 1.3], 'chóp mũ (cap)', { color: K.orange, size: 0.95, anchor: 'left' });
    var cpt = S.text([0.5, -1.7], 'hình p–q: minh họa định tính, không theo tỉ lệ', { color: K.muted, size: 0.85, anchor: 'left' });
    S.step('Quay lại thí nghiệm ba trục $\\sigma_3\' = 100$. Đường đứt đỏ là sức bền $q_f$ của tiêu chuẩn Mohr–Coulomb: ' + nf(qf) + ' kN/m².', [S.create([ax, ay]), S.write([tx, ty], { delay: 0.5 }), S.create(lf, { delay: 0.8 }), S.write(tf, { delay: 1.2 })]);
    S.step('Đường hyperbol: $q = \\dfrac{E_i\\,\\varepsilon_1}{1 + E_i\\varepsilon_1/q_a}$. Nó không bao giờ chạm $q_a$ mà chỉ tiến sát.', [S.create(la), S.write(ta, { delay: 0.3 }), S.create(hy, { dur: 2.5, delay: 0.6 })]);
    S.step('Đặt $q_a = q_f / R_f$ với $R_f = 0{,}9$, tiệm cận nằm cao hơn $q_f$ một chút nên đường cong chạm $q_f$ ở biến dạng hữu hạn.', [S.create(br), S.write(tr, { delay: 0.4 }), S.create([hz, pf], { delay: 0.8 }), S.write(tef, { delay: 1.2 })]);
    S.step('Hai độ dốc đặc trưng: tiếp tuyến tại gốc $E_i$ và cát tuyến tại $0{,}5\\,q_f$ là $E_{50} = ' + nf(E50) + '$.', [S.create(tg), S.write(tEi, { delay: 0.6 }), S.create([sc, p5], { delay: 1.2 }), S.write(tE5, { delay: 1.6 })]);
    S.step('Sang mặt phẳng $p$–$q$ (ứng suất trung bình, lệch). Đường đỏ là tiêu chuẩn phá hoại; vùng đàn hồi nằm dưới các mặt dẻo.', [S.fadeOut([ax, ay, tx, ty, lf, tf, la, ta, hy, hz, pf, tef, br, tr, tg, tEi, sc, p5, tE5]), S.create([px, py], { delay: 0.8 }), S.write([tpx, tpy], { delay: 1.2 }), S.create(fail, { delay: 1.4 }), S.write(tfl, { delay: 1.8 }), S.write(cpt, { delay: 2.0 })]);
    S.step('<b>Biến cứng do cắt</b>: khi đất bị cắt, mặt dẻo không đứng yên mà <b>mở rộng</b> (ba vị trí liên tiếp) tiến dần tới đường phá hoại. Đó là lý do đường hyperbol cong dần.', [S.create(shear[0]), S.create(shear[1], { delay: 1 }), S.create(shear[2], { delay: 2 }), S.write(tsh, { delay: 2.4 })]);
    S.step('<b>Biến cứng do nén</b>: mặt chóp mũ khép vùng đàn hồi ở phía nén. Khi đất bị nén chặt thêm, nó <b>dịch sang phải</b>; đó là chỗ $E_{oed}$ phát huy.', [S.create(cap), S.write(tcap, { delay: 0.8 }), S.set(pc, { v: 8.4 }, { dur: 2, delay: 1.2 })]);
    S.step('Hai loại biến cứng cùng làm việc: cắt cho $E_{50}$, nén cho $E_{oed}$. Vùng nằm trong cả hai mặt chỉ đàn hồi với $E_{ur}$.', [S.indicate([shear[2], cap])], { wait: 1 });
  }
});
