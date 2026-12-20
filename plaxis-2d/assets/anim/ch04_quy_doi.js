/* Cọc khoan nhồi cách khoảng → tấm đặc tương đương: cùng EA, EI trên 1 m dài */
GeoAnim.register('ch04_quy_doi', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = 1.0, s = 1.2, E = 3.25e7, sc = 2, f = S.fmt, EA = E * Math.PI * D * D / 4 / s, EI = E * Math.PI * Math.pow(D, 4) / 64 / s, d = Math.sqrt(12 * EI / EA), Am = Math.PI * D * D / 4 / s;
    var xs = [-1.5, -0.5, 0.5, 1.5].map(function (k) { return k * s * sc; }), yc = 2.4;
    var piles = xs.map(function (x) { return S.circle([x, yc], D * sc / 2, { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.35 }); });
    var cell = S.polygon([[-s * sc / 2, yc + 1.5], [s * sc / 2, yc + 1.5], [s * sc / 2, yc - 1.5], [-s * sc / 2, yc - 1.5]], { color: K.yellow, width: 2, dash: 6, fill: K.yellow, fillOpacity: 0.08 });
    var ds = S.segment([-1.5 * s * sc + 0, yc + 1.9], [-0.5 * s * sc, yc + 1.9], { color: K.green, width: 3 });
    var tds = S.tex([-2 * s * sc + 1.2, yc + 2.35], 's = ' + f(s, 1) + '\\ \\mathrm{m}', { color: K.green, size: 0.9 });
    var tD = S.tex([6.2, yc + 0.3], 'D = ' + f(D, 1) + '\\ \\mathrm{m}', { color: K.blue, size: 0.9 });
    var tea = S.tex([4.8, 0.2], 'EA = \\dfrac{E\\,\\pi D^2/4}{s} = ' + f(EA / 1e7, 2) + '\\cdot10^{7}\\ \\mathrm{kN/m}', { color: K.orange, size: 0.85, anchor: 'right' });
    var tei = S.tex([4.8, -0.9], 'EI = \\dfrac{E\\,\\pi D^4/64}{s} = ' + f(EI / 1e6, 2) + '\\cdot10^{6}\\ \\mathrm{kNm^2/m}', { color: K.purple, size: 0.85, anchor: 'right' });
    var yq = -3.2, plate = S.polygon([[-4.8, yq + d * sc / 2], [4.8, yq + d * sc / 2], [4.8, yq - d * sc / 2], [-4.8, yq - d * sc / 2]], { color: K.white, width: 3, fill: K.white, fillOpacity: 0.18 });
    var avg = S.polygon([[-4.8, yq + Am * sc / 2], [4.8, yq + Am * sc / 2], [4.8, yq - Am * sc / 2], [-4.8, yq - Am * sc / 2]], { color: K.red, width: 2, dash: 6, fill: K.red, fillOpacity: 0.15 });
    var td = S.tex([-6.7, yq + 0.1], 'd = ' + f(d, 2), { color: K.white, size: 0.9 });
    var ta = S.tex([6.6, yq + 0.1], f(Am, 2), { color: K.red, size: 0.9 });
    var tcap = S.text([0, -4.5], 'đặc, trọng lượng theo phần đỏ (bề dày trung bình), độ cứng theo d', { color: K.muted });
    var eqd = S.tex([0, -1.9], 'd = \\sqrt{12\\,EI/EA}', { color: K.yellow, size: 1.0 });
    S.step('Nhìn từ trên xuống: các cọc khoan nhồi đường kính D, tim cách nhau s. PLAXIS lại cần một <b>tấm đặc</b>.', [S.create(piles, {}), S.write(tD, { delay: 0.8 })]);
    S.step('Đo khoảng cách tim cọc: s. Hai cọc kế tiếp lặp lại giống nhau theo từng chu kỳ s.', [S.create(ds), S.write(tds, { delay: 0.4 }), S.fadeIn(cell, { delay: 0.6 })]);
    S.step('Mỗi chu kỳ chứa <b>một</b> cọc. Muốn có giá trị cho 1 m dài, ta chia độ cứng của một cọc cho s.', [S.indicate(cell)]);
    S.step('Độ cứng dọc trục: tiết diện cọc chia s.', [S.write(tea)]);
    S.step('Độ cứng chống uốn: mô men quán tính của cọc chia s.', [S.write(tei)]);
    S.step('Tìm tấm đặc có cùng EA và EI: bề dày d lấy từ tỉ số hai độ cứng.', [S.write(eqd), S.fadeIn(plate, { delay: 0.6 }), S.write(td, { delay: 1.0 })]);
    S.step('Chú ý: d lớn hơn bề dày bê tông trung bình (phần đỏ). Độ cứng dùng d, còn <b>trọng lượng dùng phần đỏ</b>.', [S.fadeIn(avg), S.write(ta, { delay: 0.5 }), S.fadeIn(tcap, { delay: 0.8 })]);
    S.step('Ba số nhập vào Plate: EA, EI và w. Bề dày d chỉ là kết quả suy ra.', [S.indicate(eqd), S.indicate(plate, { delay: 0.5 })], { wait: 1 });
  }
});
