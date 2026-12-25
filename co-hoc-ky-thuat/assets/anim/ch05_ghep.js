/* Hoạt hình ch05 bài 3: chữ T = bụng 40×160 + cánh b×40 (mm). 25 mm = 1 đơn vị hình. Trọng tâm chia đoạn nối hai trọng tâm theo tỉ lệ diện tích. */
GeoAnim.register('ch05_ghep', {
  bbox: [-8, 5.4, 8, -4.6],
  build: function (S, K) {
    var x = -3.6, y = -3.8, k = 1 / 25, b = S.value(200), tach = S.value(0);
    var Y = function (mm) { return y + k * mm; };
    var A1 = function () { return 40 * 160; }, A2 = function () { return b.s.v * 40; };
    var yb = function () { return (A1() * 80 + A2() * 180) / (A1() + A2()); };
    var bung = S.polygon([[x - 0.8, Y(0)], [x + 0.8, Y(0)], [x + 0.8, Y(160)], [x - 0.8, Y(160)]], { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var canh = S.polygon(function () { var w = k * b.s.v / 2, d = tach.s.v; return [[x - w, Y(160) + d], [x + w, Y(160) + d], [x + w, Y(200) + d], [x - w, Y(200) + d]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var c1 = S.point([x, Y(80)], { color: K.blue, r: 7 }), c2 = S.point(function () { return [x, Y(180) + tach.s.v]; }, { color: K.orange, r: 7 });
    var n1 = S.tex([x + 1.3, Y(70)], 'A_1,\\ \\bar y_1 = 80', { color: K.blue, anchor: 'left', size: 0.85 });
    var n2 = S.tex(function () { return [x + 1.3, Y(152) + tach.s.v * 0.3]; }, 'A_2,\\ \\bar y_2 = 180', { color: K.orange, anchor: 'left', size: 0.85 });
    var noi = S.segment([x, Y(80)], [x, Y(180)], { color: K.grey, width: 2, dash: 6 });
    var G = S.point(function () { return [x, Y(yb())]; }, { color: K.green, r: 9 }), nG = S.tex(function () { return [x - 0.55, Y(yb())]; }, 'G', { color: K.green, size: 1.1 });
    var moc = S.segment([x - 4.3, Y(0)], [x + 1.2, Y(0)], { color: K.grey, width: 2 });
    var T = function (yy, t, c) { return S.tex([1.2, yy], t, { color: c || K.white, anchor: 'left', size: 0.9 }); };
    var t1 = T(2.6, function () { return 'A_1 = 40 \\cdot 160 = ' + S.fmt(A1(), 0); }, K.blue), t2 = T(1.6, function () { return 'A_2 = ' + S.fmt(b.s.v, 0) + ' \\cdot 40 = ' + S.fmt(A2(), 0); }, K.orange);
    var t3 = T(0.2, '\\bar y = \\dfrac{\\bar y_1 A_1 + \\bar y_2 A_2}{A_1 + A_2}'), t4 = T(-1.4, function () { return '\\bar y = ' + S.fmt(yb(), 1) + '\\text{ mm}'; }, K.green);
    S.step('Tiết diện chữ T: không có trong bảng hình chuẩn.', [S.create(moc), S.create(bung, { delay: 0.3 }), S.create(canh, { delay: 0.6 })]);
    S.step('Tách làm hai chữ nhật: <b>bụng</b> và <b>cánh</b>.', [S.set(tach, { v: 0.9 }, { dur: 1 }), S.write(t1, { delay: 0.8 }), S.write(t2, { delay: 1.3 })]);
    S.step('Mỗi chữ nhật có trọng tâm ở chính giữa, đo chiều cao từ đáy chung.', [S.create(c1), S.create(c2, { delay: 0.4 }), S.write(n1, { delay: 0.8 }), S.write(n2, { delay: 1.2 })]);
    S.step('Ghép lại. Trọng tâm chung nằm trên đoạn nối hai trọng tâm, gần mảnh <b>lớn hơn</b>.', [S.set(tach, { v: 0 }, { dur: 1 }), S.create(noi, { delay: 1 }), S.create(G, { delay: 1.5 }), S.write(nG, { delay: 1.8 })]);
    S.step('Giống cân đòn: mỗi mảnh góp mômen tĩnh $\\bar y_i A_i$, chia cho tổng diện tích.', [S.write(t3), S.write(t4, { delay: 1.5 })]);
    S.step('Cánh càng rộng, $G$ càng bị kéo lên.', [S.set(b, { v: 300 }, { dur: 2 })]);
    S.step('Cánh hẹp lại, $G$ tụt xuống gần giữa bụng.', [S.set(b, { v: 60 }, { dur: 2.5 })], { wait: 1 });
    S.step('Với cánh $200$ mm: $\\bar y \\approx 135{,}6$ mm.', [S.set(b, { v: 200 }, { dur: 1.5 }), S.indicate(t4, { delay: 1.6 })], { wait: 1 });
  }
});
