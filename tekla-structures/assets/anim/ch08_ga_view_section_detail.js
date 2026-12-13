/* Hoạt hình ch08 bài 4: gom 4 view vào một bản vẽ GA, chọn tỷ lệ 1/75, Part mark, Detail view, Section view */
GeoAnim.register('ch08_ga_view_section_detail', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
    var PW = 12000, PH = 7500, u = 0.02;            // mặt bằng ví dụ 12000 x 7500 mm; 1 mm giấy = 0,02 đơn vị
    var CW = 4.0, CH = 2.8;                          // ô chứa view trên tờ A3
    var n = S.value(100);                            // mẫu số tỷ lệ 1/n

    // ----- bước 1: các cốt sàn trong mô hình -----
    var slabs = [], i, lv = [0, 3000, 6000], sx = -6.4;
    for (i = 0; i < 3; i++) {
      var y = -2.6 + i * 1.9;
      slabs.push(S.polygon([[sx, y], [sx + 3.6, y], [sx + 4.4, y + 0.7], [sx + 0.8, y + 0.7]], { color: K.green, width: 2.5, fill: K.green, fillOpacity: 0.15 }));
    }
    var cols = [[0, 0], [3.6, 0], [4.4, 0.7], [0.8, 0.7]].map(function (d) { return S.segment([sx + d[0], -2.6 + d[1]], [sx + d[0], 1.2 + d[1]], { color: K.purple, width: 3 }); });
    var lvL = lv.map(function (z, k) { return S.text([-1.1, -2.25 + k * 1.9], 'Cốt ' + z, { color: K.white, anchor: 'left' }); });
    var l4 = S.text([4.2, 1.5], '4 view: 1 hình 3D + 3 mặt bằng', { color: K.yellow, anchor: 'center', size: 1.1 });

    // ----- bước 2: tờ A3 với 4 ô -----
    var sheet = S.polygon(rect(-7.8, -3, 8.4, 5.94), { color: K.white, width: 2.5, fill: K.white, fillOpacity: 0.04 });
    var cx = [-5.7, -1.5], cy = [1.5, -1.5];
    var fx = -7.1, fy = 0.3, fw = 2.4, fh = 1.6, dx = 0.8, dy = 0.7;
    var front = S.polygon(rect(fx, fy, fw, fh), { color: K.white, width: 2, fill: K.white, fillOpacity: 0.05 });
    var back = S.polygon(rect(fx + dx, fy + dy, fw, fh), { color: K.grey, width: 1.3, dash: 6 });
    var edges3d = [[fx, fy], [fx + fw, fy], [fx + fw, fy + fh], [fx, fy + fh]].map(function (p) { return S.segment(p, [p[0] + dx, p[1] + dy], { color: K.grey, width: 1.3, dash: 6 }); });
    var cL3 = S.polygon(rect(fx, fy, 0.22, fh), { color: K.purple, fill: K.purple, fillOpacity: 0.7, width: 1 });
    var cR3 = S.polygon(rect(fx + fw - 0.22, fy, 0.22, fh), { color: K.purple, fill: K.purple, fillOpacity: 0.7, width: 1 });
    var b3 = S.polygon(rect(fx + 0.22, fy + fh - 0.3, fw - 0.44, 0.22), { color: K.green, fill: K.green, fillOpacity: 0.7, width: 1 });
    var view3d = [front, back].concat(edges3d, [cL3, cR3, b3]);
    var plans = [], planObjs = [], cells = [[cx[1], cy[0], 'Cốt 0'], [cx[0], cy[1], 'Cốt 3000'], [cx[1], cy[1], 'Cốt 6000']];
    function hw() { return PW / n.s.v * u / 2; }
    function hh() { return PH / n.s.v * u / 2; }
    function over() { return 2 * hw() > CW || 2 * hh() > CH; }
    cells.forEach(function (c) {
      var X = c[0], Y = c[1];
      var o = S.polygon(function () { return [[X - hw(), Y - hh()], [X + hw(), Y - hh()], [X + hw(), Y + hh()], [X - hw(), Y + hh()]]; }, { color: function () { return over() ? K.red : K.green; }, width: 2.5, fill: K.green, fillOpacity: 0.08 });
      var m = S.segment(function () { return [X - hw(), Y]; }, function () { return [X + hw(), Y]; }, { color: K.green, width: 2.5 });
      planObjs.push(o, m);
      [-1, 0, 1].forEach(function (a) { [-1, 1].forEach(function (b) {
        planObjs.push(S.point(function () { return [X + a * hw(), Y + b * hh()]; }, { color: K.purple, r: 5 }));
      }); });
      plans.push(o);
    });
    var cellL = cells.map(function (c) { return S.text([c[0] - 1.45, c[1] + 1.3], c[2], { color: K.muted, size: 0.75 }); }).concat([S.text([-7.45, 2.7], '3D', { color: K.muted, size: 0.75 })]);

    // ----- bước 3: tỷ lệ -----
    var tScale = S.tex([4.2, 3.6], function () { return '1/' + Math.round(n.s.v); }, { color: K.yellow, size: 1.6 });
    var tW = S.tex([4.2, 2.4], function () { var N = Math.round(n.s.v); return '\\dfrac{12000}{' + N + '} = ' + S.fmt(PW / N, 0) + '\\ \\mathrm{mm}'; }, { color: K.white, size: 1.1 });
    var tCell = S.text([4.2, 1.2], 'Ô chứa view rộng $' + Math.round(CW / u) + '$ mm', { color: K.muted, anchor: 'center' });
    var tVerdict = S.text([4.2, 0.4], function () { return over() ? 'Quá to: tràn ô' : 'Vừa ô'; }, { color: function () { return over() ? K.red : K.green; }, anchor: 'center', size: 1.1 });
    // ----- bước 4: Part mark -----
    var X1 = cx[1], Y1 = cy[0];
    function hw75() { return PW / 75 * u / 2; } function hh75() { return PH / 75 * u / 2; }
    var mk1 = S.text([X1 - hw75() + 0.6, Y1 + hh75() - 0.35], 'SC-1', { color: K.blue, size: 0.85 });
    var mk2 = S.text([X1, Y1 + 0.22], 'SB-6', { color: K.blue, size: 0.85 });
    var tMark = S.text([4.2, 3.6], 'Mặt bằng hiện mark: SC-1, SB-6', { color: K.blue, anchor: 'center', size: 1.0 });
    var tMark2 = S.text([4.2, 2.8], '3D không cần mark', { color: K.muted, anchor: 'center' });
    // ----- bước 5: Detail view -----
    var dc = [X1 - hw75(), Y1 - hh75()];
    var dCirc = S.circle(dc, 0.4, { color: K.orange, width: 2.5, dash: 6 });
    var dLink = S.arrow([dc[0] + 0.4, dc[1] + 0.1], [2.8, 2.2], { color: K.orange, width: 2.5 });
    var dBig = S.circle([4.6, 2.2], 1.3, { color: K.orange, width: 3, fill: K.orange, fillOpacity: 0.06 });
    var dIn = [S.polygon(rect(4.25, 1.85, 0.7, 0.7), { color: K.purple, fill: K.purple, fillOpacity: 0.7, width: 1 }), S.segment([3.5, 2.5], [4.25, 2.5], { color: K.green, width: 3 }), S.segment([4.95, 2.5], [5.7, 2.5], { color: K.green, width: 3 })];
    var dLab = S.text([4.6, 3.75], 'Detail A', { color: K.orange, anchor: 'center', size: 1.1 });
    // ----- bước 6: Section view -----
    var X2 = cx[1], Y2 = cy[1];
    var cut = S.segment([X2, Y2 - 1.35], [X2, Y2 + 1.35], { color: K.teal, width: 2.5, dash: 8 });
    var cutA = [S.arrow([X2, Y2 - 1.3], [X2 - 0.5, Y2 - 1.3], { color: K.teal, width: 3 }), S.arrow([X2, Y2 + 1.3], [X2 - 0.5, Y2 + 1.3], { color: K.teal, width: 3 })];
    var cutL = [S.text([X2 + 0.3, Y2 - 1.2], '1', { color: K.teal, size: 0.9 }), S.text([X2 + 0.3, Y2 + 1.2], '1', { color: K.teal, size: 0.9 })];
    var sLink = S.arrow([X2 + 0.4, Y2 - 0.9], [2.8, -2.0], { color: K.teal, width: 2.5 });
    var sv = [S.polygon(rect(3.1, -3.5, 0.35, 2.6), { color: K.purple, fill: K.purple, fillOpacity: 0.7, width: 1 }), S.polygon(rect(5.5, -3.5, 0.35, 2.6), { color: K.purple, fill: K.purple, fillOpacity: 0.7, width: 1 }),
      S.polygon(rect(3.45, -1.45, 2.05, 0.4), { color: K.green, fill: K.green, fillOpacity: 0.7, width: 1 })];
    var sLab = S.text([4.45, -4.2], 'Mặt cắt 1', { color: K.teal, anchor: 'center', size: 1.1 });
    var tNum = S.text([4.2, 0.0], 'Detail: A, B, C…   Section: 1, 2, 3…', { color: K.yellow, anchor: 'center', size: 1.0 });

    S.step('Trước khi tạo bản vẽ, ta hiện các view cần dùng trong mô hình: mặt bằng ở cốt $0$, $3000$ và $6000$, cộng một hình 3D.',
      [S.lag(S.create(slabs), 0.4), S.lag(S.create(cols), 0.2, 1), S.lag(S.write(lvL), 0.3, 1.2), S.write(l4, { delay: 2 })]);
    S.step('Giữ Ctrl chọn cả $4$ view rồi <b>Create GA</b>: một tờ A3 gom đủ $4$ hình. Hình 3D đặt đầu để người xem hình dung công trình.',
      [S.fadeOut([].concat(slabs, cols, lvL, [l4]), { dur: 0.5 }), S.create(sheet, { delay: 0.5 }), S.create(view3d, { delay: 1.1 }), S.lag(S.create(planObjs), 0.05, 1.5), S.fadeIn(cellL, { delay: 2.2 })]);
    S.step('Tỷ lệ mặc định $1/100$ làm hình nhỏ. Đổi thành $1/50$ thì mặt bằng $12000$ mm dài $240$ mm — tràn ô, nên chọn <b>$1/75$</b>: $160$ mm, vừa.',
      [S.write(tScale), S.write(tW, { delay: 0.3 }), S.write(tCell, { delay: 0.5 }), S.write(tVerdict, { delay: 0.5 }),
       S.set(n, { v: 50, dur: 1.6, delay: 1.5 }), S.set(n, { v: 75, dur: 1.6, delay: 4.2 })], { wait: 1.2 });
    S.step('Ở mặt bằng, <b>Part mark</b> cho biết cấu kiện nào nằm đâu (SC-1, SB-6…), chữ xanh cao $2.5$. Tên lấy từ kết quả đánh số.',
      [S.fadeOut([tScale, tW, tCell, tVerdict], { dur: 0.4 }), S.write(tMark, { delay: 0.5 }), S.write(tMark2, { delay: 0.8 }), S.write(mk1, { delay: 1 }), S.write(mk2, { delay: 1.3 })]);
    S.step('Chỗ phức tạp thì trích <b>Detail view</b>: bấm tâm, bấm bán kính rồi "ném" hình ra ngoài, sau đó phóng to bằng Scale.',
      [S.fadeOut([tMark, tMark2], { dur: 0.4 }), S.create(dCirc, { delay: 0.5 }), S.fadeIn(dLink, { delay: 1.2 }), S.create(dBig, { delay: 1.6 }), S.create(dIn, { delay: 2.2 }), S.write(dLab, { delay: 2.4 })]);
    S.step('<b>Section view</b>: bấm $4$ điểm xác định mặt cắt rồi đặt hình cắt ra ngoài; mũi tên cho biết hướng nhìn.',
      [S.create(cut, { dur: 1 }), S.fadeIn(cutA, { delay: 0.8 }), S.write(cutL, { delay: 1 }), S.fadeIn(sLink, { delay: 1.6 }), S.create(sv, { delay: 2 }), S.write(sLab, { delay: 2.4 })]);
    S.step('Ký hiệu để khỏi trùng: Detail đánh <b>A, B, C…</b>, còn Section bắt đầu từ <b>1, 2, 3…</b>.',
      [S.write(tNum), S.indicate([dLab, sLab], { delay: 0.6 })]);
    S.step('<b>Tóm lại:</b> một tờ A3 gom 3D và các mặt bằng ở tỷ lệ $1/75$, thêm Part mark, Detail A và Section 1 ở chỗ cần — 3D đã đúng nên chi tiết chắc chắn đúng.',
      [S.indicate(sheet, { dur: 1.2 }), S.indicate([dBig, sv[2]], { delay: 0.4 })], { wait: 1.5 });
  }
});
