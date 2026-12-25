/* Hoạt hình ch08 bài 1: thanh treo, đổi tải, đường kính, vật liệu; đồng hồ hệ số an toàn. */
GeoAnim.register('ch08_b1', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = S.value(30), d = S.value(20), sy = S.value(240);
    var sig = function () { return P.s.v * 1000 / (Math.PI * d.s.v * d.s.v / 4); };
    var n = function () { return sy.s.v / sig(); };
    var tran = CO.anim(S, CO.shape.fixed([-5, 4], 1.6, 270), { color: K.grey });
    var w = function () { return d.s.v / 40; };
    var thanh = S.polygon(function () { return [[-5 - w(), 4], [-5 + w(), 4], [-5 + w(), -0.8], [-5 - w(), -0.8]]; }, { color: K.white, fill: K.grey, fillOpacity: 0.3 });
    var tai = S.arrow([-5, -0.8], function () { return [-5, -1.5 - P.s.v / 30]; }, { color: K.blue, width: 6 });
    var tP = S.tex([-3.5, -2.2], function () { return 'P = ' + S.fmt(P.s.v, 0) + '\\ \\text{kN}'; }, { color: K.blue });
    var td = S.tex([-4.3, 2], function () { return 'd = ' + S.fmt(d.s.v, 0) + '\\ \\text{mm}'; }, { color: K.white, anchor: 'left' });
    var ts = S.tex([1.6, 3.6], function () { return '\\sigma = P/A = ' + S.fmt(sig(), 0) + '\\ \\text{MPa}'; }, { color: K.blue, size: 1.15 });
    var tgh = S.tex([1.6, 2.4], function () { return '\\sigma_{gh} = ' + S.fmt(sy.s.v, 0) + '\\ \\text{MPa}'; }, { color: K.red, size: 1.15 });
    /* đồng hồ nửa vòng: n từ 0 đến 4 */
    var c = [1.6, -2.2], R = 2.6, goc = function (v) { return 180 - 45 * Math.max(0, Math.min(4, v)); };
    var cung = [S.arc(c, R, 135, 180, { color: K.red, width: 12 }), S.arc(c, R, 90, 135, { color: K.orange, width: 12 }), S.arc(c, R, 0, 90, { color: K.green, width: 12 })];
    var so = [0, 1, 2, 3, 4].map(function (v) { var a = goc(v) * Math.PI / 180; return S.tex([c[0] + 3.15 * Math.cos(a), c[1] + 3.15 * Math.sin(a)], '' + v, { color: K.muted, size: 0.9 }); });
    var kim = S.arrow(c, function () { var a = goc(n()) * Math.PI / 180; return [c[0] + 2.3 * Math.cos(a), c[1] + 2.3 * Math.sin(a)]; }, { color: K.yellow, width: 5 });
    var tn = S.tex([1.6, -3.2], function () { return 'n = \\sigma_{gh}/\\sigma = ' + S.fmt(n(), 2); }, { color: K.yellow, size: 1.3 });
    var kl = S.tex([1.6, -4.4], 'n \\ge [n] \\iff \\sigma \\le [\\sigma] = \\sigma_{gh}/[n]', { color: K.green, size: 1.05 });
    S.step('Một thanh thép $d = 20$ mm treo tải $30$ kN.', [S.create(tran), S.create(thanh), S.create(tai, { delay: 0.6 }), S.write(tP, { delay: 0.8 }), S.write(td, { delay: 0.8 })]);
    S.step('Ứng suất làm việc là $\\sigma = P/A$. Thép này chảy ở $240$ MPa.', [S.write(ts), S.write(tgh, { delay: 0.8 })]);
    S.step('<b>Hệ số an toàn</b> cho biết còn dư bao nhiêu lần trước khi hỏng. Kim đồng hồ chỉ $n$.', [S.create(cung), S.fadeIn(so), S.create(kim, { delay: 0.8 }), S.write(tn, { delay: 1 })]);
    S.step('Tăng tải lên $60$ kN: ứng suất gấp đôi, $n$ còn một nửa, rơi vào vùng đáng lo.', [S.set(P, { v: 60 }, { dur: 2.5 })], { wait: 1 });
    S.step('Tăng đường kính lên $28$ mm: diện tích tăng theo $d^2$, $n$ hồi phục.', [S.set(d, { v: 28 }, { dur: 2.5 })], { wait: 1 });
    S.step('Đổi sang thép cường độ cao $\\sigma_{ch} = 400$ MPa: ứng suất giữ nguyên, ngưỡng hỏng cao hơn.', [S.set(sy, { v: 400 }, { dur: 2 }), S.indicate(tgh)], { wait: 1 });
    S.step('Thiết kế đạt khi $n \\ge [n]$, nghĩa là ứng suất không vượt ứng suất cho phép.', [S.write(kl), S.indicate(tn)], { wait: 1.5 });
  }
});
