/* Phân tích dẻo: chia tải thành các bước ΣMstage trên đường q–ε1 của đất (Hardening Soil, σ3 = 100, φ′ = 30°, E50 = 25 000); vượt qf thì ΣMstage dừng < 1 */
GeoAnim.register('ch10_buoc_tai_sigma', {
  bbox: [-2.4, 9.6, 11.2, -2.2],
  build: function (S, K) {
    var E50 = 25000, s3 = 100, phi = 30 * Math.PI / 180, c = 1, Rf = 0.9, sn = Math.sin(phi), qf = (2 * c * Math.cos(phi) + 2 * s3 * sn) / (1 - sn), qa = qf / Rf, Ei = 2 * E50 / (2 - Rf), qt = 150, qt2 = 250;
    function q(e) { return Math.min(qf, e * Ei / (1 + e * Ei / qa)); }
    function eps(qq) { return qq / (1 - qq / qa) / Ei; }
    var sx = 200, sy = 1 / 30;
    function P(e, qq) { return [e * sx, qq * sy]; }
    var ax = S.arrow([0, 0], [9.6, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 8.6], { color: K.grey, width: 2 });
    var tx = S.text([9.5, -0.7], '$\\varepsilon_1$ (%)', { color: K.muted, size: 0.9, anchor: 'right' }), ty = S.text([0.3, 8.9], '$q$ (kN/m²)', { color: K.muted, size: 0.9, anchor: 'left' });
    var pts = []; for (var i = 0; i <= 90; i++) pts.push(P(0.048 * i / 90, q(0.048 * i / 90)));
    var cur = S.polyline(pts, { color: K.blue, width: 4 });
    var lq = S.segment(P(0, qf), P(0.048, qf), { color: K.red, dash: 8, width: 2 }), tq = S.tex([8.2, qf * sy + 0.5], 'q_f = ' + S.fmt(qf, 1), { color: K.red, size: 0.95 });
    var n = 5, dots = [], lab = [];
    for (var k = 1; k <= n; k++) { var qk = qt * k / n; dots.push(S.point(P(eps(qk), qk), { color: K.orange, r: 6 })); }
    var tdm = S.tex([6.2, 2.0], '\\Delta\\Sigma M_{stage} = 0{,}2', { color: K.orange, size: 1 });
    var lt = S.segment(P(0, qt), P(0.048, qt), { color: K.green, dash: 6, width: 2 }), tt = S.tex([1.8, qt * sy + 0.5], 'q = ' + S.fmt(qt, 0), { color: K.green, size: 0.95 });
    var tn = S.tex([6.2, 0.9], '\\Sigma M_{stage} = 1\\ (\\varepsilon_1 = ' + S.fmt(100 * eps(qt), 2) + '\\%)', { color: K.yellow, size: 1 });
    var lt2 = S.segment(P(0, qt2), P(0.048, qt2), { color: K.green, dash: 6, width: 2 }), tt2 = S.tex([6.0, qt2 * sy + 0.5], 'q = ' + S.fmt(qt2, 0), { color: K.green, size: 0.95 });
    var yd = S.arrow([5.6, qf * sy - 0.9], [9.2, qf * sy - 0.9], { color: K.red, width: 3 });
    var tm = S.tex([6.2, 1.3], '\\Sigma M_{stage} = \\dfrac{q_f}{q} = ' + S.fmt(qf / qt2, 2), { color: K.yellow, size: 1 });
    S.step('Một mẫu đất chịu tải đứng tăng dần: áp lực hông $\\sigma_3 = 100$, $\\varphi\' = 30°$. Trục ngang là biến dạng, trục đứng là tải $q = \\sigma_1 - \\sigma_3$.', [S.create([ax, ay]), S.fadeIn([tx, ty], { delay: 0.5 })]);
    S.step('Đất không đàn hồi tuyến tính: càng gần phá hoại, đường cong càng thoải. Tải $q_f$ là giới hạn đất chịu được.', [S.create(cur, { dur: 2 }), S.create(lq, { delay: 1.5 }), S.write(tq, { delay: 1.8 })]);
    S.step('Ta muốn đặt tải $q = 150$. Phần mềm không đặt một lần mà chia thành 5 bước đều nhau, mỗi bước $\\Delta\\Sigma M_{stage} = 0{,}2$.', [S.create(lt), S.write(tt, { delay: 0.4 }), S.write(tdm, { delay: 0.8 })]);
    S.step('Mỗi bước, phần mềm lặp cho tới khi lực không cân bằng đủ nhỏ, rồi ghi nhận một điểm trên đường cong.', [S.lag(dots.slice(0, 2).map(function (d) { return S.create(d); }), 0.7)]);
    S.step('Các bước sau độ cứng giảm dần: khoảng cách giữa các chấm càng giãn ra theo trục ngang, dù tải tăng đều.', [S.lag(dots.slice(2).map(function (d) { return S.create(d); }), 0.7)]);
    S.step('Bước thứ năm đạt $\\Sigma M_{stage} = 1$: toàn bộ tải đã đặt, phân tích hoàn thành.', [S.write(tn), S.indicate(dots[4])]);
    S.step('Thử tăng tải đích lên $q = 250$, vượt $q_f$. Các bước đầu vẫn chạy, nhưng tới $q_f$ đất chảy dẻo: biến dạng tăng mãi mà tải không tăng thêm.', [S.fadeOut([lt, tt, tn, tdm]), S.fadeOut(dots), S.create(lt2), S.write(tt2, { delay: 0.4 }), S.create(yd, { delay: 1.4 })]);
    S.step('Phân tích dừng ở $\\Sigma M_{stage} < 1$. Đó không phải lỗi phần mềm: nó cho biết đất không chịu nổi tải này.', [S.write(tm), S.indicate(tm, { delay: 0.6 })], { wait: 1.2 });
  }
});
