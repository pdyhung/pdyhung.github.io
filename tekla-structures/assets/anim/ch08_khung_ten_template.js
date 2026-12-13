/* Hoạt hình ch08 bài 2: khung tên CAD -> Graphic template A3_T5 (gốc (0,0,0), Crop, Ungroup, Grid density, lưu) */
GeoAnim.register('ch08_khung_ten_template', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var u = 1 / 60, ox = -7.6, oy = -2.6;          // 1 đơn vị = 60 mm; góc dưới trái của khung
    var W = 420, H = 297;
    var dv = S.value(1);                            // độ lệch gốc (phóng đại để thấy), 1 -> 0
    var gx = S.value(1), gy = S.value(1);           // độ lệch khung xanh, 1 -> 0
    function fx() { return ox + dv.s.v * 1.0; }
    function fy() { return oy + dv.s.v * 0.7; }
    function P(x, y) { return function () { return [fx() + x * u, fy() + y * u]; }; }   // toạ độ mm trong khung
    function Q(x0, y0, x1, y1) { return function () { return [[fx() + x0 * u, fy() + y0 * u], [fx() + x1 * u, fy() + y0 * u], [fx() + x1 * u, fy() + y1 * u], [fx() + x0 * u, fy() + y1 * u]]; }; }
    var outer = S.polygon(Q(0, 0, W, H), { color: K.white, width: 3, fill: K.white, fillOpacity: 0.05 });
    var inner = S.polygon(Q(20, 5, 415, 292), { color: K.grey, width: 1.5 });
    var tb = S.polygon(Q(295, 5, 415, 100), { color: K.white, width: 2 });
    var lines = [30, 55, 80].map(function (y) { return S.segment(P(295, y), P(415, y), { color: K.grey, width: 1.2 }); });
    var frame = [outer, inner, tb].concat(lines);
    var lFrame = S.text([-4.1, 4.0], 'Khung tên CAD: $420 \\times 297$', { color: K.white });
    var org = S.point([ox, oy], { color: K.red, r: 6, label: '(0,0,0)', labelDir: [0.9, -0.5] });
    var lId = S.text([-3.4, -3.9], 'ID: $X = 12,\\ Y = 8 \\Rightarrow \\sqrt{12^2 + 8^2} = ' + S.fmt(Math.sqrt(12 * 12 + 8 * 8), 2) + '$ mm', { color: K.yellow });
    var mv = S.arrow([ox + 1.0, oy + 0.7], [ox + 0.1, oy + 0.1], { color: K.orange, width: 3 });
    // khung xanh = vùng bản vẽ
    function G() { var a = gx.s.v * 0.6, b = gy.s.v * 0.45; return [[ox + a, oy + b], [ox + a + W * u, oy + b], [ox + a + W * u, oy + b + H * u], [ox + a, oy + b + H * u]]; }
    var green = S.polygon(G, { color: K.green, width: 2.5, dash: 9, fill: K.green, fillOpacity: 0.06 });
    var lGreen = S.text([-3.9, -3.9], 'Khung xanh = vùng bản vẽ', { color: K.green });
    var lCrop = S.text([-3.9, -4.4], 'Crop: fit cạnh trái và cạnh dưới', { color: K.green });
    // chữ trong khung tên sau Ungroup
    var cells = [['Tên CT', 42.5], ['Bản vẽ', 67.5], ['Tỷ lệ', 90]];
    var cellT = cells.map(function (c) { return S.text(P(355, c[1] - 2), c[0], { color: K.teal, anchor: 'center', size: 0.8 }); });
    var lFont = S.text([-3.9, -4.4], 'Ungroup rồi đổi font: .VnArial H', { color: K.teal });
    // lưới chấm: 5 mm -> 1 mm
    var gs = [], gd = [], i, j;
    for (i = 0; i < 6; i++) for (j = 0; j < 4; j++) gs.push(S.point([1.2 + i * 1.0, 2.6 - j * 1.0], { color: K.blue, r: 4 }));
    for (i = 0; i < 26; i++) for (j = 0; j < 16; j++) if (i % 5 || j % 5) gd.push(S.point([1.2 + i * 0.2, 2.6 - j * 0.2], { color: K.muted, r: 2 }));
    var tG1 = S.text([4.0, 3.55], 'Grid density = 5: 1 chấm = 5 mm', { color: K.blue });
    var tG2 = S.text([4.0, -1.2], 'Density = 1: 1 chấm = 1 mm', { color: K.yellow });
    // đường dẫn lưu
    var path = ['ProgramData', 'environments', 'se_asia', 'template', 'A3_T5'];
    var pb = path.map(function (n, k) { return S.text([4.2, 3.2 - k * 1.0], (k + 1) + '. ' + n, { color: k == 4 ? K.yellow : K.white, size: 1.1, anchor: 'center' }); });
    var pa = path.slice(1).map(function (n, k) { return S.arrow([4.2, 2.85 - k * 1.0], [4.2, 2.45 - k * 1.0], { color: K.muted, width: 2 }); });
    var lSave = S.text([4.2, -1.3], 'Ctrl+S, thư mục ẩn: bật Hidden items', { color: K.muted });
    var sum = S.text([4.2, -2.2], 'CAD (0,0,0) → Crop → Ungroup → A3_T5', { color: K.yellow });

    S.step('Hãng đã có khung tên A3 vẽ sẵn trong CAD: khổ giấy $420 \\times 297$ với bảng chữ ký ở góc dưới phải.',
      [S.create(frame, { dur: 1.6 }), S.write(lFrame, { delay: 1 })]);
    S.step('Điều kiện đầu tiên: gốc $(0,0,0)$ phải ở <b>góc dưới trái</b>. Lệnh <b>ID</b> báo $X=12$, $Y=8$ nghĩa là khung lệch gốc — phải Move về (hình vẽ phóng đại cho dễ thấy).',
      [S.create(org), S.fadeIn(mv, { delay: 0.5 }), S.write(lId, { delay: 0.8 })]);
    S.step('Dời khung về đúng gốc, rồi mới lưu DWG phiên bản thấp để đưa vào Template Editor.',
      [S.fadeOut(mv, { dur: 0.3 }), S.set(dv, { v: 0, dur: 1.4 }), S.fadeOut(lId, { delay: 1.2, dur: 0.4 })], { wait: 0.6 });
    S.step('Trong <b>Graphic template</b> có sẵn một <b>khung xanh</b> là vùng chứa bản vẽ — lúc mới chèn nó chưa trùng khung tên.',
      [S.create(green, { dur: 1.2 }), S.write(lGreen, { delay: 0.8 })]);
    S.step('<b>Crop</b> khung xanh: fit cạnh trái rồi cạnh dưới. Hai góc trùng thì hai khung khít hoàn toàn vì cùng cỡ $420 \\times 297$.',
      [S.write(lCrop, { delay: 0.2 }), S.set(gx, { v: 0, dur: 1.2 }), S.set(gy, { v: 0, dur: 1.2, delay: 1.4 }), S.indicate(green, { delay: 2.7 })]);
    S.step('Khung từ CAD vào dưới dạng block. <b>Ungroup</b> để chữ thành phần tử rời, rồi đổi font tiếng Việt cho cả loạt.',
      [S.fadeOut(lCrop, { dur: 0.3 }), S.fadeOut(lGreen, { dur: 0.3 }), S.write(lFont, { delay: 0.4 }), S.lag(cellT.map(function (t) { return S.fadeIn(t, { shift: [0, 0.2] }); }), 0.3, 0.4)]);
    S.step('Chữ chỉ dịch được theo lưới chấm, mặc định cách nhau $5$ mm. Muốn dịch mịn, đặt <b>Grid density</b> $= 1$: thêm $4$ chấm giữa mỗi khoảng.',
      [S.fadeOut([lFont].concat(cellT), { dur: 0.3 }), S.lag(S.fadeIn(gs, { scale: 0.3 }), 0.02, 0.2), S.write(tG1, { delay: 0.6 }),
       S.fadeIn(gd, { delay: 2.2, dur: 0.8 }), S.write(tG2, { delay: 2.4 })], { wait: 1 });
    S.step('Lưu bằng Ctrl+S vào thư mục template của môi trường <b>se_asia</b> (trong ProgramData, thư mục ẩn), đặt tên $A3\\_T5$.',
      [S.fadeOut([].concat(gs, gd, [tG1, tG2]), { dur: 0.4 }), S.lag(S.fadeIn(pb, { shift: [0, 0.2] }), 0.35, 0.5), S.lag(pa.map(function (a) { return S.fadeIn(a); }), 0.35, 0.8), S.write(lSave, { delay: 2.6 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> gốc về góc dưới trái, Crop hai cạnh, Ungroup để sửa chữ, lưu thành khung tên dùng được cho mọi bản vẽ.',
      [S.write(sum), S.indicate(pb[4], { delay: 0.8 }), S.indicate(outer, { delay: 0.8 })], { wait: 1.5 });
  }
});
