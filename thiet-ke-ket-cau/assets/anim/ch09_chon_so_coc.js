/* Hoạt hình ch09 bài 4: chọn số cọc n = N / P_tk, làm tròn lên rồi kiểm tra */
GeoAnim.register('ch09_chon_so_coc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var f = function (x, d) { return S.fmt(x, d); };
    var Ptk = 350, x0 = -4.5, loads = [['A', 408], ['B', 650.65], ['C', 1150], ['D', 2676]], ys = [3.6, 2.4, 1.2, 0];
    function box(x, y, w) { return [[x, y - 0.4], [x + w, y - 0.4], [x + w, y + 0.4], [x, y + 0.4]]; }
    var refB = S.polygon(box(x0, -1.5, 1), { color: K.green, fill: K.green, fillOpacity: 0.5, width: 2 });
    var refT = S.tex([x0 + 1.4, -1.5], '1\\ \\text{cọc}=P_{tk}=350\\ \\text{kN}', { size: 0.85, anchor: 'left' });
    var rows = loads.map(function (L, i) {
      var y = ys[i], N = L[1], r = N / Ptk, n = Math.ceil(r), full = Math.floor(r), fr = r - full, blocks = [], j;
      for (j = 0; j < full; j++) blocks.push(S.polygon(box(x0 + j, y, 1), { color: K.green, fill: K.green, fillOpacity: 0.5, width: 2 }));
      var part = S.polygon(box(x0 + full, y, fr), { color: K.orange, fill: K.orange, fillOpacity: 0.6, width: 2 });
      var rest = S.polygon(box(x0 + full, y, 1), { color: K.muted, dash: 6, width: 1.5 });
      var lab = S.tex([-7.8, y], L[0] + ':\\ N=' + f(N, N % 1 ? 2 : 0) + '\\ \\text{kN}', { size: 0.8, anchor: 'left' });
      var rt = S.tex([3.9, y], 'N/P_{tk}=' + f(r, 2), { size: 0.85, anchor: 'left', color: K.orange });
      return { y: y, N: N, r: r, n: n, full: full, blocks: blocks, part: part, rest: rest, lab: lab, rt: rt };
    });
    function rowStep(i, txt) {
      var R = rows[i];
      S.step(txt, [S.fadeIn(R.lab), S.lag(S.fadeIn(R.blocks, { scale: 0.2, dur: 0.4 }), 0.15, 0.3), S.fadeIn([R.rest, R.part], { delay: 0.3 + 0.15 * R.full }), S.write(R.rt, { delay: 0.8 + 0.15 * R.full })]);
    }
    var C = rows[2];
    var chk3 = S.tex([-0.5, -2.7], 'C,\\ 3\\ \\text{cọc}:\\ 1150/3=' + f(1150 / 3, 1) + '>350\\ \\text{(không đạt)}', { color: K.red, size: 0.85 });
    var chk4 = S.tex([-0.5, -3.6], 'C,\\ 4\\ \\text{cọc}:\\ 1150/4=' + f(1150 / 4, 1) + '\\le350\\ \\text{(đạt)}', { color: K.green, size: 0.85 });
    var fin = S.tex([-0.5, -4.5], 'n\\ge N/P_{tk}\\ \\text{rồi kiểm tra}\\ P_i\\le P_{tk}', { color: K.yellow, size: 0.95 });

    S.step('Mỗi cọc 250 chịu được tải thiết kế $P_{tk}=350$ kN. Ta coi nó là một "ô" tải; cột nặng bao nhiêu thì cần bấy nhiêu ô.',
      [S.fadeIn(refB, { scale: 0.2 }), S.write(refT, { delay: 0.6 })]);
    rowStep(0, 'Cột A: $N=408$ kN. Xếp ô $350$ kN: được $1$ ô đầy và dư một phần ô ($408/350=' + f(rows[0].r, 2) + '$).');
    rowStep(1, 'Cột B: $N=650{,}65$ kN, phản lực chân cột đọc từ ETABS (Fz, tổ hợp ULS1): $N/P_{tk}=' + f(rows[1].r, 2) + '$.');
    rowStep(2, 'Cột C: $N=1150$ kN, tỉ số $' + f(rows[2].r, 2) + '$, đã chiếm ba ô và một phần ô thứ tư.');
    rowStep(3, 'Cột D: $N=2676$ kN, tỉ số $' + f(rows[3].r, 2) + '$: cần nhiều cọc nhất.');
    var up = [], rt = [];
    rows.forEach(function (R) {
      up.push(S.transform(R.part, box(x0 + R.full, R.y, 1), { dur: 1.2 }));
      up.push(S.set(R.part, { color: K.green, fill: K.green, dur: 1.2 }));
      up.push(S.fadeOut(R.rest, { dur: 0.5 }));
      rt.push(S.retex(R.rt, 'n=\\lceil' + f(R.r, 2) + '\\rceil=' + R.n, { delay: 0.8 }));
    });
    S.step('Phần dư vẫn phải có thêm một cọc, nên <b>làm tròn lên</b>: $n=\\lceil N/P_{tk}\\rceil$ cho $2,\\ 2,\\ 4,\\ 8$ cọc.', up.concat(rt));
    S.step('Số cọc chỉ là sơ bộ, phải bố trí thật rồi kiểm tra từng cọc. Ví dụ cột C: bố trí 3 cọc thì mỗi cọc gánh $383{,}3$ kN, vượt $350$.',
      [S.indicate(C.blocks.concat([C.part]), { dur: 1 }), S.write(chk3, { delay: 0.5 }), S.write(chk4, { delay: 2.2 })]);
    S.step('<b>Tóm lại:</b> chọn $n\\ge N/P_{tk}$, làm tròn lên, bố trí đài theo hình dạng thực tế rồi kiểm tra $P_i\\le P_{tk}$; đừng làm dư cọc vì tiền cọc rất lớn.',
      [S.write(fin), S.indicate(fin, { delay: 1.2 })], { wait: 1.5 });
  }
});
