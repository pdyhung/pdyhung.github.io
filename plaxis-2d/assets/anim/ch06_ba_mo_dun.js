/* Một đường q–ε của Hardening Soil: E50 (gia tải cắt), E_ur (dỡ và gia tải lại), và nhắc Eoed. Số tính bằng JS theo công thức HS (σ3' = 100). */
GeoAnim.register('ch06_ba_mo_dun', {
  bbox: [-2.6, 11.4, 13.2, -2.4],
  build: function (S, K) {
    var D = Math.PI / 180, c = 1, phi = 30, s3 = 100, sn = Math.sin(phi * D), cs = Math.cos(phi * D), f = Math.pow((c * cs + s3 * sn) / (c * cs + 100 * sn), 0.5);
    var E50 = 30000 * f, Eur = 90000 * f, qf = (2 * c * cs + 2 * s3 * sn) / (1 - sn), qa = qf / 0.9, Ei = 2 * E50 / 1.1;
    var q = function (e) { return Math.min(qf, e * Ei / (1 + e * Ei / qa)); }, X = function (ep) { return ep * 9; }, Y = function (v) { return v / 22; };
    var nf = function (v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); };
    var ea = 0.008, qd = q(ea), er = ea - qd / Eur, e5 = 0.5 * qf / E50, Pt = [X(ea * 100), Y(qd)], Rt = [X(er * 100), 0], Mt = [X(e5 * 100), Y(0.5 * qf)];
    var ax = S.arrow([0, 0], [12, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 10.6], { color: K.grey, width: 2 });
    var tx = S.tex([12.1, -0.8], '\\varepsilon_1', { color: K.grey }), ty = S.tex([0.9, 10.7], 'q', { color: K.grey });
    var lf = S.segment([0, Y(qf)], [11.6, Y(qf)], { color: K.red, dash: 8, width: 2 }), tf = S.tex([12.3, Y(qf)], 'q_f', { color: K.red });
    var c1 = S.graph(function (x) { return Y(q(x / 9 / 100)); }, 0, Pt[0], { color: K.blue, width: 4 }), c2 = S.graph(function (x) { return Y(q(x / 9 / 100)); }, Pt[0], 10.4, { color: K.blue, width: 4 });
    var pP = S.point(Pt, { color: K.blue, r: 6 }), sec = S.segment([0, 0], Mt, { color: K.purple, width: 3.5 }), pM = S.point(Mt, { color: K.purple, r: 6 });
    var tE50 = S.tex([Mt[0] + 1.8, Mt[1] - 0.2], 'E_{50}=' + nf(E50), { color: K.purple, size: 0.95 });
    var un = S.segment(Pt, Rt, { color: K.green, width: 4 }), tt = S.value(0), dot = S.point(function () { return [Pt[0] + (Rt[0] - Pt[0]) * tt.s.v, Pt[1] + (Rt[1] - Pt[1]) * tt.s.v]; }, { color: K.yellow, r: 7 });
    var tEur = S.tex([Rt[0] - 0.2, 3.3], 'E_{ur}=' + nf(Eur), { color: K.green, size: 0.95, anchor: 'right' }), pR = S.point(Rt, { color: K.green, r: 6 });
    var tEoed = S.text([9.6, 1.7], '$E_{oed}$: độ dốc khi nén một chiều', { color: K.teal, size: 0.95 });
    var eq = S.tex([5.6, -1.5], 'E_{ur}\\approx 3\\,E_{50}\\quad(\\text{mặc định})', { color: K.yellow, size: 1.05 });
    S.step('Thí nghiệm nén ba trục ảo trên cát, áp lực buồng $\\sigma_3\' = 100$ kN/m². Trục đứng là $q = \\sigma_1 - \\sigma_3$, trục ngang là biến dạng đứng.', [S.create([ax, ay]), S.write([tx, ty], { delay: 0.5 }), S.create(lf, { delay: 0.8 }), S.write(tf, { delay: 1.2 })]);
    S.step('Gia tải: đường cong hyperbol, càng nén càng <b>thoải</b> dần. Độ cứng của đất giảm khi $q$ tăng.', [S.create(c1, { dur: 2.4 }), S.create(pP, { delay: 2.2 })]);
    S.step('Nối gốc với điểm $q = 0{,}5\\,q_f$: độ dốc cát tuyến này là <b>$E_{50}$</b> = ' + nf(E50) + ' kN/m².', [S.create(sec), S.create(pM, { delay: 0.6 }), S.write(tE50, { delay: 0.8 })]);
    S.step('Từ điểm đang gia tải ta dỡ tải. Đường đi xuống <b>dốc hơn nhiều</b> và gần thẳng: hạt đã ép chặt, chỉ biến dạng đàn hồi.', [S.create(un, { dur: 1.2 }), S.show(dot), S.set(tt, { v: 1 }, { dur: 2 }), S.create(pR, { delay: 2 }), S.write(tEur, { delay: 1.4 })]);
    S.step('Về $q = 0$ vẫn còn biến dạng <b>dư</b> ' + (er * 100).toFixed(2).replace('.', ',') + ' %: phần dẻo không lấy lại được.', [S.indicate(pR)]);
    S.step('Gia tải lại: điểm đi ngược lên <b>cùng đường dỡ tải</b>, rồi nhập lại đường cong cũ và đi tiếp.', [S.set(tt, { v: 0 }, { dur: 2 }), S.create(c2, { delay: 2, dur: 1.8 })]);
    S.step('Mô đun thứ ba, $E_{oed}$, đo khi đất bị nén một chiều như trong ống nén lún. Ba mô đun mô tả ba kiểu chịu tải khác nhau.', [S.write(tEoed)]);
    S.step('Ở đất này $E_{ur}$ lớn hơn $E_{50}$ khoảng ' + (Eur / E50).toFixed(0) + ' lần. Một giá trị $E$ duy nhất của Mohr–Coulomb không thể vừa đúng cho cả hai đoạn.', [S.write(eq), S.indicate([un, sec], { delay: 0.6 })], { wait: 1 });
  }
});
