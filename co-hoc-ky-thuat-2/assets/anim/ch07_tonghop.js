/* Hoạt hình ch07 bài 3: cần trục — ổn định rồi lực trong đoạn giàn đầu cần. */
GeoAnim.register('ch07_tonghop', {
  bbox: [-9, 6, 13, -7],
  build: function (S, K) {
    var G = 120, E = 2, a = 5, s = 0.7, P = S.value(0), Q = S.value(40);
    var b = 10, y0 = -3.6;
    var ND = function () { return (G * E + P.s.v * (14 + E) - Q.s.v * (6 - E)) / (2 * E); };
    var NC = function () { return G + Q.s.v + P.s.v - ND(); };
    var box = function (x0, y1, x1, y2, col) { return S.polygon([[x0, y1], [x1, y1], [x1, y2], [x0, y2]], { color: col || K.white, fill: K.grey, fillOpacity: 0.25, width: 2.5 }); };
    var xa = -6 * s, xb = 14 * s;
    var dat = S.segment([-3.2, y0], [3.2, y0], { color: K.grey, width: 4 });
    var de = box(-E * s, y0, E * s, y0 + 0.5), than = box(-0.3, y0 + 0.5, 0.3, 2.2), can = box(xa - 0.4, 2.2, xb + 0.2, 2.65), dt = box(xa - 0.55, 1.35, xa + 0.55, 2.2);
    var moc = S.segment([xb, 2.2], [xb, 1.0], { color: K.grey, width: 2 });
    var fG = S.arrow([0, 0.8], [0, -1.1], { color: K.blue, width: 6 }), tG = S.tex([2.3, -0.2], 'G = 120', { color: K.blue });
    var fQ = S.arrow([xa, 1.35], function () { return [xa, 1.35 - 0.6 - Q.s.v / 45]; }, { color: K.blue, width: 6 });
    var tQ = S.tex([xa, -1.5], function () { return 'Q = ' + S.fmt(Q.s.v, 0); }, { color: K.blue });
    var coP = function () { return P.s.v > 0.5; };
    var fP = S.arrow([xb, 1.0], function () { return [xb, 1.0 - 0.6 - P.s.v / 30]; }, { color: K.blue, width: 6, visible: coP });
    var tP = S.tex([xb - 0.2, -1.5], function () { return 'P = ' + S.fmt(P.s.v, 0); }, { color: K.blue });
    var mui = function (x, f) { return S.arrow(function () { return [x, y0 - 0.3 - f() / 90]; }, [x, y0 - 0.1], { color: K.orange, width: 6, visible: function () { return f() > 1; } }); };
    var fC = mui(-E * s, NC), fD = mui(E * s, ND);
    var tC = S.tex([-4.2, -5.0], function () { return 'N_C = ' + S.fmt(NC(), 0); }, { color: K.orange });
    var tD = S.tex([4.2, -5.0], function () { return 'N_D = ' + S.fmt(ND(), 0); }, { color: K.orange });
    var nC = S.tex([-2, y0 + 1], 'C', { color: K.white }), nD = S.tex([2, y0 + 1], 'D', { color: K.white });
    var ct = S.tex([2, 4.6], 'a = 6\\text{ m},\\ b = 14\\text{ m},\\ \\text{lực tính bằng kN}', { color: K.muted });
    var het = [dat, de, than, can, dt, moc, fG, tG, fQ, tQ, fP, tP, fC, fD, tC, tD, nC, nD, ct];
    S.step('Cần trục đứng trên hai chân $C$, $D$. Đối trọng $Q$ đặt phía sau.', [S.create([dat, de, than, can, dt, moc]), S.write([nC, nD, ct], { delay: 1 }), S.create([fG, fQ], { delay: 1.2 }), S.write([tG, tQ], { delay: 1.6 })]);
    S.step('Chưa treo tải, hai chân chia nhau đỡ: chân phía đối trọng gánh nhiều hơn.', [S.show([fC, fD]), S.write([tC, tD])]);
    S.step('Treo tải $P = 30$ kN: lực dồn sang chân $D$, chân $C$ nhẹ đi.', [S.show(fP), S.write(tP), S.set(P, { v: 30 }, { dur: 2.5 })], { wait: 1 });
    S.step('Giảm đối trọng còn $15$ kN: $N_C = 0$. Cần trục <b>sắp lật</b> về phía tải.', [S.set(Q, { v: 15 }, { dur: 2.5 }), S.indicate(tC, { delay: 2.5 })], { wait: 1 });
    S.step('Bỏ tải và tăng đối trọng lên $60$ kN: $N_D = 0$, sắp lật về phía sau.', [S.set(P, { v: 0 }, { dur: 1.2 }), S.hide(tP), S.set(Q, { v: 60 }, { dur: 2.5, delay: 1.2 }), S.indicate(tD, { delay: 3.7 })], { wait: 1 });
    S.step('Vậy phải chọn $15 \\le Q \\le 60$ kN. Ta lấy $Q = 40$ kN.', [S.set(Q, { v: 40 }, { dur: 1.5 })], { wait: 1 });
    /* giàn đầu cần */
    var k = 2, o = [-5, -2], N = function (x, y) { return [o[0] + x * k, o[1] + y * k]; };
    var A = N(0, 0), B = N(0, 2), C = N(3, 0), Dn = N(3, 2), En = N(6, 0);
    var th = [[A, B], [A, C], [B, C], [B, Dn], [C, Dn], [C, En], [Dn, En]].map(function (p) { return S.segment(p[0], p[1], { color: K.white, width: 5 }); });
    var ten = [[A, 'A', -0.8, 0], [B, 'B', -0.8, 0], [C, 'C', -0.3, -0.8], [Dn, 'D', 0, 0.8], [En, 'E', 0.8, 0.3]].map(function (p) { return S.point(p[0], { color: K.white, label: p[1], labelDir: [p[2], p[3]] }); });
    var fE = S.arrow(En, [En[0], En[1] - 2], { color: K.blue, width: 6 }), tE = S.tex([En[0] + 1.4, En[1] - 1.4], '30\\text{ kN}', { color: K.blue });
    var sDE = S.segment(Dn, En, { color: K.green, width: 9 }), sCE = S.segment(C, En, { color: K.red, width: 9 });
    var vDE = S.tex([4.6, 1.9], 'N_{DE} = 54{,}1\\ (\\text{kéo})', { color: K.green }), vCE = S.tex([3.6, -2.8], 'N_{CE} = -45\\ (\\text{nén})', { color: K.red });
    var buoc = S.tex([2, -5.4], '\\text{ổn định} \\rightarrow \\text{phản lực} \\rightarrow \\text{lực trong thanh}', { color: K.yellow, size: 1.1 });
    S.step('Bài tiếp theo: phóng to đoạn đầu cần. Đó là một <b>giàn</b>, tải đặt ở nút $E$.', [S.fadeOut(het), S.create(th, { delay: 0.8 }), S.show(ten, { delay: 1.4 }), S.create(fE, { delay: 1.8 }), S.write(tE, { delay: 2.2 })]);
    S.step('Tách nút $E$: thanh $DE$ chịu kéo, thanh $CE$ chịu nén.', [S.create([sDE, sCE]), S.write([vDE, vCE], { delay: 0.8 })]);
    S.step('Một bài lớn là chuỗi bài nhỏ. Lực tìm được ở bước trước là đề bài của bước sau.', [S.write(buoc)], { wait: 1.5 });
  }
});
