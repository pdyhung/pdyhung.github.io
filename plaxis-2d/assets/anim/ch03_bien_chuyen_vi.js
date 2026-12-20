/* Điều kiện biên chuyển vị: khối đất trôi, đáy ngàm, hai bên con lăn, mặt đất tự do, trục đối xứng */
GeoAnim.register('ch03_bien_chuyen_vi', {
  bbox: [-7, 3.8, 7, -4.6],
  build: function (S, K) {
    var X = 5, top = 1.4, bot = -3, soil = S.polygon([[-X, top], [X, top], [X, bot], [-X, bot]], { color: K.orange, fill: K.orange, fillOpacity: 0.18, width: 3 });
    var drift = [S.arrow([0, -0.8], [3.4, -0.8], { color: K.red, width: 4 }), S.arrow([0, -0.8], [-3.4, -0.8], { color: K.red, width: 4 }), S.arrow([0, -0.8], [0, -4.0], { color: K.red, width: 4 })];
    var tdrift = S.text([0, 0.3], 'chưa có biên: khối đất trôi đi', { color: K.red, size: 1.05 });
    var hatch = [], i; for (i = -X; i < X; i += 0.5) hatch.push(S.segment([i + 0.5, bot], [i, bot - 0.45], { color: K.blue, width: 3 }));
    var tb = S.text([0, bot - 1.0], 'đáy ngàm: ux = 0, uy = 0', { color: K.blue, size: 1.05 });
    var roll = []; [-1, 1].forEach(function (s) { for (var k = 0; k < 4; k++) { var y = top - 0.45 - k * 1.05; roll.push(S.circle([s * (X + 0.3), y], 0.22, { color: K.teal, width: 3 })); roll.push(S.segment([s * (X + 0.55), y + 0.35], [s * (X + 0.55), y - 0.35], { color: K.teal, width: 3 })); } });
    var tl = S.text([-5.9, 2.35], 'ux = 0', { color: K.teal }), tr = S.text([5.9, 2.35], 'ux = 0', { color: K.teal });
    var fre = [S.arrow([-4.2, top + 1.0], [-4.2, top + 0.12], { color: K.green, width: 3 }), S.arrow([-3.4, top + 0.12], [-3.4, top + 1.0], { color: K.green, width: 3 })], tfree = S.text([1.6, top + 0.9], 'mặt đất tự do lún / trồi', { color: K.green });
    var pit = S.polygon([[-1.3, top], [1.3, top], [1.3, top - 1.5], [-1.3, top - 1.5]], { color: K.muted, fill: '#111722', fillOpacity: 1, width: 2 }), w1 = S.segment([-1.3, top], [-1.3, top - 2.8], { color: K.blue, width: 7 }), w2 = S.segment([1.3, top], [1.3, top - 2.8], { color: K.blue, width: 7 });
    var mv = [S.arrow([-1.45, top - 1.0], [-0.95, top - 1.0], { color: K.yellow, width: 4 }), S.arrow([1.45, top - 1.0], [0.95, top - 1.0], { color: K.yellow, width: 4 })];
    var ax = S.segment([0, top + 1.5], [0, bot - 0.3], { color: K.red, width: 3, dash: 10 }), tax = S.text([0.1, top + 1.85], 'trục đối xứng: ux = 0', { color: K.red, anchor: 'left' });
    var half = S.polygon([[0, top], [X, top], [X, bot], [0, bot]], { color: K.teal, fill: K.teal, fillOpacity: 0.2, width: 3 });
    S.step('Đất tự do trong không gian thì có thể <b>trôi</b> hay xoay mà không biến dạng. Phần mềm không thể giải hệ khi chưa có biên.', [S.create(soil), S.create(drift), S.write(tdrift, { delay: 0.5 })]);
    S.step('Đáy mô hình xem như nằm trên lớp cứng: chặn cả phương ngang và đứng. Đây là <b>ngàm</b>.', [S.fadeOut([drift[0], drift[1], drift[2], tdrift], { dur: 0.4 }), S.lag(hatch.map(function (h) { return S.create(h); }), 0.04), S.write(tb, { delay: 0.8 })]);
    S.step('Hai bên chỉ chặn chuyển vị <b>ngang</b>, còn đất vẫn trượt lên xuống được: gối con lăn.', [S.lag(roll.map(function (r) { return S.create(r); }), 0.05), S.write([tl, tr], { delay: 0.6 })]);
    S.step('Mặt đất để <b>tự do</b> vì đây là chỗ ta cần đọc lún.', [S.create(fre), S.write(tfree, { delay: 0.3 })]);
    S.step('Ba phần trên chính là <b>Standard fixities</b>. Bây giờ đào hố và lắp tường: đất sát tường chuyển vị, đất ở biên thì không.', [S.fadeIn(pit), S.create([w1, w2], { delay: 0.5 }), S.create(mv, { delay: 1 })]);
    S.step('Hố có trục đối xứng. Tại trục này chuyển vị ngang bằng 0, nên có thể thay một nửa mô hình bằng <b>biên con lăn</b>.', [S.create(ax), S.write(tax, { delay: 0.4 }), S.fadeIn(half, { delay: 0.8 })]);
    S.step('Dùng nửa mô hình: ít phần tử hơn, cùng kết quả (nếu hố, địa tầng và tải đối xứng thật sự).', [S.indicate([ax, half], { color: K.yellow })], { wait: 1 });
  }
});
