/* Hoạt hình ch01 bài 4: ba lực đồng quy trượt song song thành đa giác lực; đổi thứ tự vẫn cùng hợp lực. 1 đơn vị hình = 100 N. */
GeoAnim.register('ch01_da_giac', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-5, -0.6], F = [[4, 1], [-1, 3], [3.5, -1.5]], R = CO.add.apply(null, F), mau = [K.blue, K.teal, K.purple];
    var E = CO.add(O, R), B = F.map(function () { return [S.value(O[0]), S.value(O[1])]; });                             // B[i]: gốc hiện thời của mũi tên i
    var goc = function (i) { return function () { return [B[i][0].s.v, B[i][1].s.v]; }; }, ngon = function (i) { return function () { return CO.add(goc(i)(), F[i]); }; };
    var doi = function (i, p, o) { return [S.set(B[i][0], { v: p[0] }, o), S.set(B[i][1], { v: p[1] }, o)]; };
    var mt = F.map(function (f, i) { return S.arrow(goc(i), ngon(i), { color: mau[i], width: 6 }); });
    var nh = F.map(function (f, i) { var u = CO.unit(f), q = i === 1 ? -0.45 : i === 0 ? -0.42 : 0.42; return S.tex(function () { if (i === 0) q = goc(0)()[0] > O[0] + 0.5 ? 0.42 : -0.42; return CO.add(CO.add(goc(i)(), CO.mul(0.55, f)), [-u[1] * q, u[0] * q]); }, '\\vec F_' + (i + 1), { color: mau[i], size: 0.85 }); });
    var bong = F.map(function (f, i) { return S.arrow(O, CO.add(O, f), { color: mau[i], width: 2, dash: 6 }); });
    var dO = S.point(O, { color: K.white, r: 6 }), dE = S.point(E, { color: K.yellow, r: 7 }), mR = S.arrow(O, E, { color: K.green, width: 8 }), nR = S.tex(CO.add(CO.add(O, CO.mul(0.22, R)), [-0.2, 0.55]), '\\vec F_R', { color: K.green, size: 1 });
    var mR2 = S.arrow(CO.add(E, [0.12, -0.3]), CO.add(O, [0.12, -0.3]), { color: K.red, width: 6 });
    var so = function (x) { return S.fmt(100 * x, 0); }, tong = function (j) { return F.map(function (f, i) { return (i ? (f[j] < 0 ? ' - ' : ' + ') : '') + so(Math.abs(f[j])); }).join(''); };
    var T = function (y, t, m, z) { return S.tex([5.1, y], t, { color: m || K.white, size: z || 0.75 }); };
    var t1 = T(-1.6, '\\sum F_x = ' + tong(0) + ' = ' + so(R[0])), t2 = T(-2.5, '\\sum F_y = ' + tong(1) + ' = ' + so(R[1])), t3 = T(-3.4, 'F_R = \\sqrt{' + so(R[0]) + '^2 + ' + so(R[1]) + '^2} \\approx ' + S.fmt(100 * CO.len(R), 0) + '\\text{ N}', K.green);
    var fin = S.tex([0, 4.4], '\\vec F_R = \\vec F_1 + \\vec F_2 + \\vec F_3', { color: K.yellow, size: 1.1 });
    S.step('Ba sợi cáp cùng kéo một điểm. Điểm ấy bị kéo về đâu?', [S.create(dO), S.lag(mt.map(function (m) { return S.create(m); }), 0.5, 0.4), S.lag(nh.map(function (m) { return S.write(m); }), 0.5, 0.9)]);
    S.step('Vectơ không phụ thuộc chỗ vẽ. Ta dời $\\vec F_2$ song song, đặt gốc của nó vào ngọn của $\\vec F_1$.', [S.fadeIn(bong[1])].concat(doi(1, CO.add(O, F[0]), { delay: 0.4, dur: 1.6 })));
    S.step('Dời tiếp $\\vec F_3$ vào ngọn của $\\vec F_2$. Ba mũi tên nối đuôi nhau thành một đường gấp khúc.', [S.fadeIn(bong[2])].concat(doi(2, CO.add(O, CO.add(F[0], F[1])), { delay: 0.4, dur: 1.6 }), [S.create(dE, { delay: 2 })]));
    S.step('Đi thẳng từ điểm đầu tới điểm cuối: đó chính là <b>hợp lực</b> $\\vec F_R$.', [S.create(mR, { dur: 1.3 }), S.write(nR, { delay: 0.9 })]);
    S.step('Đổi thứ tự: $\\vec F_3$ trước, rồi $\\vec F_2$, rồi $\\vec F_1$. Đường đi khác hẳn, điểm cuối vẫn thế.', [S.fadeOut(bong.slice(1))].concat(doi(2, O, { delay: 0.3, dur: 1.4 }), doi(1, CO.add(O, F[2]), { delay: 0.3, dur: 1.4 }), doi(0, CO.add(O, CO.add(F[2], F[1])), { delay: 0.3, dur: 1.4 }), [S.indicate(dE, { delay: 1.9 })]));
    S.step('Khi tính toán, ta cộng riêng từng phương: các phần ngang với nhau, các phần đứng với nhau.', [S.write(t1), S.write(t2, { delay: 0.8 }), S.write(t3, { delay: 1.7 })]);
    S.step('Nếu thêm một lực ngược hẳn với $\\vec F_R$, đường gấp khúc <b>khép kín</b> và hợp lực bằng $\\vec 0$. Chương 2 bắt đầu từ ý này.', [S.create(mR2, { dur: 1.4 })]);
    S.step('Tóm lại: nối đuôi để hiểu, cộng thành phần để tính.', [S.fadeOut(mR2), S.write(fin), S.indicate(fin, { delay: 1.6 })], { wait: 1 });
  }
});
