/* Hoạt hình ch06 bài 1: nghiệm của bất phương trình 5x + 8y <= 40, thử điểm, ràng buộc nguyên không âm */
GeoAnim.register('ch06_nghiem_bpt_hai_an', {
  bbox: [-1.5, 7, 10.5, -2], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return (40 - 5 * x) / 8; };
    var ok = function (x, y) { return 5 * x + 8 * y <= 40; };
    var line = S.segment([-1.5, f(-1.5)], [10.5, f(10.5)], { color: K.blue, width: 3 });
    var half = S.polygon([[-1.5, f(-1.5)], [10.5, f(10.5)], [10.5, -2], [-1.5, -2]], { color: K.blue, fill: K.blue, fillOpacity: 0.16, width: 0 });
    var eq = S.tex([8.1, 6.3], '5x + 8y \\le 40', { color: K.blue, size: 1.1 });
    var P = S.point([3, 2], { color: K.green, r: 6, label: 'P(3;2)', labelDir: [0.1, 0.55] });
    var Q = S.point([4, 3], { color: K.red, r: 6, label: 'Q(4;3)', labelDir: [0.1, 0.55] });
    var tp = S.tex([8.1, 5.4], '5\\cdot 3 + 8\\cdot 2 = ' + (5 * 3 + 8 * 2) + ' \\le 40', { color: K.green, size: 0.9 });
    var tq = S.tex([8.1, 4.6], '5\\cdot 4 + 8\\cdot 3 = ' + (5 * 4 + 8 * 3) + ' > 40', { color: K.red, size: 0.9 });
    var t = S.value(1);
    var R = S.point(function () { return [t.s.v, 3.9]; }, { r: 6, color: function () { return ok(t.s.v, 3.9) ? K.green : K.red; } });
    var tr = S.tex([8.1, 5.4], function () { var v = 5 * t.s.v + 8 * 3.9; return '5x + 8y = ' + S.fmt(v, 1) + (v <= 40 ? ' \\le 40' : ' > 40'); }, { size: 0.9, color: function () { return ok(t.s.v, 3.9) ? K.green : K.red; } });
    var dots = [], row = [], x, y, n = 0, xm = Math.floor((40 - 8 * 2) / 5);
    for (y = 0; y <= 5; y++) for (x = 0; x <= 8; x++) if (ok(x, y)) { n++; var d = S.point([x, y], { color: K.green, r: 4 }); dots.push(d); if (y === 2) row.push(d); }
    var cnt = S.tex([8.1, 5.4], 'x, y \\in \\mathbb{N}:\\ ' + n + '\\text{ nghiệm}', { color: K.green, size: 0.95 });
    var rw = S.tex([8.1, 4.6], 'y = 2 \\Rightarrow x \\le ' + xm, { color: K.yellow, size: 1 });
    var fin = S.tex([7.6, 3.6], '\\text{thay số, so sánh}', { color: K.yellow, size: 0.9 });

    S.step('Có $40$ nghìn đồng để mua bút ($5$ nghìn/cây) và vở ($8$ nghìn/quyển). Với $x$ bút, $y$ vở: $5x + 8y \\le 40$. Mỗi điểm $(x;y)$ là một phương án.',
      [S.write(eq), S.create(line, { dur: 1.6 })]);
    S.step('Đường thẳng $5x + 8y = 40$ chia mặt phẳng làm hai nửa. Nghiệm nằm ở một nửa (kể cả đường biên vì có dấu $\\le$).',
      [S.fadeIn(half, { dur: 1.4 })]);
    S.step('Thử $P(3;2)$: $5\\cdot 3 + 8\\cdot 2 = 31 \\le 40$ đúng, nên $P$ là nghiệm. Thử $Q(4;3)$: $44 > 40$ sai, $Q$ không là nghiệm.',
      [S.create(P), S.write(tp, { delay: 0.3 }), S.create(Q, { delay: 1.6 }), S.write(tq, { delay: 1.9 })], { wait: 1 });
    S.step('Kéo một điểm đi ngang: điểm xanh khi $5x + 8y \\le 40$, chuyển đỏ ngay khi vượt đường biên.',
      [S.fadeOut([tp, tq, P, Q], { dur: 0.4 }), S.fadeIn([R, tr], { delay: 0.4 }), S.set(t, { v: 8.2, dur: 5, delay: 0.8, ease: 'linear' })]);
    S.step('Trong tình huống này, $x$ và $y$ còn phải là số nguyên không âm. Ràng buộc đó chỉ giữ lại ' + n + ' điểm nguyên trong miền.',
      [S.fadeOut([R, tr], { dur: 0.4 }), S.lag(S.fadeIn(dots, { scale: 0.3, dur: 0.4 }), 0.06, 0.4), S.write(cnt, { delay: 1.5 })]);
    S.step('Cố định $y = 2$ (mua $2$ quyển vở): $5x + 16 \\le 40$ nên $x \\le ' + xm + '$. Có ' + (xm + 1) + ' phương án.',
      [S.fadeOut(cnt, { dur: 0.3 }), S.set(row, { color: K.yellow, dur: 0.6, delay: 0.3 }), S.write(rw, { delay: 0.8 })]);
    S.step('<b>Tóm lại:</b> thay $(x_0;y_0)$ vào vế trái rồi so sánh với $c$; cặp số phải thỏa mọi bất phương trình và mọi ràng buộc mới là nghiệm.',
      [S.write(fin), S.indicate(row, { dur: 1.2 })], { wait: 1.5 });
  }
});
