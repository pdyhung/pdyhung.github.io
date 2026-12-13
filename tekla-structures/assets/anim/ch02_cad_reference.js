/* Hoạt hình ch02 b5: chèn bản CAD làm reference model: gốc (0;0), đơn vị mm, Scale = thật / CAD */
GeoAnim.register('ch02_cad_reference', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var U = 1.2 / 1000, O = [-6.3, -3.2];
    var cadW = 36, cadH = 24, cadA = 28;
    var realW = 5400;
    var scale = realW / cadW;                       /* 150 */
    var lv = S.value(1), ofx = S.value(2.4), ofy = S.value(0.9);
    function sc() { return Math.pow(scale, lv.s.v); }
    function C(x, z) { return function () { var s = sc() * U; return [O[0] + ofx.s.v + x * s, O[1] + ofy.s.v + z * s]; }; }
    function R(x, z) { return [O[0] + x * U, O[1] + z * U]; }
    var realH = cadH * scale, realA = cadA * scale;
    /* lưới Tekla */
    var gA = S.segment(R(0, -700), R(0, 5600), { color: K.blue, width: 2.5 });
    var gB = S.segment(R(realW, -700), R(realW, 5600), { color: K.blue, width: 2.5 });
    var gZ = S.segment(R(-300, 0), R(realW + 300, 0), { color: K.blue, width: 2.5 });
    var gT = [S.tex(R(0, 5950), 'A', { color: K.blue }), S.tex(R(realW, 5950), 'B', { color: K.blue }), S.tex([R(-300, 0)[0] - 0.1, O[1]], '\\pm 0.00', { color: K.blue, size: 0.8, anchor: 'right' })];
    var dimY = O[1] - 0.5;
    var dim = S.segment([O[0], dimY], [R(realW, 0)[0], dimY], { color: K.green, width: 3 });
    var dimT = S.tex([(O[0] + R(realW, 0)[0]) / 2, dimY - 0.35], String(realW), { color: K.green, size: 0.9 });
    var org = S.point(O, { color: K.orange, r: 6, label: '(0;\\,0)', labelDir: [-0.8, -0.4] });
    /* bản CAD */
    var cad = [
      S.segment(C(0, 0), C(0, cadH), { color: K.teal, width: 3 }),
      S.segment(C(cadW, 0), C(cadW, cadH), { color: K.teal, width: 3 }),
      S.segment(C(0, cadH), C(cadW / 2, cadA), { color: K.teal, width: 3 }),
      S.segment(C(cadW / 2, cadA), C(cadW, cadH), { color: K.teal, width: 3 })
    ];
    var cadBase = S.segment(C(0, 0), C(cadW, 0), { color: K.teal, width: 3 });
    /* cấu kiện Tekla dựng bám nền */
    var mem = [
      S.segment(R(0, 0), R(0, realH), { color: K.orange, width: 7 }),
      S.segment(R(realW, 0), R(realW, realH), { color: K.orange, width: 7 }),
      S.segment(R(0, realH), R(realW / 2, realA), { color: K.orange, width: 7 }),
      S.segment(R(realW / 2, realA), R(realW, realH), { color: K.orange, width: 7 })
    ];
    var snaps = [S.point(R(0, realH), { color: K.yellow, r: 5 }), S.point(R(realW / 2, realA), { color: K.yellow, r: 5 }), S.point(R(realW, realH), { color: K.yellow, r: 5 }), S.point(R(0, 0), { color: K.yellow, r: 5 }), S.point(R(realW, 0), { color: K.yellow, r: 5 })];
    /* bảng bên phải */
    var X0 = 0.9;
    var tCad = S.tex([X0, 3.6], '\\text{Đo trong CAD: } ' + cadW, { color: K.teal, size: 1.05, anchor: 'left' });
    var tReal = S.tex([X0, 2.4], '\\text{Kích thước thật: } ' + realW + '\\text{ mm}', { color: K.green, size: 1.05, anchor: 'left' });
    var tScale = S.tex([X0, 1.0], '\\text{Scale} = \\dfrac{' + realW + '}{' + cadW + '} = ' + scale, { color: K.yellow, size: 1.2, anchor: 'left' });
    var tChk = S.tex([X0, -0.6], '36 \\times 150 = ' + (cadW * scale) + '\\ \\text{mm}', { color: K.white, size: 0.95, anchor: 'left' });
    var tOne = S.tex([X0, 3.6], function () { return '\\text{Scale} = ' + S.fmt(sc(), 0) + ' \\Rightarrow \\text{rộng } ' + S.fmt(cadW * sc(), 0) + '\\text{ mm}'; }, { color: K.red, size: 0.95, anchor: 'left' });
    var eye = S.text([X0, 3.6], 'Reference model: bấm con mắt để ẩn', { color: K.muted, size: 0.9, anchor: 'left' });
    var eye2 = S.text([X0, 2.5], 'Mô hình thật vẫn còn nguyên', { color: K.orange, size: 0.9, anchor: 'left' });
    var c1 = S.text([X0, 3.6], '1. Gốc CAD = (0; 0), đơn vị mm', { color: K.teal, size: 0.95, anchor: 'left' });
    var c2 = S.text([X0, 2.4], '2. Scale = thật ÷ số đo trong CAD', { color: K.yellow, size: 0.95, anchor: 'left' });
    var c3 = S.text([X0, 1.2], '3. Dựng bám nền, rồi ẩn nền', { color: K.orange, size: 0.95, anchor: 'left' });

    S.step('Trong Tekla đã có lưới: trục A và B cách nhau ' + realW + ' mm, cao độ ±0.00. Gốc lưới (0; 0) là nơi ta sẽ đặt bản vẽ nền.',
      [S.create([gA, gB, gZ], { dur: 0.9 }), S.write(gT, { delay: 0.8 }), S.create(dim, { delay: 1.2 }), S.write(dimT, { delay: 1.6 }), S.create(org, { delay: 1.8 })]);
    S.step('Bản vẽ AutoCAD (nét xanh ngọc) là khung nhà nhưng gốc của nó còn <b>lệch</b> so với lưới.',
      [S.create(cad, { dur: 1.2 })]);
    S.step('Trước khi chèn, dùng lệnh Move trong AutoCAD đưa giao hai trục đầu tiên về <b>(0; 0)</b>, đơn vị <b>mm</b>, lưu tên không dấu. Bản CAD trùng gốc lưới.',
      [S.set(ofx, { v: 0, dur: 1.8 }), S.set(ofy, { v: 0, dur: 1.8 })]);
    S.step('Chèn bằng Add model mà để <b>Scale = 1</b>: bản vẽ co lại thành một chấm nhỏ xíu, chỉ rộng ' + cadW + ' mm.',
      [S.write(tOne, { delay: 0.3 }), S.set(lv, { v: 0, dur: 2.2, ease: 'linear' }), S.indicate(tOne, { color: K.red, delay: 2 })]);
    S.step('Muốn biết Scale: đo một đoạn trong CAD (' + cadW + ') rồi so với kích thước thật (' + realW + ' mm). $\\text{Scale} = ' + realW + '/' + cadW + ' = ' + scale + '$.',
      [S.fadeOut(tOne, { dur: 0.3 }), S.write(tCad, { delay: 0.4 }), S.write(tReal, { delay: 1.2 }), S.write(tScale, { delay: 2.2 }), S.create(cadBase, { delay: 0.4 })]);
    S.step('Nhập Scale = ' + scale + ': bản vẽ phóng ra và <b>khớp khít</b> với lưới. Kiểm tra: $' + cadW + ' \\times ' + scale + ' = ' + (cadW * scale) + '$ mm.',
      [S.set(lv, { v: 1, dur: 2.5 }), S.write(tChk, { delay: 2.4 }), S.indicate(tScale, { delay: 2.6 })]);
    S.step('Bật nhìn xuyên, bắt điểm vào các đầu nét CAD và dựng cột, kèo bám theo hình (nét cam). Bản CAD chỉ làm <b>nền</b> để vẽ cho chuẩn.',
      [S.fadeOut([tCad, tReal, tScale, tChk, cadBase], { dur: 0.5 }), S.lag(S.create(snaps), 0.1, 0.5), S.lag(S.create(mem, { dur: 0.9 }), 0.4, 1.2)]);
    S.step('Reference model chỉ để tham khảo: không có khối lượng, không đánh số. Tắt con mắt để ẩn nền, mô hình dựng được vẫn còn nguyên.',
      [S.fadeOut(cad, { dur: 1 }), S.fadeOut(snaps, { dur: 0.6 }), S.fadeIn([eye, eye2], { delay: 0.7 })]);
    S.step('Nhớ ba việc: <b>gốc (0; 0) và mm</b>, <b>Scale = thật ÷ CAD</b>, rồi dựng bám nền và ẩn đi.',
      [S.fadeOut([eye, eye2], { dur: 0.4 }), S.fadeIn([c1, c2, c3], { delay: 0.5 }), S.indicate(c2, { delay: 1.2 })], { wait: 1.5 });
  }
});
