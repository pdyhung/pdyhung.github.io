/* Hoạt hình ch08 bài 5: in PDF Fit to Page (hệ số thu phóng) và ba định dạng xuất PDF / DWG / IFC */
GeoAnim.register('ch08_in_pdf_dwg_ifc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function T(p, s, o) { return S.tex(p, '\\text{' + s + '}', o); }
    function rect(cx, cy, w, h) { return [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]]; }
    var u = 0.02, cx = -3.2, cy = 0;           // 1 mm giấy = 0,02 đơn vị
    var A3 = [420, 297], A4 = [297, 210];
    var kap = Math.min(A4[0] / A3[0], A4[1] / A3[1]);   // hệ số in
    var eff = 100 / kap;                                 // tỷ lệ thực tế
    var m5 = 5000 / eff;                                 // 5 m thật trên giấy (mm)
    var f1 = function (x) { return (Math.round(x * 10) / 10 + '').replace('.', '{,}'); };
    var kv = S.value(1);
    var page = S.polygon(rect(cx, cy, A4[0] * u, A4[1] * u), { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3 });
    var pageT = T([cx, -3.55], 'Giấy A4: 297 × 210 mm', { color: K.white, size: 0.75 });
    var sheet = S.polygon(function () { var k = kv.s.v; return rect(cx, cy, A3[0] * u * k, A3[1] * u * k); },
      { color: K.blue, fill: K.blue, fillOpacity: 0.15, width: 3 });
    var sheetT = S.tex([cx, 3.4], function () { return '\\text{Sheet A3: } ' + Math.round(420 * kv.s.v) + '\\times ' + Math.round(297 * kv.s.v) + '\\ \\text{mm}'; }, { color: K.blue, size: 0.8 });
    var bar = S.segment(function () { var k = kv.s.v; return [cx - 1.4 * k, cy - 1.0 * k]; }, function () { var k = kv.s.v; return [cx - 1.4 * k + 50 * u * k, cy - 1.0 * k]; }, { color: K.yellow, width: 5 });
    var barT = S.tex(function () { var k = kv.s.v; return [cx - 1.4 * k + 25 * u * k, cy - 1.0 * k - 0.45]; },
      function () { return '5\\ \\text{m} \\to ' + f1(50 * kv.s.v) + '\\ \\text{mm}'; }, { color: K.yellow, size: 0.75 });
    var lost = T([cx, -4.3], 'Zoom 100\\%: phần ngoài giấy bị cắt', { color: K.red, size: 0.75 });
    var rx = 5.0;
    var e1 = S.tex([rx, 3.0], '\\kappa=\\min\\!\\left(\\dfrac{297}{420},\\dfrac{210}{297}\\right)', { size: 0.8, color: K.white });
    var e2 = S.tex([rx, 1.5], '\\kappa=' + f1(kap * 100) + '\\%', { size: 1.1, color: K.yellow });
    var e3 = S.tex([rx, 0.1], '\\dfrac{100}{\\kappa}\\approx ' + Math.round(eff) + ' \\Rightarrow 1:' + Math.round(eff), { size: 0.95, color: K.yellow });
    var e4 = T([rx, -1.2], 'Thước 1:100 không còn đúng', { color: K.red, size: 0.7 });
    // định dạng xuất
    function card(x, col, name, who) {
      return { box: S.polygon(rect(x, 1.0, 4.6, 3.0), { color: col, fill: col, fillOpacity: 0.16, width: 3 }),
        t: S.tex([x, 1.9], '\\text{' + name + '}', { color: col, size: 1.4 }), w: T([x, 0.6], who, { color: K.white, size: 0.7 }) };
    }
    var cP = card(-5.2, K.red, 'PDF', 'nộp, lưu hồ sơ'), cD = card(0, K.blue, 'DWG', 'người làm AutoCAD'), cI = card(5.2, K.green, 'IFC', 'phần mềm BIM khác');
    var cmd = [T([-5.2, -1.4], 'File ▸ Print / Export ▸ PDF', { color: K.red, size: 0.62 }),
               T([0, -1.4], 'File ▸ Export ▸ CAD Formats', { color: K.blue, size: 0.62 }),
               T([5.2, -1.4], 'File ▸ Export ▸ IFC', { color: K.green, size: 0.62 })];
    var dwg = [T([0, -2.5], 'Export Setup: ánh xạ lớp (layer)', { color: K.blue, size: 0.7 }), T([0, -3.2], 'đơn vị và phiên bản AutoCAD', { color: K.blue, size: 0.7 })];
    var ifc = [T([5.2, -2.5], 'Chọn phiên bản IFC2x3 / IFC4', { color: K.green, size: 0.7 }), T([5.2, -3.2], 'mất tham số family, view, sheet', { color: K.orange, size: 0.7 })];
    var px = [Math.round(420 / 25.4 * 300), Math.round(297 / 25.4 * 300)];
    var pdf = [T([-5.2, -2.5], 'Fit to Page đổi tỷ lệ in', { color: K.red, size: 0.7 }), T([-5.2, -3.2], 'giữ tỷ lệ: Zoom 100\\%', { color: K.red, size: 0.7 })];

    S.step('Bản vẽ A3 cần in ra giấy <b>A4</b>. Đoạn vàng là 5 m thật ở tỷ lệ 1:100, dài 50 mm. Chọn Zoom 100% thì sheet lớn hơn giấy và bị cắt.',
      [S.create(page), S.write(pageT, { delay: 0.5 }), S.create(sheet, { delay: 0.8 }), S.write(sheetT, { delay: 1.2 }), S.create([bar, barT], { delay: 1.6 }), S.write(lost, { delay: 2 })]);
    S.step('Chế độ <b>Fit to Page</b> thu nhỏ sheet cho vừa giấy, với hệ số $\\kappa = \\min(297/420,\\ 210/297)$.',
      [S.fadeOut(lost, { dur: 0.4 }), S.write(e1, { delay: 0.3 }), S.set(kv, { v: kap }, { dur: 2.5, ease: 'inOut', delay: 1 })]);
    S.step('Hai tỉ số bằng nhau: $\\kappa = ' + f1(kap * 100) + '\\%$. Sheet vừa khít, nhưng đoạn 5 m chỉ còn ' + f1(m5).replace('{,}', ',') + ' mm.',
      [S.write(e2), S.indicate(barT, { delay: 0.5 })]);
    S.step('Tỷ lệ thực tế của bản in là $100/\\kappa \\approx ' + Math.round(eff) + '$, tức 1:' + Math.round(eff) + '. Dùng thước 1:100 trên bản này sẽ đo sai.',
      [S.write(e3), S.write(e4, { delay: 1 })]);
    S.step('Ba định dạng xuất cho ba người nhận: <b>PDF</b> để nộp và lưu hồ sơ, <b>DWG</b> cho người làm AutoCAD, <b>IFC</b> cho phần mềm BIM khác.',
      [S.fadeOut([page, pageT, sheet, sheetT, bar, barT, e1, e2, e3, e4], { dur: 0.6 }), S.create([cP.box, cP.t, cP.w], { delay: 0.7 }), S.create([cD.box, cD.t, cD.w], { delay: 1.2 }), S.create([cI.box, cI.t, cI.w], { delay: 1.7 }), S.write(cmd, { delay: 2.2 })]);
    S.step('Với <b>DWG</b>, hãy mở <b>Export Setup</b> để ánh xạ lớp, đơn vị và phiên bản AutoCAD; không thì mọi thứ dồn vào lớp mặc định.',
      [S.write(dwg), S.indicate(cD.box, { color: K.yellow })]);
    S.step('Với <b>IFC</b>, chọn phiên bản (IFC2x3 hoặc IFC4) và kiểm tra lại mô hình: IFC không mang đủ tham số family, view, sheet.',
      [S.write(ifc), S.indicate(cI.box, { color: K.yellow })]);
    S.step('<b>Tóm lại:</b> Fit to Page đổi tỷ lệ in (giữ 1:100 thì Zoom 100% và đúng khổ giấy); PDF để nộp, DWG cho CAD, IFC cho BIM.',
      [S.write(pdf), S.indicate(cP.box, { color: K.yellow })], { wait: 1.5 });
  }
});
