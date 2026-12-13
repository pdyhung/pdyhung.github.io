/* Hoạt hình ch06 b2: cột HT150-400*150*8*10 — bụng thông thủy h_w = h - 2t_f và khối lượng thanh vát */
GeoAnim.register('ch06_cot_keo_vat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var h0 = 150, h1 = 400, b = 150, tw = 8, tf = 10, L = 4900;
    var hw0 = h0 - 2 * tf, hw1 = h1 - 2 * tf;
    var hm = (h0 + h1) / 2, Am = 2 * b * tf + (hm - 2 * tf) * tw, kgm = Am * 7850e-6, mass = kgm * L / 1000;
    /* cột vát (vẽ phóng rộng bề ngang cho dễ nhìn) */
    var cx = -5.6, yb = -4.2, yt = 3.6, w0 = 0.55, w1 = 1.5;
    var col = S.polygon([[cx - w0, yb], [cx + w0, yb], [cx + w1, yt], [cx - w1, yt]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var tLow = S.tex([cx, yb - 0.45], 'h = ' + h0, { color: K.blue, size: 0.85 });
    var tUp = S.tex([cx, yt + 0.5], 'h = ' + h1, { color: K.blue, size: 0.85 });
    var tL = S.tex([cx + 2.4, 0], 'L = ' + String(L).replace(/(\d)(\d{3})$/, '$1\\,$2'), { color: K.grey, size: 0.85 });
    var tLn = S.segment([cx + 1.95, yb], [cx + 1.95, yt], { color: K.grey, width: 1.5, dash: 6 });
    var lbl = S.text([cx, 4.55], '<b>HT150-400*150*8*10</b>', { color: K.text, size: 0.8 });
    /* tiết diện chữ I: 1 đơn vị = 60 mm */
    var u = 60;
    function ibeam(ox, h, col) {
      var H = h / u, B = b / u, F = tf / u, W = tw / u, y0 = -H / 2 - 0.3;
      var top = S.polygon([[ox - B / 2, y0 + H], [ox + B / 2, y0 + H], [ox + B / 2, y0 + H - F], [ox - B / 2, y0 + H - F]], { color: col, fill: col, fillOpacity: 0.5, width: 2 });
      var bot = S.polygon([[ox - B / 2, y0], [ox + B / 2, y0], [ox + B / 2, y0 + F], [ox - B / 2, y0 + F]], { color: col, fill: col, fillOpacity: 0.5, width: 2 });
      var web = S.polygon([[ox - W / 2, y0 + F], [ox + W / 2, y0 + F], [ox + W / 2, y0 + H - F], [ox - W / 2, y0 + H - F]], { color: col, fill: col, fillOpacity: 0.5, width: 2 });
      return { parts: [top, bot, web], y0: y0, H: H, F: F, B: B };
    }
    var I0 = ibeam(-0.6, h0, K.green), I1 = ibeam(4.6, h1, K.green);
    var d0 = S.arrow([-0.6 + 1.7, I0.y0 + I0.F], [-0.6 + 1.7, I0.y0 + I0.H - I0.F], { color: K.yellow, width: 2.5 });
    var d1 = S.arrow([4.6 + 1.7, I1.y0 + I1.F], [4.6 + 1.7, I1.y0 + I1.H - I1.F], { color: K.yellow, width: 2.5 });
    var t0 = S.tex([-0.6 + 2.5, I0.y0 + I0.H / 2], 'h_w = ' + hw0, { color: K.yellow, size: 0.85, anchor: 'left' });
    var t1 = S.tex([4.6 + 2.5, I1.y0 + I1.H / 2], 'h_w = ' + hw1, { color: K.yellow, size: 0.85, anchor: 'left' });
    var c0 = S.tex([-0.6, I0.y0 - 0.65], 'h = ' + h0, { color: K.blue, size: 0.85 });
    var c1 = S.tex([4.6, I1.y0 - 0.65], 'h = ' + h1, { color: K.blue, size: 0.85 });
    var cap = S.tex([2, 4.4], 'b = ' + b + ',\\; t_w = ' + tw + ',\\; t_f = ' + tf, { color: K.green, size: 0.85 });
    var f1 = S.tex([2, -4.3], 'h_w = h - 2\\,t_f', { color: K.yellow, size: 1.3 });
    var f2 = S.tex([2, -3.2], h0 + ' - 2\\cdot' + tf + ' = ' + hw0 + ',\\qquad ' + h1 + ' - 2\\cdot' + tf + ' = ' + hw1, { color: K.text, size: 0.95 });
    /* mặt cắt giữa cột */
    var ym = (yb + yt) / 2, wm = (w0 + w1) / 2;
    var mid = S.segment([cx - wm - 0.3, ym], [cx + wm + 0.3, ym], { color: K.orange, width: 2.5, dash: 8 });
    var tm = S.tex([cx + 2.4, ym + 0.6], 'h_{tb} = ' + hm, { color: K.orange, size: 0.85 });
    var e1 = S.tex([2.4, 3.2], 'A_{tb} = 2\\,b\\,t_f + (h_{tb} - 2t_f)\\,t_w', { color: K.text, size: 0.95 });
    var e2 = S.tex([2.4, 2.0], '= 2\\cdot' + b + '\\cdot' + tf + ' + (' + hm + ' - ' + 2 * tf + ')\\cdot' + tw + ' = ' + Am + '\\ \\text{mm}^2', { color: K.text, size: 0.95 });
    var e3 = S.tex([2.4, 0.7], 'm = A_{tb}\\,L\\cdot 7850\\cdot10^{-9} \\approx ' + S.fmt(kgm, 2) + '\\ \\text{kg/m}', { color: K.text, size: 0.95 });
    var e4 = S.tex([2.4, -0.8], 'm \\approx ' + S.fmt(kgm, 2) + '\\cdot' + S.fmt(L / 1000, 1) + ' \\approx ' + S.fmt(mass, 0) + '\\ \\text{kg}', { color: K.yellow, size: 1.25 });
    var allI = [].concat(I0.parts, I1.parts);

    S.step('Cột của BT-02 là thép <b>tổ hợp vát</b>: đầu dưới nhỏ ($h=' + h0 + '$), đầu trên to ($h=' + h1 + '$), dài $L=' + L + '$ mm. Tên profile: <b>HT150-400*150*8*10</b>.',
      [S.create(col, { dur: 1.5 }), S.write([tLow, tUp], { delay: 1 }), S.create(tLn, { delay: 1.3 }), S.write(tL, { delay: 1.5 }), S.write(lbl, { delay: 0.6 })]);
    S.step('Cắt ngang hai đầu ta thấy hai chữ <b>I</b> hàn từ ba bản thép: hai cánh dày $t_f=' + tf + '$ và bụng dày $t_w=' + tw + '$, cánh rộng $b=' + b + '$.',
      [S.lag(S.create(allI, { dur: 0.7 }), 0.15, 0.3), S.write([c0, c1], { delay: 1.1 }), S.write(cap, { delay: 1.4 })]);
    S.step('Component 94 hỏi chiều cao <b>bụng thông thủy</b>: đó là đoạn bụng nằm giữa hai cánh.',
      [S.create([d0, d1]), S.write([t0, t1], { delay: 0.5 })]);
    S.step('Bụng bằng chiều cao tiết diện trừ <b>hai</b> bề dày cánh: $130$ ở đầu nhỏ, $380$ ở đầu to. Đó là hai số cần nhập.',
      [S.write(f1), S.write(f2, { delay: 0.8 }), S.indicate([t0, t1], { delay: 1.6 })], { wait: 0.8 });
    S.step('Muốn biết thanh nặng bao nhiêu: chiều cao đổi đều nên lấy tiết diện ở <b>chiều cao trung bình</b> $h_{tb}=' + hm + '$.',
      [S.fadeOut(allI.concat([d0, d1, t0, t1, c0, c1, cap, f1, f2]), { dur: 0.6 }), S.create(mid, { delay: 0.7 }), S.write(tm, { delay: 1 })]);
    S.step('Diện tích trung bình $A_{tb}=' + Am + '$ mm$^2$, tức khoảng $' + S.fmt(kgm, 2) + '$ kg trên mỗi mét.',
      [S.write(e1), S.write(e2, { delay: 1 }), S.write(e3, { delay: 2 })]);
    S.step('Nhân với chiều dài $4{,}9$ m: một cột nặng khoảng <b>' + S.fmt(mass, 0) + ' kg</b>.',
      [S.write(e4), S.indicate(e4, { delay: 1, dur: 1.2 })], { wait: 1 });
    S.step('<b>Ghi nhớ:</b> $h_w = h - 2t_f$ để nhập bụng; khối lượng thanh vát tính theo tiết diện ở chiều cao trung bình.',
      [S.indicate(e4, { dur: 1.2 }), S.indicate(col, { delay: 0.3, dur: 1.2 })], { wait: 1.5 });
  }
});
