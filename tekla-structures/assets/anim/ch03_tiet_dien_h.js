/* Hoạt hình ch03 b1: tiết diện H-300X150X6.5X9 -> diện tích, đơn trọng, khai báo cột */
GeoAnim.register('ch03_tiet_dien_h', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var h = 300, b = 150, tw = 6.5, tf = 9, L = 6;
    var Af = 2 * b * tf, Aw = (h - 2 * tf) * tw, A = Af + Aw, g = A * 7850e-6, M = g * L;
    function f(x, d) { return (+x.toFixed(d)).toString().replace('.', '{,}'); }
    var H = 6, Bw = 3, T = 0.55, W = 0.42, cx = -4.2, top = H / 2, bot = -H / 2, x0 = cx - Bw / 2, x1 = cx + Bw / 2;
    var outline = S.polygon([[x0, top], [x1, top], [x1, top - T], [cx + W / 2, top - T], [cx + W / 2, bot + T], [x1, bot + T], [x1, bot], [x0, bot], [x0, bot + T], [cx - W / 2, bot + T], [cx - W / 2, top - T], [x0, top - T]], { color: K.white, width: 3 });
    var fT = S.polygon([[x0, top], [x1, top], [x1, top - T], [x0, top - T]], { color: K.red, fill: K.red, fillOpacity: 0.45, width: 2 });
    var fB = S.polygon([[x0, bot], [x1, bot], [x1, bot + T], [x0, bot + T]], { color: K.red, fill: K.red, fillOpacity: 0.45, width: 2 });
    var web = S.polygon([[cx - W / 2, top - T], [cx + W / 2, top - T], [cx + W / 2, bot + T], [cx - W / 2, bot + T]], { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2 });
    var note = S.text([cx, -3.9], 'Hình vẽ phóng đại bề dày', { color: K.muted, size: 0.7 });
    var dh = S.arrow([x0 - 0.55, bot], [x0 - 0.55, top], { color: K.blue });
    var dh2 = S.arrow([x0 - 0.55, top], [x0 - 0.55, bot], { color: K.blue });
    var lh = S.tex([x0 - 1.4, 0], 'h = ' + h, { color: K.blue, size: 0.85 });
    var db = S.arrow([x0, top + 0.5], [x1, top + 0.5], { color: K.green });
    var db2 = S.arrow([x1, top + 0.5], [x0, top + 0.5], { color: K.green });
    var lb = S.tex([cx, top + 1.0], 'b = ' + b, { color: K.green, size: 0.85 });
    var dw = S.arrow([x1 + 0.9, 0], [cx + W / 2, 0], { color: K.orange });
    var lw = S.tex([x1 + 1.9, 0], 't_w = ' + f(tw, 1), { color: K.orange, size: 0.85 });
    var dt = S.arrow([x1 + 0.9, top - T / 2], [x1, top - T / 2], { color: K.red });
    var lt = S.tex([x1 + 1.9, top - T / 2], 't_f = ' + tf, { color: K.red, size: 0.85 });
    var rx = 0.2;
    var nm = S.tex([rx, 3.7], '\\text{H-}\\color{' + K.blue + '}{300}\\text{X}\\color{' + K.green + '}{150}\\text{X}\\color{' + K.orange + '}{6.5}\\text{X}\\color{' + K.red + '}{9}', { size: 1.0, anchor: 'left' });
    var e1 = S.tex([rx, 2.3], '2bt_f = 2\\cdot' + b + '\\cdot' + tf + ' = ' + Af + '\\ \\text{mm}^2', { size: 0.85, anchor: 'left', color: K.red });
    var e2 = S.tex([rx, 1.2], '(h-2t_f)\\,t_w = ' + (h - 2 * tf) + '\\cdot' + f(tw, 1) + ' = ' + Aw + '\\ \\text{mm}^2', { size: 0.85, anchor: 'left', color: K.orange });
    var e3 = S.tex([rx, 0], 'A = ' + Af + ' + ' + Aw + ' = ' + A + '\\ \\text{mm}^2', { size: 0.95, anchor: 'left', color: K.white });
    var e4 = S.tex([rx, -1.2], 'g = A\\cdot7850\\cdot10^{-6} = ' + f(g, 2) + '\\ \\text{kg/m}', { size: 0.95, anchor: 'left', color: K.yellow });
    var e5 = S.tex([rx, -2.4], 'L = ' + L + '\\ \\text{m}:\\ \\ g\\cdot L = ' + f(M, 1) + '\\ \\text{kg}', { size: 0.95, anchor: 'left', color: K.yellow });
    var c1 = S.tex([rx, 3.2], '\\text{Name: H300*150*6.5*9}', { size: 0.85, anchor: 'left' });
    var c2 = S.tex([rx, 2.2], '\\text{Profile: H-300X150X6.5X9}', { size: 0.85, anchor: 'left', color: K.blue });
    var c3 = S.tex([rx, 1.2], '\\text{Material: SS400}', { size: 0.85, anchor: 'left', color: K.teal });
    var c4 = S.tex([rx, 0.2], '\\text{Numbering: H300- / SC-}', { size: 0.85, anchor: 'left', color: K.green });
    var c5 = S.tex([rx, -0.8], '\\text{Save as: @H300}', { size: 0.85, anchor: 'left', color: K.yellow });
    var c6 = S.text([rx + 2.6, -2.6], 'khai báo một lần, dùng cho cả 6 cột', { color: K.muted, size: 0.75 });

    S.step('Cột thép chữ H có tiết diện dạng chữ <b>I</b>: hai bản ngang là <b>cánh</b>, bản đứng ở giữa là <b>bụng</b>.',
      [S.create(outline, { dur: 1.6 }), S.fadeIn(note, { delay: 1.2 })]);
    S.step('Bốn kích thước quyết định tiết diện: chiều cao $h$, bề rộng cánh $b$, dày bụng $t_w$, dày cánh $t_f$ (mm).',
      [S.create([dh, dh2, db, db2, dw, dt], { dur: 0.9 }), S.lag([S.write(lh), S.write(lb), S.write(lw), S.write(lt)], 0.3, 0.5)]);
    S.step('Tên <b>H-300X150X6.5X9</b> đọc đúng theo thứ tự $h \\times b \\times t_w \\times t_f$ — mỗi số một màu như trên hình.',
      [S.write(nm, { dur: 1.6 })]);
    S.step('Diện tích = hai cánh + bụng. Hai cánh: $2\\,b\\,t_f$ — chúng chiếm phần lớn diện tích.',
      [S.fadeIn([fT, fB], { dur: 0.8 }), S.write(e1, { delay: 0.6 })]);
    S.step('Phần bụng nằm giữa hai cánh nên cao $h - 2t_f$: diện tích $(h-2t_f)\\,t_w$.',
      [S.fadeIn(web, { dur: 0.8 }), S.write(e2, { delay: 0.6 })]);
    S.step('Cộng lại: $A = 2bt_f + (h-2t_f)t_w = ' + A + '$ mm². Nhân với khối lượng riêng thép 7850 kg/m³ được đơn trọng $g$.',
      [S.write(e3), S.write(e4, { delay: 1.2 }), S.indicate(e4, { delay: 2.2 })]);
    S.step('Cột dài 6 m nặng $g \\times L = ' + f(M, 1) + '$ kg — Tekla dùng chính dữ liệu này để lập báo cáo khối lượng.',
      [S.write(e5), S.indicate(e5, { delay: 1.2 })]);
    S.step('Khi khai báo cột: nhập Name, Numbering series, chọn Profile, Material rồi <b>Save as</b> để dùng lại cho mọi cột H300.',
      [S.fadeOut([nm, e1, e2, e3, e4, e5], { dur: 0.5 }), S.lag([S.write(c1), S.write(c2), S.write(c3), S.write(c4), S.write(c5)], 0.35, 0.6), S.fadeIn(c6, { delay: 2.8 })], { wait: 1.5 });
  }
});
