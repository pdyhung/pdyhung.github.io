/* Hoạt hình ch01 bài 4: phương trình thiết kế η·Σγ·Q ≤ φ·Rn — so sánh thanh tác dụng và thanh sức kháng */
GeoAnim.register('ch01_phuong_trinh_thiet_ke', {
  bbox: [-2.5, 8, 15.5, -4.2],
  build: function (S, K) {
    var f = function (v, d) { return S.fmt(v, d); };
    var Q = [3000, 500, 2500], g = [1.25, 1.5, 1.75], phiRn = 9000, eta = 1.05;
    var cols = [K.blue, K.orange, K.green], nm = ['DC', 'DW', 'LL+IM'];
    var Mu = 0; Q.forEach(function (q, i) { Mu += q * g[i]; });
    var sumQ = Q[0] + Q[1] + Q[2], X0 = 1, sc = 1 / 1000;
    function bar(y, vals, k) {
      var o = [], x = X0, ls = [];
      vals.forEach(function (v, i) {
        var w = v * sc * (k || 1);
        o.push(S.polygon([[x, y], [x + w, y], [x + w, y + 0.9], [x, y + 0.9]], { color: cols[i], fill: cols[i], fillOpacity: 0.5, width: 2.5 }));
        ls.push(S.tex([x + w / 2, y + (i === 1 ? -0.4 : 1.3)], '\\text{' + nm[i] + '}', { color: cols[i], size: 0.7 }));
        x += w;
      });
      return { segs: o, labs: ls, end: x };
    }
    var rows = [6, 4, 2, 0];
    var r1 = bar(rows[0], Q), r2 = bar(rows[1], Q.map(function (q, i) { return q * g[i]; }));
    var r4 = bar(rows[3], Q.map(function (q, i) { return q * g[i]; }), eta);
    var cap = S.polygon([[X0, rows[2]], [X0 + phiRn * sc, rows[2]], [X0 + phiRn * sc, rows[2] + 0.9], [X0, rows[2] + 0.9]], { color: K.purple, fill: K.purple, fillOpacity: 0.5, width: 2.5 });
    var cl = S.line([X0 + phiRn * sc, -0.6], [X0 + phiRn * sc, 7.0], { color: K.purple, width: 2, dash: 7 });
    var L1 = S.tex([-0.6, 6.45], '\\sum Q', { color: K.white, size: 0.85 });
    var L2 = S.tex([-0.6, 4.45], '\\sum \\gamma Q', { color: K.white, size: 0.85 });
    var L3 = S.tex([-0.6, 2.45], '\\varphi R_n', { color: K.purple, size: 0.85 });
    var L4 = S.tex([-0.6, 0.45], '\\eta\\sum \\gamma Q', { color: K.white, size: 0.85 });
    var v1 = S.tex([r1.end + 0.3, 6.45], f(sumQ, 0).replace('{,}', '') + '', { color: K.white, size: 0.8, anchor: 'left' });
    var v2 = S.tex([r2.end + 0.3, 4.45], 'M_u = ' + f(Mu, 0), { color: K.yellow, size: 0.85, anchor: 'left' });
    var v3 = S.tex([X0 + phiRn * sc + 0.3, 2.45], f(phiRn, 0), { color: K.purple, size: 0.85, anchor: 'left' });
    var v4 = S.tex([r4.end + 0.3, 0.45], f(Mu * eta, 0), { color: K.red, size: 0.85, anchor: 'left' });
    var gam = S.tex([12.2, 5.1], '\\times\\ (1{,}25;\\ 1{,}50;\\ 1{,}75)', { color: K.muted, size: 0.75 });
    var ok = S.tex([6.5, -2.2], f(Mu, 0) + ' \\le ' + f(phiRn, 0) + '\\ \\checkmark', { color: K.green, size: 1.2 });
    var bad = S.tex([6.5, -3.3], f(Mu * eta, 0) + ' > ' + f(phiRn, 0) + '\\ \\Rightarrow\\ \\text{không đạt}', { color: K.red, size: 1.2 });
    var eq = S.tex([6.5, -1.2], '\\eta\\sum \\gamma_i Q_i \\le \\varphi R_n', { color: K.yellow, size: 1.3 });
    S.step('Mô men giữa nhịp do các tải: tĩnh tải $DC = 3000$, lớp phủ $DW = 500$, hoạt tải $LL{+}IM = 2500$ (kN·m). Cộng thẳng: $' + f(sumQ, 0) + '$.',
      [S.write(L1), S.create(r1.segs, { dur: 1.2 }), S.lag(S.write(r1.labs), 0.2, 0.8), S.write(v1, { delay: 1.6 })]);
    S.step('Nhưng mỗi tải có độ bất định khác nhau, nên nhân với <b>hệ số tải trọng</b> $\\gamma$ (Cường độ I): tải càng khó đoán, $\\gamma$ càng lớn.',
      [S.write(L2), S.create(r2.segs, { dur: 1.2 }), S.lag(S.write(r2.labs), 0.2, 0.8), S.write(gam, { delay: 0.8 }), S.write(v2, { delay: 1.6 })], { wait: 1 });
    S.step('$M_u = 1{,}25\\cdot 3000 + 1{,}5\\cdot 500 + 1{,}75\\cdot 2500 = ' + f(Mu, 0) + '$ kN·m: thanh dài ra rõ rệt.',
      [S.indicate(v2, { dur: 1.2 })]);
    S.step('Về phía sức kháng: sức kháng danh định nhân với <b>hệ số sức kháng</b> $\\varphi$, được $\\varphi R_n = ' + f(phiRn, 0) + '$ kN·m.',
      [S.fadeOut(gam, { dur: 0.3 }), S.write(L3), S.create(cap, { dur: 1.2 }), S.create(cl, { delay: 0.8 }), S.write(v3, { delay: 1.2 })]);
    S.step('Điều kiện thiết kế: tác dụng đã nhân hệ số <b>không vượt</b> sức kháng đã nhân hệ số: $' + f(Mu, 0) + ' \\le ' + f(phiRn, 0) + '$ – đạt.',
      [S.write(eq), S.write(ok, { delay: 0.5 }), S.indicate(cap, { delay: 0.8 })], { wait: 1 });
    S.step('Nếu là cầu <b>quan trọng</b>, $\\eta_I = 1{,}05$: tác dụng nhân thêm 1,05 thành $' + f(Mu * eta, 0) + '$ kN·m, vượt $\\varphi R_n$ – phải tăng mặt cắt hoặc cốt thép.',
      [S.write(L4), S.create(r4.segs, { dur: 1.2 }), S.lag(S.write(r4.labs), 0.2, 0.8), S.write(v4, { delay: 1.6 }), S.write(bad, { delay: 2 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> $\\eta\\sum\\gamma_i Q_i \\le \\varphi R_n$ – toàn bộ bảng tính cầu chỉ xoay quanh bất đẳng thức này.',
      [S.indicate(eq, { dur: 1.2 })], { wait: 1.5 });
  }
});
