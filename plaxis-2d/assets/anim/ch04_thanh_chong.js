/* Thanh chống giữa hai tường: do đối xứng mỗi tường thấy nửa thanh; độ cứng trên mét tường k = EA/(Ls·Leq) */
GeoAnim.register('ch04_thanh_chong', {
  bbox: [-8.4, 5, 8.4, -5],
  build: function (S, K) {
    var B = 32, Ls = 5, EA = 2.1e8 * 218.7e-4, Leq = B / 2, k = EA / (Ls * Leq), f = S.fmt, xl = -6.5, xr = 6.5, ys = [-2.4, 0.3, 3.0];
    var wl = S.polygon([[xl - 0.4, 4.2], [xl, 4.2], [xl, -3.9], [xl - 0.4, -3.9]], { color: K.white, fill: K.white, fillOpacity: 0.5 });
    var wr = S.polygon([[xr, 4.2], [xr + 0.4, 4.2], [xr + 0.4, -3.9], [xr, -3.9]], { color: K.white, fill: K.white, fillOpacity: 0.5 });
    var st = ys.map(function (y) { return S.segment([xl, y], [xr, y], { color: K.blue, width: 5 }); });
    var dB = S.segment([xl, -4.4], [xr, -4.4], { color: K.grey, width: 2 }), tB = S.tex([0, -4.65], 'B = ' + B + '\\ \\mathrm{m}', { color: K.grey, size: 0.85 });
    var dLs = S.segment([xl + 1.1, ys[0]], [xl + 1.1, ys[1]], { color: K.green, width: 3 }), tLs = S.tex([xl + 2.5, (ys[0] + ys[1]) / 2], 'L_s = ' + Ls + '\\ \\mathrm{m}', { color: K.green, size: 0.9 });
    var ar = [[xl - 1.9, xl - 0.5], [xr + 1.9, xr + 0.5]].map(function (a) { return S.arrow([a[0], 1.65], [a[1], 1.65], { color: K.red, width: 4 }); });
    var tp = S.text([-0.2, 4.6], 'đất đẩy hai tường vào hố', { color: K.red });
    var ax = S.segment([0, 4.2], [0, -3.9], { color: K.yellow, width: 2, dash: 8 }), tax = S.text([2.2, 3.9], 'trục đối xứng: u = 0', { color: K.yellow });
    var lh = S.segment([xl, 1.65], [0, 1.65], { color: K.green, width: 4 }), tlh = S.tex([-3.25, 2.1], 'L_{eq} = B/2 = ' + Leq + '\\ \\mathrm{m}', { color: K.green, size: 0.9 });
    var band = S.polygon([[xl - 0.6, ys[0]], [xl, ys[0]], [xl, ys[1]], [xl - 0.6, ys[1]]], { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.7 });
    var tk = S.tex([3.2, -0.85], 'k = \\dfrac{EA}{L_s\\cdot L_{eq}} = ' + f(k, 0) + '\\ \\mathrm{kN/m/m}', { color: K.yellow, size: 0.9 });
    var tea = S.tex([3.2, -1.7], 'EA = ' + f(EA / 1e6, 2) + '\\cdot10^{6}\\ \\mathrm{kN}\\ (H400)', { color: K.blue, size: 0.85 });
    S.step('Nhìn từ trên xuống: hai tường vây ở hai bên hố, các thanh chống thép hình nối chúng.', [S.fadeIn([wl, wr]), S.create(st, {}), S.create(dB, { delay: 0.8 }), S.write(tB, { delay: 1 })]);
    S.step('Các thanh cách nhau Ls theo phương dọc tường: mỗi thanh "nuôi" một dải tường dài Ls.', [S.create(dLs), S.write(tLs, { delay: 0.4 }), S.fadeIn(band, { delay: 0.6 })]);
    S.step('Đất đẩy hai tường vào hố, thanh chống bị nén và rút ngắn một chút.', [S.create(ar, {}), S.fadeIn(tp, { delay: 0.5 })]);
    S.step('Hố đối xứng nên điểm giữa thanh <b>không dịch chuyển</b>. Mỗi tường chỉ thấy nửa thanh.', [S.create(ax), S.fadeIn(tax, { delay: 0.5 })]);
    S.step('Chiều dài tương đương Leq = B/2. Đây là con số dùng cho Fixed-end anchor.', [S.create(lh), S.write(tlh, { delay: 0.4 })]);
    S.step('Độ cứng của một thanh là EA/Leq. Chia thêm cho Ls vì PLAXIS tính trên mỗi mét tường.', [S.write(tea), S.write(tk, { delay: 0.8 })]);
    S.step('Trong PLAXIS 8.6: nhập EA của <b>một thanh</b> và Lspacing = Ls. Đừng tự chia EA cho Ls rồi nhập thêm Lspacing.', [S.indicate(tk), S.indicate(tLs, { delay: 0.5 })], { wait: 1 });
  }
});
