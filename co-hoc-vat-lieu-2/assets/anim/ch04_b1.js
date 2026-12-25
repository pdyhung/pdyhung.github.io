/* Hoạt hình ch04 bài 1: cắt lần lượt ba đoạn, dựng biểu đồ T, tìm đoạn nguy hiểm. */
GeoAnim.register('ch04_b1', {
  bbox: [-7.2, 4.8, 7.2, -5.2],
  build: function (S, K) {
    var M = [0, 0.9, -2.0, 0.6], D = 45, q = CH4.tinh({ L: [0.4, 0.5, 0.3], D: [D, D, D], M: M });
    var X = [-5.4, -1.6, 3.0, 5.6], r = 0.65, y = 1.7, yb = -1.5;
    var so = function (x) { return S.fmt(x, 1); };
    var truc = CH4.anTruc(S, K, X, [r, r, r], y), ng = CH4.anNgam(S, K, X[0], y, 1.1);
    var ten = ['A', 'B', 'C', 'D'].map(function (t, i) { return S.tex([X[i] - 0.4, y - 1.2], t, { color: K.white }); });
    var mm = [], nhan = [];
    [1, 2, 3].forEach(function (i) {
      mm = mm.concat(CH4.anMM(S, K, X[i] + (i === 3 ? 0.12 : 0), r + 0.4, M[i], y));
      nhan.push(S.tex([X[i], y + r + 0.9], (M[i] > 0 ? '+' : '') + so(M[i]), { color: K.purple, size: 1.15 }));
    });
    var don = S.tex([-5.6, 4.2], 'M,\\ T:\\ \\text{kN}\\cdot\\text{m}', { color: K.muted, size: 0.9, anchor: 'left' });
    S.step('Trục ngàm tại A, chịu ba mômen ngoài tại B, C, D. Dấu cộng và trừ cho biết chiều vặn.', [S.create(truc), S.create(ng), S.fadeIn(ten), S.create(mm, { delay: 0.8 }), S.fadeIn(nhan, { delay: 1 }), S.fadeIn(don)]);
    var xc = S.value(4.3);
    var cat = S.segment(function () { return [xc.s.v, y - 1]; }, function () { return [xc.s.v, y + 1]; }, { color: K.red, width: 5 });
    var ct = S.tex([0.6, 4.2], 'T_{CD} = ' + so(M[3]), { color: K.yellow, size: 1.2 });
    var goc = S.segment([X[0], yb], [X[3] + 0.4, yb], { color: K.white, width: 2 }), tT = S.tex([X[3] + 0.8, yb], 'T', { color: K.purple, size: 1.2 });
    var khoi = function (i) {
      var h = q.T[i] * 0.9;
      return [S.polygon([[X[i], yb], [X[i], yb + h], [X[i + 1], yb + h], [X[i + 1], yb]], { color: K.purple, fill: K.purple, fillOpacity: 0.25, width: 3 }),
        S.tex([(X[i] + X[i + 1]) / 2, yb + h + (h > 0 ? 0.4 : -0.45)], (q.T[i] > 0 ? '+' : '') + so(q.T[i]), { color: K.purple, size: 1.15 })];
    };
    var b0 = khoi(0), b1 = khoi(1), b2 = khoi(2);
    S.step('Cắt trong đoạn CD, giữ phần bên phải: chỉ có mômen tại D. Vậy $T_{CD} = +0{,}6$.', [S.create(cat), S.write(ct, { delay: 0.6 }), S.create(goc), S.fadeIn(tT), S.create(b2[0], { delay: 1.2 }), S.fadeIn(b2[1], { delay: 1.8 })]);
    S.step('Dời mặt cắt sang đoạn BC: bên phải có thêm mômen tại C.', [S.set(xc, { v: 0.7 }, { dur: 1.4 }), S.retex(ct, 'T_{BC} = ' + so(M[3]) + ' - ' + so(-M[2]) + ' = ' + so(q.T[1])), S.create(b1[0], { delay: 1.4 }), S.fadeIn(b1[1], { delay: 2 })]);
    S.step('Sang đoạn AB: cộng cả ba mômen. Không cần biết phản lực ở ngàm.', [S.set(xc, { v: -3.5 }, { dur: 1.4 }), S.retex(ct, 'T_{AB} = ' + so(q.T[1]) + ' + ' + so(M[1]) + ' = ' + so(q.T[0])), S.create(b0[0], { delay: 1.4 }), S.fadeIn(b0[1], { delay: 2 })]);
    var sang = S.polygon(XO.shape.tru(X[1], X[2], r, { y: y }).than[0].slice(0, -1), { color: K.red, fill: K.red, fillOpacity: 0.55, width: 2 });
    S.step('Trục đều tiết diện, nên đoạn có $|T|$ lớn nhất là <b>đoạn nguy hiểm</b>: đoạn BC.', [S.fadeOut(cat), S.fadeIn(sang), S.indicate(b1[0], { delay: 0.8 }), S.retex(ct, '|T|_{max} = ' + so(Math.abs(q.T[1])) + '\\ \\text{kN}\\cdot\\text{m}')]);
    var kq = S.tex([0, -4.2], '\\tau_{max} = \\dfrac{16\\,|T|_{max}}{\\pi D^3} = ' + S.fmt(q.tau[1], 1) + '\\ \\text{MPa}\\quad (D = ' + D + '\\ \\text{mm})', { color: K.yellow, size: 1.15 });
    S.step('Đổi $1\\ \\text{kN}\\cdot\\text{m} = 10^6\\ \\text{N}\\cdot\\text{mm}$ rồi thay vào công thức xoắn.', [S.write(kq), S.indicate(sang, { delay: 1.2 })], { wait: 1.5 });
  }
});
