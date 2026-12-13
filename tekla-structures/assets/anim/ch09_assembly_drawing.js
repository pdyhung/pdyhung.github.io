/* Hoạt hình ch09 b1: ba loại bản vẽ (GA, assembly, single part) và chọn tỉ lệ để cột vừa khung A3 */
GeoAnim.register('ch09_assembly_drawing', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var rect = function (x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; };
    var SC = [5, 10, 15, 20, 25, 30, 40, 50, 75, 100];
    var minScale = function (len, avail) { return SC.filter(function (s) { return len / s <= avail; })[0]; };
    var AV = 277; // chiều cao khả dụng trong khung A3 (mm)

    /* --- Bản vẽ GA: cả công trình --- */
    var ga = [];
    [-4.5, 0, 4.5].forEach(function (x) { ga.push(S.segment([x, -3], [x, 1.5], { color: K.blue, width: 3 })); });
    ga.push(S.segment([-4.5, 1.5], [4.5, 1.5], { color: K.blue, width: 3 }));
    ga.push(S.segment([-4.5, -0.75], [4.5, -0.75], { color: K.blue, width: 3 }));
    var sc1 = S.segment([-4.5, -3], [-4.5, 1.5], { color: K.yellow, width: 6 });
    var gaT = S.text([0, 3.5], 'Bản vẽ GA: cả công trình, tỉ lệ 1:75', { color: K.blue, size: 1.1 });
    var sc1T = S.tex([-3.6, -2.4], '\\mathrm{SC\\text{-}1}', { color: K.yellow, size: 1.1 });

    /* --- Bản vẽ assembly của cột SC-1 (x = -3) --- */
    var k = 7 / 6000, y0 = -3.5, cx = -3;
    var yy = function (mm) { return y0 + mm * k; };
    var shaft = S.polygon(rect(cx - 0.25, -3.5, cx + 0.25, 3.5), { color: K.green, fill: K.green, fillOpacity: 0.18, width: 3 });
    var base = S.polygon(rect(cx - 1, -3.78, cx + 1, -3.5), { color: K.green, fill: K.green, fillOpacity: 0.3, width: 3 });
    var pl1 = S.polygon(rect(cx + 0.25, yy(2765), cx + 0.9, yy(2765 + 220)), { color: K.green, fill: K.green, fillOpacity: 0.3, width: 3 });
    var pl2 = S.polygon(rect(cx + 0.25, yy(5765), cx + 0.9, yy(5765 + 220)), { color: K.green, fill: K.green, fillOpacity: 0.3, width: 3 });
    var asT = S.text([-2.4, 4.4], 'Assembly: cột SC-1 (nhiều part hàn)', { color: K.green, size: 1.05 });
    var l1 = S.tex([-1.7, 0.4], '\\text{H300}', { color: K.green, anchor: 'left' });
    var l2 = S.tex([-1.9, -3.64], '\\text{PL16 (bản đế)}', { color: K.green, anchor: 'left' });
    var l3 = S.tex([-1.9, yy(2765 + 110) - 0.5], '\\text{PL10 (bản mã)}', { color: K.green, anchor: 'left' });
    var asAll = [shaft, base, pl1, pl2, asT, l1, l2, l3];

    /* --- Single part: bản đế --- */
    var sp = S.polygon(rect(3.1, -1.8, 4.9, 1.8), { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 3 });
    var holes = [[3.5, -1.3], [4.5, -1.3], [3.5, 1.3], [4.5, 1.3]].map(function (p) { return S.circle(p, 0.13, { color: K.orange, width: 2.5 }); });
    var spT = S.text([4, 3.5], 'Single part: một tấm', { color: K.orange, size: 1.05 });
    var spL1 = S.tex([4, 2.5], '\\text{PL16}\\times180\\times360', { color: K.orange });
    var spL2 = S.tex([4, -2.5], '4\\text{D}26', { color: K.orange });
    var spAll = [sp, spT, spL1, spL2].concat(holes);

    /* --- Khung A3 và cột --- */
    var Lv = S.value(6000), nv = S.value(25);
    var fx0 = -7, fx1 = 1.4, fy0 = -2.97, fy1 = 2.97, bx = -2.8;
    var frame = S.polygon(rect(fx0, fy0, fx1, fy1), { color: K.white, width: 3, fill: K.white, fillOpacity: 0.05 });
    var frT = S.text([-2.8, 4.1], 'Khung A3: 420 × 297 mm', { color: K.white, size: 1.05 });
    var lim = S.segment([fx0, -2.77 + AV * 0.02], [fx1, -2.77 + AV * 0.02], { color: K.yellow, dash: 8, width: 2 });
    var limT = S.tex([fx1 + 0.2, -2.77 + AV * 0.02], '277', { color: K.yellow, anchor: 'left', size: 0.9 });
    var over = function () { return Lv.s.v / nv.s.v > AV; };
    var col = S.polygon(function () { return rect(bx - 0.18, -2.77, bx + 0.18, -2.77 + Lv.s.v / nv.s.v * 0.02); },
      { color: function () { return over() ? K.red : K.green; }, fill: function () { return over() ? K.red : K.green; }, fillOpacity: 0.3, width: 3 });
    var fE = S.tex([5, 2.6], function () { return 'L = ' + Math.round(Lv.s.v) + '\\ \\text{mm}'; }, { color: K.green });
    var fF = S.tex([5, 1.2], function () { return 'n = ' + Math.round(nv.s.v) + '\\ (1:' + Math.round(nv.s.v) + ')'; }, { color: K.white });
    var fG = S.tex([5, -0.3], function () { return '\\dfrac{L}{n} = ' + Math.round(Lv.s.v / nv.s.v) + '\\ \\text{mm}'; }, { color: K.white, size: 1.15 });
    var okT = S.text([5, -1.8], 'Vừa khung', { color: K.green, size: 1.1, visible: function () { return !over(); } });
    var noT = S.text([5, -1.8], 'Tràn khung', { color: K.red, size: 1.1, visible: function () { return over(); } });
    var rule = S.tex([5, -3.4], '\\dfrac{L}{n} \\le 277', { color: K.yellow, size: 1.2 });
    var n7500 = minScale(7500, AV), n9000 = minScale(9000, AV), n6000 = minScale(6000, AV);

    S.step('Bản vẽ <b>GA</b> (bố trí chung) cho thấy cả công trình ở tỉ lệ nhỏ. Cột SC-1 chỉ là một nét nhỏ trong đó.',
      [S.lag(S.create(ga, { dur: 1 }), 0.15), S.create(sc1, { delay: 1.2 }), S.write(gaT, { delay: 0.5 }), S.write(sc1T, { delay: 1.6 })]);
    S.step('Thợ hàn cột cần nhiều hơn: <b>bản vẽ assembly</b> của riêng cột SC-1, gồm thân H300, bản đế và các bản mã hàn trên nó.',
      [S.fadeOut(ga.concat([sc1, gaT, sc1T]), { dur: 0.6 }), S.lag([S.create(shaft), S.create(base), S.create(pl1), S.create(pl2)], 0.3, 0.6), S.write(asT, { delay: 0.6 }),
       S.write(l1, { delay: 1.6 }), S.write(l2, { delay: 1.9 }), S.write(l3, { delay: 2.2 })]);
    S.step('Từng tấm, như bản đế, lại có <b>bản vẽ part đơn</b> riêng: phôi PL16×180×360 và 4 lỗ D26 để cắt, đột.',
      [S.indicate(base, { color: K.orange }), S.create(sp, { delay: 0.5 }), S.lag(S.create(holes), 0.15, 1.2), S.write(spT, { delay: 0.8 }), S.write(spL1, { delay: 1.2 }), S.write(spL2, { delay: 2 })]);
    S.step('Ba bản vẽ, ba mức chi tiết: <b>GA</b> cho lắp dựng, <b>assembly</b> cho xưởng, <b>single part</b> cho cắt phôi. Giờ ta xét: cột có vừa khung giấy không?',
      [S.fadeOut(asAll.concat(spAll), { dur: 0.7 }), S.create(frame, { delay: 0.8 }), S.write(frT, { delay: 1 })]);
    S.step('Cột dài $6000$ mm, vẽ tỉ lệ $1:25$ thì cao $6000/25 = 240$ mm, thấp hơn $277$ mm chiều cao khả dụng. Vừa khung.',
      [S.create(lim, { delay: 0.2 }), S.write(limT, { delay: 0.4 }), S.fadeIn(col, { delay: 0.6 }), S.write(fE, { delay: 0.8 }), S.write(fF, { delay: 0.9 }), S.write(fG, { delay: 1 }), S.fadeIn([okT, noT], { delay: 1.2 })]);
    S.step('Đổi sang cột dài $7500$ mm, vẫn $1:25$: $7500/25 = 300$ mm &gt; $277$ mm. Cột <b>tràn khung</b>.',
      [S.set(Lv, { v: 7500 }, { dur: 2.2 })]);
    S.step('Đừng cắt ngắn cột bằng nét cắt (dễ sai chiều dài khi CNC đọc). Hãy <b>giảm tỉ lệ</b>: $1:' + n7500 + '$ cho cột $250$ mm, vừa khung.',
      [S.set(nv, { v: n7500 }, { dur: 2.2 })]);
    S.step('Điều kiện vừa khung: $\\dfrac{L}{n} \\le 277$. Cột $6000$ mm chọn $1:' + n6000 + '$, cột $7500$ mm chọn $1:' + n7500 + '$, cột $9000$ mm phải chọn $1:' + n9000 + '$ (tỉ lệ chuẩn nhỏ nhất thỏa điều kiện).',
      [S.write(rule), S.indicate(rule, { delay: 1.2 })]);
    S.step('<b>Tóm lại:</b> GA cho lắp dựng, assembly cho xưởng, single part cho từng tấm; tỉ lệ chọn sao cho $L/n \\le 277$ và không dùng nét cắt.',
      [S.indicate(rule, { dur: 1.2 }), S.indicate(frame, { dur: 1.2 })], { wait: 1.2 });
  }
});
