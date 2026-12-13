/* Hoạt hình ch08 bài 3: Layout = khổ giấy + khung tên A3_T5; ghim góc; kích thước trên giấy = thật / N */
GeoAnim.register('ch08_layout_kho_giay', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var SZ = { A1: [841, 594], A2: [594, 420], A3: [420, 297], A4: [297, 210] };
    var COL = { A1: K.purple, A2: K.orange, A3: K.yellow, A4: K.teal };
    var u1 = 1 / 130, u2 = 1 / 60, ox = -7.6, oy = -2.6;
    function rect(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
    var names = ['A1', 'A2', 'A3', 'A4'];
    var sheets = {}, labs = [];
    names.forEach(function (n, k) {
      sheets[n] = S.polygon(rect(ox, oy, SZ[n][0] * u1, SZ[n][1] * u1), { color: COL[n], width: n == 'A3' ? 3.5 : 2.5, fill: COL[n], fillOpacity: 0.05 });
      labs.push(S.text([4.0, 3.6 - k * 0.85], n + ': ' + SZ[n][0] + ' × ' + SZ[n][1], { color: COL[n], size: 1.1 }));
    });
    var area = function (n) { return SZ[n][0] * SZ[n][1]; };
    var ratio = S.text([4.0, 0.0], 'Diện tích A3 gấp A4: $' + S.fmt(area('A3') / area('A4'), 1) + '$ lần', { color: K.white });
    var spec = S.text([4.0, 3.9], 'Specific size: $420 \\times 297$', { color: K.yellow, size: 1.1 });
    // A3 phóng to
    var big = rect(ox, oy, 420 * u2, 297 * u2);
    function Q(x0, y0, x1, y1) { return [[ox + x0 * u2, oy + y0 * u2], [ox + x1 * u2, oy + y0 * u2], [ox + x1 * u2, oy + y1 * u2], [ox + x0 * u2, oy + y1 * u2]]; }
    var tb = S.polygon(Q(295, 5, 415, 100), { color: K.white, width: 2, fill: K.white, fillOpacity: 0.08 });
    var tbl = S.text([ox + 355 * u2, oy + 52 * u2], 'A3_T5', { color: K.white, anchor: 'center', size: 1.0 });
    var inner = S.polygon(Q(20, 5, 415, 292), { color: K.grey, width: 1.5 });
    // ba phần của Layout
    var L1 = S.text([4.2, 2.6], 'Layout: A3', { color: K.yellow, size: 1.1, anchor: 'center' });
    var L2 = S.text([4.2, 1.4], 'Table: A3_T5', { color: K.white, size: 1.1, anchor: 'center' });
    var L3 = S.text([4.2, 0.2], 'Table layout: offset, ghim góc', { color: K.green, size: 1.1, anchor: 'center' });
    var Lar = [S.arrow([4.2, 2.3], [4.2, 1.7], { color: K.muted, width: 2 }), S.arrow([4.2, 1.1], [4.2, 0.5], { color: K.muted, width: 2 })];
    // khung xanh lệch
    var gx = S.value(1), gy = S.value(1);
    function G() { var a = gx.s.v * 0.6, b = gy.s.v * 0.45; return [[ox + a, oy + b], [ox + a + 420 * u2, oy + b], [ox + a + 420 * u2, oy + b + 297 * u2], [ox + a, oy + b + 297 * u2]]; }
    var green = S.polygon(G, { color: K.green, width: 2.5, dash: 9, fill: K.green, fillOpacity: 0.06 });
    var lOff = S.text([4.2, -1.4], 'Khung xanh lệch $10$ và $5$ mm', { color: K.red, anchor: 'center' });
    var lOff2 = S.text([4.2, -2.0], '(vẽ phóng đại cho dễ thấy)', { color: K.muted, anchor: 'center' });
    var p1 = S.point([ox, oy], { color: K.yellow, r: 7, label: '1', labelDir: [0.45, -0.5] });
    var p2 = S.point([ox + 420 * u2, oy + 297 * u2], { color: K.yellow, r: 7, label: '2', labelDir: [0.4, 0.4] });
    var lPin = S.text([4.2, -1.4], 'Ghim: 1 nối 1, 2 nối 2; offset về $0$', { color: K.yellow, anchor: 'center' });
    // kích thước trên giấy
    var Ns = [50, 75, 100], bars = [], bl = [];
    Ns.forEach(function (N, k) {
      var L = 6000 / N, y = 1.7 - k * 0.8, c = N == 75 ? K.yellow : K.blue;
      bars.push(S.segment([-6.9, y], [-6.9 + L * u2, y], { color: c, width: 5 }));
      bl.push(S.text([-6.9 + L * u2 + 0.15, y], '$6000 / ' + N + ' = ' + L + '$ mm', { color: c, anchor: 'left' }));
    });
    var lFit = S.text([4.2, -1.4], 'Vừa khổ khi < vùng vẽ', { color: K.white, anchor: 'center' });
    var sum = S.text([4.2, -3.2], 'Layout = giấy + khung tên', { color: K.yellow, anchor: 'center', size: 1.05 });

    S.step('Khổ giấy trong bản vẽ kết cấu: $A4$, $A3$, $A2$, $A1$ — mỗi khổ lớn hơn khổ trước đúng gấp đôi diện tích.',
      [S.lag(S.create([sheets.A1, sheets.A2, sheets.A3, sheets.A4]), 0.4), S.lag(S.write(labs), 0.4, 0.3), S.write(ratio, { delay: 2.2 })]);
    S.step('Khóa dùng <b>A3</b>: $420 \\times 297$ mm. Ta khai báo số này ở <b>Specific size</b> trong tab Layout.',
      [S.fadeOut([sheets.A1, sheets.A2, sheets.A4].concat(labs, [ratio]), { dur: 0.5 }), S.transform(sheets.A3, big, { dur: 1.4, delay: 0.4 }), S.write(spec, { delay: 1.2 })]);
    S.step('Một <b>Layout</b> gồm: tên layout, <b>Table</b> là khung tên $A3\\_T5$ và <b>Table layout</b> quy định vị trí đặt khung tên.',
      [S.create([tb, inner], { dur: 1.2 }), S.write(tbl, { delay: 0.8 }), S.write(L1, { delay: 0.3 }), S.fadeIn(Lar[0], { delay: 0.8 }), S.write(L2, { delay: 1 }), S.fadeIn(Lar[1], { delay: 1.4 }), S.write(L3, { delay: 1.6 })]);
    S.step('Nếu offset khác $0$, <b>khung xanh</b> (vùng bản vẽ) bị lệch khỏi khung tên — đo bằng Dimension thấy lệch $10$ và $5$ mm.',
      [S.create(green, { dur: 1.2 }), S.write(lOff, { delay: 0.8 }), S.write(lOff2, { delay: 1 })]);
    S.step('Sửa: đưa offset về $0$ và <b>ghim hai góc</b> — góc 1 nối góc 1, góc 2 nối góc 2. Hai khung khít hoàn toàn.',
      [S.fadeOut([lOff, lOff2], { dur: 0.3 }), S.set(gx, { v: 0, dur: 1.2, delay: 0.3 }), S.set(gy, { v: 0, dur: 1.2, delay: 0.3 }), S.create([p1, p2], { delay: 1.6 }), S.write(lPin, { delay: 1.8 }), S.indicate(green, { delay: 1.6 })]);
    S.step('Hình có vừa khổ giấy không? Kích thước trên giấy = kích thước thật $/ N$: $6000 / 75 = 80$ mm, còn $1/50$ cho $120$ mm.',
      [S.fadeOut([L1, L2, L3, Lar[0], Lar[1], lPin, spec, tbl, tb, p1, p2], { dur: 0.4 }), S.lag(S.create(bars), 0.4, 0.5), S.lag(S.write(bl), 0.4, 0.9), S.write(lFit, { delay: 2.2 })]);
    S.step('Cả ba tỷ lệ đều nhỏ hơn bề rộng $420$ mm của khổ A3. Tỷ lệ $1/75$ được chọn vì đủ lớn để đọc mà vẫn vừa tờ.',
      [S.indicate(bars[1], { dur: 1.2 }), S.indicate(bl[1], { delay: 0.3 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> Layout ghép khổ giấy $420 \\times 297$ với khung $A3\\_T5$, ghim hai góc để khít; luôn kiểm tra kích thước thật $/ N$ trước khi chọn tỷ lệ.',
      [S.write(sum), S.indicate(green, { dur: 1.2, delay: 0.5 })], { wait: 1.5 });
  }
});
