/* Một đường cong thật (HS, cát σ3 = 100) và ba cách đọc độ cứng: E50, Eur, MC chỉ có một E */
GeoAnim.register('ch05_ba_loai_e', {
  bbox: [-2.2, 9.3, 12.8, -2.7],
  build: function (S, K) {
    var hs = PK.txHS({ E50ref: 30000, Eurref: 90000, m: 0.5, pref: 100, Rf: 0.9, c: 1, phi: 30 }, 100), qf = hs.qf, sx = 10, sy = 1 / 28;
    var Xp = function (e) { return e * 100 * sx; }, Yp = function (q) { return q * sy; };
    var pts = []; for (var i = 0; i <= 120; i++) { var e = 0.012 * i / 120; pts.push([Xp(e), Yp(hs.q(e))]); }
    var e50 = 0.5 * qf / hs.E50, eur = 0.5 * qf / hs.Eur, eyMC = qf / hs.E50, eyU = qf / hs.Eur;
    var ax = S.arrow([0, 0], [11.8, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 8.6], { color: K.grey, width: 2 });
    var lx = S.text([11.6, -0.8], '$\\varepsilon_1$ (%)', { color: K.muted }), ly = S.text([1.4, 8.6], '$q = \\sigma_1 - \\sigma_3$', { color: K.muted }), tqf = S.text([11.6, Yp(qf) + 0.5], '$q_f$', { color: K.red });
    var qfl = S.segment([0, Yp(qf)], [11.4, Yp(qf)], { color: K.red, dash: 6, width: 1.5 });
    var curve = S.polyline(pts, { color: K.blue, width: 4 }), tcv = S.text([9.2, Yp(hs.q(0.011)) - 1.7], 'đường cong thật', { color: K.blue });
    var sec = S.segment([0, 0], [Xp(e50) * 1.8, Yp(0.5 * qf) * 1.8], { color: K.teal, width: 3 }), p50 = S.point([Xp(e50), Yp(0.5 * qf)], { color: K.teal, r: 5 }), t50 = S.tex([Xp(e50) + 1.0, Yp(0.5 * qf) - 1.3], 'E_{50}', { color: K.teal });
    var mc = S.polyline([[0, 0], [Xp(eyMC), Yp(qf)], [11.4, Yp(qf)]], { color: K.orange, width: 4, dash: 9 }), tmc = S.text([Xp(eyMC) + 1.2, Yp(qf) - 0.7], 'MC với $E = E_{50}$', { color: K.orange });
    var un = S.segment([Xp(e50), Yp(0.5 * qf)], [Xp(e50 - 0.5 * qf / hs.Eur), 0], { color: K.green, width: 4 }), tur = S.tex([Xp(e50) + 0.9, 1.1], 'E_{ur}', { color: K.green });
    var mu = S.polyline([[0, 0], [Xp(eyU), Yp(qf)], [11.4, Yp(qf)]], { color: K.red, width: 3, dash: 4 }), tmu = S.text([6.2, Yp(qf) + 0.95], 'MC với $E = E_{ur}$', { color: K.red });
    var eq = S.tex([1.2, -1.8], 'E_{oed} = E\\,\\dfrac{1-\\nu}{(1+\\nu)(1-2\\nu)}', { color: K.yellow, size: 0.9, anchor: 'left' }), eq2 = S.tex([8.3, -1.8], '\\nu = 0{,}3:\\ E_{oed} = ' + S.fmt(0.7 / (1.3 * 0.4), 2) + '\\,E', { color: K.yellow, size: 0.9, anchor: 'left' });
    S.step('Cùng một mẫu cát ở $\\sigma_3 = 100$ kN/m²: đường cong thật cong dần, không có điểm gãy rõ rệt.', [S.create([ax, ay]), S.fadeIn([lx, ly, tqf]), S.create(qfl, { delay: 0.4 }), S.create(curve, { delay: 0.6, dur: 2 }), S.fadeIn(tcv, { delay: 2 })]);
    S.step('$E_{50}$ là độ dốc đường nối gốc với điểm ở một nửa $q_f$: đại diện cho độ cứng khi <b>gia tải</b>. Ở đây $E_{50} = ' + S.fmt(hs.E50, 0) + '$ kN/m².', [S.create(sec), S.show(p50), S.write(t50, { delay: 0.5 })]);
    S.step('Mohr–Coulomb chỉ có một $E$. Nếu nhập $E_{50}$, ta được đường gãy khúc màu cam: gần đúng với đoạn đầu, nhưng chảy dẻo muộn hơn đường thật.', [S.create(mc, { dur: 1.6 }), S.fadeIn(tmc, { delay: 1.2 })]);
    S.step('Khi <b>dỡ tải</b>, đất cứng hơn nhiều: $E_{ur} = ' + S.fmt(hs.Eur, 0) + '$ kN/m², khoảng ba lần $E_{50}$. Đường dỡ tải dốc hơn đường gia tải.', [S.create(un), S.write(tur, { delay: 0.5 })]);
    S.step('Nhập $E_{ur}$ cho MC thì dỡ tải đúng nhưng gia tải quá cứng (đường đỏ). Một $E$ không thể đúng cho cả hai.', [S.create(mu, { dur: 1.6 }), S.fadeIn(tmu, { delay: 1.2 })]);
    S.step('Môđun nén một chiều $E_{oed}$ lớn hơn $E$ vì đất bị chặn nở hông. Với $\\nu = 0{,}3$ thì $E_{oed} = 1{,}35E$.', [S.write(eq), S.write(eq2, { delay: 0.8 })]);
    S.step('Chọn $E$ cho MC là chọn một độ cứng đại diện: phải hiểu đất đang gia tải hay dỡ tải, ở mức biến dạng nào.', [S.indicate([sec, un], { color: K.yellow }), S.indicate(mc, { delay: 0.7 })], { wait: 1 });
  }
});
