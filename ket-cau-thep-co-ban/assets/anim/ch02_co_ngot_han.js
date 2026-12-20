/* Hoạt hình ch02 bài 6: vì sao hàn sinh ra ứng suất dư và biến hình — nung nóng cục bộ, bị ngăn giãn nở, nén dẻo, co ngót khi nguội;
   biến hình góc của mối hàn đối đầu vát chữ V và cách khắc phục bằng biến dạng ngược. */
GeoAnim.register('ch02_co_ngot_han', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var hx = 6, yc = 2.3, hw = 1.5, sw = 0.35;
    var plate = S.polygon([[-hx, yc - hw], [hx, yc - hw], [hx, yc + hw], [-hx, yc + hw]], { color: K.grey, fill: K.grey, fillOpacity: 0.15, width: 2 });
    var strip = S.polygon([[-hx, yc - sw], [hx, yc - sw], [hx, yc + sw], [-hx, yc + sw]], { color: K.red, fill: K.red, fillOpacity: 0.45, width: 1.5 });
    var weld = S.segment([-hx, yc], [hx, yc], { color: K.orange, width: 4 });
    var lW = S.text([0, yc + hw + 0.45], 'đường hàn dọc giữa bản', { color: K.orange, size: 0.65 });
    var ghost = S.polygon([[-hx - 0.8, yc - sw], [hx + 0.8, yc - sw], [hx + 0.8, yc + sw], [-hx - 0.8, yc + sw]], { color: K.red, width: 1.5, dash: 6 });
    var lG = S.tex([hx + 1.3, yc + 0.75], '\\Delta L = \\alpha\\,\\Delta T\\,L', { color: K.red, size: 0.7 });
    var pushL = S.arrow([-hx - 1.7, yc], [-hx - 0.1, yc], { color: K.blue, width: 3 });
    var pushR = S.arrow([hx + 1.7, yc], [hx + 0.1, yc], { color: K.blue, width: 3 });
    var lP = S.text([0, yc - hw - 0.45], 'kim loại nguội hai bên ngăn dải nóng giãn ra → dải nóng bị nén', { color: K.blue, size: 0.62 });
    var lP2 = S.tex([-5.6, yc - hw - 1.2], '\\sigma = E\\alpha\\Delta T \\ge f_y \\text{ khi } \\Delta T \\approx 95^\\circ\\text{C}', { color: K.white, size: 0.62, anchor: 'left' });
    /* biểu đồ ứng suất dư theo bề rộng (đặt dọc, trục đứng = bề rộng bản) */
    var x0 = 6.9, k = 1.3;
    var ax = S.segment([x0, yc - hw], [x0, yc + hw], { color: K.grey, width: 1.5 });
    var ten = S.polygon([[x0, yc - sw], [x0 + k, yc - sw], [x0 + k, yc + sw], [x0, yc + sw]], { color: K.orange, fill: K.orange, fillOpacity: 0.5, width: 1.5 });
    var cm1 = S.polygon([[x0, yc + sw], [x0 - 0.4 * k * 0.6, yc + sw], [x0 - 0.4 * k * 0.6, yc + hw], [x0, yc + hw]], { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 1.5 });
    var cm2 = S.polygon([[x0, yc - sw], [x0 - 0.4 * k * 0.6, yc - sw], [x0 - 0.4 * k * 0.6, yc - hw], [x0, yc - hw]], { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 1.5 });
    var lT = S.tex([x0 + 0.8, yc + hw + 0.35], '+f_y', { color: K.orange, size: 0.75 });
    var lC = S.tex([x0 - 0.1, yc - hw - 0.4], '-\\sigma_c', { color: K.blue, size: 0.75 });
    /* biến hình góc: hai bản vát chữ V nhìn mặt cắt ngang */
    var yb = -2.4, t = 0.7, a0 = 0;
    function plates(ang) {
      var c = Math.cos(ang), s = Math.sin(ang);
      var L = [[0, -t / 2], [4.6, -t / 2], [4.6, t / 2], [0.55, t / 2]];
      return { r: L.map(function (p) { return [0.15 + p[0] * c - p[1] * s, yb + p[0] * s + p[1] * c]; }),
               l: L.map(function (p) { return [-0.15 - p[0] * c + p[1] * s, yb + p[0] * s + p[1] * c]; }) };
    }
    var p0 = plates(0), p1 = plates(0.18), p2 = plates(-0.18);
    var PR = S.polygon(p0.r, { color: K.white, fill: K.grey, fillOpacity: 0.2, width: 2 });
    var PL = S.polygon(p0.l, { color: K.white, fill: K.grey, fillOpacity: 0.2, width: 2 });
    var vw = S.polygon([[-0.15, yb - t / 2], [0.15, yb - t / 2], [0.7, yb + t / 2 + 0.1], [-0.7, yb + t / 2 + 0.1]], { color: K.orange, fill: K.orange, fillOpacity: 0.6, width: 1.5 });
    var lV = S.text([0, yb - 1.1], 'mặt cắt ngang mối hàn đối đầu vát chữ V', { color: K.grey, size: 0.62 });
    var lAng = S.text([5.6, yb + 1.3], 'biến hình góc', { color: K.red, size: 0.65 });
    var lFix = S.text([5.6, yb + 1.3], 'đặt nghiêng ngược trước khi hàn', { color: K.green, size: 0.65 });
    S.step('Hàn một đường dọc giữa bản thép. Dải kim loại sát đường hàn bị nung tới hàng trăm độ và muốn dài thêm $\\Delta L = \\alpha \\Delta T L$.',
      [S.create(plate), S.create(weld, { delay: 0.4 }), S.write(lW, { delay: 0.6 }), S.fadeIn(strip, { delay: 0.9 }), S.create(ghost, { delay: 1.4 }), S.write(lG, { delay: 1.6 })]);
    S.step('Phần kim loại nguội hai bên không cho dải nóng giãn ra, nên dải nóng chịu nén. Chỉ cần $\\Delta T$ khoảng $95^\\circ$C là ứng suất nén đã chạm giới hạn chảy; ở nhiệt độ cao hơn, dải nóng bị nén dẻo, ngắn lại vĩnh viễn.',
      [S.create([pushL, pushR]), S.write(lP, { delay: 0.4 }), S.write(lP2, { delay: 0.9 }), S.fadeOut(ghost, { delay: 1.8 }), S.fadeOut(lG, { delay: 1.8 })], { wait: 0.5 });
    S.step('Khi nguội, dải này muốn co ngắn hơn phần còn lại nhưng lại bị giữ: nó chịu <b>kéo</b> tới khoảng $f_y$, còn hai bên chịu <b>nén</b>. Biểu đồ bên phải là ứng suất dư theo bề rộng bản: tự cân bằng trên mặt cắt mà không cần tải ngoài.',
      [S.fadeOut([pushL, pushR, lP, lP2]), S.set(strip, { color: K.orange, fill: K.orange }, { dur: 1 }), S.create(ax, { delay: 0.8 }), S.fadeIn([ten, cm1, cm2], { delay: 1 }), S.write([lT, lC], { delay: 1.4 })], { wait: 0.5 });
    S.step('Mối hàn đối đầu vát chữ V có nhiều kim loại hàn ở phía trên hơn phía dưới. Phía trên co nhiều hơn nên hai bản bị kéo vểnh lên: <b>biến hình góc</b>.',
      [S.create([PL, PR]), S.fadeIn(vw, { delay: 0.5 }), S.write(lV, { delay: 0.6 }), S.transform(PR, p1.r, { dur: 1.8, delay: 1.2 }), S.transform(PL, p1.l, { dur: 1.8, delay: 1.2 }), S.write(lAng, { delay: 2 })], { wait: 0.5 });
    S.step('Cách khắc phục: đặt hai bản nghiêng ngược một góc trước khi hàn, co ngót sẽ kéo chúng về phẳng. Cũng có thể vát chữ X và hàn đối xứng luân phiên hai phía.',
      [S.fadeOut(lAng), S.transform(PR, p2.r, { dur: 1.2 }), S.transform(PL, p2.l, { dur: 1.2 }), S.write(lFix, { delay: 0.8 }), S.transform(PR, p0.r, { dur: 1.8, delay: 2.2 }), S.transform(PL, p0.l, { dur: 1.8, delay: 2.2 })], { wait: 1 });
  }
});
