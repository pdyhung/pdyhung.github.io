/* Hoạt hình ch03 bài 2: lưới trục (mặt bằng) và tầng, cao độ (mặt đứng), hầm ảo 1 m */
GeoAnim.register('ch03_luoi_tang_cao_do', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var X = [0, 4, 8, 12], Y = [0, 5.5, 11, 14], sc = 0.45, px = -6.2, py = -3.0;
    function P(x, y) { return [px + x * sc, py + y * sc]; }
    var i, gl = [], gt = [];
    var xn = ['1', '2', '3', '4'], yn = ['A', 'B', 'C', 'D'];
    for (i = 0; i < 4; i++) {
      gl.push(S.line(P(X[i], -0.6), P(X[i], 14.6), { color: K.blue, width: 2, dash: 8 }));
      gt.push(S.text(P(X[i], -1.5), xn[i], { color: K.blue, size: 0.95 }));
      gl.push(S.line(P(-0.6, Y[i]), P(12.6, Y[i]), { color: K.green, width: 2, dash: 8 }));
      gt.push(S.text(P(-1.6, Y[i]), yn[i], { color: K.green, size: 0.95 }));
    }
    var dimX = [], dimY = [];
    for (i = 0; i < 3; i++) {
      dimX.push(S.tex(P((X[i] + X[i + 1]) / 2, 14.9), S.fmt(X[i + 1] - X[i], 0), { color: K.blue, size: 0.75 }));
      dimY.push(S.tex(P(12.9 + 0.4, (Y[i] + Y[i + 1]) / 2), S.fmt(Y[i + 1] - Y[i], 1), { color: K.green, size: 0.75 }));
    }
    var tot = S.tex(P(6, -3.1), '12\\ \\text{m}\\times 14\\ \\text{m}', { color: K.yellow, size: 0.9 });
    // mặt đứng
    var HS = [['Tang Ham', 1], ['T1', 2.5], ['T2', 2.8], ['T3', 2.9], ['HB', 2.5], ['ST', 1.7], ['Mai 1', 2.8], ['Mai 2', 2.1]];
    var ey = -4.3, es = 0.45, ex0 = 2.6, ex1 = 4.9, z = 0, lv = [[ 'BASE', 0 ]];
    HS.forEach(function (h) { z += h[1]; lv.push([h[0], Math.round(z * 100) / 100]); });
    function Ey(zz) { return ey + zz * es; }
    var lvLines = [], lvLabs = [];
    lv.forEach(function (l, k) {
      var col = k === 0 ? K.red : (k === 1 ? K.orange : K.white);
      lvLines.push(S.segment([ex0, Ey(l[1])], [ex1, Ey(l[1])], { color: col, width: k === 0 ? 4 : 2.5 }));
      lvLabs.push(S.tex([ex1 + 0.2, Ey(l[1])], '\\text{' + l[0] + '}\\ ' + (l[1] > 0 ? '+' : '') + S.fmt(l[1], 1), { color: col, size: 0.62, anchor: 'left' }));
    });
    var colL = S.segment([ex0, Ey(0)], [ex0, Ey(lv[8][1])], { color: K.muted, width: 2 });
    var colR = S.segment([ex1, Ey(0)], [ex1, Ey(lv[8][1])], { color: K.muted, width: 2 });
    var dimH = S.arrow([ex0 - 0.5, Ey(lv[2][1])], [ex0 - 0.5, Ey(lv[8][1])], { color: K.yellow, width: 2.5 });
    var dimH2 = S.arrow([ex0 - 0.5, Ey(lv[8][1])], [ex0 - 0.5, Ey(lv[2][1])], { color: K.yellow, width: 2.5 });
    var Hn = Math.round((lv[8][1] - lv[2][1]) * 100) / 100;
    var hTxt = S.tex([ex0 - 1.3, Ey((lv[2][1] + lv[8][1]) / 2)], 'H = ' + S.fmt(Hn, 1) + '\\ \\text{m}', { color: K.yellow, size: 0.85 });
    var virt = S.polygon([[ex0, Ey(0)], [ex1, Ey(0)], [ex1, Ey(1)], [ex0, Ey(1)]], { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 2 });
    var vTxt = S.text([1.1, Ey(0.5) - 0.2], 'hầm ảo 1 m', { color: K.orange, size: 0.8 });
    var vArr = S.arrow([1.9, Ey(0.5) - 0.05], [ex0 - 0.1, Ey(0.5)], { color: K.orange, width: 2 });
    var end = S.text([0, 4.5], 'Nhập đúng lưới và cao độ trước khi vẽ cấu kiện', { color: K.yellow, size: 0.95 });

    S.step('Lưới trục là bộ xương của mô hình. Trên mặt bằng, các trục $1,2,3,4$ theo phương $X$ (xanh dương) và $A,B,C,D$ theo phương $Y$ (xanh lá).',
      [S.lag(S.create(gl, { dur: 0.8 }), 0.12), S.fadeIn(gt, { delay: 1.2 })]);
    S.step('Nhập tọa độ: $X = 0; 4; 8; 12$ và $Y = 0; 5{,}5; 11; 14$ (mét). Khung chính rộng $12 \\times 14$ m.',
      [S.write(dimX), S.write(dimY, { delay: 0.6 }), S.write(tot, { delay: 1.4 })]);
    S.step('Sang mặt đứng: <b>Story Data</b>. Ta chỉ nhập chiều cao từng tầng; ETABS cộng dồn thành cao độ đỉnh tầng, bắt đầu từ <b>BASE</b> (đỏ).',
      [S.create(lvLines[0]), S.write(lvLabs[0], { delay: 0.5 }), S.lag(S.create(lvLines.slice(1), { dur: 0.5 }), 0.5, 1), S.lag(S.write(lvLabs.slice(1), { dur: 0.5 }), 0.5, 1.2), S.create([colL, colR], { delay: 1 })], { wait: 1.5 });
    S.step('Cao độ cộng dồn: hầm $1$, T1 $3{,}5$, T2 $6{,}3$, T3 $9{,}2$, HB $11{,}7$, ST $13{,}4$, Mái 1 $16{,}2$, Mái 2 $18{,}3$ (m) — tính bằng cách cộng chiều cao các tầng.',
      [S.indicate(lvLabs.slice(1), { dur: 1.2 })]);
    S.step('Tầng <b>hầm ảo cao 1 m</b> nằm ngay trên BASE: sàn hầm đặt ở cao độ 1 m, còn đoạn cột 1 m phía dưới chuyển lực xuống móng — ngàm ngay sàn hầm sẽ quá cứng.',
      [S.create(virt), S.write(vTxt, { delay: 0.5 }), S.create(vArr, { delay: 0.7 })]);
    S.step('Chiều cao nhà tính từ T1 đến Mái 2: $18{,}3 - 3{,}5 = ' + S.fmt(Hn, 1) + '$ m.',
      [S.create([dimH, dimH2]), S.write(hTxt, { delay: 0.6 }), S.indicate(hTxt, { delay: 1.4 })]);
    S.step('<b>Tổng kết:</b> lưới $12\\times14$ m, 8 tầng cộng thêm BASE; sai một cao độ là sai cả bản vẽ nên luôn đối chiếu mặt cắt kiến trúc.',
      [S.write(end), S.indicate([tot, hTxt], { delay: 1 })], { wait: 1.5 });
  }
});
