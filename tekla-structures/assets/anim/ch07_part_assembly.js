/* Hoạt hình ch07 bài 1: part -> assembly -> main part -> part mark / assembly mark (prefix + số thứ tự) */
GeoAnim.register('ch07_part_assembly', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function poly(loc, off, o) { return S.polygon(loc.map(function (p) { return [p[0] + off[0], p[1] + off[1]]; }), o); }
    var colL = [[0, 0], [0.8, 0], [0.8, 5], [0, 5]];
    var baseL = [[0, 0], [2.8, 0], [2.8, 0.4], [0, 0.4]];
    var sRL = [[0, 0], [0.8, 0], [0, 1]], sLL = [[0, 0], [0.8, 0], [0.8, 1]];
    var col = poly(colL, [-6.8, -2], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var base = poly(baseL, [-5, -4.3], { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 3 });
    var sR = poly(sRL, [-4.3, -0.5], { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var sL = poly(sLL, [-2.8, -0.5], { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var lc = S.tex([-6.4, 3.7], 'H300\\text{-}1', { color: K.blue, size: 0.85 });
    var lb = S.tex([-3.6, -3.4], 'P16\\text{-}1', { color: K.orange, size: 0.85 });
    var ls = S.tex([-3.5, 1.0], 'S8\\text{-}1\\ (\\times 2)', { color: K.green, size: 0.85 });
    var cnt = S.tex([-2.2, 4.2], '4\\ \\text{part rời}', { color: K.white, size: 0.95 });
    var out = S.polygon([[1.4, 3.3], [4.6, 3.3], [4.6, -2.6], [1.4, -2.6]], { color: K.yellow, width: 2.5, dash: 8, fillOpacity: 0 });
    var mp = S.tex([6.3, 1.0], '\\text{main part}', { color: K.yellow, size: 0.8 });
    var mpa = S.arrow([5.3, 1.0], [3.5, 1.0], { color: K.yellow, width: 2 });
    var am = S.tex([3.0, 3.9], 'SC\\text{-}1', { color: K.yellow, size: 1.1 });
    var w1 = S.tex([-7.6, 3.4], '\\text{part mark} = \\text{prefix} + \\text{số thứ tự}', { color: K.white, size: 0.8, anchor: 'left' });
    var w2 = S.tex([-7.6, 2.4], 'H300\\text{-}\\ +\\ 1\\ =\\ H300\\text{-}1', { color: K.blue, size: 0.9, anchor: 'left' });
    var w3 = S.tex([-7.6, 0.9], '\\text{assembly mark: prefix của main part}', { color: K.white, size: 0.8, anchor: 'left' });
    var w4 = S.tex([-7.6, -0.1], 'SC\\text{-}\\ +\\ 1\\ =\\ SC\\text{-}1', { color: K.yellow, size: 0.9, anchor: 'left' });
    var series = [{ p: 'H300', n: 4 }, { p: 'H350', n: 2 }];
    var total = series.reduce(function (a, s) { return a + s.n; }, 0);
    var sr = series.map(function (s, i) {
      return S.tex([-7.6, -1.5 - i * 0.9], '\\text{cột } ' + s.p + '\\ \\times ' + s.n + '\\ \\to\\ SC\\text{-}' + (i + 1), { color: i ? K.pink : K.teal, size: 0.85, anchor: 'left' });
    });
    var srn = S.tex([-7.6, -3.5], '\\text{' + total + ' cột} \\to ' + series.length + '\\ \\text{assembly mark}', { color: K.yellow, size: 0.85, anchor: 'left' });

    S.step('Trong mô hình có những <b>part</b> rời: thân cột, bản đế, sườn tăng cứng. Mỗi part là một chi tiết thép đơn lẻ.',
      [S.lag([S.create(col), S.create(base), S.create(sR), S.create(sL)], 0.3), S.lag([S.write(lc), S.write(lb), S.write(ls)], 0.3, 1.2)]);
    S.step('Đếm được $4$ part, mỗi loại part có một dòng trong Part list.', [S.write(cnt)]);
    S.step('Ở xưởng, các part này được <b>hàn với nhau</b> thành một khối để vận chuyển và lắp dựng.',
      [S.fadeOut([lc, lb, ls, cnt], { dur: 0.5 }), S.shift(col, [9.4, 0], { dur: 2 }), S.shift(base, [6.6, 1.9], { dur: 2 }),
       S.shift(sR, [7.7, -1.5], { dur: 2 }), S.shift(sL, [4.6, -1.5], { dur: 2 })]);
    S.step('Khối đó là một <b>assembly</b>. Part chính của nó, ở đây là thân cột, gọi là <b>main part</b>.',
      [S.create(out), S.set(col, { fillOpacity: 0.6 }), S.write(mp, { delay: 0.5 }), S.create(mpa, { delay: 0.5 })]);
    S.step('Mỗi part có <b>part mark</b> = prefix + số thứ tự, ví dụ prefix $H300\\text{-}$ ghép với số $1$ cho $H300\\text{-}1$.',
      [S.write(w1), S.write(w2, { delay: 1 })]);
    S.step('Assembly lấy <b>prefix và start number từ main part</b>: prefix $SC\\text{-}$ nên mark là $SC\\text{-}1$.',
      [S.write(w3), S.write(w4, { delay: 1 }), S.write(am, { delay: 1 })]);
    S.step('Hai part cùng prefix và start number nằm cùng một chuỗi: ' + total + ' cột giống nhau chung một số, khác cỡ thì sang số tiếp theo.',
      [S.lag(sr.map(function (t) { return S.write(t); }), 0.8), S.write(srn, { delay: 2 })]);
    S.step('<b>Tóm lại:</b> part rời hàn thành assembly; mark = prefix + số thứ tự; assembly lấy prefix từ main part.',
      [S.indicate(am, { dur: 1.2 }), S.indicate(w4, { delay: 0.5, dur: 1.2 })], { wait: 1.2 });
  }
});
