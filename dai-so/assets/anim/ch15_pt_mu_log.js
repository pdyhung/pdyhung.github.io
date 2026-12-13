/* Hoạt hình ch15 bài 6: giải 200·0,85^t = 50 bằng lô-ga-rit; giải log5(2x+5) = 2 bằng chuyển sang dạng mũ */
GeoAnim.register('ch15_pt_mu_log', {
  bbox: [-2.2, 11.5, 15.4, -1.8], axes: true,
  build: function (S, K) {
    var U = 20; // 1 đơn vị trục đứng = 20 mg
    var A = function (t) { return 200 * Math.pow(0.85, t) / U; };
    var ts = Math.log(0.25) / Math.log(0.85);
    var ylabs = [50, 100, 150, 200].map(function (v) { return S.tex([-1.1, v / U], String(v), { color: K.muted, size: 0.75 }); });
    var xlabs = [2, 4, 6, 8, 10, 12, 14].map(function (k) { return S.tex([k, -0.7], String(k), { color: K.muted, size: 0.75 }); });
    var unit = S.text([-0.3, 11.0], 'mg', { color: K.muted, size: 0.8 });
    var tg = S.tex([14.7, -0.7], 'h', { color: K.muted, size: 0.8 });
    var g = S.graph(A, 0, 14.5, { color: K.blue, width: 3 });
    var gl = S.tex([3.6, 8.6], 'A(t) = 200 \\cdot 0{,}85^t', { color: K.blue, size: 0.95 });
    var P0 = S.point([0, 10], { color: K.blue, r: 5 });
    var hl = S.segment([0, 2.5], [14.5, 2.5], { color: K.orange, width: 2.5 });
    var hlab = S.tex([12.6, 3.3], '50\\ \\text{mg}', { color: K.orange, size: 0.85 });
    var P = S.point([ts, 2.5], { color: K.yellow, r: 7 });
    var dr = S.segment([ts, 2.5], [ts, 0], { color: K.yellow, dash: 6, width: 2 });
    var tq = S.tex([ts, -1.25], 't = \\,?', { color: K.yellow, size: 0.95 });
    var t = S.value(0);
    var Q = S.point(function () { return [t.s.v, A(t.s.v)]; }, { color: K.teal, r: 6 });
    var rd = S.tex([9.5, 10.1], function () { return 't = ' + S.fmt(t.s.v, 2) + ':\\ A = ' + S.fmt(A(t.s.v) * U, 1) + '\\ \\text{mg}'; }, { color: K.teal, size: 0.85 });
    var s1 = S.tex([10.3, 8.4], '200 \\cdot 0{,}85^t = 50', { color: K.white, size: 1 });
    var s2 = S.tex([10.3, 7.1], '0{,}85^t = 0{,}25', { color: K.white, size: 1 });
    var s3 = S.tex([10.3, 5.8], 't = \\dfrac{\\ln 0{,}25}{\\ln 0{,}85}', { color: K.yellow, size: 1.05 });
    var s4 = S.tex([10.3, 4.4], 't \\approx ' + S.fmt(ts, 2) + '\\ \\text{giờ}', { color: K.yellow, size: 1.1 });
    var y1 = S.tex([10.3, 8.4], '\\log_5 (2x + 5) = 2', { color: K.purple, size: 1 });
    var y2 = S.tex([10.3, 7.1], '2x + 5 = 5^2 = 25', { color: K.purple, size: 1 });
    var y3 = S.tex([10.3, 5.8], 'x = ' + (25 - 5) / 2, { color: K.yellow, size: 1.1 });
    var y4 = S.tex([10.3, 4.5], '\\text{thử: } 2 \\cdot 10 + 5 = 25 > 0,\\ \\log_5 25 = ' + Math.round(Math.log(25) / Math.log(5)), { color: K.green, size: 0.8 });
    var both = S.tex([10.3, 3.9], '\\text{mũ} \\leftrightarrow \\text{lô-ga-rit}', { color: K.yellow, size: 0.95 });
    var grp = [g, gl, P0, hl, hlab, P, dr, tq, Q, rd, ylabs, xlabs, unit, tg].flat ? null : null;

    S.step('Một người uống $200$ mg thuốc, mỗi giờ lượng thuốc trong máu giảm $15\\%$: $A(t) = 200 \\cdot 0{,}85^t$.',
      [S.fadeIn(ylabs.concat(xlabs, [unit, tg])), S.create(g, { dur: 1.8 }), S.create(P0), S.write(gl, { delay: 1.2 })]);
    S.step('Bao lâu thì chỉ còn $50$ mg? Kẻ đường ngang $y = 50$: nghiệm là hoành độ giao điểm.',
      [S.create(hl), S.write(hlab, { delay: 0.5 }), S.create(P, { delay: 1 }), S.create(dr, { delay: 1.3 }), S.write(tq, { delay: 1.6 })]);
    S.step('Đặt $200 \\cdot 0{,}85^t = 50$, chia hai vế cho $200$: $0{,}85^t = 0{,}25$. Hai vế <b>không</b> đưa được về cùng cơ số.',
      [S.write(s1), S.write(s2, { delay: 1.4 })]);
    S.step('Lô-ga-rit là “số mũ cần tìm”, nên $0{,}85^t = 0{,}25 \\iff t = \\log_{0{,}85} 0{,}25 = \\dfrac{\\ln 0{,}25}{\\ln 0{,}85}$ (đổi cơ số).',
      [S.write(s3, { dur: 1.4 }), S.indicate(s2, { delay: 0.5 })]);
    S.step('Máy tính cho $t \\approx ' + S.fmt(ts, 2) + '$ giờ. Cho điểm chạy theo đồ thị để thử lại: tại đó $A$ đúng bằng $50$ mg.',
      [S.write(s4), S.fadeIn([Q, rd], { delay: 0.5 }), S.set(t, { v: ts, dur: 3.5, delay: 0.8, ease: 'inOut' })], { wait: 0.6 });
    S.step('Chiều ngược lại: phương trình lô-ga-rit, ví dụ $\\log_5 (2x + 5) = 2$. Chuyển sang dạng mũ: $2x + 5 = 5^2$.',
      [S.fadeOut([s1, s2, s3, s4]), S.write(y1, { delay: 0.8 }), S.write(y2, { delay: 2 })]);
    S.step('Giải ra $x = 10$; nhớ <b>thử lại</b> điều kiện đối số $2x + 5 > 0$ — thỏa.',
      [S.write(y3), S.write(y4, { delay: 1 })], { wait: 0.5 });
    S.step('<b>Tóm lại:</b> $b^u = k \\iff u = \\log_b k$. Mũ cần lô-ga-rit để giải, lô-ga-rit cần mũ để giải, rồi luôn thử lại.',
      [S.fadeOut([y1, y2, y3, y4]), S.write(both, { delay: 0.8 }), S.indicate(both, { delay: 1.8 }), S.indicate(P, { delay: 1.8 })], { wait: 1.2 });
  }
});
