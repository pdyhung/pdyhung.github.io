/* Hoạt hình ch06 b3: chân cột 1068 — bản đế, bu lông neo M20 và kiểm tra khoảng cách bu lông */
GeoAnim.register('ch06_chan_cot_1068', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var d = 20, hole = d + 2, Lb = 500, tp = 16, Bp = 250;
    var ex = [65, 120, 65], ey = [90, 70, 90];
    var minE = 1.5 * d, minP = 2.5 * d;
    var kg = Math.PI * d * d / 4 * Lb * 7850e-9;
    /* mặt đứng: 1 đơn vị = 100 mm */
    var cx = -4, pw = Bp / 100 / 2, yP = 0, tpu = tp / 100;
    function R(x0, y0, x1, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    var neck = R(cx - 1.5, -4.9, cx + 1.5, -0.3, { color: K.grey, fill: K.grey, fillOpacity: 0.18, width: 2.5 });
    var grout = R(cx - pw, -0.3, cx + pw, 0, { color: K.purple, fill: K.purple, fillOpacity: 0.4, width: 1.5 });
    var plate = R(cx - pw, 0, cx + pw, tpu + 0.08, { color: K.blue, fill: K.blue, fillOpacity: 0.7, width: 2 });
    var column = S.polygon([[cx - 0.75, tpu + 0.08], [cx + 0.75, tpu + 0.08], [cx + 1.0, 3.8], [cx - 1.0, 3.8]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var bx = [cx - 0.6, cx + 0.6];
    var bolts = bx.map(function (x) { return S.segment([x, -4.5], [x, 0.7], { color: K.orange, width: 5 }); });
    var nuts = bx.map(function (x) { return R(x - 0.17, 0.3, x + 0.17, 0.55, { color: K.orange, fill: K.orange, fillOpacity: 0.8, width: 1 }); });
    var tPl = S.tex([cx + 2.0, 0.55], 'PL' + tp, { color: K.blue, size: 0.85, anchor: 'left' });
    var tGr = S.text([cx + 2.0, -0.55], 'vữa', { color: K.purple, size: 0.8, anchor: 'left' });
    var tLv = S.tex([cx - 1.9, 0.45], '+0.40', { color: K.blue, size: 0.85, anchor: 'right' });
    var tBo = S.tex([cx - 1.7, -2.4], 'M' + d + ',\\; L=' + Lb, { color: K.orange, size: 0.85, anchor: 'right' });
    var lnBo = S.segment([cx - 1.65, -2.4], [cx - 0.7, -2.4], { color: K.orange, width: 1.5, dash: 5 });
    /* mặt bằng bản đế: 1 đơn vị = 50 mm */
    var px = 4.6, py = 0.3, q = 50;
    var plan = R(px - Bp / q / 2, py - Bp / q / 2, px + Bp / q / 2, py + Bp / q / 2, { color: K.blue, fill: K.blue, fillOpacity: 0.15, width: 3 });
    var hx = [px - 60 / q, px + 60 / q], hy = [py - 35 / q, py + 35 / q];
    var holes = [], ho = [];
    hy.forEach(function (y) { hx.forEach(function (x) { holes.push(S.circle([x, y], hole / q / 2 + 0.12, { color: K.orange, width: 3, fill: K.orange, fillOpacity: 0.3 })); }); });
    var tHole = S.tex([px, py + Bp / q / 2 + 0.65], '\\text{lỗ } \\varnothing' + hole + ' = ' + d + ' + 2', { color: K.orange, size: 0.85 });
    var X0 = px - Bp / q / 2, Y0 = py - Bp / q / 2, dimX = [], dimXt = [], dimY = [], dimYt = [];
    var acc = 0;
    ex.forEach(function (v, i) {
      var a = X0 + acc / q, bb = X0 + (acc + v) / q; acc += v;
      dimX.push(S.arrow([a, Y0 - 0.45], [bb, Y0 - 0.45], { color: i == 1 ? K.yellow : K.teal, width: 2 }), S.arrow([bb, Y0 - 0.45], [a, Y0 - 0.45], { color: i == 1 ? K.yellow : K.teal, width: 2 }));
      dimXt.push(S.tex([(a + bb) / 2, Y0 - 0.95], String(v), { color: i == 1 ? K.yellow : K.teal, size: 0.85 }));
    });
    acc = 0;
    var XR = X0 + Bp / q + 0.45;
    ey.forEach(function (v, i) {
      var a = Y0 + acc / q, bb = Y0 + (acc + v) / q; acc += v;
      dimY.push(S.arrow([XR, a], [XR, bb], { color: i == 1 ? K.yellow : K.pink, width: 2 }), S.arrow([XR, bb], [XR, a], { color: i == 1 ? K.yellow : K.pink, width: 2 }));
      dimYt.push(S.tex([XR + 0.55, (a + bb) / 2], String(v), { color: i == 1 ? K.yellow : K.pink, size: 0.85 }));
    });
    var chk = [
      S.tex([px - 2.3, 3.95], '\\text{mép: } 65,\\,90 \\ge 1{,}5d = ' + minE + ' \\;\\checkmark', { color: K.green, size: 0.85, anchor: 'left' }),
      S.tex([px - 2.3, 3.2], '\\text{giữa: } 120,\\,70 \\ge 2{,}5d = ' + minP + ' \\;\\checkmark', { color: K.green, size: 0.85, anchor: 'left' })];
    var okAll = ex[0] >= minE && ex[2] >= minE && ey[0] >= minE && ex[1] >= minP && ey[1] >= minP;
    var tSum = S.tex([0, -4.45], '1068:\\; PL' + tp + ',\\; 4\\times M' + d + ' (L=' + Lb + '),\\quad ' + S.fmt(kg, 2) + '\\ \\text{kg/bu lông}', { color: K.yellow, size: 0.95 });

    S.step('Chân cột là chỗ truyền lực xuống móng: cột đứng trên <b>bản đế</b> $PL' + tp + '$ ở cao độ $+0.40$, dưới là lớp vữa và cổ móng.',
      [S.create([neck, grout, plate], { dur: 1 }), S.create(column, { delay: 0.8 }), S.write([tPl, tGr, tLv], { delay: 1.4 })]);
    S.step('Hai bên là <b>bu lông neo</b> $M' + d + '$ dài $' + Lb + '$ chôn vào bê tông, siết đai ốc trên bản đế (hình vẽ 2 trong 4 bu lông).',
      [S.create(bolts, { dur: 1 }), S.fadeIn(nuts, { delay: 0.9 }), S.create(lnBo, { delay: 1 }), S.write(tBo, { delay: 1.1 })]);
    S.step('Nhìn từ trên xuống: bản đế vuông $' + Bp + '$ mm với <b>4 lỗ</b>. Lỗ rộng hơn bu lông $2$ mm để còn chỉnh khi lắp.',
      [S.create(plan, { dur: 1 }), S.lag(S.create(holes), 0.2, 0.7), S.write(tHole, { delay: 1.5 })]);
    S.step('Khoảng cách lỗ theo bản vẽ: $65-120-65$ theo một phương và $90-70-90$ theo phương kia, mỗi phương cộng lại đủ $' + Bp + '$.',
      [S.lag(S.create(dimX), 0.1), S.lag(S.write(dimXt), 0.15, 0.4), S.lag(S.create(dimY), 0.1, 1), S.lag(S.write(dimYt), 0.15, 1.4)]);
    S.step('Kiểm tra theo quy tắc của khóa với $d=' + d + '$: tim đến mép $\\ge 1{,}5d = ' + minE + '$, giữa hai bu lông $\\ge 2{,}5d = ' + minP + '$.',
      [S.write(chk[0]), S.write(chk[1], { delay: 0.9 }), S.indicate([dimXt[1], dimYt[1]], { delay: 1.8 })], { wait: 0.6 });
    S.step('Cả bốn số đều ' + (okAll ? '<b>đạt</b>' : 'chưa đạt') + ': ' + ex[0] + ' và ' + ey[0] + ' lớn hơn ' + minE + '; ' + ex[1] + ' và ' + ey[1] + ' lớn hơn ' + minP + '. Mỗi bu lông neo nặng khoảng $' + S.fmt(kg, 2) + '$ kg.',
      [S.write(tSum), S.indicate(plan, { delay: 0.5, dur: 1.2 })], { wait: 1 });
    S.step('<b>Ghi nhớ:</b> 1068 sinh bản đế và bu lông neo cho cột vát; dùng phím D để đo khoảng cách bu lông rồi so với $1{,}5d$ và $2{,}5d$.',
      [S.indicate([plate, tSum], { dur: 1.2 })], { wait: 1.5 });
  }
});
