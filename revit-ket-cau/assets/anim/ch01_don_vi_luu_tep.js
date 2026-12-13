/* Hoạt hình ch01 b4: đơn vị chỉ đổi cách hiển thị, làm tròn, Project Information, sao lưu */
GeoAnim.register('ch01_don_vi_luu_tep', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function R(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    function RC(cx, cy, w, h) { return R(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2); }
    var L = 4.2, W = 3.6, T = 0.12;
    var A = L * W, V = A * T;                       /* 15,12 m2 ; 1,8144 m3 */
    var ft = 3600 / 304.8;

    /* ô sàn: 1 m = 1 đơn vị */
    var cx = -4, slab = S.polygon(RC(cx, 0.3, L, W), { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.2 });
    var dL = S.tex([cx, -2.1], '4200', { color: K.blue, size: 0.9 });
    var dW = S.tex([cx - 2.8, 0.3], '3600', { color: K.green, size: 0.9 });
    var dT = S.tex([cx, 0.3], 'h = 120', { color: K.orange, size: 0.9 });
    var fA = S.tex([2.8, 2.6], 'A = 4{,}2\\cdot 3{,}6 = ' + S.fmt(A, 2) + '\\ \\text{m}^2', { color: K.blue, size: 0.95, anchor: 'center' });
    var fV = S.tex([2.8, 1.0], 'V = A\\cdot 0{,}12 = ' + S.fmt(V, 4) + '\\ \\text{m}^3', { color: K.yellow, size: 0.95, anchor: 'center' });

    /* làm tròn hiển thị */
    var n = S.value(0);
    var store = S.tex([2.8, -0.8], '\\text{Giá trị lưu: } ' + S.fmt(V, 4) + '\\ \\text{m}^3', { color: K.muted, size: 0.85 });
    var disp = S.tex([2.8, -2.2], function () {
      var d = Math.round(n.s.v);
      return '\\text{Hiển thị: } ' + (d === 0 ? String(Math.round(V)) : S.fmt(V, d)) + '\\ \\text{m}^3';
    }, { color: K.yellow, size: 1.0 });
    var dig = S.tex([2.8, -3.4], function () { return '\\text{làm tròn } ' + Math.round(n.s.v) + ' \\text{ chữ số lẻ}'; }, { color: K.orange, size: 0.8 });

    /* đơn vị chỉ đổi cách hiển thị: thanh dài 3600 mm */
    var bar = S.segment([-4.5, 0.8], [4.5, 0.8], { color: K.green, width: 7 });
    var bE0 = S.segment([-4.5, 0.3], [-4.5, 1.3], { color: K.green, width: 3 });
    var bE1 = S.segment([4.5, 0.3], [4.5, 1.3], { color: K.green, width: 3 });
    var u = S.value(0);
    var lab = S.tex([0, 1.7], function () {
      var k = Math.round(u.s.v);
      return k === 0 ? '3600\\ \\text{mm}' : k === 1 ? '3{,}6\\ \\text{m}' : S.fmt(ft, 2) + '\\ \\text{ft}';
    }, { color: K.green, size: 1.2 });
    var inner = S.tex([0, -0.7], '\\text{Lưu nội bộ: } 3600/304{,}8 \\approx ' + S.fmt(ft, 2) + '\\ \\text{ft}', { color: K.muted, size: 0.9 });
    var same = S.text([0, -1.8], 'Ba cách hiển thị, một giá trị: mô hình không co giãn', { color: K.yellow, size: 0.85 });

    /* Project Information -> khung tên */
    var pi = S.polygon(R(-7, 3.4, -2.2, -2.4), { color: K.teal, width: 2.5, fill: K.teal, fillOpacity: 0.12 });
    var piT = S.text([-4.6, 2.8], 'Project Information', { color: K.teal, size: 0.8 });
    var piRows = ['Tên công trình', 'Chủ đầu tư', 'Số dự án'].map(function (s, i) { return S.text([-4.6, 1.5 - i * 1.3], s, { color: K.text, size: 0.75 }); });
    var tb = S.polygon(R(0, 3.4, 7, -2.4), { color: K.yellow, width: 2.5 });
    var tbT = S.text([3.5, 2.8], 'Khung tên bản vẽ', { color: K.yellow, size: 0.8 });
    var tbRows = ['Tên công trình', 'Chủ đầu tư', 'Số dự án'].map(function (s, i) { return S.text([3.5, 1.5 - i * 1.3], s, { color: K.text, size: 0.75 }); });
    var pArr = [0, 1, 2].map(function (i) { return S.arrow([-2.1, 1.5 - i * 1.3], [0.4, 1.5 - i * 1.3], { color: K.yellow, width: 2 }); });
    var one = S.text([0, -3.4], 'Nhập một lần, mọi bản vẽ tự cập nhật', { color: K.text, size: 0.85 });

    /* tệp sao lưu */
    function file(cx, cy, w, s, col) {
      return [S.polygon(RC(cx, cy, w, 1.1), { color: col, width: 2, fill: col, fillOpacity: 0.15 }), S.text([cx, cy], s, { color: col, size: 0.62 })];
    }
    var fMain = file(-4.6, 1.4, 4.4, 'NHA_O.rvt (hỏng)', K.red);
    var fOld = file(-4.6, -0.3, 4.4, 'NHA_O.0007.rvt', K.muted);
    var fNew = file(-4.6, -1.7, 4.4, 'NHA_O.0008.rvt', K.green);
    var sv = S.tex([3.4, 1.4], '\\text{Ctrl+S, nhắc lưu mỗi } 30 \\text{ phút}', { color: K.orange, size: 0.85 });
    var bk = S.tex([3.4, -0.2], '\\text{tối đa } 20 \\text{ bản sao lưu}', { color: K.blue, size: 0.85 });
    var open = S.arrow([-2.3, -1.7], [-2.3, 0.9], { color: K.green, width: 2.5 });
    var openT = S.text([2.4, -2.0], 'Mở bản mới nhất rồi Save As lại', { color: K.green, size: 0.8 });

    var e1 = S.tex([0, 1.9], '\\text{Đơn vị chỉ đổi } \\textbf{hiển thị}\\text{, không đổi giá trị}', { color: K.yellow, size: 0.95 });
    var e2 = S.text([0, 0.6], 'Project Information: nhập một lần cho khung tên', { color: K.text, size: 0.85 });
    var e3 = S.text([0, -0.4], 'Lưu thường xuyên, giữ nhiều bản sao lưu', { color: K.text, size: 0.85 });

    S.step('Một ô sàn <b>4200 × 3600</b> mm, dày <b>120</b> mm. Thể tích bê tông là bao nhiêu?',
      [S.create(slab, { dur: 1 }), S.fadeIn([dL, dW], { delay: 0.8 }), S.fadeIn(dT, { delay: 1.2 })]);
    S.step('Diện tích bằng dài nhân rộng: <b>15,12 m²</b>. Nhân với bề dày 0,12 m được <b>1,8144 m³</b>.',
      [S.write(fA), S.write(fV, { delay: 1.2 })]);
    S.step('Nhưng bảng thống kê chỉ hiện "2 m³" nếu Volume làm tròn <b>0</b> chữ số. Tăng số chữ số lẻ thì kết quả sát giá trị thật hơn.',
      [S.fadeIn(store, { dur: 0.6 }), S.fadeIn([disp, dig], { delay: 0.6 }), S.set(n, { v: 3 }, { delay: 2, dur: 2.5, ease: 'linear' })], { wait: 1 });
    S.step('Giá trị lưu <b>không đổi</b>; chỉ chữ số hiển thị đổi. Vì vậy đặt Length mm (0 số lẻ), Area m² (2 số lẻ), Volume m³ (2–3 số lẻ).',
      [S.indicate(store, { color: K.yellow }), S.indicate(disp, { delay: 0.8 })], { wait: 1.5 });
    S.step('Đổi <b>Project Units</b> cũng vậy: 3600 mm, 3,6 m hay 11,81 ft đều là cùng một độ dài, Revit lưu nội bộ bằng feet.',
      [S.fadeOut([slab, dL, dW, dT, fA, fV, store, disp, dig], { dur: 0.5 }), S.create([bar, bE0, bE1], { delay: 0.5 }), S.fadeIn(lab, { delay: 1 }),
        S.set(u, { v: 1 }, { delay: 2.5, dur: 0.3 }), S.set(u, { v: 2 }, { delay: 4.5, dur: 0.3 }), S.fadeIn(inner, { delay: 4.8 }), S.fadeIn(same, { delay: 5.4 })], { wait: 1 });
    S.step('<b>Project Information</b> lưu tên công trình, chủ đầu tư, số dự án. Khung tên đọc trực tiếp các thông tin này.',
      [S.fadeOut([bar, bE0, bE1, lab, inner, same], { dur: 0.5 }), S.create([pi, tb], { delay: 0.5 }), S.fadeIn([piT, tbT, piRows, tbRows], { delay: 1 }),
        S.lag(pArr.map(function (a) { return S.create(a); }), 0.4, 1.6), S.fadeIn(one, { delay: 3 })]);
    S.step('Về lưu tệp: Revit giữ các bản sao <b>.0001, .0002…</b>. Tệp chính hỏng thì mở bản sao lưu mới nhất, rồi Save As lại.',
      [S.fadeOut([pi, tb, piT, tbT, piRows, tbRows, pArr, one], { dur: 0.5 }), S.create([fMain, fOld, fNew], { delay: 0.5 }), S.fadeIn([sv, bk], { delay: 1.2 }),
        S.create(open, { delay: 2.2 }), S.fadeIn(openT, { delay: 2.6 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> đặt đơn vị và làm tròn phù hợp, nhập Project Information một lần, và lưu thường xuyên.',
      [S.fadeOut([fMain, fOld, fNew, sv, bk, open, openT], { dur: 0.5 }), S.write(e1, { delay: 0.5 }), S.fadeIn([e2, e3], { delay: 1.3 }), S.indicate(e1, { delay: 2.2 })], { wait: 1 });
  }
});
