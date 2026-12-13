/* Hoạt tải sàn theo công năng, hoạt tải hồ bơi p = γw·h và quy tắc nhập tải */
GeoAnim.register('ch04_hoat_tai', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var i;
    // 1. sàn nhà ở với người
    var slab = S.polygon(rect(-5, -1.4, 5, -0.8), { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2.5 });
    var people = [];
    [-3.2, -0.6, 2.0].forEach(function (x) {
      people.push(S.circle([x, 0.45], 0.2, { color: K.white, fill: K.white, fillOpacity: 0.6, width: 2 }));
      people.push(S.polyline([[x, 0.25], [x, -0.4], [x - 0.25, -0.8]], { color: K.white, width: 2.5 }));
      people.push(S.polyline([[x, -0.4], [x + 0.25, -0.8]], { color: K.white, width: 2.5 }));
      people.push(S.polyline([[x - 0.3, 0.05], [x + 0.3, 0.05]], { color: K.white, width: 2.5 }));
    });
    var load = [];
    for (i = 0; i < 9; i++) load.push(S.arrow([-4 + i, 2.6], [-4 + i, 1.2], { color: K.orange, width: 2.5 }));
    var p1 = S.tex([0, 3.4], 'p = 200\\ \\mathrm{kG/m^2} = 2\\ \\mathrm{kN/m^2}', { color: K.orange, size: 1 });
    var cap1 = S.text([0, -2.3], 'Phòng ở: người, đồ đạc', { color: K.text, size: 0.8 });
    // 2. biểu đồ cột
    var data = [['Mái BT', 0.75], ['Sân thượng', 1.5], ['Phòng ở', 2], ['Ban công', 3], ['Cửa hàng', 4], ['Bãi xe', 5]];
    var bars = [], bl = [], bv = [], base = -2.6, sc = 0.7;
    data.forEach(function (d, k) {
      var x = -5.5 + k * 2.2, col = d[1] >= 5 ? K.red : (d[1] >= 3 ? K.orange : K.blue);
      bars.push(S.polygon(rect(x - 0.7, base, x + 0.7, base + d[1] * sc), { color: col, fill: col, fillOpacity: 0.4, width: 2 }));
      bl.push(S.text([x, base - 0.45], d[0], { color: K.text, size: 0.58 }));
      bv.push(S.tex([x, base + d[1] * sc + 0.4], S.fmt(d[1], d[1] % 1 ? 2 : 1), { color: col, size: 0.8 }));
    });
    var capB = S.text([0, 4.2], 'Hoạt tải tiêu chuẩn theo công năng (kN/m²)', { color: K.yellow, size: 0.85 });
    var capB2 = S.text([0, 3.3], 'Bãi xe: 500 kG/m² = 5 kN/m²', { color: K.red, size: 0.75 });
    // 3. hồ bơi
    var hw = 1.1, scw = 1.4, py = -3.0;
    var pslab = S.polygon(rect(-6, py - 0.4, 0.5, py), { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2.5 });
    var pw = [S.polygon(rect(-6.3, py - 0.4, -6, py + 2.3), { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 }),
      S.polygon(rect(0.5, py - 0.4, 0.8, py + 2.3), { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 })];
    var water = S.polygon(rect(-6, py, 0.5, py + hw * scw), { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 });
    var wdim = S.arrow([-3, py], [-3, py + hw * scw], { color: K.white, width: 2 });
    var wdimL = S.tex([-2.6, py + 0.75], 'h = 1{,}1\\ \\mathrm{m}', { color: K.white, size: 0.8, anchor: 'left' });
    var wa = [];
    for (i = 0; i < 6; i++) wa.push(S.arrow([-5.4 + i * 1.0, py + 1.3], [-5.4 + i * 1.0, py + 0.1], { color: K.blue, width: 2.5 }));
    var pf = S.tex([-2.8, 1.9], 'p = \\gamma_w\\, h = 10\\times1{,}1 = 11\\ \\mathrm{kN/m^2}', { color: K.blue, size: 0.95 });
    var pf0 = S.text([-2.8, 3.0], 'Hồ bơi: người đứng hay nước?', { color: K.text, size: 0.85 });
    // 4. so sánh
    var b1 = S.polygon(rect(3.0, -3.4, 4.2, -3.4 + 2 * 0.28), { color: K.white, fill: K.white, fillOpacity: 0.3, width: 2 });
    var b2 = S.polygon(rect(5.2, -3.4, 6.4, -3.4 + 11 * 0.28), { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2 });
    var b1l = S.tex([3.6, -3.4 + 0.56 + 0.4], '2', { color: K.white, size: 0.9 });
    var b2l = S.tex([5.8, -3.4 + 3.08 + 0.4], '11', { color: K.blue, size: 0.9 });
    var b1n = S.text([3.6, -3.85], 'Người', { color: K.white, size: 0.65 });
    var b2n = S.text([5.8, -3.85], 'Nước', { color: K.blue, size: 0.65 });
    var pick = S.text([4.8, 1.3], 'Lấy trường hợp lớn hơn', { color: K.yellow, size: 0.72 });
    // 5. quy tắc hướng
    var s5 = S.polygon(rect(-4, -1.2, 4, -0.6), { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2.5 });
    var ok = S.arrow([-1.8, 1.6], [-1.8, -0.5], { color: K.green, width: 4 });
    var okl = S.tex([-1.8, 2.3], '5', { color: K.green, size: 1.1 });
    var bad = S.arrow([1.8, -0.5], [1.8, 1.6], { color: K.red, width: 4 });
    var badl = S.tex([1.8, 2.3], '-5', { color: K.red, size: 1.1 });
    var cross = [S.segment([1.3, 0.2], [2.3, 1.2], { color: K.red, width: 3 }), S.segment([1.3, 1.2], [2.3, 0.2], { color: K.red, width: 3 })];
    var c5 = S.text([0, -2.4], 'Giá trị nhập đã là chiều trọng lực và chưa nhân hệ số vượt tải', { color: K.text, size: 0.72 });

    S.step('Đi trên sàn nhà ở, ta đặt người và đồ đạc: đó là <b>hoạt tải</b>. Tiêu chuẩn lấy $200$ kG/m², tức $2$ kN/m².',
      [S.create(slab), S.lag(people.map(function (p) { return S.create(p); }), 0.1), S.lag(load.map(function (a) { return S.create(a); }), 0.07, 0.5),
        S.write(p1, { delay: 1 }), S.write(cap1, { delay: 0.5 })]);
    S.step('Mỗi công năng một mức tải: càng đông người, càng nhiều xe, tải càng lớn. <b>Bãi xe lấy 5 kN/m²</b>, sân thượng chỉ 1,5.',
      [S.fadeOut([slab, p1, cap1].concat(people, load), { dur: 0.6 }), S.lag(bars.map(function (b) { return S.create(b); }), 0.2, 0.7),
        S.lag(bl.concat(bv).map(function (t) { return S.write(t); }), 0.1, 1.2), S.write(capB, { delay: 0.8 }), S.write(capB2, { delay: 2 })], { wait: 0.8 });
    S.step('Hồ bơi thì khác: nếu đầy nước, mực nước $h = 1{,}1$ m đè lên đáy hồ một áp lực $p = \\gamma_w h = 10\\times1{,}1 = 11$ kN/m².',
      [S.fadeOut([capB, capB2].concat(bars, bl, bv), { dur: 0.6 }), S.create(pslab, { delay: 0.7 }), S.create(pw, { delay: 0.7 }), S.create(water, { delay: 1 }),
        S.create(wdim, { delay: 1.6 }), S.write(wdimL, { delay: 1.8 }), S.lag(wa.map(function (a) { return S.create(a); }), 0.08, 2), S.write(pf0, { delay: 1 }), S.write(pf, { delay: 2.4 })]);
    S.step('So với người đứng ($2$ kN/m²), áp lực nước lớn gấp hơn $5$ lần. Ta lấy <b>tải nước</b> làm hoạt tải và đặt tên pattern "áp lực nước".',
      [S.create(b1), S.create(b2, { delay: 0.3 }), S.write(b1l, { delay: 0.8 }), S.write(b2l, { delay: 1 }), S.write(b1n), S.write(b2n), S.write(pick, { delay: 1.3 }), S.indicate(b2, { delay: 1.6 })]);
    S.step('Khi nhập vào bộ tải, giá trị đã theo <b>chiều trọng lực</b>: viết $5$ chứ không viết $-5$, và chưa nhân hệ số — hệ số nằm ở tổ hợp.',
      [S.fadeOut([pslab, water, wdim, wdimL, pf, pf0, pick, b1, b2, b1l, b2l, b1n, b2n].concat(pw, wa), { dur: 0.6 }), S.create(s5, { delay: 0.7 }), S.create(ok, { delay: 0.9 }), S.write(okl, { delay: 1.2 }),
        S.create(bad, { delay: 1.6 }), S.write(badl, { delay: 1.9 }), S.create(cross, { delay: 2.2 }), S.write(c5, { delay: 1.5 })]);
    S.step('Tóm lại: hoạt tải lấy theo công năng (nhà ở $2$, ban công $3$, bãi xe $5$ kN/m²), hồ bơi lấy $\\gamma_w h$, nhập cùng <b>TTHT</b> trong một bộ tải.',
      [S.indicate(okl, { dur: 1.2 }), S.indicate(c5, { dur: 1.2, delay: 0.3 })], { wait: 1.5 });
  }
});
