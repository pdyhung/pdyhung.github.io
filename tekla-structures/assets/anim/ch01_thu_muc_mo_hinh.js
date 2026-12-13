/* Hoạt hình ch01 b2: mô hình Tekla là một thư mục — .db1/.db2 trùng tên thư mục, quy tắc đổi tên, đường dẫn không dấu */
GeoAnim.register('ch01_thu_muc_mo_hinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(cx, cy, w, h) { return [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]]; }

    function box(cx, cy, w, h, col, fo) { return S.polygon(rect(cx, cy, w, h), { color: col, fill: col, fillOpacity: fo == null ? 0.15 : fo, width: 2.5 }); }
    // thư mục lớn
    var folder = S.polygon([[-7.6, 4.2], [-5.2, 4.2], [-4.7, 3.6], [0.6, 3.6], [0.6, -4.4], [-7.6, -4.4]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.08, width: 3 });
    var fname = S.text([-4.0, 2.9], 'NHA THEP DINH HINH', { color: K.yellow, size: 1.05 });
    var fnameNew = S.text([-4.0, 2.9], 'NHA THEP', { color: K.red, size: 1.05 });
    var fnameSave = S.text([-4.0, 2.9], 'BT01', { color: K.green, size: 1.05 });
    var db1 = box(-5.4, 1.7, 3.4, 0.8, K.blue), db2 = box(-2.0, 1.7, 3.4, 0.8, K.blue);
    var t1 = S.text([-5.4, 1.7], 'NHA THEP DINH HINH.db1', { color: K.blue, size: 0.5 });
    var t2 = S.text([-2.0, 1.7], 'NHA THEP DINH HINH.db2', { color: K.blue, size: 0.5 });
    var t1n = S.text([-5.4, 1.7], 'NHA THEP DINH HINH.db1', { color: K.red, size: 0.5 });
    var t2n = S.text([-2.0, 1.7], 'NHA THEP DINH HINH.db2', { color: K.red, size: 0.5 });
    var t1s = S.text([-5.4, 1.7], 'BT01.db1', { color: K.green, size: 0.8 });
    var t2s = S.text([-2.0, 1.7], 'BT01.db2', { color: K.green, size: 0.8 });
    var same = S.tex([-4.0, 0.85], '\\text{.db1} + \\text{.db2} + \\text{thư mục: cùng một tên}', { color: K.white, size: 0.85 });
    var subs = [['attributes', '.clm .prt .grd .num', 0.2, K.green], ['drawings', 'bản vẽ .dg', -1.1, K.orange], ['Reports', 'báo cáo', -2.4, K.purple], ['PlotFiles', 'PDF, DWG', -3.7, K.teal]];
    var sb = [], st = [];
    subs.forEach(function (s) {
      sb.push(box(-4.0, s[2], 6.6, 0.95, s[3], 0.12));
      st.push(S.text([-6.0, s[2]], s[0], { color: s[3], size: 0.85 }));
      st.push(S.text([-2.5, s[2]], s[1], { color: K.muted, size: 0.7 }));
    });
    // đổi tên
    var cross = S.polyline([[-1.0, 3.3], [-0.2, 2.5]], { color: K.red, width: 5 });
    var cross2 = S.polyline([[-0.2, 3.3], [-1.0, 2.5]], { color: K.red, width: 5 });
    var bad = S.text([4.2, 2.6], 'Đổi tên thư mục', { color: K.red, size: 0.95 });
    var bad2 = S.text([4.2, 1.7], 'chưa đổi .db1, .db2', { color: K.red, size: 0.95 });
    var bad3 = S.text([4.2, 0.6], '⇒ Tekla không nhận ra mô hình', { color: K.red, size: 0.9 });
    var ok1 = S.text([4.2, -0.8], 'Dùng File ▸ Save as', { color: K.green, size: 0.95 });
    var ok2 = S.text([4.2, -1.7], 'Tekla đổi cả ba tên đúng', { color: K.green, size: 0.95 });
    // đường dẫn
    var p1 = S.text([4.2, 3.0], 'D:\\Bài giảng\\Tekla', { color: K.red, size: 0.9 });
    var p1b = S.text([4.2, 2.2], 'có dấu → dễ lỗi', { color: K.red, size: 0.8 });
    var p2 = S.text([4.2, 0.9], 'D:\\Tekla\\BT01', { color: K.green, size: 0.9 });
    var p2b = S.text([4.2, 0.1], 'không dấu → mở được', { color: K.green, size: 0.8 });
    var zip = S.text([4.2, -1.3], 'Gửi cả thư mục (.zip)', { color: K.yellow, size: 0.9 });
    var zip2 = S.text([4.2, -2.1], 'không gửi một tệp lẻ', { color: K.yellow, size: 0.9 });
    var save = S.text([4.2, -3.4], 'Ctrl+S mỗi 5 phút', { color: K.teal, size: 0.9 });
    var lock = S.text([4.2, 3.9], 'MÔ HÌNH = THƯ MỤC', { color: K.white, size: 0.95 });

    S.step('Một mô hình Tekla <b>không phải một tệp</b> mà là cả một <b>thư mục</b> chứa toàn bộ dữ liệu.',
      [S.create(folder, { dur: 1.4 }), S.write(fname, { delay: 0.9 }), S.fadeIn(lock, { delay: 1.2 })]);
    S.step('Lõi là cặp tệp cơ sở dữ liệu <b>.db1</b> và <b>.db2</b>, luôn <b>trùng tên</b> với thư mục.',
      [S.lag([S.create(db1), S.create(db2)], 0.3), S.fadeIn([t1, t2], { delay: 0.8 }), S.write(same, { delay: 1.4 })]);
    S.step('Các thư mục con: <b>attributes</b> lưu thuộc tính đã Save as, <b>drawings</b> lưu bản vẽ, <b>Reports</b> lưu báo cáo, <b>PlotFiles</b> lưu tệp in, xuất.',
      [S.fadeOut(same, { dur: 0.4 }), S.lag(sb.map(function (b, i) { return S.create(b); }), 0.4, 0.3), S.lag(st.map(function (t) { return S.fadeIn(t); }), 0.2, 0.6)]);
    S.step('Nếu chỉ đổi tên <b>thư mục</b> trong Explorer, ba tên không còn khớp nhau — Tekla báo lỗi, mô hình như "biến mất".',
      [S.fadeOut(fname, { dur: 0.3 }), S.write(fnameNew, { delay: 0.3 }), S.set([t1, t2], { opacity: 0 }, { dur: 0.01 }), S.fadeIn([t1n, t2n], { dur: 0.3 }), S.create([cross, cross2], { delay: 0.8 }),
        S.fadeIn([bad, bad2, bad3], { delay: 1 })], { wait: 1 });
    S.step('Cách đúng: mở mô hình rồi dùng <b>File ▸ Save as</b> sang tên mới. Tekla đổi đồng thời thư mục, .db1 và .db2.',
      [S.fadeOut([fnameNew, t1n, t2n, cross, cross2, bad, bad2, bad3], { dur: 0.4 }), S.write(fnameSave, { delay: 0.4 }), S.fadeIn([t1s, t2s], { delay: 0.5 }), S.fadeIn([ok1, ok2], { delay: 0.9 }),
        S.indicate([db1, db2], { color: K.green, delay: 1.2 })]);
    S.step('Đường dẫn và tên nên <b>không dấu</b>: "D:\\Bài giảng" dễ gây lỗi mở mô hình, "D:\\Tekla" thì ổn.',
      [S.fadeOut([ok1, ok2], { dur: 0.4 }), S.fadeIn([p1, p1b], { delay: 0.5 }), S.fadeIn([p2, p2b], { delay: 1.2 })]);
    S.step('Gửi cho người khác thì gửi <b>cả thư mục</b> (nén .zip), và nhớ lưu thường xuyên bằng Ctrl+S.',
      [S.fadeOut([p1, p1b, p2, p2b], { dur: 0.4 }), S.fadeIn([zip, zip2], { delay: 0.5 }), S.fadeIn(save, { delay: 1.1 })]);
    S.step('<b>Tổng kết:</b> mô hình = thư mục; .db1, .db2 và thư mục trùng tên; đổi tên bằng Save as; đường dẫn không dấu; gửi nguyên thư mục.',
      [S.indicate([lock, folder], { dur: 1.3 })], { wait: 1.5 });
  }
});
