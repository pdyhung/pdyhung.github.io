/* Hoạt hình ch01 bài 2: quét mặt cắt từ đầu tự do về ngàm, vẽ dần biểu đồ N. Lực 50, −80, 40 kN tại x = 2, 4, 6 m. */
GeoAnim.register('ch01_quet_n', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var F = [50, -80, 40], P = [2, 4, 6], k = 1.9, x0 = -6, yb = 3, yp = 0.6, yd = -2.6, h = 0.03;
    var X = function (x) { return x0 + k * x; }, N = function (x) { return F.reduce(function (s, f, i) { return P[i] > x + 1e-9 ? s + f : s; }, 0); };
    var c = S.value(5), q = S.value(6);
    var tuong = CO.anim(S, CO.shape.fixed([x0, yb], 1.2), { color: K.grey });
    var hop = function (a, b, y) { return [[a, y + 0.4], [b, y + 0.4], [b, y - 0.4], [a, y - 0.4]]; };
    var thanh = S.polygon(hop(X(0), X(6), yb), { color: K.white, fill: K.grey, fillOpacity: 0.3 });
    var luc = [], chu = [], nut = [S.tex([X(0) + 0.3, yb - 0.85], 'A', { color: K.muted })];
    P.forEach(function (p, i) { var d = F[i] > 0 ? 1.5 : -1.5; luc.push(S.arrow([X(p), yb], [X(p) + d, yb], { color: K.blue, width: 6 })); chu.push(S.tex([X(p) + d * 0.55, yb + 0.85], String(Math.abs(F[i])), { color: K.blue })); nut.push(S.tex([X(p), yb - 0.85], 'BCD'[i], { color: K.muted })); });
    var cat = S.segment(function () { return [X(c.s.v), yb + 1.1]; }, function () { return [X(c.s.v), yp - 0.8]; }, { color: K.red, dash: 8 });
    var phan = S.polygon(function () { return hop(X(c.s.v), X(6), yp); }, { color: K.white, fill: K.grey, fillOpacity: 0.3 });
    var luc2 = P.map(function (p, i) { return S.arrow([X(p), yp], [X(p) + (F[i] > 0 ? 1.5 : -1.5), yp], { color: K.blue, width: 6, visible: function () { return p > c.s.v; } }); });
    var mN = S.arrow(function () { return [X(c.s.v) - (N(c.s.v) > 0 ? 0 : 1.5), yp]; }, function () { return [X(c.s.v) - (N(c.s.v) > 0 ? 1.5 : 0), yp]; }, { color: K.green, width: 7 });
    var tN = S.tex(function () { return [X(c.s.v) - 1.15, yp + 0.8]; }, function () { return 'N = ' + S.fmt(N(c.s.v), 0); }, { color: K.green });
    var truc = S.segment([X(0), yd], [X(6), yd], { color: K.grey, width: 3 }), tt = S.tex([X(0) - 0.9, yd], 'N', { color: K.green });
    var bd = S.path(function () { var x = q.s.v, L = [[X(6), yd]]; [[4, 6], [2, 4], [0, 2]].forEach(function (d) { if (x < d[1]) { var y = yd + h * N((d[0] + d[1]) / 2); L.push([X(d[1]), y], [X(Math.max(x, d[0])), y]); } }); if (x <= 0.001) L.push([X(0), yd]); return L; }, { color: K.green, width: 5 });
    var so = [[5, 1], [3, -1], [1, 1]].map(function (a) { var v = N(a[0]); return S.tex([X(a[0]), yd + h * v + 0.5 * a[1]], (v > 0 ? '+' : '') + v, { color: K.green }); });
    var nhay = [[2, N(1), N(3), '50'], [4, N(3), N(5), '80'], [6, N(5), 0, '40']].map(function (a) { return [S.segment([X(a[0]), yd + h * a[1]], [X(a[0]), yd + h * a[2]], { color: K.yellow, width: 7 }), S.tex([X(a[0]) + 0.5, yd + h * (a[1] + a[2]) / 2 + (a[0] === 4 ? 0.3 : a[0] === 2 ? -0.35 : 0)], a[3], { color: K.yellow })]; });
    var RA = S.arrow([X(0), yb], [X(0) - 1.4, yb], { color: K.orange, width: 6 }), tR = S.tex([X(0) - 0.9, yb - 1.6], 'R_A = 10', { color: K.orange });
    S.step('Thanh ngàm tại A, chịu ba lực dọc trục (kN). Trong từng đoạn, thanh bị kéo hay nén?', [S.create(tuong), S.create(thanh), S.write(nut, { delay: 0.6 }), S.create(luc, { delay: 1 }), S.write(chu, { delay: 1.5 })]);
    S.step('Cắt giữa đoạn CD và giữ phần bên phải. Cân bằng cần $N = 40$, hướng <b>ra khỏi</b> mặt cắt: kéo.', [S.create(cat), S.create(phan, { delay: 0.7 }), S.show(luc2, { delay: 1.2 }), S.create(mN, { delay: 1.6 }), S.write(tN, { delay: 2 })]);
    S.step('Dời mặt cắt sang đoạn BC. Phần phải nhận thêm lực 80 sang trái: $N = 40 - 80 = -40$. Dấu âm: nén.', [S.set(c, { v: 3 }, { dur: 2 })]);
    S.step('Sang đoạn AB, thêm lực 50 sang phải: $N = 40 - 80 + 50 = 10$. Lại là kéo.', [S.set(c, { v: 1 }, { dur: 2 })]);
    S.step('Ghi $N$ theo vị trí mặt cắt, ta có <b>biểu đồ lực dọc</b>.', [S.create(truc), S.write(tt), S.show(bd), S.set(c, { v: 5.9 }, { dur: 0.8 }), S.set(c, { v: 0.05 }, { dur: 4, delay: 0.9, ease: 'linear' }), S.set(q, { v: 0 }, { dur: 4, delay: 0.9, ease: 'linear' }), S.write(so[0], { delay: 2 }), S.write(so[1], { delay: 3.4 }), S.write(so[2], { delay: 4.8 })]);
    S.step('Tại mỗi điểm đặt lực, biểu đồ <b>nhảy</b> một bước đúng bằng lực đó.', [S.lag(nhay.map(function (a) { return S.create(a[0]); }), 0.7), S.lag(nhay.map(function (a) { return S.write(a[1]); }), 0.7, 0.4)]);
    S.step('Sát ngàm, $N = 10$ chính là phản lực tại A. Biểu đồ khép về 0: đúng cân bằng.', [S.fadeOut([cat, phan, mN, tN].concat(luc2)), S.create(RA, { delay: 0.5 }), S.write(tR, { delay: 0.9 }), S.indicate(so[2], { delay: 1.4 })], { wait: 1.5 });
  }
});
