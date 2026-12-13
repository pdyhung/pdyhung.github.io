/* Hoạt hình ch05 b5: Object group — Property / Condition / Value lọc cột, dầm; bộ lọc hiển thị */
GeoAnim.register('ch05_bo_loc_chon', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var xs = [-7, -4.2, -1.4], ys = [3, 0, -3];
    var cols = [], beams = [], i, j, nBig = 0;
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) {
      var big = j === 1, s = big ? 0.5 : 0.36;
      if (big) nBig++;
      cols.push({ big: big, o: S.polygon([[xs[i] - s, ys[j] - s], [xs[i] + s, ys[j] - s], [xs[i] + s, ys[j] + s], [xs[i] - s, ys[j] + s]], { color: K.white, fill: K.white, fillOpacity: 0.35, width: 2.5 }) });
    }
    for (j = 0; j < 3; j++) for (i = 0; i < 2; i++) beams.push(S.segment([xs[i] + 0.6, ys[j]], [xs[i + 1] - 0.6, ys[j]], { color: K.white, width: 3 }));
    for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) beams.push(S.segment([xs[i], ys[j] - 0.6], [xs[i], ys[j + 1] + 0.6], { color: K.white, width: 3 }));
    var nCol = cols.length, nBeam = beams.length, nH300 = nCol - nBig;
    var allCols = cols.map(function (c) { return c.o; });
    var h300 = cols.filter(function (c) { return !c.big; }).map(function (c) { return c.o; });
    var big350 = cols.filter(function (c) { return c.big; }).map(function (c) { return c.o; });
    var panel = S.polygon([[1.9, 4.2], [7.9, 4.2], [7.9, -4.2], [1.9, -4.2]], { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.12 });
    var pHead = S.text([4.9, 3.7], '<b>Object group</b>', { color: K.muted, size: 0.9 });
    var rowT = S.tex([2.2, 2.4], '\\text{Type: Part}', { color: K.white, size: 0.8, anchor: 'left' });
    var rowP = S.tex([2.2, 1.4], '\\text{Property: Profile}', { color: K.blue, size: 0.8, anchor: 'left' });
    var rowC = S.tex([2.2, 0.4], '\\text{Condition: Equals}', { color: K.green, size: 0.8, anchor: 'left' });
    var rowV = S.tex([2.2, -0.6], '\\text{Value: H300}', { color: K.yellow, size: 0.8, anchor: 'left' });
    var cnt = S.tex([4.9, -2.0], '\\text{chọn được: } ' + nH300, { color: K.yellow, size: 0.95 });
    var note = S.text([4.9, -3.2], 'Select filter', { color: K.muted, size: 0.8 });
    var total = S.text([-4.2, 4.4], 'Mô hình: ' + nCol + ' cột + ' + nBeam + ' dầm = ' + (nCol + nBeam) + ' assembly', { color: K.muted, size: 0.85 });

    S.step('Mô hình thật có hàng trăm part. Đây là một khung nhỏ: ' + nCol + ' cột và ' + nBeam + ' dầm, nhìn từ trên xuống.',
      [S.lag(allCols.map(function (c) { return S.create(c); }), 0.1), S.lag(beams.map(function (c) { return S.create(c); }), 0.08, 0.5), S.write(total, { delay: 1.5 })]);
    S.step('Muốn chọn riêng một loại, ta tạo <b>Object group</b>: gồm Object type, Property, Condition và Value.',
      [S.create(panel), S.write(pHead), S.write(rowT, { delay: 0.3 }), S.write(rowP, { delay: 0.6 }), S.write(rowC, { delay: 0.9 })]);
    S.step('Đặt Value = <b>H300</b>: chỉ các cột H300 sáng lên (' + nH300 + ' cột); cột H350 ở giữa và dầm bị loại.',
      [S.write(rowV), S.set(beams, { opacity: 0.25 }), S.set(big350, { opacity: 0.25 }), S.set(h300, { color: K.yellow, fill: K.yellow, fillOpacity: 0.6 }), S.write(cnt, { delay: 0.6 }), S.write(note, { delay: 0.6 })]);
    S.step('Muốn lấy <b>tất cả cột</b>, kể cả H350: đổi sang Assembly, Assembly/Position number <b>bắt đầu bằng SC*</b>.',
      [S.retex(rowP, '\\text{Property: Assembly/Position}'), S.retex(rowC, '\\text{Condition: Starts with}', { delay: 0.3 }), S.retex(rowV, '\\text{Value: SC*}', { delay: 0.6 }),
        S.set(big350, { opacity: 1, color: K.yellow, fill: K.yellow, fillOpacity: 0.6, delay: 1.2 }), S.retex(cnt, '\\text{chọn được: } ' + nCol, { delay: 1.2 })]);
    S.step('Muốn lấy <b>tất cả dầm</b>: Value <b>SB*</b>. Không lọc dầm theo chiều dài, vì dầm bị cắt nên mỗi đoạn một độ dài.',
      [S.set(allCols, { opacity: 0.25, color: K.white, fill: K.white, fillOpacity: 0.35 }), S.set(beams, { opacity: 1, color: K.yellow, width: 4 }), S.retex(rowV, '\\text{Value: SB*}'), S.retex(cnt, '\\text{chọn được: } ' + nBeam)]);
    S.step('Với <b>bộ lọc hiển thị</b> (view filter), phần không khớp bị ẩn hẳn, màn hình chỉ còn các cột.',
      [S.set(allCols, { opacity: 1, color: K.yellow, fill: K.yellow, fillOpacity: 0.6 }), S.fadeOut(beams), S.retex(rowV, '\\text{Value: SC*}'), S.retex(cnt, '\\text{hiện: } ' + nCol + '\\text{ cột}'), S.retex(note, 'View filter')]);
    S.step('Lọc xong mà không chọn được gì? Đặt lại filter về <b>Standard</b>: mọi cấu kiện hiện và chọn được trở lại.',
      [S.fadeIn(beams), S.set(beams, { opacity: 1, color: K.white, width: 3 }), S.set(allCols, { color: K.white, fill: K.white, fillOpacity: 0.35 }), S.retex(rowV, '\\text{Filter: Standard}'), S.retex(cnt, '\\text{tất cả: } ' + (nCol + nBeam))]);
    S.step('<b>Tóm lại:</b> bộ lọc = Property + Condition + Value, lưu bằng Save as; dùng một nhóm cho chọn, hiển thị và xuất khối lượng.',
      [S.indicate([rowP, rowC, rowV], { dur: 1.2 })], { wait: 1.5 });
  }
});
