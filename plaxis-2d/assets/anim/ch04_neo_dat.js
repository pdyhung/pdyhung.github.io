/* Neo đất: đầu neo – đoạn tự do – bầu neo; mô hình hóa bằng anchor (đoạn tự do) và geogrid (bầu neo) */
GeoAnim.register('ch04_neo_dat', {
  bbox: [-8, 4.6, 8, -4.4],
  build: function (S, K) {
    var n = 4, Aps = 140e-6, E = 1.95e8, EA = E * n * Aps, P0 = 600, Lf = 12, Lb = 6, al = 15, Ls = 2.5, f = S.fmt, c = Math.cos(al * Math.PI / 180), sn = Math.sin(al * Math.PI / 180), sc = 0.36;
    var x0 = -5.2, y0 = 2.2, x1 = x0 + Lf * sc * c, y1 = y0 - Lf * sc * sn, x2 = x0 + (Lf + Lb) * sc * c, y2 = y0 - (Lf + Lb) * sc * sn;
    var soil = S.polygon([[x0, 3.3], [7.8, 3.3], [7.8, -4.2], [x0, -4.2]], { color: K.orange, fill: K.orange, fillOpacity: 0.18, width: 1 });
    var wall = S.segment([x0, 3.9], [x0, -4.2], { color: K.white, width: 10 });
    var fr = S.segment([x0, y0], [x1, y1], { color: K.blue, width: 4 }), bd = S.segment([x1, y1], [x2, y2], { color: K.orange, width: 14 });
    var hd = S.point([x0, y0], { color: K.red, r: 6 });
    var tf = S.tex([(x0 + x1) / 2 + 0.3, (y0 + y1) / 2 + 0.6], 'L_f = ' + Lf + '\\ \\mathrm{m}', { color: K.blue, size: 0.9 });
    var tb = S.tex([(x1 + x2) / 2 + 0.4, (y1 + y2) / 2 - 0.8], 'L_b = ' + Lb + '\\ \\mathrm{m}', { color: K.orange, size: 0.9 });
    var pa = S.arrow([x0 - 2.0, y0 + 0.5], [x0 - 0.3, y0 + 0.05], { color: K.red, width: 4 });
    var tp = S.tex([-3.0, 4.0], 'P_0 = ' + P0 + '\\ \\mathrm{kN}', { color: K.red, size: 0.9 });
    var dl = P0 * Lf / EA * 1000;
    var tdl = S.tex([2.6, 4.0], '\\Delta = \\dfrac{P_0 L_f}{EA} = ' + f(dl, 0) + '\\ \\mathrm{mm}', { color: K.blue, size: 0.9 });
    var sh = [0.2, 0.5, 0.8].map(function (t) { var px = x1 + (x2 - x1) * t, py = y1 + (y2 - y1) * t; return S.arrow([px, py - 0.15], [px + 0.5 * sn + 0.0, py + 0.5 * c - 0.55], { color: K.green, width: 3 }); });
    var tsh = S.text([4.8, -2.2], 'ma sát thành bầu → đất', { color: K.green });
    var m1 = S.text([3.4, -0.6], 'đoạn tự do → anchor (EA, Ls)', { color: K.blue }), m2 = S.text([3.4, -1.4], 'bầu neo → geogrid (EA)', { color: K.orange });
    var th = S.tex([2.3, 2.4], 'F_h = \\dfrac{P_0\\cos\\alpha}{L_s} = ' + f(P0 * c / Ls, 1) + '\\ \\mathrm{kN/m}', { color: K.yellow, size: 0.9 });
    var tj = S.tex([2.6, -3.1], 'J = \\dfrac{T}{\\varepsilon} = \\dfrac{12}{0{,}02} = 600\\ \\mathrm{kN/m}', { color: K.teal, size: 0.9 });
    var tj2 = S.text([2.6, -3.8], 'vải địa kỹ thuật: chỉ chịu kéo', { color: K.teal });
    S.step('Neo đất gồm ba phần: đầu neo ở tường, đoạn tự do, và bầu neo nằm trong đất ổn định.', [S.fadeIn(soil), S.create(wall), S.create(fr, { delay: 0.4 }), S.create(bd, { delay: 1 }), S.fadeIn(hd, { delay: 0.4 })]);
    S.step('Kích kéo cáp với lực dự ứng lực P0 rồi khóa đầu neo vào tường.', [S.create(pa), S.write(tp, { delay: 0.4 }), S.write(tf, { delay: 0.8 }), S.write(tb, { delay: 1.1 })]);
    S.step('Đoạn tự do đàn hồi như lò xo: giãn dài Δ = P0·Lf/EA. Đoạn này quyết định độ cứng của neo.', [S.write(tdl), S.indicate(fr, { delay: 0.5 })]);
    S.step('Bầu neo (vữa bao cáp) truyền lực vào đất bằng ma sát thành bầu.', [S.create(sh, {}), S.fadeIn(tsh, { delay: 0.5 })]);
    S.step('Mô hình hóa: đoạn tự do dùng anchor, bầu neo dùng Geogrid để có mặt tiếp xúc với đất.', [S.fadeIn(m1), S.fadeIn(m2, { delay: 0.6 })]);
    S.step('Tính trên mỗi mét tường: chia cho khoảng cách neo Ls và lấy thành phần ngang.', [S.write(th)]);
    S.step('Vải hoặc lưới địa kỹ thuật cũng là Geogrid: độ cứng kéo J = T/ε lấy từ thí nghiệm kéo.', [S.write(tj), S.fadeIn(tj2, { delay: 0.5 })], { wait: 1 });
  }
});
