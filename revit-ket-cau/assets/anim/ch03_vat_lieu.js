/* Hoạt hình ch03 b3: vật liệu gắn vào cấu kiện — thẻ Material, gán cho Category, Type sàn, trọng lượng */
GeoAnim.register('ch03_vat_lieu', {
  bbox: [-8.5, 6, 12.5, -6],
  build: function (S, K) {
    function box(x, y, w, h, d, c) {
      var dx = 0.45 * d, dy = 0.35 * d, o = { color: c, fill: c, fillOpacity: 0.2, width: 2.5 };
      return {
        front: S.polygon([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], o),
        top: S.polygon([[x, y + h], [x + w, y + h], [x + w + dx, y + h + dy], [x + dx, y + h + dy]], { color: c, fill: c, fillOpacity: 0.35, width: 2.5 }),
        side: S.polygon([[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]], { color: c, fill: c, fillOpacity: 0.1, width: 2.5 }),
        all: function () { return [this.front, this.top, this.side]; }
      };
    }
    function recolor(b, c) { return b.all().map(function (p) { return S.set(p, { color: c, fill: c }); }); }
    var GAM = 25, a = 0.22, bq = 0.22, H = 3.6;
    var Vc = a * bq * H, Wc = Vc * GAM;
    var col = box(-7, -4, 1.2, 4.2, 1, K.grey), colL = S.text([-6.2, -4.8], 'cột', { color: K.muted, size: 0.75 });
    var beam = box(-4.6, 1.4, 3.2, 0.7, 1, K.grey), found = box(-4.6, -3.7, 2.4, 0.7, 1, K.grey);
    var lb = S.text([-3, 3.1], 'dầm', { color: K.muted, size: 0.75 }), lf = S.text([-3.4, -4.7], 'móng', { color: K.muted, size: 0.75 });
    var cardX = 3.2, cardY = 4.6;
    var card = S.polygon([[cardX - 0.4, cardY - 6.2], [cardX + 8.4, cardY - 6.2], [cardX + 8.4, cardY + 0.6], [cardX - 0.4, cardY + 0.6]], { color: K.teal, width: 2.5, fill: K.teal, fillOpacity: 0.07 });
    var cardT = S.text([cardX + 4, cardY - 0.2], 'Vật liệu: BT B20', { color: K.teal, size: 0.95 });
    var tabs = ['Identity', 'Graphics', 'Appearance', 'Physical', 'Thermal'], tabO = [], tabY = [];
    tabs.forEach(function (t, i) {
      var y = cardY - 1.2 - i * 0.95;
      tabO.push(S.text([cardX + 0.1, y], t, { color: K.muted, size: 0.75, anchor: 'left' }));
    });
    var ids = S.text([cardX + 3.4, cardY - 1.2], 'tên, mã hiệu, mô tả', { color: K.muted, size: 0.7, anchor: 'left' });
    var gr = S.text([cardX + 3.4, cardY - 2.15], 'màu, hatch khi cắt', { color: K.muted, size: 0.7, anchor: 'left' });
    var ph = S.tex([cardX + 5.4, cardY - 4.05], 'R_b = 11{,}5,\\ E_b = 27500', { color: K.yellow, size: 0.75 });
    var phN = S.text([cardX + 3.4, cardY - 4.8], 'MPa — chuyển sang phần mềm tính', { color: K.muted, size: 0.65, anchor: 'left' });
    var hatch = [];
    for (var k = 0; k < 6; k++) hatch.push(S.segment([-7 + 0.1, -4 + 0.4 + k * 0.7], [-7 + 0.1 + 0.5 + 0.5 * (k < 5 ? 0 : 0), -4 + 0.4 + k * 0.7 + 0.5], { color: K.teal, width: 1.5 }));
    var bar = S.arrow([cardX - 0.5, cardY - 1], [-3, 1.6], { color: K.teal, width: 2.5 });
    var barT = S.text([0.1, 2.5], 'Structural Material', { color: K.teal, size: 0.75 });
    /* sàn: một Type, nhiều sàn */
    var fl = [box(-0.5, -2.9, 2.8, 0.25, 0.8, K.grey), box(-0.5, -1.6, 2.8, 0.25, 0.8, K.grey), box(-0.5, -0.3, 2.8, 0.25, 0.8, K.grey)];
    var typ = S.tex([1.6, -4.6], '\\text{Type S120} \\Rightarrow 3\\ \\text{sàn}', { color: K.orange, size: 0.8 });
    var calc = S.tex([8.2, -4.8], 'V = ' + S.fmt(a, 2) + '\\cdot' + S.fmt(bq, 2) + '\\cdot' + S.fmt(H, 1) + ' = ' + S.fmt(Vc, 3) + '\\ \\text{m}^3', { color: K.white, size: 0.85 });
    var calc2 = S.tex([8.2, -5.5], 'W = ' + S.fmt(Vc, 3) + '\\cdot 25 \\approx ' + S.fmt(Wc, 1) + '\\ \\text{kN}', { color: K.yellow, size: 0.85 });
    var b25 = S.tex([cardX + 4, cardY - 5.6], 'B25:\\ R_b = 14{,}5,\\ E_b = 30000;\\ \\gamma = 25\\ \\text{không đổi}', { color: K.green, size: 0.7 });
    var vl = [col.front, col.top, col.side];

    S.step('Cột, dầm, móng mới chỉ là các khối xám — chưa có vật liệu thì chưa có màu, hatch hay đặc trưng cơ học.',
      [S.lag(S.create(col.all()), 0.2), S.lag(S.create(beam.all()), 0.2, 0.4), S.lag(S.create(found.all()), 0.2, 0.8), S.fadeIn([colL, lb, lf], { delay: 1.2 })]);
    S.step('Tạo vật liệu <b>BT B20</b> trong Material Browser. Mỗi vật liệu là một tập thông tin chia thành năm thẻ.',
      [S.create(card), S.write(cardT, { delay: 0.5 }), S.lag(S.fadeIn(tabO, { shift: [0.3, 0] }), 0.2, 0.9)]);
    S.step('Thẻ <b>Graphics</b> quy định màu và mẫu hatch khi cắt: bản vẽ mặt cắt tự có bê tông.',
      [S.indicate(tabO[1]), S.fadeIn(gr, { delay: 0.5 }), S.fadeIn(ids, { delay: 0.9 })]);
    S.step('Thẻ <b>Physical</b> mang cường độ và mô đun: B20 có $R_b = 11{,}5$ MPa, $E_b = 27500$ MPa.',
      [S.indicate(tabO[3]), S.write(ph, { delay: 0.5 }), S.fadeIn(phN, { delay: 1 })]);
    S.step('Gán cho cột, dầm, móng qua <b>Structural Material</b> trong Properties — cả nhóm đổi sang vật liệu mới, màu và hatch xuất hiện.',
      [S.create(bar), S.fadeIn(barT, { delay: 0.5 }), S.lag(recolor(col, K.teal).concat(recolor(beam, K.teal), recolor(found, K.teal)), 0.05, 1.2), S.lag(S.create(hatch), 0.1, 1.5)]);
    S.step('Sàn và tường là family hệ thống: vật liệu gắn vào <b>Type</b> (Edit Type ▸ Structure). Đổi một Type là đổi mọi sàn cùng Type.',
      [S.fadeOut([bar, barT, hatch]), S.lag(fl.map(function (f) { return S.create(f.all()); }), 0.4, 0.3), S.write(typ, { delay: 1.5 }),
       S.lag(fl.map(function (f) { return recolor(f, K.teal); }), 0.1, 2.4)]);
    S.step('Có vật liệu là tính được khối lượng. Một cột 220×220, cao 3,6 m: $V = ' + S.fmt(Vc, 3) + '$ m³, nặng $' + S.fmt(Vc, 3) + ' \\times 25 \\approx ' + S.fmt(Wc, 1) + '$ kN.',
      [S.write(calc), S.write(calc2, { delay: 1 }), S.indicate(col.front, { delay: 0.3 })]);
    S.step('Đổi B20 sang B25 chỉ đổi $R_b$, $E_b$; trọng lượng riêng 25 kN/m³ giữ nguyên nên tải bản thân không đổi.',
      [S.write(b25), S.indicate(calc2)]);
    S.step('<b>Tổng kết:</b> vật liệu gán cho Type/cấu kiện quyết định hatch, cơ lý và khối lượng; gán một lần, dùng cho cả nhóm.',
      [S.indicate([cardT, calc2], { dur: 1.2 })], { wait: 1.5 });
  }
});
