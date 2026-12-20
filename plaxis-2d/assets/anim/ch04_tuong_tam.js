/* Tường vây trong PLAXIS là một đường: trọng lượng nhập vào là w = (γbt − γđất)·t vì đất vẫn chiếm chỗ dải tường */
GeoAnim.register('ch04_tuong_tam', {
  bbox: [-8, 4.6, 8, -4.4],
  build: function (S, K) {
    var gb = 25, gd = 19, t = 0.8, wd = gd * t, wb = gb * t, w = wb - wd, sc = 0.15, x0 = 2.5, f = S.fmt;
    var soil = S.polygon([[-7.5, 3], [1.2, 3], [1.2, -3.6], [-7.5, -3.6]], { color: K.orange, fill: K.orange, fillOpacity: 0.2 });
    var strip = S.polygon([[-3.2, 3], [-2.4, 3], [-2.4, -3.6], [-3.2, -3.6]], { color: K.white, width: 2, dash: 6, fill: K.white, fillOpacity: 0.12 });
    var line = S.segment([-2.8, 3.3], [-2.8, -3.6], { color: K.yellow, width: 5 });
    var conc = S.polygon([[-3.2, 3], [-2.4, 3], [-2.4, -3.6], [-3.2, -3.6]], { color: K.blue, width: 2, fill: K.blue, fillOpacity: 0.7 });
    var tsoil = S.text([-6, 3.6], 'đất, γ = ' + gd + ' kN/m³', { color: K.orange });
    var tt = S.tex([-2.8, 3.9], 't = ' + f(t, 1) + '\\ \\mathrm{m}', { color: K.white, size: 0.9 });
    var b1 = S.polygon([[x0, 1.7], [x0 + wd * sc, 1.7], [x0 + wd * sc, 1.1], [x0, 1.1]], { color: K.green, fill: K.green, fillOpacity: 0.6 });
    var b2 = S.polygon([[x0, 0.3], [x0 + wb * sc, 0.3], [x0 + wb * sc, -0.3], [x0, -0.3]], { color: K.blue, fill: K.blue, fillOpacity: 0.6 });
    var b3 = S.polygon([[x0, -1.1], [x0 + w * sc, -1.1], [x0 + w * sc, -1.7], [x0, -1.7]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.7 });
    var l1 = S.tex([5.2, 2.15], '\\gamma_{d}\\,t = ' + gd + '\\cdot' + f(t, 1) + ' = ' + f(wd, 1), { color: K.green, size: 0.85 });
    var l2 = S.tex([5.2, 0.75], '\\gamma_{bt}\\,t = ' + gb + '\\cdot' + f(t, 1) + ' = ' + f(wb, 1), { color: K.blue, size: 0.85 });
    var l3 = S.tex([5.2, -0.65], 'w = ' + f(wb, 1) + ' - ' + f(wd, 1) + ' = ' + f(w, 1), { color: K.yellow, size: 0.95 });
    var fl = S.tex([4.4, -2.5], 'w = \\gamma_{bt}\\,d = 25\\cdot0{,}25 = ' + f(25 * 0.25, 2), { color: K.teal, size: 0.9 });
    var fl2 = S.text([4.4, -3.2], 'sàn trong hố: không có đất', { color: K.teal });
    var eq = S.tex([4.2, 3.6], 'w = (\\gamma_{bt} - \\gamma_{d})\\,t', { color: K.yellow, size: 1.1 });
    S.step('Một mặt cắt đất đồng nhất, γ = ' + gd + ' kN/m³. Ta sẽ thay một dải đất dày ' + f(t, 1).replace('{,}', ',') + ' m bằng tường bê tông.', [S.create(soil), S.fadeIn(tsoil, { delay: 0.5 })]);
    S.step('Trong PLAXIS tường chỉ là <b>một đường</b> (tấm Plate), không có bề dày hình học. Dải đất bên dưới vẫn còn nguyên và vẫn có trọng lượng.', [S.create(strip), S.create(line, { delay: 0.5 }), S.write(tt, { delay: 0.8 })]);
    S.step('Dải đất đó nặng: γ·t tính trên mỗi mét sâu, mỗi mét tường.', [S.create(b1), S.write(l1, { delay: 0.4 })]);
    S.step('Nhưng ngoài đời chỗ đó là bê tông, nặng hơn: γbt·t.', [S.fadeIn(conc), S.create(b2, { delay: 0.3 }), S.write(l2, { delay: 0.6 })]);
    S.step('Mô hình đã có sẵn phần đất, nên chỉ cần <b>cộng thêm phần chênh</b> cho tấm.', [S.create(b3), S.write(l3, { delay: 0.4 })]);
    S.step('Công thức chung cho tường nằm trong đất. Nhập w này vào ô <b>w</b> của Plate properties.', [S.write(eq), S.indicate(l3, { delay: 0.8 })]);
    S.step('Sàn trong hố đã đào thì khác: không có đất ở đó, nên w là trọng lượng đầy đủ.', [S.fadeOut([b1, b2, b3, l1, l2, l3], {}), S.write(fl, { delay: 0.8 }), S.fadeIn(fl2, { delay: 1 })]);
    S.step('Nhớ: EA, EI cho độ cứng; w cho trọng lượng. Hai việc tách biệt.', [S.indicate(eq), S.indicate(fl, { delay: 0.5 })], { wait: 1 });
  }
});
