/* Từ hố đào thật tới khung mô hình: biên bên a·H, đáy, đối xứng. Đơn vị vẽ: 10 m. Quy tắc là kinh nghiệm */
GeoAnim.register('ch03_bien_ho_dao', {
  bbox: [-6.6, 2.2, 6.6, -6.7],
  build: function (S, K) {
    var u = 0.1, B = 32, H = 13, L = 30, a = 3, side = a * H, W = B + 2 * side, D = Math.max(H + a * H, L + H), fmt = S.fmt;
    var xb = B / 2 * u, xs = (B / 2 + side) * u, yH = -H * u, yL = -L * u, yD = -D * u;
    var ground = S.segment([-6.4, 0], [6.4, 0], { color: K.orange, width: 4 }), soil = S.polygon([[-6.4, 0], [6.4, 0], [6.4, -6.5], [-6.4, -6.5]], { color: K.orange, fill: K.orange, fillOpacity: 0.12, width: 0 });
    var pit = S.polygon([[-xb, 0], [xb, 0], [xb, yH], [-xb, yH]], { color: K.muted, fill: '#111722', fillOpacity: 1, width: 2 });
    var wl = S.segment([-xb, 0], [-xb, yL], { color: K.blue, width: 7 }), wr = S.segment([xb, 0], [xb, yL], { color: K.blue, width: 7 });
    var tr = S.polyline(function () { var p = [], k; for (k = 0; k <= 60; k++) { var x = -6 + 12 * k / 60, d = Math.max(0, Math.abs(x) - xb), v = Math.abs(x) <= xb ? 0 : 0.45 * Math.exp(-d / (0.9 * H * u)) * (d > 0 ? 1 : 0); p.push([x, -v * 0.9]); } return p; }, { color: K.red, width: 3 });
    var vl = S.segment([-xs, 0.4], [-xs, yD], { color: K.green, width: 4, dash: 9 }), vr = S.segment([xs, 0.4], [xs, yD], { color: K.green, width: 4, dash: 9 }), hb = S.segment([-xs, yD], [xs, yD], { color: K.green, width: 4, dash: 9 });
    var dl = S.arrow([-xs, 0.9], [-xb, 0.9], { color: K.yellow, width: 3 }), dr = S.arrow([xs, 0.9], [xb, 0.9], { color: K.yellow, width: 3 });
    var tdl = S.tex([-(xs + xb) / 2, 1.55], 'a\\,H=' + fmt(side, 0) + '\\ \\text{m}', { color: K.yellow, size: 0.95 }), tdr = S.tex([(xs + xb) / 2, 1.55], 'a\\,H=' + fmt(side, 0) + '\\ \\text{m}', { color: K.yellow, size: 0.95 });
    var tD = S.tex([0, yD - 0.45], 'D=' + fmt(D, 0) + '\\ \\text{m}', { color: K.green, size: 1 }), tW = S.tex([0, 1.55], 'W=' + fmt(W, 0) + '\\ \\text{m}', { color: K.white, size: 1 });
    var tH = S.tex([0, yH / 2], 'H=' + fmt(H, 0) + '\\ \\text{m}', { color: K.white, size: 0.95 }), tt = S.text([-3.6, -0.55], 'lún tắt dần', { color: K.red });
    var axis = S.segment([0, 0.6], [0, yD], { color: K.red, width: 3, dash: 10 }), half = S.polygon([[0, 0], [xs, 0], [xs, yD], [0, yD]], { color: K.teal, fill: K.teal, fillOpacity: 0.16, width: 3 }), th = S.tex([xs / 2 + 0.2, yD * 0.82], 'W/2=' + fmt(B / 2 + side, 1) + '\\ \\text{m}', { color: K.teal, size: 0.95 });
    S.step('Hố đào ' + B + ' m, sâu ' + H + ' m, tường dài ' + L + ' m, nằm giữa một khối đất <b>vô tận</b>. Máy tính chỉ lo được một khối hữu hạn.', [S.create(soil), S.create(ground, { delay: 0.3 }), S.fadeIn(pit, { delay: 0.6 }), S.create([wl, wr], { delay: 1 }), S.write(tH, { delay: 1.4 })]);
    S.step('Đào làm đất xung quanh biến dạng, và ảnh hưởng <b>tắt dần</b> theo khoảng cách (vẽ minh họa).', [S.create(tr, { dur: 1.6 }), S.write(tt, { delay: 1 })]);
    S.step('Ta cắt khối đất ở nơi ảnh hưởng đã nhỏ: kinh nghiệm là cách tường mỗi bên khoảng $a\\,H$ với $a=' + a + '$.', [S.create([vl, vr], { dur: 1.2 }), S.create([dl, dr], { delay: 0.8 }), S.write([tdl, tdr], { delay: 1.2 })]);
    S.step('Đáy mô hình đặt sâu dưới đáy hố cũng cỡ $a\\,H$, và phải sâu hơn chân tường. Nếu có lớp cứng thì đặt đáy ở đó.', [S.create(hb), S.write(tD, { delay: 0.6 })]);
    S.step('Bề rộng khung mô hình: $W=B+2aH=' + fmt(W, 0) + '$ m, sâu $D=' + fmt(D, 0) + '$ m.', [S.write(tW), S.indicate([tW, tD])]);
    S.step('Hố đối xứng nên chỉ cần mô hình <b>một nửa</b>: cắt tại trục đối xứng. Số phần tử giảm gần một nửa.', [S.create(axis), S.fadeIn(half, { delay: 0.6 }), S.write(th, { delay: 1 })]);
    S.step('Đây là quy tắc kinh nghiệm để <b>bắt đầu</b>. Sau đó nới biên thêm và kiểm tra kết quả có đổi nhiều không.', [S.indicate([vl, vr, hb], { color: K.yellow })], { wait: 1 });
  }
});
