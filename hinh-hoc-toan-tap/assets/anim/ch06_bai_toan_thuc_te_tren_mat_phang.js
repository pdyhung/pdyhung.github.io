/* Hoạt hình ch06 bài 4: bản đồ lưới, quãng đường theo phố, tỉ lệ, trung điểm */
GeoAnim.register('ch06_bai_toan_thuc_te_tren_mat_phang', {
  bbox: [-1, 7.5, 11, -0.5],
  axes: 'numbers', grid: true, gridStep: 1,
  build: function (S, K) {
    var A0 = [1, 2], B0 = [6, 5];
    var dx = Math.abs(B0[0] - A0[0]), dy = Math.abs(B0[1] - A0[1]);
    var A = S.point(A0, { color: K.blue, label: 'A', labelDir: [-0.4, -0.45] });
    var B = S.point(B0, { color: K.yellow, label: 'B', labelDir: [0.4, -0.45] });
    var nA = S.text([1.1, 1.1], 'nhà', { color: K.blue, size: 0.85, anchor: 'left' });
    var nB = S.text([6.3, 5.6], 'trường', { color: K.yellow, size: 0.85, anchor: 'left' });
    var D = S.point(A0, { color: K.white, r: 6 });
    var h = S.segment(A0, [B0[0], A0[1]], { color: K.blue, width: 5 });
    var v = S.segment([B0[0], A0[1]], B0, { color: K.green, width: 5 });
    var lh = S.tex([3.5, 1.35], dx + '\\ \\text{ô}', { color: K.blue });
    var lv = S.tex([7.1, 3.5], dy + '\\ \\text{ô}', { color: K.green });
    var f1 = S.tex([0.2, 6.7], '|6-1| + |5-2| = ' + dx + ' + ' + dy + ' = ' + (dx + dy) + '\\ \\text{ô}', { color: K.yellow, size: 1.1, anchor: 'left' });
    var st = [[1, 2], [2, 2], [2, 3], [3, 3], [3, 4], [4, 4], [4, 5], [6, 5]];
    var stairLen = 0; for (var i = 1; i < st.length; i++) stairLen += Math.abs(st[i][0] - st[i - 1][0]) + Math.abs(st[i][1] - st[i - 1][1]);
    var stair = S.polyline(st, { color: K.orange, width: 4 });
    var f2 = S.text([0.2, 5.7], 'đường bậc thang: vẫn ' + stairLen + ' ô', { color: K.orange, size: 0.9, anchor: 'left' });
    var km = (dx + dy) * 0.5;
    var f3 = S.tex([0.2, 6.7], (dx + dy) + '\\cdot 0{,}5 = ' + S.fmt(km, 0) + '\\ \\text{km}', { color: K.yellow, size: 1.1, anchor: 'left' });
    var f3t = S.text([4.3, 6.7], '(1 ô = 0,5 km)', { color: K.muted, size: 0.9, anchor: 'left' });
    var Mp = [(A0[0] + B0[0]) / 2, (A0[1] + B0[1]) / 2];
    var M = S.point(Mp, { color: K.pink, label: 'M', labelDir: [0.1, -0.5] });
    var ab = S.segment(A0, B0, { color: K.grey, dash: 8 });
    var f4 = S.tex([0.2, 6.5], 'M\\left(\\tfrac{1+6}{2};\\,\\tfrac{2+5}{2}\\right) = (' + S.fmt(Mp[0], 1) + ';\\,' + S.fmt(Mp[1], 1) + ')', { color: K.pink, size: 1.1, anchor: 'left' });

    S.step('Thành phố có các con phố ngang và dọc như bàn cờ. Nhà ở $A(1; 2)$, trường ở $B(6; 5)$; mỗi ô là một đơn vị.',
      [S.create(A), S.write(nA, { delay: 0.4 }), S.create(B, { delay: 0.8 }), S.write(nB, { delay: 1.2 })]);
    S.step('Ta không đi xuyên qua nhà dân mà phải đi theo phố: trước hết đi ngang $5$ ô, rồi đi dọc $3$ ô.',
      [S.fadeIn(D), S.move(D, [B0[0], A0[1]], { dur: 2, delay: 0.5 }), S.create(h, { dur: 2, delay: 0.5 }), S.write(lh, { delay: 2.5 }),
       S.move(D, B0, { dur: 1.4, delay: 2.8 }), S.create(v, { dur: 1.4, delay: 2.8 }), S.write(lv, { delay: 4.2 })]);
    S.step('Quãng đường là số ô ngang cộng số ô dọc: $|6-1| + |5-2| = 8$ ô.',
      [S.hide(D), S.write(f1), S.indicate(f1, { delay: 1.5 })]);
    S.step('Thử đường khác: đi theo bậc thang, lúc ngang lúc dọc. Ta đếm lại và vẫn được ' + stairLen + ' ô! Mọi đường không quay đầu đều dài bằng nhau.',
      [S.fadeOut([h, v, lh, lv]), S.create(stair, { dur: 2 }), S.write(f2, { delay: 2.2 }), S.fadeIn(D, { delay: 0.3 }), S.move(D, B0, { dur: 0.1 })], { wait: 0.8 });
    S.step('Dùng tỉ lệ bản đồ: nếu mỗi ô ứng với $0{,}5$ km thì quãng đường thực là $8 \\cdot 0{,}5 = 4$ km.',
      [S.fadeOut([f1, f2, stair, D]), S.write(f3, { delay: 0.6 }), S.write(f3t, { delay: 1.2 }), S.indicate(f3, { delay: 2 })]);
    S.step('Hai bạn ở $A$ và $B$ muốn gặp nhau ở giữa đường. Trung điểm lấy trung bình cộng từng tọa độ: $M(3{,}5;\\ 3{,}5)$.',
      [S.fadeOut([f3, f3t]), S.create(ab, { delay: 0.5 }), S.create(M, { delay: 1.3 }), S.write(f4, { delay: 1.8 })]);
    S.step('Tóm lại: đi theo phố là $|\\Delta x| + |\\Delta y|$ ô nhân độ dài một ô; trung điểm là trung bình cộng từng tọa độ.',
      [S.indicate(f4, { dur: 1.3 }), S.indicate(M, { delay: 0.3 })], { wait: 1.5 });
  }
});
