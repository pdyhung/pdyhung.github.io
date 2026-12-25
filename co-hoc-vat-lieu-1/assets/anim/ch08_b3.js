/* Hoạt hình ch08 bài 3: thanh bậc – độ giãn từng đoạn; đường P–δ đàn dẻo và dỡ tải. */
GeoAnim.register('ch08_b3', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var a = -6.8, x1 = -3, x2 = 0, x3 = 3.4, y = 3, hs = [0.75, 0.6, 0.48], mau = [K.teal, K.purple, K.pink];
    var tuong = CO.anim(S, CO.shape.fixed([a, y], 1.1, 0), { color: K.grey });
    var doan = [[a, x1], [x1, x2], [x2, x3]].map(function (p, i) { return S.polygon([[p[0], y - hs[i]], [p[1], y - hs[i]], [p[1], y + hs[i]], [p[0], y + hs[i]]], { color: mau[i], fill: mau[i], fillOpacity: 0.2 }); });
    var ten = [[a, x1], [x1, x2], [x2, x3]].map(function (p, i) { return S.tex([(p[0] + p[1]) / 2, y + 1.3], 'N_' + (i + 1) + ',\\,L_' + (i + 1) + ',\\,A_' + (i + 1), { color: mau[i], size: 0.95 }); });
    var luc = S.arrow([x3, y], [x3 + 1.7, y], { color: K.blue, width: 6 }), tP = S.tex([x3 + 2.1, y], 'P', { color: K.blue });
    var t1 = S.tex([0, 0.9], '\\delta_i = \\dfrac{N_i L_i}{E A_i}', { color: K.white, size: 1.2 });
    var t2 = S.tex([0, -0.5], '\\delta = \\delta_1 + \\delta_2 + \\delta_3 = \\sum \\dfrac{N_i L_i}{E A_i}', { color: K.yellow, size: 1.2 });
    var o = [-5.5, -4.3], X = function (d) { return o[0] + d * 1.05; }, Y = function (p) { return o[1] + p * 2.6; };
    var truc = [S.arrow(o, [o[0] + 11.3, o[1]], { color: K.grey, width: 2 }), S.arrow(o, [o[0], o[1] + 3.5], { color: K.grey, width: 2 })];
    var nhan = [S.tex([o[0] + 11.8, o[1]], '\\delta', { color: K.muted }), S.tex([o[0] - 0.4, o[1] + 3.4], 'P', { color: K.muted })];
    var dh = S.segment(o, [X(2), Y(1)], { color: K.blue, width: 5 }), deo = S.segment([X(2), Y(1)], [X(8), Y(1)], { color: K.red, width: 5 }), do_ = S.segment([X(8), Y(1)], [X(6), Y(0)], { color: K.green, width: 5 });
    var tc = S.tex([X(2) - 0.8, Y(1) + 0.4], 'P_{ch} = \\sigma_{ch}A', { color: K.red, size: 0.95 });
    var dc = S.segment([X(2), o[1]], [X(2), Y(1)], { color: K.muted, dash: 6, width: 2 }), tdc = S.tex([X(2), o[1] - 0.4], '\\delta_{ch}', { color: K.muted, size: 0.95 });
    var tdu = S.tex([X(6), o[1] - 0.4], '\\delta_{dư}', { color: K.green, size: 0.95 });
    var cham = S.point(o, { color: K.yellow, r: 8 });
    var chu = S.tex([X(7.5), Y(0.35)], '\\text{dỡ tải: dốc } E', { color: K.green, size: 0.95, anchor: 'left' });
    S.step('Thanh ba đoạn chịu kéo. Mỗi đoạn có lực dọc, chiều dài và diện tích riêng.', [S.create(tuong), S.create(doan, { delay: 0.4 }), S.create(luc, { delay: 1 }), S.write(tP, { delay: 1.2 }), S.fadeIn(ten, { delay: 1.2 })]);
    S.step('Mỗi đoạn giãn một lượng $\\delta_i = N_iL_i/(EA_i)$.', [S.write(t1), S.indicate(doan[0]), S.indicate(doan[1], { delay: 0.8 }), S.indicate(doan[2], { delay: 1.6 })]);
    S.step('Độ giãn cả thanh là <b>tổng</b> độ giãn các đoạn.', [S.write(t2)]);
    S.step('Bây giờ tăng tải dần và vẽ đường $P$–$\\delta$. Lúc đầu đàn hồi: đường thẳng.', [S.fadeOut([t1, t2]), S.create(truc), S.fadeIn(nhan), S.show(cham, { delay: 0.5 }), S.create(dh, { delay: 0.6, dur: 2 }), S.move(cham, [X(2), Y(1)], { delay: 0.6, dur: 2, ease: 'linear' })]);
    S.step('Đến $P_{ch}$ thì thanh <b>chảy</b>: tải giữ nguyên, thanh cứ dài ra.', [S.write(tc), S.create(dc), S.write(tdc), S.create(deo, { dur: 2.5 }), S.move(cham, [X(8), Y(1)], { dur: 2.5, ease: 'linear' })], { wait: 1 });
    S.step('Dỡ tải: đường đi xuống <b>song song</b> đoạn đàn hồi.', [S.create(do_, { dur: 2 }), S.move(cham, [X(6), Y(0)], { dur: 2, ease: 'linear' }), S.write(chu, { delay: 1 })]);
    S.step('Hết tải mà thanh vẫn dài hơn ban đầu: đó là <b>độ giãn dư</b>.', [S.write(tdu), S.indicate(cham)], { wait: 1.5 });
  }
});
