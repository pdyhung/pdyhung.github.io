/* Hoạt hình ch08 bài 6: multi-drawing, in PDF (độ dày nét theo màu), xuất DWG, tỷ lệ bản CAD nền, sửa đánh số SC0 */
GeoAnim.register('ch08_multi_in_pdf', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
    function sheet(px, py) {
      return [S.polygon(rect(px, py, 2.2, 1.55), { color: K.blue, width: 2.5, fill: K.blue, fillOpacity: 0.1 }),
        S.segment([px + 0.7, py + 0.25], [px + 0.7, py + 1.2], { color: K.purple, width: 3 }), S.segment([px + 1.5, py + 0.25], [px + 1.5, py + 1.2], { color: K.purple, width: 3 }),
        S.segment([px + 0.7, py + 1.05], [px + 1.5, py + 1.05], { color: K.green, width: 3 })];
    }
    // ----- bước 1: 4 view -> 4 bản vẽ -----
    var vNames = ['Trục 1', 'Trục 2', 'Trục 3', 'Trục B'];
    var vBox = vNames.map(function (n, i) { return S.polygon(rect(-7.4, 3.0 - i * 1.2, 1.9, 0.7), { color: K.teal, width: 2, fill: K.teal, fillOpacity: 0.12 }); });
    var vTxt = vNames.map(function (n, i) { return S.text([-6.45, 3.35 - i * 1.2], n, { color: K.teal, anchor: 'center' }); });
    var arr1 = S.arrow([-5.2, 1.5], [-4.0, 1.5], { color: K.white, width: 3 });
    var lMulti = S.text([-5.8, 4.2], 'Create multi-drawing', { color: K.yellow, anchor: 'center' });
    var sh = [].concat(sheet(-3.6, 2.4), sheet(-1.2, 2.4), sheet(-3.6, 0.4), sheet(-1.2, 0.4));
    var files = ['@GA 1-75', '@DIM', '@PM', '@DUONG NET', '@GRID'].map(function (n, i) { return S.text([2.6, 3.8 - i * 0.8], n, { color: K.yellow, anchor: 'left' }); });
    var fArr = S.arrow([2.5, 2.4], [1.3, 2.4], { color: K.yellow, width: 2.5 });
    // ----- bước 2: in PDF -----
    var pdf = S.polygon(rect(2.2, -3.0, 1.5, 1.9), { color: K.red, width: 2.5, fill: K.red, fillOpacity: 0.12 });
    var pdfT = S.text([2.95, -2.05], 'PDF', { color: K.red, anchor: 'center', size: 1.2 });
    var pArr = S.arrow([0.6, 0.3], [2.4, -0.9], { color: K.red, width: 2.5 });
    var set = ['Scale = 1', 'A3, Landscape', 'Black and white', 'Lưu @IN'].map(function (n, i) { return S.text([2.6, 3.8 - i * 0.8], n, { color: i == 3 ? K.yellow : K.white, anchor: 'left' }); });
    // ----- bước 3: độ dày nét -----
    var lw1 = S.segment([2.4, 3.8], [3.8, 3.8], { color: K.yellow, width: 8 });
    var lw2 = S.segment([2.4, 2.6], [3.8, 2.6], { color: K.grey, width: 8 / 3 });
    var lw1t = S.tex([5.9, 3.8], '3 \\times 0.1 = ' + S.fmt(3 * 0.1, 1) + '\\ \\mathrm{mm}', { color: K.yellow, size: 0.85 });
    var lw2t = S.tex([5.9, 2.6], '1 \\times 0.1 = ' + S.fmt(1 * 0.1, 1) + '\\ \\mathrm{mm}', { color: K.grey, size: 0.85 });
    var lwN1 = S.text([4.6, 4.35], 'Nét chính (xanh, vàng)', { color: K.yellow, anchor: 'center' });
    var lwN2 = S.text([4.6, 3.15], 'Các màu còn lại', { color: K.grey, anchor: 'center' });
    var lwR = S.text([4.6, 1.7], 'Nét chính dày gấp $' + (3 / 1) + '$ lần nét phụ', { color: K.white, anchor: 'center' });
    // ----- bước 4: DWG -----
    var dwg = S.polygon(rect(5.6, -3.0, 1.5, 1.9), { color: K.orange, width: 2.5, fill: K.orange, fillOpacity: 0.12 });
    var dwgT = S.text([6.35, -2.05], 'DWG', { color: K.orange, anchor: 'center', size: 1.2 });
    var dArr = S.arrow([1.3, 0.3], [5.7, -0.9], { color: K.orange, width: 2.5 });
    var dNote = S.text([6.35, -3.6], 'Trục bị vỡ nét', { color: K.orange, anchor: 'center' });
    // ----- bước 5: bản CAD nền -----
    var cadBar = S.segment([-1.8, 1.0], [1.8, 1.0], { color: K.blue, width: 5 });
    var cadE = [S.segment([-1.8, 0.7], [-1.8, 1.3], { color: K.blue, width: 3 }), S.segment([1.8, 0.7], [1.8, 1.3], { color: K.blue, width: 3 })];
    var cadT = S.text([0, 1.7], 'Đo trong CAD: $36$ đơn vị', { color: K.blue, anchor: 'center', size: 1.1 });
    var cadR = S.text([0, 0.3], 'Đoạn thật trong mô hình: $5400$ mm', { color: K.green, anchor: 'center', size: 1.1 });
    var cadK = S.tex([0, -1.0], '\\dfrac{5400}{36} = ' + (5400 / 36), { color: K.yellow, size: 1.5 });
    var cadS = S.text([0, -2.3], 'Add model: Scale $1/' + (5400 / 36) + '$', { color: K.yellow, anchor: 'center', size: 1.1 });
    // ----- bước 6: đánh số -----
    var cxs = [-3, 0, 3];
    var cols = cxs.map(function (x) { return S.polygon(rect(x - 0.2, -0.6, 0.4, 2.4), { color: K.purple, fill: K.purple, fillOpacity: 0.7, width: 1.5 }); });
    var cLab = cxs.map(function (x) { return S.tex([x, 2.4], '\\mathrm{SC0}', { color: K.red, size: 1.3 }); });
    var cP1 = S.text([0, -1.5], 'Assembly prefix = SC, Start number = 1', { color: K.white, anchor: 'center', size: 1.1 });
    var cP2 = S.text([0, -2.3], 'Rồi chạy Numbering', { color: K.muted, anchor: 'center' });
    // ----- bước 7 -----
    var chain = ['Thiết lập @', 'Multi-drawing', 'PDF / DWG'].map(function (t, i) { return S.text([-4.8 + i * 4.8, 1.5], t, { color: [K.yellow, K.blue, K.red][i], anchor: 'center', size: 1.3 }); });
    var chArr = [S.arrow([-3.0, 1.5], [-1.9, 1.5], { color: K.muted, width: 3 }), S.arrow([1.9, 1.5], [3.0, 1.5], { color: K.muted, width: 3 })];
    var tSum = S.text([0, -0.4], 'Lưu một lần, gặt hàng loạt', { color: K.white, anchor: 'center', size: 1.1 });

    S.step('Hiện các view mặt đứng trục 1, 2, 3 và B, rồi <b>Create multi-drawing</b>: chọn cả $4$ view, bấm một lần — Tekla sinh $4$ bản vẽ GA.',
      [S.lag(S.create(vBox), 0.2), S.write(vTxt, { delay: 0.5 }), S.write(lMulti, { delay: 0.6 }), S.fadeIn(arr1, { delay: 1.2 }), S.lag(S.create(sh), 0.12, 1.6)]);
    S.step('Bốn bản vẽ đã đẹp ngay vì dùng các thuộc tính đã lưu: @GA 1-75, @DIM, @PM, @DUONG NET, @GRID. Chỉ cần kéo gọn dim và mark.',
      [S.fadeOut([].concat(vBox, vTxt, [lMulti, arr1]), { dur: 0.5 }), S.fadeIn(fArr, { delay: 0.4 }), S.lag(S.write(files), 0.25, 0.5), S.indicate(sh, { delay: 2 })], { wait: 0.8 });
    S.step('<b>In PDF</b>: chọn máy in PDF, Scale $=1$, khổ A3 nằm ngang, đen trắng, xem trước rồi Print; lưu cấu hình thành @IN.',
      [S.fadeOut(files.concat([fArr]), { dur: 0.4 }), S.fadeIn(pArr, { delay: 0.5 }), S.create(pdf, { delay: 0.7 }), S.write(pdfT, { delay: 1 }), S.lag(S.write(set), 0.3, 0.8)], { wait: 0.8 });
    S.step('Độ dày nét nhập theo <b>mã màu</b> nhân $0.1$ mm: nét chính (xanh, vàng) mã $3$ nên dày $0.3$ mm, các màu còn lại mã $1$ chỉ $0.1$ mm.',
      [S.fadeOut(set, { dur: 0.4 }), S.create([lw1, lw2], { delay: 0.5 }), S.write([lw1t, lw2t], { delay: 0.9 }), S.write([lwN1, lwN2], { delay: 0.7 }), S.write(lwR, { delay: 1.8 })], { wait: 0.8 });
    S.step('<b>Xuất sang AutoCAD</b>: File ▸ Export ▸ Drawing, mỗi bản vẽ thành một tệp DWG; mở lên thường chỉ đường trục bị vỡ nét.',
      [S.fadeOut([lw1, lw2, lw1t, lw2t, lwN1, lwN2, lwR], { dur: 0.4 }), S.fadeIn(dArr, { delay: 0.5 }), S.create(dwg, { delay: 0.7 }), S.write(dwgT, { delay: 1 }), S.write(dNote, { delay: 1.3 })], { wait: 0.8 });
    S.step('<b>Chèn bản CAD làm nền</b>: đo trong CAD được $36$ đơn vị cho đoạn thật $5400$ mm, nên tỷ lệ là $5400 / 36 = 150$, tức $1/150$.',
      [S.fadeOut([].concat(sh, [pArr, pdf, pdfT, dArr, dwg, dwgT, dNote]), { dur: 0.5 }), S.create([cadBar].concat(cadE), { delay: 0.6 }), S.write(cadT, { delay: 0.9 }), S.write(cadR, { delay: 1.5 }), S.write(cadK, { delay: 2.2 }), S.write(cadS, { delay: 3 })], { wait: 0.8 });
    S.step('Lỗi đánh số: cột SC hiện "SC0". Chọn các cột, đặt Assembly prefix $=$ SC, Start number $= 1$, rồi chạy Numbering.',
      [S.fadeOut([cadBar, cadT, cadR, cadK, cadS].concat(cadE), { dur: 0.5 }), S.create(cols, { delay: 0.5 }), S.write(cLab, { delay: 0.9 }), S.write(cP1, { delay: 1.4 }), S.write(cP2, { delay: 1.8 }),
       S.set(cLab, { color: K.green, dur: 0.6, delay: 3.4 }), S.retex(cLab[0], '\\mathrm{SC\\text{-}1}', { delay: 3.4 }), S.retex(cLab[1], '\\mathrm{SC\\text{-}2}', { delay: 3.4 }), S.retex(cLab[2], '\\mathrm{SC\\text{-}3}', { delay: 3.4 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> thiết lập lưu thành tệp @, rồi multi-drawing sinh hàng loạt bản vẽ, in PDF nét theo màu hoặc xuất DWG.',
      [S.fadeOut([].concat(cols, cLab, [cP1, cP2]), { dur: 0.5 }), S.lag(S.write(chain), 0.4, 0.5), S.fadeIn(chArr, { delay: 1.2 }), S.write(tSum, { delay: 1.6 }), S.indicate(chain, { delay: 2.4 })], { wait: 1.5 });
  }
});
