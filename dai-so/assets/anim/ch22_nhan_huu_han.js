/* Hoạt hình ch22 bài 4: tổng cấp số nhân hữu hạn — mạng xã hội 1 + 3 + 9 + ... và mẹo nhân q rồi trừ */
GeoAnim.register('ch22_nhan_huu_han', {
  bbox: [0, 10, 16, 0],
  build: function (S, K) {
    var n = 6, q = 3, a1 = 1, base = 1.2, sc = 0.017, x0 = 0.8, dx = 1.55, bw = 1.15;
    function a(k) { return a1 * Math.pow(q, k - 1); }
    var Sn = a1 * (1 - Math.pow(q, n)) / (1 - q), q1 = q * Sn;
    var terms = []; for (var i = 1; i <= n; i++) terms.push(a(i));
    var chk = terms.reduce(function (s, x) { return s + x; }, 0);
    if (chk !== Sn) throw new Error('sai tong');
    var cols = [], vals = [], days = [], blocks = [], k, acc = 0;
    var cxl = 12.2, cw = 1.8;
    for (k = 1; k <= n; k++) {
      var xl = x0 + (k - 1) * dx, h = a(k) * sc;
      cols.push(S.polygon([[xl, base], [xl + bw, base], [xl + bw, base + h], [xl, base + h]], { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 2 }));
      vals.push(S.tex([xl + bw / 2, base + h + 0.4], String(a(k)), { color: K.white, size: 0.8 }));
      days.push(S.tex([xl + bw / 2, base - 0.45], 'N' + k, { color: K.orange, size: 0.75 }));
      blocks.push(S.polygon([[cxl, base + acc * sc], [cxl + cw, base + acc * sc], [cxl + cw, base + (acc + a(k)) * sc], [cxl, base + (acc + a(k)) * sc]],
        { color: K.yellow, fill: K.yellow, fillOpacity: 0.3 + 0.08 * (k % 2), width: 1.5 }));
      acc += a(k);
    }
    S.segment([0.3, base], [15.5, base], { color: K.grey, width: 2, show: true });
    var totalLab = S.tex([cxl + cw / 2, base + Sn * sc + 0.5], 'S_6 = ' + Sn, { color: K.yellow, size: 1.1 });
    var l1 = S.tex([6, 9.3], 'S_6 = 1+3+9+27+81+243', { size: 1.05, anchor: 'center' });
    var l2 = S.tex([6, 8.4], '3S_6 = \\;\\;\\;3+9+27+81+243+729', { size: 1.05, color: K.orange });
    var l3 = S.tex([6, 7.5], 'S_6 - 3S_6 = 1 - 729 = ' + (1 - 729), { size: 1.05, color: K.green });
    var l4 = S.tex([6, 6.7], '-2S_6 = ' + (1 - 729) + ' \\Rightarrow S_6 = ' + Sn, { size: 1.15, color: K.yellow });
    var f = S.tex([6, 7.6], 'S_n = \\dfrac{a_1(1-q^n)}{1-q} = \\dfrac{1\\cdot(1-3^6)}{1-3} = ' + Sn, { size: 1.1, color: K.yellow });

    S.step('Một video được chia sẻ: ngày 1 có $1$ người xem mới, và mỗi người chia sẻ cho $3$ người mới vào hôm sau: $1, 3, 9, 27, 81, 243$.',
      [S.lag(S.create(cols, { dur: 0.5 }), 0.3), S.lag(S.fadeIn(vals), 0.3), S.lag(S.fadeIn(days), 0.3)]);
    S.step('Sau 6 ngày, tổng số người xem là bao nhiêu? Ta xếp chồng các cột lại thành một cột tổng.',
      [S.lag(S.create(blocks, { dur: 0.6 }), 0.4), S.write(totalLab, { delay: 3 }), S.write(l1, { delay: 0.3 })]);
    S.step('Cộng 6 số hạng được $' + Sn + '$ — nhưng với 60 ngày thì sao? Cần một công thức. Mẹo: <b>nhân hai vế với $q = 3$</b>.',
      [S.write(l2, { dur: 1.4 })]);
    S.step('Trừ vế với vế: các số hạng ở giữa <b>triệt tiêu</b>, chỉ còn số hạng đầu và số hạng sau cùng.',
      [S.write(l3), S.indicate([l1, l2], { delay: 0.5, color: K.red })]);
    S.step('Suy ra $-2S_6 = ' + (1 - 729) + '$, tức $S_6 = ' + Sn + '$. Khớp với cách cộng trực tiếp!',
      [S.write(l4), S.indicate(totalLab, { delay: 0.8 })]);
    S.step('Tổng quát: $S_n(1-q) = a_1(1-q^n)$. Với $q \\ne 1$: $S_n = \\dfrac{a_1(1-q^n)}{1-q}$.',
      [S.fadeOut([l1, l2, l3, l4], { dur: 0.6 }), S.write(f, { delay: 0.8 })]);
    S.step('<b>Tóm lại:</b> chuỗi nhân hữu hạn có $S_n = \\dfrac{a_1(1-q^n)}{1-q}$ ($q \\ne 1$), còn $q = 1$ thì $S_n = n\\,a_1$.',
      [S.indicate(f, { dur: 1.2 })], { wait: 1.5 });
  }
});
