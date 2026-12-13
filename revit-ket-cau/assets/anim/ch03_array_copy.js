/* Hoạt hình ch03 b2: Array tuyến tính (2nd và Last) và Copy nhiều nhịp */
GeoAnim.register('ch03_array_copy', {
  bbox: [-3.5, 6, 18.5, -6.5],
  build: function (S, K) {
    var n = 5, d = 3.6, y1 = 3.6, y2 = 0.4, y3 = -3;
    var step2 = d, tot2 = (n - 1) * d, stepL = d / (n - 1);
    function sq(x, y, c) { return S.polygon([[x - 0.25, y - 0.25], [x + 0.25, y - 0.25], [x + 0.25, y + 0.25], [x - 0.25, y + 0.25]], { color: c, fill: c, fillOpacity: 0.6, width: 2 }); }
    function rule(y) { return S.segment([-1, y - 0.55], [16.5, y - 0.55], { color: K.grey, width: 1.5, dash: 6 }); }
    var k;
    var src = [sq(0, y1, K.blue), sq(0, y2, K.blue), sq(0, y3, K.blue)];
    var a = [], b = [], c = [];
    for (k = 1; k < n; k++) { a.push(sq(k * step2, y1, K.green)); b.push(sq(k * stepL, y2, K.orange)); }
    var gaps = [3.6, 4.2, 3.6, 3.6], pos = [0], q;
    for (k = 0; k < gaps.length; k++) { pos.push(pos[k] + gaps[k]); c.push(sq(pos[k + 1], y3, K.teal)); }
    var tN = S.tex([6, 5.3], '\\text{Number} = ' + n + '\\ (\\text{tổng số, tính cả bản gốc})', { color: K.white, size: 0.85 });
    var tA = S.tex([8.6, y1 - 1.1], '\\text{2nd, } d = ' + S.fmt(d, 1) + ': \\ (n-1)\\,d = ' + S.fmt(tot2, 1) + '\\ \\text{m}', { color: K.green, size: 0.85 });
    var tB = S.tex([8.6, y2 - 1.1], '\\text{Last, } d = ' + S.fmt(d, 1) + ': \\ d/(n-1) = ' + S.fmt(stepL, 1) + '\\ \\text{m}', { color: K.orange, size: 0.85 });
    var tB2 = S.tex([8.6, y2 - 1.1], '\\text{Last, } d = ' + S.fmt(tot2, 1) + ': \\ d/(n-1) = ' + S.fmt(tot2 / (n - 1), 1) + '\\ \\text{m}', { color: K.green, size: 0.85 });
    var tC = S.tex([8.6, y3 - 1.1], '\\text{Copy: } 3{,}6 + 4{,}2 + 3{,}6 + 3{,}6 = ' + S.fmt(pos[4], 1) + '\\ \\text{m}', { color: K.teal, size: 0.85 });
    var lab = [S.text([-2.6, y1], 'Array 1', { color: K.muted, size: 0.7 }), S.text([-2.6, y2], 'Array 2', { color: K.muted, size: 0.7 }), S.text([-2.6, y3], 'Copy', { color: K.muted, size: 0.7 })];
    var dim1 = S.segment([0, y1 + 0.7], [step2, y1 + 0.7], { color: K.green, width: 2 });
    var dimT1 = S.tex([step2 / 2, y1 + 1.15], S.fmt(step2, 1), { color: K.green, size: 0.8 });
    var dim2 = S.segment([0, y2 + 0.7], [stepL, y2 + 0.7], { color: K.orange, width: 2 });
    var dimT2 = S.tex([stepL / 2 + 0.2, y2 + 1.2], S.fmt(stepL, 1), { color: K.orange, size: 0.8 });
    var dimT3 = S.tex([gaps[0] + gaps[1] / 2, y3 + 0.85], S.fmt(gaps[1], 1), { color: K.yellow, size: 0.8 });
    var fin = S.tex([8.6, 5.3], 'n-1\\ \\text{bản mới}', { color: K.yellow, size: 0.9 });
    var rules = [rule(y1), rule(y2), rule(y3)];

    S.step('Cần nhân một cột thành một hàng cột. Có hai cách: <b>Array</b> (cách đều) và <b>Copy</b> (nhịp tùy ý).',
      [S.create(rules), S.lag(S.create(src), 0.2), S.lag(S.fadeIn(lab), 0.1, 0.5)]);
    S.step('Trong Array, ô <b>Number</b> là <b>tổng số</b> đối tượng, đã tính cả bản gốc: Number = ' + n + ' nghĩa là thêm ' + (n - 1) + ' bản.',
      [S.write(tN), S.indicate(src[0])]);
    S.step('Chọn <b>Move To: 2nd</b> và nhập ' + S.fmt(d, 1) + ' m: đó là khoảng cách giữa hai bản <b>liền kề</b>, nên bản cuối cách gốc ' + S.fmt(tot2, 1) + ' m.',
      [S.lag(S.create(a), 0.3), S.create(dim1, { delay: 0.5 }), S.write(dimT1, { delay: 0.7 }), S.write(tA, { delay: 1.4 })]);
    S.step('Cùng con số ' + S.fmt(d, 1) + ' nhưng chọn <b>Last</b> thì đó là khoảng cách đến bản <b>cuối</b>: các bản chen nhau, mỗi bước chỉ ' + S.fmt(stepL, 1) + ' m!',
      [S.lag(S.create(b), 0.3), S.create(dim2, { delay: 0.5 }), S.write(dimT2, { delay: 0.7 }), S.write(tB, { delay: 1.4 })]);
    var mv = b.map(function (o, i) { return S.shift(o, [(i + 1) * (step2 - stepL), 0]); });
    S.step('Muốn Last cho kết quả đều ' + S.fmt(d, 1) + ' m, phải nhập tổng chiều dài ' + S.fmt(tot2, 1) + ' m: bước = ' + S.fmt(tot2, 1) + ' / ' + (n - 1) + ' = ' + S.fmt(tot2 / (n - 1), 1) + ' m.',
      [S.fadeOut([dim2, dimT2, tB]), S.lag(mv, 0.15, 0.3), S.write(tB2, { delay: 1.8 }), S.set(b, { color: K.green, fill: K.green, delay: 1.8 })]);
    S.step('<b>Copy</b> (đánh dấu Multiple) linh hoạt hơn: mỗi lần gõ một khoảng khác nhau, ví dụ nhịp 3,6 / 4,2 / 3,6 / 3,6 m.',
      [S.lag(S.create(c), 0.3), S.write(dimT3, { delay: 1.2 }), S.write(tC, { delay: 1.6 })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> Array 2nd — tổng = $(n-1)d$; Array Last — bước = $d/(n-1)$; nhịp không đều thì dùng Copy.',
      [S.write(fin), S.indicate([tA, tB2, tC])], { wait: 1.5 });
  }
});
