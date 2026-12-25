/* Hoạt hình ch01 bài 1: từ lực kéo đến câu hỏi "thanh có đứt không". */
GeoAnim.register('ch01_ban_do', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var h = S.value(0.6), dl = S.value(0), x0 = -6, L = 7, y0 = 1.9;
    var xe = function () { return x0 + L + dl.s.v; };
    var tuong = CO.anim(S, CO.shape.fixed([x0, y0], 1.7), { color: K.grey });
    var thanh = S.polygon(function () { var a = h.s.v, x = xe(); return [[x0, y0 + a], [x, y0 + a], [x, y0 - a], [x0, y0 - a]]; }, { color: K.white, fill: K.grey, fillOpacity: 0.3 });
    var mP = S.arrow(function () { return [xe(), y0]; }, function () { return [xe() + 2.2, y0]; }, { color: K.blue, width: 6 }), tP = S.tex(function () { return [xe() + 2.7, y0]; }, 'P', { color: K.blue });
    /* mặt cắt và phần giữ lại */
    var xc = -2, cat = S.segment([xc, y0 + 1.8], [xc, y0 - 1.8], { color: K.red, dash: 8 });
    var che = S.polygon(function () { var x = xe(); return [[xc, y0 + 1.5], [x + 3.3, y0 + 1.5], [x + 3.3, y0 - 1.5], [xc, y0 - 1.5]]; }, { color: K.bg || '#0f1117', width: 0, fill: '#0f1117', fillOpacity: 1 });
    var mN = S.arrow([xc, y0], [xc + 2.2, y0], { color: K.green, width: 6 }), tN = S.tex([xc + 3.3, y0], 'N = P', { color: K.green });
    var tia = [], i; for (i = 0; i < 7; i++) (function (i) { var y = function () { return y0 + h.s.v * (i - 3) / 3.5; }, l = function () { return 1.5 * 0.6 / h.s.v; }; tia.push(S.arrow(function () { return [xc, y()]; }, function () { return [xc + l(), y()]; }, { color: K.blue, width: 3 })); })(i);
    var ts = S.tex([xc + 3.5, y0], '\\sigma = \\dfrac{N}{A}', { color: K.blue });
    var kt = S.segment(function () { return [x0 + L, y0 - 1.3]; }, function () { return [xe(), y0 - 1.3]; }, { color: K.purple, width: 5, visible: function () { return dl.s.v > 0.05; } });
    var cu = S.polygon([[x0, y0 + 0.6], [x0 + L, y0 + 0.6], [x0 + L, y0 - 0.6], [x0, y0 - 0.6]], { color: K.muted, dash: 8, width: 2 }), td = S.tex([x0 + L + 0.45, y0 - 1.9], '\\delta', { color: K.purple });
    /* thước so sánh */
    var gx = -4, gw = 8, gy = -1.3, sg = S.value(0);
    var khung = S.polygon([[gx, gy + 0.3], [gx + gw, gy + 0.3], [gx + gw, gy - 0.3], [gx, gy - 0.3]], { color: K.grey, width: 2 });
    var day = S.polygon(function () { var x = gx + gw * sg.s.v; return [[gx, gy + 0.3], [x, gy + 0.3], [x, gy - 0.3], [gx, gy - 0.3]]; }, { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.7 });
    var gh = S.segment([gx + gw, gy + 0.6], [gx + gw, gy - 0.6], { color: K.red, width: 5 }), tgh = S.tex([gx + gw + 0.7, gy], '\\sigma_b', { color: K.red }), tsg = S.tex([gx - 0.5, gy], '\\sigma', { color: K.blue });
    /* chuỗi bản đồ */
    var ten = ['ngoại lực', 'nội lực', 'ứng suất', 'biến dạng', 'so sánh'], mau = [K.white, K.green, K.blue, K.purple, K.red], hop = ten.map(function (s, i) {
      var c = -6.2 + 3.1 * i, L = [S.polygon([[c - 1.25, -3.1], [c + 1.25, -3.1], [c + 1.25, -4.3], [c - 1.25, -4.3]], { color: mau[i], fill: mau[i], fillOpacity: 0.12 }), S.text([c, -3.7], s, { color: mau[i], size: 0.85 })];
      if (i) L.push(S.arrow([c - 1.82, -3.7], [c - 1.3, -3.7], { color: K.grey, width: 3 })); return L;
    });
    S.step('Một thanh bị kéo bởi lực $P$. Đó là <b>ngoại lực</b>, điểm xuất phát của bài toán.', [S.create(tuong), S.create(thanh), S.create(mP, { delay: 0.8 }), S.write(tP, { delay: 1.3 }), S.fadeIn(hop[0], { delay: 1.3 })]);
    S.step('Cắt tưởng tượng qua thanh rồi giữ phần trái. Muốn nó cân bằng, mặt cắt phải có <b>nội lực</b> $N = P$.', [S.create(cat), S.fadeOut(tP, { delay: 0.8, dur: 0.6 }), S.fadeIn(che, { delay: 0.8 }), S.create(mN, { delay: 1.5 }), S.write(tN, { delay: 2 }), S.fadeIn(hop[1], { delay: 2 })]);
    S.step('$N$ thật ra rải trên cả tiết diện. Phần lực trên mỗi đơn vị diện tích là <b>ứng suất</b>.', [S.fadeOut([mN, tN]), S.create(tia, { delay: 0.6 }), S.write(ts, { delay: 1.4 }), S.fadeIn(hop[2], { delay: 1.4 })]);
    S.step('Thanh dày hơn: cùng lực $N$ nhưng ứng suất nhỏ đi. Thanh mảnh hơn thì ngược lại.', [S.set(h, { v: 1.2 }, { dur: 1.8 }), S.set(h, { v: 0.6 }, { dur: 1.6, delay: 2.6 })]);
    S.step('Thanh thật không cứng tuyệt đối: nó <b>giãn</b> thêm $\\delta$ (vẽ phóng đại).', [S.fadeOut(tia.concat([ts, cat])), S.fadeOut(che, { delay: 0.5 }), S.fadeIn(tP, { delay: 0.8 }), S.create(cu, { delay: 1 }), S.show(kt), S.set(dl, { v: 0.9 }, { dur: 2, delay: 1.6 }), S.write(td, { delay: 2.6 }), S.fadeIn(hop[3], { delay: 2.6 })]);
    S.step('Cuối cùng, so ứng suất với <b>giới hạn bền</b> $\\sigma_b$ của vật liệu. Còn cách xa vạch đỏ là an toàn.', [S.create(khung), S.write([tsg, tgh]), S.create(gh), S.show(day), S.set(sg, { v: 0.45 }, { dur: 2, delay: 1 }), S.fadeIn(hop[4], { delay: 2 })]);
    S.step('Cả cuốn sách đi theo năm bước này. Tĩnh học lo hai bước đầu, phần mới là ba bước sau.', [S.indicate(hop[2][0]), S.indicate(hop[3][0], { delay: 0.8 }), S.indicate(hop[4][0], { delay: 1.6 })], { wait: 1.5 });
  }
});
