/* Hoạt hình ch04 bài 4: Dimension hai lớp (nhịp + tổng), tỉ lệ giấy-mô hình, cao độ Level */
GeoAnim.register('ch04_kich_thuoc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function fx3(x) { return x.toFixed(3).replace('.', '{,}'); }
    function lagC(list, gap, delay) { return S.lag(list.map(function (o) { return S.create(o); }), gap, delay); }
    var spans = [4200, 3600, 4800];
    var k = 0.75, x0 = -7.4, y = 0;           // 1 m mô hình = 0,75 đơn vị
    var cum = [0]; spans.forEach(function (s) { cum.push(cum[cum.length - 1] + s); });
    var total = cum[cum.length - 1];
    var gx = cum.map(function (c) { return x0 + k * c / 1000; });
    var names = ['A', 'B', 'C', 'D'];
    var yTop = 2.6, yBot = -1.6;
    var gap = S.value(9);                    // khoảng cách lớp trên giấy: mm; mô hình = mm * n
    var nScale = S.value(100);
    function lay1() { return -2.3; }
    function lay2() { return lay1() - gap.s.v * nScale.s.v / 1000 * k; }
    var grid = [], bub = [], cols = [], beam;
    gx.forEach(function (x, i) {
      grid.push(S.segment([x, yBot], [x, yTop], { color: K.purple, width: 2, dash: 10 }));
      bub.push(S.circle([x, yTop + 0.5], 0.4, { color: K.purple, width: 2.5 }));
      bub.push(S.tex([x, yTop + 0.5], '\\text{' + names[i] + '}', { color: K.purple, size: 0.7 }));
      cols.push(S.polygon([[x - 0.16, y - 0.16], [x + 0.16, y - 0.16], [x + 0.16, y + 0.16], [x - 0.16, y + 0.16]], { color: K.red, width: 2, fill: K.red, fillOpacity: 0.6 }));
    });
    beam = S.segment([gx[0], y], [gx[3], y], { color: K.blue, width: 5 });
    function tick(x, yy, col) { return S.segment(function () { return [x - 0.12, yy() - 0.12]; }, function () { return [x + 0.12, yy() + 0.12]; }, { color: col, width: 3 }); }
    function wit(x, y2f, col) { return S.segment([x, y + 0.5], function () { return [x, y2f() - 0.15]; }, { color: col, width: 1.2, dash: 4 }); }
    var d1 = [], d2 = [], t1 = [], t2 = [];
    d1.push(S.segment([gx[0], lay1()], [gx[3], lay1()], { color: K.green, width: 2 }));
    gx.forEach(function (x) { d1.push(tick(x, lay1, K.green)); d1.push(wit(x, lay1, K.green)); });
    spans.forEach(function (s, i) { t1.push(S.tex([(gx[i] + gx[i + 1]) / 2, lay1() + 0.38], '' + s, { color: K.green, size: 0.65 })); });
    d2.push(S.segment(function () { return [gx[0], lay2()]; }, function () { return [gx[3], lay2()]; }, { color: K.yellow, width: 2 }));
    [gx[0], gx[3]].forEach(function (x) { d2.push(tick(x, lay2, K.yellow)); d2.push(S.segment([x, lay1() - 0.15], function () { return [x, lay2() - 0.15]; }, { color: K.yellow, width: 1.2, dash: 4 })); });
    t2.push(S.tex(function () { return [(gx[0] + gx[3]) / 2, lay2() - 0.4]; }, '' + total, { color: K.yellow, size: 0.75 }));
    function w100() { return gap.s.v * nScale.s.v; }
    var fScale = S.tex([3.5, -3.0], function () { return 'h=' + S.fmt(gap.s.v, 0) + '\\cdot' + Math.round(nScale.s.v) + '=' + Math.round(w100()) + '\\ \\text{mm}'; }, { color: K.yellow, size: 0.72, anchor: 'left' });
    var fTxt = S.tex([3.5, -3.9], function () { return '\\text{chữ }2{,}5\\cdot' + Math.round(nScale.s.v) + '=' + S.fmt(2.5 * nScale.s.v, 0) + '\\ \\text{mm}'; }, { color: K.green, size: 0.72, anchor: 'left' });
    var fSum = S.tex([3.5, -2.1], '\\text{tỉ lệ }1:n', { color: K.white, size: 0.8, anchor: 'left' });
    var lvY = [-1.8, 0.2, 2.2], lvZ = [0, 3.6, 7.2];
    var lv = [];
    lvY.forEach(function (yy, i) {
      lv.push(S.segment([4.5, yy], [6.1, yy], { color: K.teal, width: 2.5 }));
      lv.push(S.polygon([[5.3, yy], [5.1, yy + 0.3], [5.5, yy + 0.3]], { color: K.teal, fill: K.teal, fillOpacity: 0.5, width: 2 }));
      lv.push(S.tex([6.3, yy], '+' + fx3(lvZ[i]), { color: K.teal, size: 0.7, anchor: 'left' }));
      lv.push(S.tex([4.3, yy], '\\text{L' + (i + 1) + '}', { color: K.teal, size: 0.7, anchor: 'right' }));
    });
    var hArr = [S.arrow([5.9, lvY[0]], [5.9, lvY[1]], { color: K.orange, width: 2.5 }), S.arrow([5.9, lvY[1]], [5.9, lvY[2]], { color: K.orange, width: 2.5 })];
    var hTx = S.tex([4.0, 1.2], 'h=3{,}6', { color: K.orange, size: 0.65, anchor: 'right' });
    var hTx2 = S.tex([4.0, -0.8], 'h=3{,}6', { color: K.orange, size: 0.65, anchor: 'right' });
    var fZ = S.tex([5.1, -3.2], 'z_{k+1}=z_k+h_k=3{,}6+3{,}6=' + S.fmt(7.2, 1), { color: K.orange, size: 0.72 });
    var sumTxt = S.tex([-3.3, -4.55], S.fmt(spans[0], 0) + '+' + spans[1] + '+' + spans[2] + '=' + total, { color: K.yellow, size: 0.8 });

    S.step('Một khung dầm với bốn trục A, B, C, D. Người thi công đọc kích thước nhịp giữa các trục trước tiên.',
      [lagC(grid, 0.2), lagC(bub, 0.1, 0.4), S.create(beam, { delay: 1.2 }), S.fadeIn(cols, { delay: 1.6 })]);
    S.step('Lớp kích thước trong cùng ghi <b>từng nhịp</b>: đường kích thước, đường dóng và đầu gạch chéo (Tick Mark Diagonal), quen thuộc trong bản vẽ Việt Nam.',
      [S.create(d1, { dur: 1.2 }), S.fadeIn(t1, { delay: 1 })]);
    S.step('Lớp ngoài ghi <b>kích thước tổng</b> bằng tổng các nhịp: ' + spans.join(' + ') + ' = ' + total + ' mm.',
      [S.create(d2, { dur: 1.2 }), S.fadeIn(t2, { delay: 1 }), S.write(sumTxt, { delay: 1.4 })]);
    S.step('Hai lớp cách nhau khoảng 9 mm <b>trên giấy</b>. Với tỉ lệ 1:100 thì ngoài mô hình là $9\\cdot100 = 900$ mm; chữ 2,5 mm trên giấy là 250 mm.',
      [S.fadeIn(fSum), S.write(fScale, { delay: 0.5 }), S.write(fTxt, { delay: 1.2 })]);
    S.step('Đổi tỉ lệ sang <b>1:50</b>: cùng 9 mm trên giấy chỉ còn 450 mm ngoài mô hình, hai lớp áp sát lại. Cỡ chữ và khoảng cách trên giấy giữ nguyên.',
      [S.set(nScale, { v: 50, dur: 1.4 }), S.retex(fSum, '\\text{tỉ lệ }1:50', { delay: 0.7 })]);
    S.step('Cao độ: mỗi Level là một đầu ký hiệu cao độ. Level sau bằng Level trước cộng chiều cao tầng, $z_{k+1} = z_k + h_k$.',
      [S.fadeOut([fScale, fTxt, fSum], { dur: 0.5 }), lagC(lv, 0.15, 0.5), S.create(hArr, { delay: 1.8 }), S.fadeIn([hTx, hTx2], { delay: 2 }), S.write(fZ, { delay: 2.4 })]);
    S.step('<b>Tóm lại:</b> kích thước hai lớp (nhịp rồi tổng), cỡ chữ và khoảng cách tính trên giấy rồi nhân với mẫu số tỉ lệ; cao độ Level cộng dồn chiều cao tầng.',
      [S.indicate([t2[0], sumTxt], { dur: 1.2 }), S.indicate(fZ, { delay: 0.5 })], { wait: 1.5 });
  }
});
