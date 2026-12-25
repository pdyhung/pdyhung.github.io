/* Hoạt hình ch03 bài 4: cộng mômen các vành. */
GeoAnim.register('ch03_b4', {
  bbox: [-6.6, 4.3, 6.6, -4.3],
  build: function (S, K) {
    var c = [-3, -0.1], R = 2.8;
    var tron = S.circle(c, R, { color: K.white, fill: K.grey, fillOpacity: 0.1, width: 3 });
    var vanhP = function (a, b) { var p = [], q = [], i; for (i = 0; i <= 72; i++) { var t = i * Math.PI / 36; p.push([c[0] + b * Math.cos(t), c[1] + b * Math.sin(t)]); q.push([c[0] + a * Math.cos(t), c[1] + a * Math.sin(t)]); } return p.concat(q.reverse()); };
    var mot = S.polygon(vanhP(1.55, 1.95), { color: K.orange, fill: K.orange, fillOpacity: 0.55, width: 0 });
    var tt = [];
    for (var k = 0; k < 8; k++) tt = tt.concat(CO.anim(S, XO.shape.tt(c, R, 1.75, 45 * k, 1, 0.75), { color: K.red, width: 3 }));
    var t1 = S.tex([3.1, 2.8], 'dA = 2\\pi\\rho\\,d\\rho', { color: K.orange, size: 1.2 });
    var t2 = S.tex([3.1, 1.6], 'dT = \\rho\\,\\tau\\,dA', { color: K.red, size: 1.2 });
    var N = 5, nhom = [], chu = [];
    for (var i = 0; i < N; i++) nhom.push(S.polygon(vanhP(R * i / N + 0.01, R * (i + 1) / N - 0.01), { color: K.orange, fill: K.orange, fillOpacity: 0.2 + 0.14 * i, width: 0 }));
    var x0 = 0.9, y0 = -3.6, H = 3.6, w = 0.95;
    var share = []; for (i = 0; i < N; i++) { var rm = (i + 0.5) / N; share.push(4 * rm * rm * rm / N); }
    var mx = share[N - 1];
    var cot = share.map(function (v, i) { var h = H * v / mx, a = x0 + i * w + 0.12, b = x0 + (i + 1) * w - 0.12; return S.polygon([[a, y0], [a, y0 + h], [b, y0 + h], [b, y0]], { color: K.orange, fill: K.orange, fillOpacity: 0.6, width: 2 }); });
    var so = share.map(function (v, i) { return S.tex([x0 + (i + 0.5) * w, y0 + H * v / mx + 0.3], String(Math.round(v * 1000) / 10).replace('.', '{,}') + '\\%', { color: K.yellow, size: 0.75 }); });
    var truc = S.segment([x0 - 0.1, y0], [x0 + N * w + 0.2, y0], { color: K.white, width: 2 });
    var tong = share.reduce(function (a, b) { return a + b; }, 0);
    var t3 = S.tex([3.1, 1.2], '\\sum dT = ' + String(Math.round(tong * 1000) / 10).replace('.', '{,}') + '\\%\\,T', { color: K.yellow, size: 1.1 });
    var t4 = S.tex([3.1, 2.7], 'T = \\int \\rho\\,\\tau\\,dA = \\dfrac{\\tau_{max}}{r}\\int\\rho^2 dA', { color: K.white, size: 0.95 });
    var t5 = S.tex([3.1, 1.3], '\\tau_{max} = \\dfrac{T\\,r}{J}', { color: K.yellow, size: 1.5 });
    S.step('Mặt cắt chịu mômen $T$. Mỗi điểm có ứng suất tiếp, lớn dần ra ngoài.', [S.create(tron)]);
    S.step('Lấy một <b>vành mỏng</b> bán kính $\\rho$: diện tích $2\\pi\\rho\\,d\\rho$.', [S.create(mot), S.write(t1, { delay: 0.6 })]);
    S.step('Lực tiếp trên vành quay quanh tâm, cánh tay đòn $\\rho$: mômen của vành là $\\rho\\,\\tau\\,dA$.', [S.create(tt), S.write(t2, { delay: 0.8 })]);
    S.step('Chia cả mặt cắt thành nhiều vành. Vành ngoài góp phần nhiều nhất.', [S.fadeOut([mot, t1, t2].concat(tt)), S.create(nhom, { delay: 0.4 }), S.create(truc, { delay: 0.8 }), S.create(cot, { delay: 1 }), S.write(so[0], { delay: 1.2 }), S.write(so[1], { delay: 1.4 }), S.write(so[2], { delay: 1.6 }), S.write(so[3], { delay: 1.8 }), S.write(so[4], { delay: 2 })]);
    S.step('Cộng lại đã gần bằng $T$; chia càng mịn càng khớp. Đó chính là tích phân.', [S.write(t3)]);
    S.step('Thay $\\tau = \\tau_{max}\\rho/r$ rồi rút hằng số ra ngoài.', [S.fadeOut(t3), S.write(t4)], { wait: 1 });
    S.step('Tích phân $\\int\\rho^2 dA$ gọi là $J$. Giải ra được công thức xoắn đàn hồi.', [S.write(t5), S.indicate(t5, { delay: 1.2 })], { wait: 1.2 });
  }
});
