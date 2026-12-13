/* Hoạt hình ch01 b5: quy ước đặt tên — đọc tên tiết diện H300*150*6.5*9, tiền tố part/assembly, mark, class màu, lưu @H300 */
GeoAnim.register('ch01_quy_uoc_ten', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(cx, cy, w, h) { return [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]]; }
    function box(cx, cy, w, h, col, fo) { return S.polygon(rect(cx, cy, w, h), { color: col, fill: col, fillOpacity: fo == null ? 0.15 : fo, width: 2.5 }); }
    function tc(col, s) { return '\\textcolor{' + col + '}{' + s + '}'; }
    // 1. tiết diện H, tỉ lệ 0,02 đơn vị / mm
    var h = 300, b = 150, tw = 6.5, tf = 9, k = 0.02, cx = -3.3, cy = 0.5;
    var H = h * k / 2, B = b * k / 2, F = tf * k, W = tw * k / 2;
    var sec = S.polygon([[-B, H], [B, H], [B, H - F], [W, H - F], [W, -H + F], [B, -H + F], [B, -H], [-B, -H], [-B, -H + F], [-W, -H + F], [-W, H - F], [-B, H - F]].map(function (p) { return [cx + p[0], cy + p[1]]; }),
      { color: K.white, fill: K.white, fillOpacity: 0.2, width: 2.5 });
    var dh1 = S.arrow([cx - 2.2, cy], [cx - 2.2, cy + H], { color: K.blue, width: 2 }), dh2 = S.arrow([cx - 2.2, cy], [cx - 2.2, cy - H], { color: K.blue, width: 2 });
    var lh = S.tex([cx - 3.4, cy], 'h = ' + h, { color: K.blue, size: 0.8 });
    var db1 = S.arrow([cx, cy + H + 0.5], [cx + B, cy + H + 0.5], { color: K.green, width: 2 }), db2 = S.arrow([cx, cy + H + 0.5], [cx - B, cy + H + 0.5], { color: K.green, width: 2 });
    var lb = S.tex([cx, cy + H + 1.0], 'b = ' + b, { color: K.green, size: 0.8 });
    var ltw = S.tex([cx + 0.4, cy], 't_w = ' + S.fmt(tw, 1), { color: K.orange, size: 0.7, anchor: 'left' });
    var ltf = S.tex([cx + B + 0.2, cy + H - 0.2], 't_f = ' + tf, { color: K.red, size: 0.7, anchor: 'left' });
    var nm = S.tex([4, 3.6], '\\mathrm{H}' + tc(K.blue, h) + '*' + tc(K.green, b) + '*' + tc(K.orange, S.fmt(tw, 1)) + '*' + tc(K.red, tf), { size: 1.3 });
    var nm2 = S.text([4, 2.6], 'h * b * tw * tf  (mm)', { color: K.muted, size: 0.7 });
    var A = 2 * b * tf + (h - 2 * tf) * tw, g = A * 7850e-6;
    var ea = S.tex([4, 1.2], 'A = 2\\cdot' + b + '\\cdot' + tf + ' + (' + h + '-2\\cdot' + tf + ')\\cdot' + S.fmt(tw, 1), { size: 0.75 });
    var eb = S.tex([4, 0.2], '= ' + S.fmt(A, 0) + '\\ \\text{mm}^2', { size: 0.9 });
    var ec = S.tex([4, -1.0], 'g = ' + S.fmt(A, 0) + '\\cdot 7850 \\cdot 10^{-6} \\approx ' + S.fmt(g, 2) + '\\ \\text{kg/m}', { color: K.yellow, size: 0.85 });
    // 2. bảng tiền tố
    var rows = [['Cột thép', 'H300-', 'SC-'], ['Dầm thép', 'H250-', 'SB-'], ['Bản mã', 'P10-', '—'], ['Sườn', 'S8-', '—'], ['Kèo tổ hợp', 'FB- / WB-', 'RF-'], ['Xà gồ', 'Z200-', 'Z-']];
    var tbl = [], hd = [S.text([-5, 4, ], 'Cấu kiện', { color: K.muted, size: 0.8 }), S.text([0, 4], 'Prefix part', { color: K.blue, size: 0.8 }), S.text([5, 4], 'Prefix assembly', { color: K.yellow, size: 0.8 })];
    rows.forEach(function (r, i) {
      var y = 2.7 - i * 1.15;
      tbl.push(S.text([-5, y], r[0], { color: K.white, size: 0.85 }), S.text([0, y], r[1], { color: K.blue, size: 0.95 }), S.text([5, y], r[2], { color: K.yellow, size: 0.95 }));
    });
    var tline = S.segment([-7.4, 3.5], [7.4, 3.5], { color: K.muted, width: 1.5 });
    // 3. mark = prefix + số
    var start = 1, cn = [0, 1, 2].map(function (i) { return 'SC-' + (start + i); }), bn = [0, 1].map(function (i) { return 'SB-' + (start + i); });
    var cs = cn.map(function (n, i) { var x = -4 + i * 4; return S.polygon(rect(x, 1.0, 0.8, 2.2), { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 3 }); });
    var ct = cn.map(function (n, i) { return S.text([-4 + i * 4, -0.6], n, { color: K.white, size: 0.9 }); });
    var bs = bn.map(function (n, i) { return S.polygon(rect(-2 + i * 4, -2.7, 3.2, 0.5), { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 3 }); });
    var bt = bn.map(function (n, i) { return S.text([-2 + i * 4, -3.6], n, { color: K.white, size: 0.9 }); });
    var rule = S.tex([0, 4.0], '\\text{mark} = \\text{prefix} + \\text{số bắt đầu}', { color: K.yellow, size: 1.0 });
    var cl2 = S.text([5.8, 1.0], 'Class 2 = đỏ', { color: K.red, size: 0.7 }), cl3 = S.text([5.8, -2.7], 'Class 3 = xanh lá', { color: K.green, size: 0.7 });
    // 4. lưu
    var pb = box(-4.5, 0.5, 4.6, 2.4, K.blue), pt = S.text([-4.5, 1.1], 'Thuộc tính cột', { color: K.blue, size: 0.75 }), pt2 = S.text([-4.5, 0.2], 'H300*150*6.5*9, SS400, SC-', { color: K.muted, size: 0.5 });
    var sv = S.arrow([-2.1, 0.5], [1.7, 0.5], { color: K.yellow, width: 3 });
    var svt = S.text([-0.2, 1.3], 'Save as', { color: K.yellow, size: 0.75 });
    var fb = box(4.6, 0.5, 4.2, 1.2, K.green), ft = S.text([4.6, 0.5], '@H300.clm', { color: K.green, size: 0.9 });
    var fd = S.text([4.6, -0.7], 'thư mục attributes', { color: K.muted, size: 0.6 });
    var fin = S.tex([0, 3.6], '\\text{Tên} \\to \\text{mark} \\to \\text{báo cáo}', { color: K.yellow, size: 1.4 });

    S.step('Tên cấu kiện phải thống nhất ngay từ đầu. Hãy bắt đầu từ tiết diện cột: chữ H, rồi bốn số đo bằng mm.',
      [S.create(sec, { dur: 1.5 }), S.write(nm, { delay: 0.8 }), S.fadeIn(nm2, { delay: 1.4 })]);
    S.step('Bốn số lần lượt là chiều cao $h = ' + h + '$, bề rộng cánh $b = ' + b + '$, bụng $t_w = ' + S.fmt(tw, 1) + '$, cánh $t_f = ' + tf + '$.',
      [S.create([dh1, dh2, db1, db2]), S.lag([S.write(lh), S.write(lb), S.write(ltw), S.write(ltf)], 0.4, 0.3)]);
    S.step('Từ đó tính ngay diện tích $A = ' + S.fmt(A, 0) + '$ mm² và đơn trọng $g \\approx ' + S.fmt(g, 2) + '$ kg/m (thép $7850$ kg/m³).',
      [S.write(ea), S.write(eb, { delay: 0.8 }), S.write(ec, { delay: 1.6 })]);
    S.step('Mỗi loại cấu kiện có <b>prefix part</b> và <b>prefix assembly</b> riêng: cột SC-, dầm SB-, kèo RF-, xà gồ Z-.',
      [S.fadeOut([sec, dh1, dh2, db1, db2, lh, lb, ltw, ltf, nm, nm2, ea, eb, ec], { dur: 0.5 }), S.create(tline, { delay: 0.5 }), S.fadeIn(hd, { delay: 0.5 }), S.lag(tbl.map(function (t) { return S.fadeIn(t); }), 0.12, 0.8)]);
    S.step('Sau khi đánh số, <b>mark = prefix + số</b>: với prefix SC-, số bắt đầu 1, ba cột nhận ' + cn.join(', ') + '; dầm nhận ' + bn.join(', ') + '.',
      [S.fadeOut([tline, hd, tbl], { dur: 0.4 }), S.write(rule, { delay: 0.4 }), S.lag(cs.concat(bs).map(function (c) { return S.create(c); }), 0.2, 0.6), S.lag(ct.concat(bt).map(function (t) { return S.fadeIn(t); }), 0.2, 1)]);
    S.step('Ô <b>Class</b> quyết định màu hiển thị: cột class 2 hiện đỏ, dầm class 3 hiện xanh lá — nhìn là phân biệt được.',
      [S.set(cs, { color: K.red, fill: K.red }, { dur: 1 }), S.set(bs, { color: K.green, fill: K.green }, { dur: 1 }), S.fadeIn([cl2, cl3], { delay: 0.6 })]);
    S.step('Khai báo xong, gõ <b>@H300</b> cạnh Save as: bộ thuộc tính được lưu thành tệp, lần sau chỉ cần Load.',
      [S.fadeOut([cs, bs, ct, bt, rule, cl2, cl3], { dur: 0.4 }), S.create(pb, { delay: 0.4 }), S.fadeIn([pt, pt2], { delay: 0.8 }), S.create(sv, { delay: 1.1 }), S.fadeIn(svt, { delay: 1.2 }), S.create(fb, { delay: 1.5 }), S.fadeIn([ft, fd], { delay: 1.8 })]);
    S.step('<b>Tổng kết:</b> đặt tên đúng quy ước thì mark, màu, bản vẽ và báo cáo đều nhất quán.',
      [S.write(fin), S.indicate([pb, fb], { delay: 0.8 })], { wait: 1.5 });
  }
});
