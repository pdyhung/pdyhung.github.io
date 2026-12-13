/* Hoạt hình ch10 bài 1: tải trọng và áp lực nước đẩy nổi lên sàn tầng hầm, hai tổ hợp, hệ số chống nổi */
GeoAnim.register('ch10_ap_luc_nuoc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var gw = 10, hw = 2.5, p = gw * hw, sw = 25 * 0.15, sdl = 2, ll = 5;
    var c1 = 1.2 * (sw + sdl) + 1.2 * ll, c2 = 0.9 * sw - 1.2 * p, c2up = -c2, Kc = sw / p;
    var yB = -2.5, th = 0.35, ks = 1.2, yW = yB + hw * ks, ka = 0.075, yT = yB + th, xw = 5;
    var xs = [-3, -1.5, 0, 1.5, 3], i;
    var lift = S.value(0);

    var water = S.polygon([[-7.6, yW], [-xw, yW], [-xw, yB], [xw, yB], [xw, yW], [7.6, yW], [7.6, -4.9], [-7.6, -4.9]],
      { color: K.blue, fill: K.blue, fillOpacity: 0.22, width: 0 });
    var wl1 = S.segment([-7.6, yW], [-xw, yW], { color: K.blue, dash: 8, width: 2.5 });
    var wl2 = S.segment([xw, yW], [7.6, yW], { color: K.blue, dash: 8, width: 2.5 });
    var tWl = S.text([-7.6, yW + 0.4], 'mực nước ngầm', { color: K.blue, anchor: 'left', size: 0.7 });
    var wallL = S.segment([-xw, yB], [-xw, 3.4], { color: K.grey, width: 4 });
    var wallR = S.segment([xw, yB], [xw, 3.4], { color: K.grey, width: 4 });
    var roof = S.segment([-xw, 3.4], [xw, 3.4], { color: K.grey, width: 4 });
    var cols = [-4.4, 4.4].map(function (x) {
      return S.polygon([[x - 0.2, yT], [x + 0.2, yT], [x + 0.2, 3.4], [x - 0.2, 3.4]], { color: K.grey, fill: K.grey, fillOpacity: 0.35, width: 2 });
    });
    var slab = S.polygon(function () {
      var l = lift.s.v;
      return [[-xw, yB + l], [xw, yB + l], [xw, yT + l], [-xw, yT + l]];
    }, { color: K.white, fill: K.white, fillOpacity: 0.3, width: 3 });
    var tSlab = S.text([0, -3.2 + 0.0], 'sàn hầm dày 150', { color: K.text, size: 0.8, visible: function () { return lift.s.v < 0.05; } });
    var dim1 = S.arrow([6.5, yB], [6.5, yW], { color: K.yellow, width: 2 }), dim2 = S.arrow([6.5, yW], [6.5, yB], { color: K.yellow, width: 2 });
    var tHw = S.tex([6.5, yW + 0.45], 'h_w', { color: K.yellow, size: 0.85 });

    function upArrows(len, color) {
      return xs.map(function (x) { return S.arrow([x, yB - len], [x, yB], { color: color, width: 3.5 }); });
    }
    function downArrows(len, color, y0) {
      return xs.map(function (x) { return S.arrow([x, y0 + len], [x, y0], { color: color, width: 3.5 }); });
    }
    var up1 = upArrows(p * ka, K.blue), up2 = upArrows(1.2 * p * ka, K.blue), net = upArrows(c2up * ka, K.yellow);
    var dDL = downArrows(1.2 * (sw + sdl) * ka, K.orange, yT);
    var dLL = downArrows(1.2 * ll * ka, K.green, yT + 1.2 * (sw + sdl) * ka);
    var dSW = downArrows(0.9 * sw * ka, K.orange, yT);

    var tp = S.tex([0, 2.7], 'p = \\gamma_w h_w = ' + S.fmt(gw, 0) + ' \\times ' + S.fmt(hw, 1) + ' = ' + S.fmt(p, 0) + '\\ \\text{kN/m}^2', { color: K.blue, size: 0.95 });
    var tNeg = S.tex([0, 1.75], '\\text{nhập vào phần mềm: } -' + S.fmt(p, 0), { color: K.blue, size: 0.8 });
    var t1 = S.tex([0, 2.4], '\\text{TH1: } 1{,}2DL + 1{,}2LL = ' + S.fmt(c1, 1) + '\\ \\text{kN/m}^2\\ \\downarrow', { color: K.green, size: 0.9 });
    var t1b = S.tex([0, 1.5], 'DL = ' + S.fmt(sw, 2) + ' + ' + S.fmt(sdl, 0) + ',\\quad LL = ' + S.fmt(ll, 0), { color: K.text, size: 0.8 });
    var t2 = S.tex([0, 2.4], '\\text{TH2: } 0{,}9DL + 1{,}2P_{nuoc} = ' + S.fmt(0.9 * sw, 3) + ' - ' + S.fmt(1.2 * p, 0) + ' = ' + S.fmt(c2, 1), { color: K.orange, size: 0.9 });
    var t2b = S.tex([0, 1.5], '\\text{chỉ bản thân sàn, không xe, không SDL}', { color: K.text, size: 0.8 });
    var t3 = S.tex([0, 2.4], '\\dfrac{' + S.fmt(c2up, 1) + '}{' + S.fmt(c1, 1) + '} \\approx ' + S.fmt(c2up / c1, 1) + '\\ \\text{lần: nước quyết định}', { color: K.yellow, size: 0.95 });
    var t4 = S.tex([0, 2.4], 'K = \\dfrac{\\sum G}{\\gamma_w h_w A} = \\dfrac{' + S.fmt(sw, 2) + '}{' + S.fmt(p, 0) + '} = ' + S.fmt(Kc, 2) + ' < 1', { color: K.red, size: 1 });
    var t4b = S.tex([0, 1.4], '\\text{sàn bị đẩy nổi}', { color: K.red, size: 0.9 });
    var t5 = S.tex([0, 2.4], '1{,}2DL+1{,}2LL \\quad \\text{và} \\quad 0{,}9DL+1{,}2P_{nuoc}', { color: K.yellow, size: 0.95 });

    S.step('Sàn hầm nằm dưới <b>mực nước ngầm</b>. Cột nước từ đáy sàn lên mặt nước là $h_w = 2{,}5$ m.',
      [S.fadeIn(water), S.lag([S.create(wallL), S.create(wallR), S.create(roof)], 0.3), S.create(slab, { delay: 0.5 }),
        S.lag(S.create(cols), 0.2, 0.8), S.create([wl1, wl2], { delay: 1 }), S.write(tWl, { delay: 1.2 }), S.fadeIn(tSlab, { delay: 1.2 }),
        S.create([dim1, dim2], { delay: 1.6 }), S.write(tHw, { delay: 1.8 })]);
    S.step('Nước đẩy ngược lên đáy sàn với áp lực thủy tĩnh $p = \\gamma_w h_w = 10 \\times 2{,}5 = 25$ kN/m².',
      [S.lag(S.create(up1), 0.15), S.write(tp, { delay: 0.8 }), S.write(tNeg, { delay: 1.6 })]);
    S.step('<b>Trường hợp 1</b> (chưa kể nước): chỉ có tải đứng $1{,}2DL + 1{,}2LL$ đè xuống, khoảng $12{,}9$ kN/m².',
      [S.fadeOut([up1, tp, tNeg], { dur: 0.5 }), S.lag(S.create(dDL), 0.1, 0.5), S.lag(S.create(dLL), 0.1, 0.9), S.write(t1, { delay: 1.2 }), S.write(t1b, { delay: 1.8 })]);
    S.step('<b>Trường hợp 2</b> (có nước): bỏ xe và lớp hoàn thiện, chỉ giữ $0{,}9$ bản thân sàn; nước nhân $1{,}2$ là $30$ kN/m².',
      [S.fadeOut([dDL, dLL, t1, t1b], { dur: 0.5 }), S.lag(S.create(up2), 0.1, 0.5), S.lag(S.create(dSW), 0.1, 0.9), S.write(t2, { delay: 1.2 }), S.write(t2b, { delay: 1.8 })]);
    S.step('Tải ròng hướng <b>lên</b> khoảng $26{,}6$ kN/m², gấp hơn $2$ lần tải đè ở trường hợp 1: <b>nước mới là tải quyết định</b>.',
      [S.fadeOut([up2, dSW, t2, t2b], { dur: 0.5 }), S.lag(S.create(net), 0.1, 0.5), S.write(t3, { delay: 1.2 })]);
    S.step('Hệ số chống nổi $K = \\dfrac{\\sum G}{\\gamma_w h_w A} = ' + S.fmt(Kc, 2) + ' < 1$: trọng lượng sàn quá nhẹ, sàn bị <b>đẩy nổi</b> như hồ bơi chưa có nước.',
      [S.fadeOut(t3, { dur: 0.4 }), S.write(t4, { delay: 0.4 }), S.write(t4b, { delay: 1 }), S.set(lift, { v: 0.9, dur: 2, delay: 0.6, ease: 'inOut' }), S.set(slab, { color: K.red, dur: 1, delay: 0.6 })]);
    S.step('Vì vậy sàn hầm phải neo vào cột, móng và tính cho cả hai tổ hợp, trường hợp có nước thường là <b>nguy hiểm nhất</b>.',
      [S.set(lift, { v: 0, dur: 1.5 }), S.set(slab, { color: K.white, dur: 1 }), S.fadeOut([net, t4, t4b], { dur: 0.5 }), S.write(t5, { delay: 0.8 }), S.indicate(t5, { delay: 2 })], { wait: 1.5 });
  }
});
