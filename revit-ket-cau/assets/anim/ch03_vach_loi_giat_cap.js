/* Hoạt hình ch03 b6: lõi thang máy (hố pit, ô cửa), vách giật cấp, sàn nghiêng */
GeoAnim.register('ch03_vach_loi_giat_cap', {
  bbox: [-8.5, 6, 12.5, -6],
  build: function (S, K) {
    function R(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var a = 2.2, b = 2.4, t = 0.25, H = 3.6, p = 0.7, dw = 1.0, dhh = 2.1;
    var o1 = a + 2 * t, o2 = b + 2 * t;
    var Vn = (o1 * o2 - a * b) * (H + p), Vd = dw * dhh * t, Vc = Vn - Vd;
    var k = 1.55, cx = -5, cy = 0.2;
    /* mặt bằng */
    var out = S.polygon(R(cx - o1 * k / 2, cy - o2 * k / 2, cx + o1 * k / 2, cy + o2 * k / 2), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var inn = S.polygon(R(cx - a * k / 2, cy - b * k / 2, cx + a * k / 2, cy + b * k / 2), { color: K.blue, fill: '#0f1117', fillOpacity: 1, width: 2 });
    var tt = S.tex([cx + o1 * k / 2 + 0.7, cy + 0.3], 't = ' + S.fmt(t, 2), { color: K.yellow, size: 0.8 });
    var dO = S.tex([cx, cy - o2 * k / 2 - 0.55], S.fmt(o1, 2) + '\\times' + S.fmt(o2, 2) + '\\ \\text{ngoài}', { color: K.blue, size: 0.75 });
    var dI = S.tex([cx, cy], S.fmt(a, 1) + '\\times' + S.fmt(b, 1), { color: K.muted, size: 0.8 });
    var pl = S.text([cx, 4.5], 'Mặt bằng lõi thang máy', { color: K.text, size: 0.85 });
    var door = S.polygon(R(cx - dw * k / 2, cy + b * k / 2, cx + dw * k / 2, cy + o2 * k / 2), { color: K.red, fill: '#0f1117', fillOpacity: 1, width: 2.5, dash: 6 });
    var doorT = S.tex([cx, cy + o2 * k / 2 + 0.55], '\\text{cửa } ' + S.fmt(dw, 1) + '\\times' + S.fmt(dhh, 1), { color: K.red, size: 0.75 });
    /* mặt đứng */
    var ex = 3, sc = 1.05, gy = -0.6;
    var ground = S.line([ex - 1.6, gy], [ex + 7.6, gy], { color: K.muted, width: 1.5, dash: 6 });
    var gt = S.text([ex + 6.6, gy + 0.35], 'Level 1', { color: K.muted, size: 0.75 });
    var wl = S.polygon(R(ex, gy - p * sc, ex + 0.6, gy + H * sc), { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 3 });
    var wr = S.polygon(R(ex + 3, gy - p * sc, ex + 3.6, gy + H * sc), { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 3 });
    var base = S.polygon(R(ex - 0.2, gy - p * sc - 0.15, ex + 3.8, gy - p * sc), { color: K.grey, width: 2 });
    var dp = S.tex([ex + 5.6, gy - p * sc / 2], '\\text{pit} = ' + S.fmt(p, 1), { color: K.orange, size: 0.8 });
    var dH = S.tex([ex + 5.7, gy + H * sc / 2], 'H = ' + S.fmt(H, 1), { color: K.green, size: 0.8 });
    var dpA = S.segment([ex + 4.6, gy - p * sc], [ex + 4.6, gy], { color: K.orange, width: 3 });
    var dHA = S.segment([ex + 4.6, gy], [ex + 4.6, gy + H * sc], { color: K.green, width: 3 });
    var ev = S.text([ex + 1.8, 4.5], 'Mặt đứng: Base Offset âm tạo hố pit', { color: K.text, size: 0.85 });
    var vf = S.tex([ex + 2, -4.6], 'V = (' + S.fmt(o1 * o2, 2) + ' - ' + S.fmt(a * b, 2) + ')(' + S.fmt(H, 1) + ' + ' + S.fmt(p, 1) + ') = ' + S.fmt(Vn, 3) + '\\ \\text{m}^3', { color: K.white, size: 0.8 });
    var vf2 = S.tex([ex + 2, -5.4], '\\text{trừ cửa } ' + S.fmt(Vd, 3) + ' \\Rightarrow V = ' + S.fmt(Vc, 3) + '\\ \\text{m}^3', { color: K.yellow, size: 0.85 });
    /* giật cấp */
    var Ls = 3, h1 = 1, t1 = 0.3, t2 = 0.2, e = 0.05;
    var sy = -3.8, sk = 2.2;
    var low = S.polygon(R(ex, sy, ex + Ls * 1.3, sy + h1 * sk), { color: K.orange, fill: K.orange, fillOpacity: 0.4, width: 3 });
    var upp = S.polygon(R(ex + 0.1, sy + h1 * sk, ex + Ls * 1.3, sy + 2 * h1 * sk), { color: K.green, fill: K.green, fillOpacity: 0.4, width: 3 });
    var st1 = S.tex([ex + 6.1, sy + 1.1], '\\text{dưới: dày } 300', { color: K.orange, size: 0.8 });
    var st2 = S.tex([ex + 6.1, sy + 3.3], '\\text{trên: dày } 200', { color: K.green, size: 0.8 });
    var V1 = Ls * t1 * h1, V2 = Ls * t2 * h1;
    var stV = S.tex([ex + 1.8, sy - 0.7], 'V = ' + S.fmt(V1, 1) + ' + ' + S.fmt(V2, 1) + ' = ' + S.fmt(V1 + V2, 1) + '\\ \\text{m}^3', { color: K.yellow, size: 0.85 });
    var stT = S.text([ex + 1.8, 4.5], 'Stacked Wall: nhiều đoạn dày khác nhau', { color: K.text, size: 0.85 });
    /* sàn nghiêng */
    var Ls2 = 5, dz = 2, W = 3, Lt = Math.sqrt(Ls2 * Ls2 + dz * dz), Ap = Ls2 * W, As = Lt * W;
    var fx = -1, fy = -3, fk = 1.2;
    var sf = S.polygon([[fx, fy], [fx + Ls2 * fk, fy + dz * fk], [fx + Ls2 * fk, fy + dz * fk + 0.3], [fx, fy + 0.3]], { color: K.teal, fill: K.teal, fillOpacity: 0.4, width: 3 });
    var sg = S.line([fx - 1, fy], [fx + Ls2 * fk + 1, fy], { color: K.muted, width: 1.5, dash: 6 });
    var sT = S.tex([fx + Ls2 * fk / 2, fy - 0.55], 'L = ' + Ls2 + '\\ \\text{m}', { color: K.blue, size: 0.85 });
    var sH = S.tex([fx + Ls2 * fk + 1.1, fy + dz * fk / 2], '\\Delta h = ' + dz, { color: K.orange, size: 0.85 });
    var sa = S.arrow([fx + 0.6, fy + 1.5], [fx + 3.2, fy + 1.5 + dz * fk * 0.52 - 0.6], { color: K.yellow, width: 2.5 });
    var sat = S.text([fx + 1.3, fy + 2.5], 'Slope Arrow', { color: K.yellow, size: 0.75 });
    var sA1 = S.tex([fx + 3.4, 4.1], '\\text{Hình chiếu: } ' + Ls2 + '\\cdot' + W + ' = ' + Ap + '\\ \\text{m}^2', { color: K.white, size: 0.85 });
    var sA2 = S.tex([fx + 3.4, 3], '\\text{Mặt dốc: } ' + S.fmt(Lt, 2) + '\\cdot' + W + ' = ' + S.fmt(As, 2) + '\\ \\text{m}^2', { color: K.yellow, size: 0.85 });
    var sTt = S.text([fx + 3.4, 5.1], 'Sàn nghiêng: Slope Arrow', { color: K.text, size: 0.85 });

    S.step('Lõi thang máy nhìn từ trên xuống: bốn vách bê tông bao một lòng thang ' + S.fmt(a, 1) + '×' + S.fmt(b, 1) + ' m.',
      [S.fadeIn(pl), S.create(out), S.create(inn, { delay: 0.8 }), S.write(dI, { delay: 1.2 })]);
    S.step('Vách dày $t = ' + S.fmt(t, 2) + '$ m nên kích thước ngoài là ' + S.fmt(a, 1) + ' + 2×' + S.fmt(t, 2) + ' = ' + S.fmt(o1, 2) + ' và ' + S.fmt(b, 1) + ' + 2×' + S.fmt(t, 2) + ' = ' + S.fmt(o2, 2) + ' m.',
      [S.write(tt), S.write(dO, { delay: 0.6 })]);
    S.step('Khoét một ô cửa ' + S.fmt(dw, 1) + '×' + S.fmt(dhh, 1) + ' m ở vách phía trên mặt bằng.',
      [S.create(door), S.write(doorT, { delay: 0.6 })]);
    S.step('Nhìn mặt đứng: <b>Base Offset</b> âm ' + S.fmt(p, 1) + ' m kéo chân vách xuống dưới Level 1 tạo hố pit, vách cao $H = ' + S.fmt(H, 1) + '$ m phía trên.',
      [S.fadeOut([pl, out, inn, tt, dO, dI, door, doorT]), S.fadeIn(ev, { delay: 0.6 }), S.create(ground, { delay: 0.6 }), S.fadeIn(gt, { delay: 0.8 }),
       S.create([wl, wr, base], { delay: 1 }), S.create([dpA, dHA], { delay: 1.6 }), S.write([dp, dH], { delay: 1.8 })]);
    S.step('Thể tích vách (chưa tính bản đáy): $(' + S.fmt(o1 * o2, 2) + ' - ' + S.fmt(a * b, 2) + ') \\times ' + S.fmt(H + p, 1) + ' = ' + S.fmt(Vn, 3) + '$ m³, trừ cửa ' + S.fmt(Vd, 3) + ' m³ còn ' + S.fmt(Vc, 3) + ' m³.',
      [S.write(vf), S.write(vf2, { delay: 1 })]);
    S.step('Vách <b>giật cấp</b> dùng Stacked Wall: đoạn dưới dày 300, đoạn trên dày 200, mỗi đoạn cao 1 m, dài 3 m.',
      [S.fadeOut([ev, ground, gt, wl, wr, base, dpA, dHA, dp, dH, vf, vf2]), S.fadeIn(stT, { delay: 0.6 }), S.create(low, { delay: 0.8 }), S.create(upp, { delay: 1.6 }), S.write([st1, st2], { delay: 2 })]);
    S.step('Cộng thể tích từng đoạn: $3 \\times 0{,}3 \\times 1 + 3 \\times 0{,}2 \\times 1 = ' + S.fmt(V1 + V2, 1) + '$ m³.',
      [S.write(stV)]);
    S.step('Sàn nghiêng: <b>Slope Arrow</b> chỉ hướng dốc. Chênh cao $\\Delta h = 2$ m trên $L = 5$ m, mặt sàn dài $\\sqrt{5^2+2^2} = ' + S.fmt(Lt, 2) + '$ m.',
      [S.fadeOut([stT, low, upp, st1, st2, stV]), S.fadeIn(sTt, { delay: 0.6 }), S.create([sf, sg], { delay: 0.8 }), S.write([sT, sH], { delay: 1.4 }), S.create(sa, { delay: 1.8 }), S.fadeIn(sat, { delay: 2 }),
       S.write(sA1, { delay: 2.2 }), S.write(sA2, { delay: 2.8 })]);
    S.step('<b>Tổng kết:</b> hố pit nhờ Base Offset âm, vách giật cấp bằng Stacked Wall, sàn dốc có diện tích mặt dốc lớn hơn hình chiếu.',
      [S.indicate([sA1, sA2], { dur: 1.2 })], { wait: 1.5 });
  }
});
