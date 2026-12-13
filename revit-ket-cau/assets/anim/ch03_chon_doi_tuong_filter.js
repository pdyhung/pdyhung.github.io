/* Hoạt hình ch03 b1: quét chọn Window/Crossing, Filter theo Category, Select All Instances */
GeoAnim.register('ch03_chon_doi_tuong_filter', {
  bbox: [-8.5, 6, 12.5, -6],
  build: function (S, K) {
    var cols = [], beams = [], i, j, k;
    var C2 = { '1,1': 1, '2,1': 1 };
    for (j = 0; j < 3; j++) for (i = 0; i < 4; i++) {
      var x = -6 + 3 * i, y = 2.5 - 2.5 * j, big = !!C2[i + ',' + j], h = big ? 0.32 : 0.2;
      var base = big ? K.orange : K.blue;
      cols.push({ x: x, y: y, big: big, base: base, bb: [x - h, y - h, x + h, y + h],
        p: S.polygon([[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]], { color: base, fill: base, fillOpacity: 0.7, width: 2 }) });
    }
    function bm(a, b) {
      var A = cols[a], B = cols[b];
      beams.push({ bb: [Math.min(A.x, B.x), Math.min(A.y, B.y), Math.max(A.x, B.x), Math.max(A.y, B.y)],
        p: S.segment([A.x, A.y], [B.x, B.y], { color: K.green, width: 4 }) });
    }
    for (j = 0; j < 3; j++) for (i = 0; i < 3; i++) bm(j * 4 + i, j * 4 + i + 1);
    for (j = 0; j < 2; j++) for (i = 0; i < 4; i++) bm(j * 4 + i, (j + 1) * 4 + i);
    function inside(bb, r) { return bb[0] >= r[0] && bb[2] <= r[2] && bb[1] >= r[1] && bb[3] <= r[3]; }
    function touch(bb, r) { return !(bb[2] < r[0] || bb[0] > r[2] || bb[3] < r[1] || bb[1] > r[3]); }
    function sel(list, f) { return list.filter(f); }
    function rectPts(r) { return [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]]; }
    function paint(items, on) {
      return items.map(function (o) {
        var c = on ? K.yellow : (o.base || K.green);
        return S.set(o.p, { color: c, fill: c });
      });
    }
    var all = cols.concat(beams);
    var W = [-7, -1.2, 1.5, 3.4], X = [-4.5, -1.2, 1.5, 3.4];
    var winRect = S.polygon(rectPts(W), { color: K.teal, fill: K.teal, fillOpacity: 0.1, width: 2.5 });
    var crsRect = S.polygon(rectPts(X), { color: K.pink, fill: K.pink, fillOpacity: 0.1, width: 2.5, dash: 8 });
    var winS = all.filter(function (o) { return inside(o.bb, W); });
    var crsS = all.filter(function (o) { return touch(o.bb, X); });
    var winN = winS.length, crsN = crsS.length;
    var winCols = winS.filter(function (o) { return cols.indexOf(o) >= 0; }).length;
    var crsCols = crsS.filter(function (o) { return cols.indexOf(o) >= 0; }).length;
    var crsBeams = crsN - crsCols;
    var title = S.text([-2.5, 5.2], 'Mặt bằng tầng 1: cột và dầm', { color: K.text, size: 0.9 });
    var legend = S.text([-2.5, -5.2], 'cột C1 (xanh), cột C2 (cam), dầm (lục)', { color: K.muted, size: 0.75 });
    var cnt = S.tex([-2.5, -4.3], '\\text{Đang chọn: } 0', { color: K.yellow, size: 0.9 });
    var tW = S.text([-4, 4.4], 'Quét trái → phải: chỉ lấy vật nằm trọn trong khung', { color: K.teal, size: 0.75 });
    var tX = S.text([-1.5, 4.4], 'Quét phải → trái: chạm khung là chọn', { color: K.pink, size: 0.75 });
    var nColsAll = cols.length, nBeamsAll = beams.length;
    var nC1 = cols.filter(function (c) { return !c.big; }).length, nC2 = nColsAll - nC1;
    var px = 8.2;
    var pnl = S.polygon(rectPts([5.2, -2.6, 11.7, 3.6]), { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.08 });
    var pT = S.text([px + 0.2, 3.1], 'Filter', { color: K.yellow, size: 0.9 });
    var r1 = S.text([px - 0.9, 1.7], '☑ Structural Columns', { color: K.blue, size: 0.75, anchor: 'left' });
    var n1 = S.tex([10.9, 1.7], String(crsCols), { color: K.blue, size: 0.9 });
    var r2 = S.text([px - 0.9, 0.5], '☑ Structural Framing', { color: K.green, size: 0.75, anchor: 'left' });
    var n2 = S.tex([10.9, 0.5], String(crsBeams), { color: K.green, size: 0.9 });
    var r2b = S.text([px - 0.9, 0.5], '☐ Structural Framing', { color: K.muted, size: 0.75, anchor: 'left' });
    var inst = S.tex([px + 0.2, -1.2], '\\text{Cùng Type C1: } ' + nC1, { color: K.blue, size: 0.85 });
    var inst2 = S.tex([px + 0.2, -2.1], '\\text{(giả sử 3 tầng) } ' + nC1 + '\\times 3 = ' + (nC1 * 3), { color: K.blue, size: 0.8 });
    var vis = S.text([-2.5, 5.2], 'Select All Instances ▸ Visible in View', { color: K.yellow, size: 0.85 });

    S.step('Mặt bằng tầng 1 có ' + nColsAll + ' cột và ' + nBeamsAll + ' dầm. Muốn sửa cả nhóm thì phải <b>chọn</b> cho đúng và nhanh.',
      [S.fadeIn(title), S.lag(S.create(beams.map(function (b) { return b.p; })), 0.05), S.lag(S.create(cols.map(function (c) { return c.p; })), 0.05, 0.6), S.fadeIn(legend, { delay: 1.5 })]);
    S.step('Quét chọn <b>trái → phải</b> (Window): chỉ những vật nằm <b>trọn</b> trong khung mới được chọn — ở đây ' + winN + ' vật.',
      [S.fadeIn(tW), S.create(winRect), S.lag(paint(winS, true), 0.05, 1), S.fadeIn(cnt, { delay: 1.2 }), S.retex(cnt, '\\text{Đang chọn: } ' + winN, { delay: 1.3 })]);
    S.step('Quét <b>phải → trái</b> (Crossing): vật chỉ <b>chạm</b> khung cũng được chọn, nên được ' + crsN + ' vật, nhiều hơn hẳn.',
      [S.fadeOut([tW, winRect]), S.lag(paint(winS, false), 0.02, 0.2), S.fadeIn(tX, { delay: 0.8 }), S.create(crsRect, { delay: 0.8 }),
       S.lag(paint(crsS, true), 0.04, 1.8), S.retex(cnt, '\\text{Đang chọn: } ' + crsN, { delay: 1.9 })]);
    S.step('Nhóm đang chọn lẫn cả cột và dầm. Mở <b>Filter</b>: Revit liệt kê từng Category kèm số lượng — ' + crsCols + ' cột, ' + crsBeams + ' dầm.',
      [S.fadeIn([pnl, pT, r1, n1, r2, n2], { shift: [0.5, 0] })]);
    S.step('Bỏ dấu ở <b>Structural Framing</b>: dầm rời khỏi nhóm chọn, chỉ còn ' + crsCols + ' cột để sửa.',
      [S.hide(r2), S.show(r2b), S.set(n2, { opacity: 0.3 }), S.lag(paint(crsS.filter(function (o) { return cols.indexOf(o) < 0; }), false), 0.03), S.retex(cnt, '\\text{Đang chọn: } ' + crsCols), S.fadeOut(tX)]);
    var one = cols[0];
    S.step('Cách thứ ba: chọn một cột C1 rồi <b>Select All Instances</b> — mọi vật cùng Type được chọn. Visible in View: ' + nC1 + ' cột C1.',
      [S.fadeOut([pnl, pT, r1, n1, r2b, n2, crsRect]), S.lag(paint(crsS.filter(function (o) { return cols.indexOf(o) >= 0; }), false), 0.02),
       S.fadeOut(title), S.fadeIn(vis, { delay: 0.6 }),
       S.lag(paint(cols.filter(function (c) { return !c.big; }), true), 0.07, 0.9), S.retex(cnt, '\\text{Đang chọn: } ' + nC1, { delay: 1 }), S.fadeIn(inst, { delay: 1.5 })]);
    S.step('<b>In Entire Project</b> lấy cả các tầng khác: với 3 tầng có ' + nC1 + '×3 = ' + (nC1 * 3) + ' cột C1.',
      [S.fadeIn(inst2, { shift: [0, -0.3] }), S.indicate(inst2)]);
    S.step('<b>Tổng kết:</b> Window = nằm trọn khung; Crossing = chạm khung; Filter = lọc theo Category; Select All Instances = chọn theo Type.',
      [S.fadeOut([vis, inst, inst2, legend]), S.lag(paint(all, false), 0.01), S.fadeIn(title, { delay: 0.5 }), S.indicate(cnt, { delay: 1 })], { wait: 1.5 });
  }
});
