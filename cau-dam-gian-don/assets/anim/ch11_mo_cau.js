/* Hoạt hình ch11 bài 4: mố chữ U, áp lực đất tam giác và mô men chân tường */
GeoAnim.register('ch11_mo_cau', {
  bbox: [-8, 5, 8, -4.5],
  build: function (S, K) {
    var f = S.fmt, H = 1.5 + 4.0 + 2.0, Ka = 1 / 3, gam = 18, s = 0.5, yb = -3.3;
    var p = Ka * gam * H, EH = 0.5 * p * H, ar = H / 3, M = EH * ar;
    var qdc = 13.84 * 5 + 0.2 * 11 * 24.5 + 4 + 12, Rdc = qdc * 32.4 / 2;
    var yt = yb + H * s, yf = yb + 1.5 * s;
    var soil = S.polygon([[0.3, yf], [1.35, yf], [1.35, yb], [3.6, yb], [3.6, yt], [0.3, yt]], { color: K.orange, fill: K.orange, fillOpacity: 0.18, width: 2 });
    var foot = S.polygon([[-1.4, yb], [1.35, yb], [1.35, yf], [-1.4, yf]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var stem = S.polygon([[-0.3, yf], [0.3, yf], [0.3, yt], [-0.3, yt]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var tH = S.tex([-3.2, (yb + yt) / 2], 'H = ' + f(H, 1) + '\\ \\mathrm{m}', { color: K.white, size: 0.9 });
    var dH = S.segment([-2.3, yb], [-2.3, yt], { color: K.white, width: 2 });
    var dH1 = S.segment([-2.5, yb], [-2.1, yb], { color: K.white, width: 2 });
    var dH2 = S.segment([-2.5, yt], [-2.1, yt], { color: K.white, width: 2 });
    var gold = S.arrow([0, yt + 1.5], [0, yt + 0.05], { color: K.green, width: 4 });
    var tR = S.tex([-0.4, yt + 1.85], 'R_{DC} = ' + f(Rdc, 0) + '\\ \\mathrm{kN}', { color: K.green, size: 0.9 });
    var tri = S.polygon([[0.3, yt], [0.3, yb], [0.3 + p * 0.06, yb]], { color: K.red, fill: K.red, fillOpacity: 0.25, width: 2.5 });
    var arr = [], j;
    for (j = 1; j <= 5; j++) { var yy = yt - (yt - yb) * j / 6, ln = p * 0.06 * j / 6 * 6 / 6 * 1; arr.push(S.arrow([0.3 + (p * 0.06) * (1 - (yy - yb) / (yt - yb)), yy], [0.32, yy], { color: K.red, width: 2.5 })); }
    var tP = S.tex([-7.8, 4], 'p = K_a\\gamma H', { color: K.red, size: 0.9, anchor: 'left' });
    var tP2 = S.tex([-7.8, 3.3], '= ' + f(Ka, 2) + '\\cdot 18\\cdot ' + f(H, 1) + ' = ' + f(p, 0) + '\\ \\mathrm{kPa}', { color: K.red, size: 0.85, anchor: 'left' });
    var tEH = S.tex([-7.8, 2.4], 'E_H = \\tfrac12 pH = ' + f(EH, 1) + '\\ \\mathrm{kN/m}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var yr = yb + ar * s;
    var res = S.arrow([2.6, yr], [0.32, yr], { color: K.yellow, width: 5 });
    var tAr = S.tex([-7.8, 1.6], 'y = H/3 = ' + f(ar, 1) + '\\ \\mathrm{m}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var tM = S.tex([-7.8, 0.8], 'M = E_H\\cdot H/3 = ' + f(M, 0) + '\\ \\mathrm{kN{\\cdot}m/m}', { color: K.yellow, size: 0.85, anchor: 'left' });
    S.step('Mố chữ U gồm bệ móng, tường thân và tường đỉnh, tổng chiều cao $H = ' + f(H, 1) + '$ m; sau lưng là đất đắp.',
      [S.create(soil), S.create(foot, { delay: 0.5 }), S.create(stem, { delay: 0.9 }), S.create([dH, dH1, dH2], { delay: 1.3 }), S.write(tH, { delay: 1.6 })]);
    S.step('Tải đứng: nhịp 33 m truyền xuống đầu mố phản lực tĩnh tải $R_{DC} = ' + f(Rdc, 0) + '$ kN.',
      [S.create(gold), S.write(tR, { delay: 0.6 })]);
    S.step('Tải ngang: đất đắp đẩy vào tường, áp lực tăng <b>tuyến tính</b> theo độ sâu, thành hình tam giác.',
      [S.create(tri, { dur: 1.2 }), S.lag(S.create(arr, { dur: 0.5 }), 0.15, 0.8)]);
    S.step('Ở chân tường áp lực lớn nhất $p = K_a\\gamma H = ' + f(p, 0) + '$ kPa với $K_a = 1/3$, $\\gamma = 18$ kN/m³.',
      [S.write([tP, tP2], { dur: 1.2 })]);
    S.step('Hợp lực là diện tích tam giác: $E_H = ' + f(EH, 1) + '$ kN/m, đặt tại $H/3$ tính từ chân tường.',
      [S.create(res), S.write([tEH, tAr], { delay: 0.5 })]);
    S.step('Mô men chân tường $M = E_H \\cdot H/3 = ' + f(M, 0) + '$ kN·m/m. Đây là nội lực đem đi chọn cốt thép tường thân.',
      [S.write(tM), S.indicate(res)]);
  }
});
