/* Hoạt hình ch01 b3: các loại tệp Revit, ba đường dẫn File Locations, tương thích phiên bản */
GeoAnim.register('ch01_duong_dan_mau', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function R(cx, cy, w, h) { return [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]]; }
    function box(cx, cy, w, h, col, big, small) {
      var p = S.polygon(R(cx, cy, w, h), { color: col, width: 2.5, fill: col, fillOpacity: 0.15 });
      var t1 = S.text([cx, cy + (small ? 0.3 : 0)], big, { color: col, size: 1.1 });
      var items = [p, t1];
      if (small) items.push(S.text([cx, cy - 0.38], small, { color: K.muted, size: 0.65 }));
      return items;
    }
    /* ba bước đầu: bốn loại tệp */
    var rte = box(-5, 2.3, 3.4, 1.6, K.blue, '.rte', 'mẫu dự án');
    var rvt = box(1.5, 2.3, 3.4, 1.6, K.yellow, '.rvt', 'dự án');
    var rft = box(-5, -1.2, 3.4, 1.6, K.blue, '.rft', 'mẫu family');
    var rfa = box(1.5, -1.2, 3.4, 1.6, K.green, '.rfa', 'family');
    var a1 = S.arrow([-3.1, 2.3], [-0.4, 2.3], { color: K.text, width: 2.5 });
    var l1 = S.text([-1.75, 2.9], 'New Project', { color: K.text, size: 0.65 });
    var a2 = S.arrow([-3.1, -1.2], [-0.4, -1.2], { color: K.text, width: 2.5 });
    var l2 = S.text([-1.75, -0.6], 'New Family', { color: K.text, size: 0.65 });
    var a3 = S.arrow([1.5, -0.35], [1.5, 1.45], { color: K.green, width: 2.5 });
    var l3 = S.text([4.2, 0.55], 'Load Family', { color: K.green, size: 0.8 });
    var r1 = [rte, rvt, a1, l1], r2 = [rft, rfa, a2, l2], r3 = [a3, l3];

    /* bước 4: ba đường dẫn */
    var head = S.text([0, 4.1], 'File ▸ Options ▸ File Locations', { color: K.yellow, size: 0.9 });
    var rows = [
      [2.5, 'Project templates', '.rte   Structural Analysis-DefaultMetric', K.blue],
      [0.4, 'Default path for family templates', '.rft   Family Templates / English', K.blue],
      [-1.7, 'Places… (Libraries)', '.rfa   thư viện family dùng chung', K.green]
    ];
    var rowObjs = rows.map(function (d) {
      var L = S.polygon(R(-4.3, d[0], 5.2, 1.1), { color: d[3], width: 2, fill: d[3], fillOpacity: 0.12 });
      var Lt = S.text([-4.3, d[0]], d[1], { color: d[3], size: 0.7 });
      var ar = S.arrow([-1.65, d[0]], [0.35, d[0]], { color: K.text, width: 2 });
      var Rr = S.polygon(R(3.9, d[0], 6.6, 1.1), { color: d[3], width: 2 });
      var Rt = S.text([3.9, d[0]], d[2], { color: K.text, size: 0.62 });
      return [L, Lt, ar, Rr, Rt];
    });
    var cnt = S.tex([0, -3.6], '3 \\text{ đường dẫn, thiết lập một lần}', { color: K.text, size: 0.9 });

    /* bước 5: thư mục theo phiên bản */
    var v1 = box(-4.8, 1.8, 3.8, 1.2, K.grey, 'Revit 2019');
    var f1 = box(2.8, 1.8, 4.2, 1.2, K.orange, 'US Metric');
    var v2 = box(-4.8, -0.6, 3.8, 1.2, K.grey, 'Revit 2021+');
    var f2 = box(2.8, -0.6, 4.2, 1.2, K.orange, 'English');
    var va1 = S.arrow([-2.8, 1.8], [0.5, 1.8], { color: K.text, width: 2 });
    var va2 = S.arrow([-2.8, -0.6], [0.5, -0.6], { color: K.text, width: 2 });
    var pth = S.text([0, -2.9], 'C:/ProgramData/Autodesk/RVT 2021/Templates/English/', { color: K.muted, size: 0.62 });
    var pth2 = S.text([0, -3.6], 'Structural Analysis-DefaultMetric.rte', { color: K.yellow, size: 0.8 });

    /* bước 6: tương thích phiên bản */
    var oldA = box(-4.8, 1.8, 3.4, 1.2, K.green, 'family 2021');
    var newA = box(3.6, 1.8, 3.4, 1.2, K.yellow, 'Revit 2024');
    var okA = S.arrow([-3.0, 1.8], [1.9, 1.8], { color: K.green, width: 3 });
    var okT = S.text([-0.5, 2.5], 'mở được', { color: K.green, size: 0.8 });
    var newB = box(-4.8, -1.0, 3.4, 1.2, K.yellow, 'family 2024');
    var oldB = box(3.6, -1.0, 3.4, 1.2, K.green, 'Revit 2021');
    var noB = S.arrow([-3.0, -1.0], [1.9, -1.0], { color: K.red, width: 3 });
    var x1 = S.segment([-0.5, -0.5], [0.3, -1.5], { color: K.red, width: 4 });
    var x2 = S.segment([-0.5, -1.5], [0.3, -0.5], { color: K.red, width: 4 });
    var noT = S.text([-0.5, -2.0], 'không mở', { color: K.red, size: 0.8 });

    /* bước 7: tổng kết */
    var e1 = S.tex([0, 1.6], '\\text{.rte}\\to\\text{.rvt}\\qquad\\text{.rft}\\to\\text{.rfa}', { color: K.yellow, size: 1.1 });
    var e2 = S.text([0, 0.2], 'File Locations: mẫu dự án, mẫu family, thư viện', { color: K.text, size: 0.85 });
    var e3 = S.text([0, -0.8], 'Tệp phiên bản mới không mở được ở Revit cũ', { color: K.muted, size: 0.85 });

    S.step('Revit dùng bốn loại tệp. <b>Mẫu dự án</b> .rte là khuôn để tạo <b>dự án</b> .rvt.',
      [S.create(rte, { dur: 1 }), S.create(a1, { delay: 0.8 }), S.fadeIn(l1, { delay: 1 }), S.create(rvt, { delay: 1.4 })]);
    S.step('Tương tự, <b>mẫu family</b> .rft là khuôn để tạo <b>family</b> .rfa: cột, dầm, móng.',
      [S.create(rft, { dur: 1 }), S.create(a2, { delay: 0.8 }), S.fadeIn(l2, { delay: 1 }), S.create(rfa, { delay: 1.4 })]);
    S.step('Family làm xong được <b>nạp</b> vào dự án bằng <b>Load Family</b>.',
      [S.create(a3), S.fadeIn(l3, { delay: 0.3 }), S.indicate(rfa[0], { delay: 1, color: K.green })]);
    S.step('Trước khi vẽ, khai báo ba đường dẫn trong <b>File Locations</b>: mẫu dự án, mẫu family và thư viện family.',
      [S.fadeOut([r1, r2, r3], { dur: 0.5 }), S.fadeIn(head, { delay: 0.5 }),
        S.lag(rowObjs.map(function (o) { return S.create(o); }), 0.6, 0.7), S.fadeIn(cnt, { delay: 3 })], { wait: 1 });
    S.step('Tên thư mục phụ thuộc phiên bản: Revit 2019 dùng <b>US Metric</b>, từ 2021 là <b>English</b>. Dự án kết cấu bắt đầu từ mẫu Structural Analysis-DefaultMetric.',
      [S.fadeOut([head, rowObjs, cnt], { dur: 0.5 }), S.create([v1, va1, f1], { delay: 0.5 }), S.create([v2, va2, f2], { delay: 1.5 }),
        S.fadeIn(pth, { delay: 2.5 }), S.fadeIn(pth2, { delay: 3 })], { wait: 1 });
    S.step('Lưu ý phiên bản: tệp tạo ở Revit cũ mở được ở Revit mới, nhưng <b>không</b> mở ngược lại.',
      [S.fadeOut([v1, v2, f1, f2, va1, va2, pth, pth2], { dur: 0.5 }), S.create([oldA, okA, newA], { delay: 0.5 }), S.fadeIn(okT, { delay: 1.5 }),
        S.create([newB, noB, oldB], { delay: 2.2 }), S.create([x1, x2], { delay: 3.2, dur: 0.5 }), S.fadeIn(noT, { delay: 3.4 })]);
    S.step('<b>Tóm lại:</b> mẫu tạo ra sản phẩm, đường dẫn thiết lập một lần, và nhớ không mở tệp mới ở bản cũ.',
      [S.fadeOut([oldA, okA, newA, okT, newB, noB, oldB, x1, x2, noT], { dur: 0.5 }), S.write(e1, { delay: 0.5 }), S.fadeIn(e2, { delay: 1.3 }), S.fadeIn(e3, { delay: 1.7 }), S.indicate(e1, { delay: 2.2 })], { wait: 1 });
  }
});
