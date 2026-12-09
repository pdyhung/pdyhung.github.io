/* Hoạt hình ch11 bài 3: chứng minh hai cột AOC = BOD (c.g.c), suy ra AC = BD; phép quay 180° giải thích vì sao */
GeoAnim.register('ch11_chung_minh_hai_cot', {
  bbox: [-7.5, 5, 11.5, -4.4],
  build: function (S, K) {
    var O = [-3.5, 0], A = [-6, 1.6], B = [-1, -1.6], C = [-5.7, -1.9], D = [-1.3, 1.9];
    var pO = S.point(O, { color: K.white, label: 'O', labelDir: [0.1, -0.5] });
    var pA = S.point(A, { color: K.blue, label: 'A', labelDir: [-0.4, 0.35] }), pB = S.point(B, { color: K.blue, label: 'B', labelDir: [0.4, -0.35] });
    var pC = S.point(C, { color: K.green, label: 'C', labelDir: [-0.4, -0.35] }), pD = S.point(D, { color: K.green, label: 'D', labelDir: [0.4, 0.35] });
    var AB = S.segment(A, B, { color: K.blue, width: 3 }), CD = S.segment(C, D, { color: K.green, width: 3 });
    var AC = S.segment(A, C, { color: K.white, width: 3 }), BD = S.segment(B, D, { color: K.white, width: 3 });
    var tk = [S.ticks(A, O, 1, { color: K.blue }), S.ticks(O, B, 1, { color: K.blue })];
    var tk2 = [S.ticks(C, O, 2, { color: K.green }), S.ticks(O, D, 2, { color: K.green })];
    var ang1 = S.angle(A, O, C, { r: 0.7, color: K.yellow, fill: K.yellow, fillOpacity: 0.3 });
    var ang2 = S.angle(B, O, D, { r: 0.7, color: K.yellow, fill: K.yellow, fillOpacity: 0.3 });
    var t1 = S.polygon([A, O, C], { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 3 });
    var t2 = S.polygon([B, O, D], { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 3 });
    var cpy = S.polygon([A, O, C], { color: K.orange, fill: K.orange, fillOpacity: 0.4, width: 3 });
    var hy = S.text([-7.2, 4.6], 'Giả thiết: $O$ là trung điểm của $AB$ và $CD$.   Kết luận: $AC = BD$.', { anchor: 'left', size: 0.9, color: K.muted });
    var X = 1.9, rows = [
      ['OA = OB', 'giả thiết ($O$ là trung điểm $AB$)'],
      ['\\widehat{AOC} = \\widehat{BOD}', 'hai góc đối đỉnh'],
      ['OC = OD', 'giả thiết ($O$ là trung điểm $CD$)'],
      ['\\triangle AOC = \\triangle BOD', 'c.g.c'],
      ['AC = BD', 'cạnh tương ứng của hai tam giác bằng nhau']];
    var cols = [K.blue, K.yellow, K.green, K.orange, K.white];
    var ys = [2.9, 1.6, 0.3, -1, -2.3];
    var rs = rows.map(function (r, i) {
      return { s: S.tex([X, ys[i]], r[0], { anchor: 'left', color: cols[i], size: 1.05 }), r: S.text([X, ys[i] - 0.6], r[1], { anchor: 'left', size: 0.8, color: K.muted }) };
    });
    var hd = S.tex([X, 3.8], '\\text{Khẳng định} \\;|\\; \\text{Lý do}', { anchor: 'left', size: 0.9, color: K.muted });
    var par = S.tex([X, -3.5], '\\widehat{OAC} = \\widehat{OBD} \\;\\Rightarrow\\; AC \\parallel BD', { anchor: 'left', size: 1, color: K.yellow });
    var all = [pO, pA, pB, pC, pD, AB, CD, AC, BD, ang1, ang2, t1, t2].concat(tk, tk2);

    S.step('Cho đoạn $AB$ và $CD$ cắt nhau tại $O$, trung điểm của cả hai đoạn. Ta cần chứng minh $AC = BD$.',
      [S.create([AB, CD], { dur: 1.2 }), S.create([pO, pA, pB, pC, pD], { delay: 0.8 }), S.write(hy, { delay: 1.4 })]);
    S.step('Chọn hai tam giác chứa $AC$ và $BD$: $\\triangle AOC$ và $\\triangle BOD$. Trước hết, $OA = OB$ vì $O$ là trung điểm $AB$.',
      [S.write(hd), S.create([AC, BD], { delay: 0.4 }), S.create(tk, { delay: 1 }), S.write(rs[0].s, { delay: 1.2 }), S.fadeIn(rs[0].r, { delay: 1.6 })]);
    S.step('Hai góc $\\widehat{AOC}$ và $\\widehat{BOD}$ là hai góc <b>đối đỉnh</b> nên bằng nhau.',
      [S.create([ang1, ang2]), S.write(rs[1].s, { delay: 0.6 }), S.fadeIn(rs[1].r, { delay: 1 })]);
    S.step('$OC = OD$ vì $O$ là trung điểm $CD$. Đã đủ ba yếu tố: cạnh – góc xen giữa – cạnh.',
      [S.create(tk2), S.write(rs[2].s, { delay: 0.6 }), S.fadeIn(rs[2].r, { delay: 1 })]);
    S.step('Theo trường hợp <b>c.g.c</b>: $\\triangle AOC = \\triangle BOD$.',
      [S.create([t1, t2]), S.write(rs[3].s, { delay: 0.6 }), S.fadeIn(rs[3].r, { delay: 1 }), S.indicate([t1, t2], { delay: 1.2 })]);
    S.step('Hai tam giác bằng nhau thì cạnh tương ứng bằng nhau, vậy $AC = BD$. Điều phải chứng minh.',
      [S.write(rs[4].s), S.fadeIn(rs[4].r, { delay: 0.4 }), S.indicate([AC, BD], { delay: 0.6, dur: 1.2 })]);
    S.step('Vì sao đúng? Quay $\\triangle AOC$ một góc $180^\\circ$ quanh $O$: nó chồng khít lên $\\triangle BOD$. Đó chính là phép dời hình!',
      [S.fadeIn(cpy, { dur: 0.4 }), S.rotate(cpy, 180, O, { dur: 3, delay: 0.6 })], { wait: 0.8 });
    S.step('Do đó hai góc so le trong $\\widehat{OAC} = \\widehat{OBD}$, kéo theo $AC \\parallel BD$: một phép chứng minh còn cho thêm điều mới.',
      [S.write(par), S.indicate(par, { delay: 1 })]);
    S.step('Quy trình: giả thiết – kết luận, tìm cặp tam giác, chọn trường hợp, rồi suy ra cạnh, góc tương ứng.',
      [S.indicate(rs[3].s, { dur: 1.2 }), S.indicate(rs[4].s, { delay: 1.2, dur: 1.2 })], { wait: 1.5 });
  }
});
