/* Hoạt hình ch09 b5: Clone bản vẽ, cập nhật khi mô hình đổi, in PDF/xuất DWG */
GeoAnim.register('ch09_clone_va_cap_nhat_ban_ve', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var rect = function (x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; };
    function tick(x, y, c) { return S.segment([x - 0.1, y - 0.1], [x + 0.1, y + 0.1], { color: c, width: 2 }); }
    var i;
    var po = { color: K.orange, fill: K.orange, fillOpacity: 0.28, width: 2.5 };

    /* 1. bản vẽ SC-1 hoàn chỉnh */
    var sh = rect(-6.2, -3.0, -1.2, 3.0);
    var sheet = S.polygon(sh, { color: K.white, fill: K.white, fillOpacity: 0.06, width: 3 });
    var sTag = S.tex([-3.7, 3.7], '\\text{Bản vẽ SC-1}', { color: K.white, size: 1 });
    var shaft = S.polygon(rect(-3.9, -2.4, -3.5, 2.4), { color: K.white, width: 2.5 });
    var q1 = S.polygon(rect(-3.5, -0.9, -3.1, -0.4), po), q2 = S.polygon(rect(-3.5, 1.2, -3.1, 1.7), po);
    var dl = [S.segment([-4.8, -2.4], [-4.8, 2.4], { color: K.blue, width: 2.5 }), tick(-4.8, -2.4, K.blue), tick(-4.8, -0.9, K.blue), tick(-4.8, 1.7, K.blue), tick(-4.8, 2.4, K.blue)];
    var mk = [S.segment([-3.1, -0.65], [-2.5, -0.65], { color: K.green, width: 2 }), S.text([-1.9, -0.65], 'P10-1', { color: K.green, size: 0.8 }),
      S.segment([-3.1, 1.45], [-2.5, 1.45], { color: K.green, width: 2 }), S.text([-1.9, 1.45], 'P10-1', { color: K.green, size: 0.8 })];
    var inside = [shaft, q1, q2].concat(dl, mk);

    /* 2. Clone: 8 bản mới */
    var slots = [];
    for (i = 0; i < 8; i++) {
      var cx0 = 0.6 + (i % 4) * 1.75, ty = i < 4 ? 2.6 : 0.4;
      slots.push(rect(cx0, ty - 1.7, cx0 + 1.45, ty));
    }
    var clones = slots.map(function () { return S.polygon(sh, { color: K.green, fill: K.green, fillOpacity: 0.1, width: 3 }); });
    var cl = slots.map(function (s, j) { return S.tex([(s[0][0] + s[1][0]) / 2, (s[0][1] + s[2][1]) / 2], '\\text{SC-' + (j + 2) + '}', { color: K.green, size: 0.85 }); });
    var cloneT = S.tex([3.5, 4.1], '\\text{Clone}', { color: K.yellow, size: 1.2 });
    var cloneArrow = S.arrow([-1.0, 0.5], [0.3, 0.5], { color: K.yellow, width: 3 });
    var cloneObjs = clones.concat(cl, [cloneT, cloneArrow]);

    /* 3. thời gian */
    var tSelf = 9 * 25, tClone = 25 + 8 * 6, tSave = tSelf - tClone;
    var v1 = S.value(0.001), v2 = S.value(0.001), u = 0.028;
    var bar1 = S.polygon(function () { return rect(-5.5, 1.1, -5.5 + v1.s.v * u, 1.9); }, { color: K.red, fill: K.red, fillOpacity: 0.35, width: 3 });
    var bar2 = S.polygon(function () { return rect(-5.5, -1.3, -5.5 + v2.s.v * u, -0.5); }, { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var bl1 = S.tex([-5.5, 2.6], '\\text{Làm tay: } 9\\times25 = ' + tSelf + '\\ \\text{phút}', { color: K.red, size: 0.95, anchor: 'left' });
    var bl2 = S.tex([-5.5, 0.2], '\\text{Clone: } 25+8\\times6 = ' + tClone + '\\ \\text{phút}', { color: K.green, size: 0.95, anchor: 'left' });
    var bl3 = S.tex([-5.5, -2.5], '\\text{tiết kiệm } ' + tSave + '\\ \\text{phút (hơn 2,5 giờ)}', { color: K.yellow, size: 1.1, anchor: 'left' });
    var barObjs = [bar1, bar2, bl1, bl2, bl3];

    /* 4-5. mô hình đổi, bản vẽ cập nhật */
    var mv = S.value(0), dv = S.value(0), ex = 14 * 0.001;
    var cxm = -5.0, ym = function (mm) { return -3 + mm * 0.001; };
    var mTag = S.tex([cxm, 4.0], '\\text{Mô hình}', { color: K.blue, size: 1 });
    var mShaft = S.polygon(rect(cxm - 0.25, -3, cxm + 0.25, 3), { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var mP1 = S.polygon(function () { return rect(cxm + 0.25, ym(2765 + mv.s.v * 14), cxm + 0.95, ym(2985 + mv.s.v * 14)); }, po);
    var mP2 = S.polygon(rect(cxm + 0.25, ym(5765), cxm + 0.95, ym(5985)), po);
    var mHint = S.text([cxm, -3.8], 'dời lên 35 mm (vẽ phóng đại)', { color: K.muted, size: 0.85 });
    var mArrow = S.arrow([cxm - 1.0, ym(2875)], [cxm - 1.0, ym(2875) + 0.0], { color: K.yellow, width: 2 });
    var dSheet = S.polygon(rect(0, -3.3, 7.4, 3.4), { color: K.white, fill: K.white, fillOpacity: 0.06, width: 3 });
    var dTag = S.tex([3.7, 4.0], '\\text{Bản vẽ SC-1}', { color: K.white, size: 1 });
    var a = function () { return 2765 + Math.round(dv.s.v); };
    var c = function () { return 5765 - (a() + 220); };
    var chainT = S.tex([3.7, 1.4], function () { return a() + '\\;|\\;220\\;|\\;' + c() + '\\;|\\;220\\;|\\;15'; }, { color: K.blue, size: 1.0 });
    var sumT = S.tex([3.7, 0.2], function () { return a() + '+220+' + c() + '+220+15 = ' + (a() + 220 + c() + 220 + 15); }, { color: K.white, size: 0.95 });
    var okT = S.tex([3.7, -0.9], '= 6000\\ \\checkmark', { color: K.yellow, size: 1 });
    var stT = S.tex([3.7, -2.3], function () { return Math.round(mv.s.v) === Math.round(dv.s.v) ? '\\text{Đã cập nhật}' : '\\text{Cần cập nhật}'; },
      { color: function () { return Math.round(mv.s.v) === Math.round(dv.s.v) ? K.green : K.orange; }, size: 1.15 });
    var upObjs = [mTag, mShaft, mP1, mP2, mHint, dSheet, dTag, chainT, sumT, okT, stT];

    /* 6. in PDF */
    var pg = S.polygon(rect(-6.8, -2.0, -1.14, 2.0), { color: K.white, fill: K.white, fillOpacity: 0.06, width: 3 });
    var pgT = S.tex([-3.97, 2.7], '\\text{A3 Landscape}', { color: K.white, size: 0.95 });
    var pc = S.polygon(rect(-5.6, -1.2, -4.9, 1.0), { color: K.white, width: 2.5 });
    var pq = S.polygon(rect(-4.9, 0.1, -4.4, 0.6), { color: K.orange, width: 2.5 });
    var s1 = S.text([1.2, 3.0], 'Scale = 1', { color: K.white, size: 1.05, anchor: 'left' });
    var s2 = S.text([1.2, 2.0], 'đen trắng, A3 Landscape', { color: K.white, size: 1.05, anchor: 'left' });
    var w3 = S.segment([0.6, 0.6], [2.8, 0.6], { color: K.white, width: 6 });
    var w3t = S.text([3.1, 0.6], 'nét chính: 3 = 0,3 mm', { color: K.yellow, size: 1.0, anchor: 'left' });
    var w1 = S.segment([0.6, -0.6], [2.8, -0.6], { color: K.white, width: 1.5 });
    var w1t = S.text([3.1, -0.6], 'nét khác: 1 = 0,1 mm', { color: K.muted, size: 1.0, anchor: 'left' });
    var sv = S.tex([2.8, -2.0], '\\text{Shift+P}\\ \\to\\ \\text{@IN}\\ \\to\\ \\text{PDF}', { color: K.yellow, size: 1.0 });
    var pdfObjs = [pg, pgT, pc, pq, s1, s2, w3, w3t, w1, w1t, sv];

    /* 7. DWG */
    var dw = S.polygon(rect(2.2, -0.8, 5.8, 0.8), { color: K.teal, fill: K.teal, fillOpacity: 0.15, width: 3 });
    var dwT = S.text([4.0, 0.0], 'bản vẽ .dwg', { color: K.teal, size: 1.1 });
    var dwA = S.arrow([-0.8, 0.0], [2.0, 0.0], { color: K.teal, width: 3 });
    var dwE = S.tex([0.6, 0.7], '\\text{Export}', { color: K.teal, size: 0.85 });
    var dwW = S.text([3.6, -1.8], 'mở thử trước khi giao: đường trục có thể lỗi', { color: K.orange, size: 0.85 });
    var dwgObjs = [dw, dwT, dwA, dwE, dwW];

    /* 8. quy trình */
    var labels = ['Sửa mô hình', 'Numbering', 'Update drawing', 'In PDF / DWG'], cols = [K.blue, K.purple, K.green, K.yellow];
    var boxes = [], txts = [], arr = [];
    for (i = 0; i < 4; i++) {
      var bx = -7.3 + i * 3.8;
      boxes.push(S.polygon(rect(bx, -0.7, bx + 3.2, 0.7), { color: cols[i], fill: cols[i], fillOpacity: 0.15, width: 3 }));
      txts.push(S.text([bx + 1.6, 0], labels[i], { color: cols[i], size: 0.95 }));
      if (i < 3) arr.push(S.arrow([bx + 3.25, 0], [bx + 3.75, 0], { color: K.white, width: 2.5 }));
    }
    var fin = S.text([0, -2.4], 'mô hình là nguồn duy nhất: không sửa số trên bản vẽ bằng tay', { color: K.yellow, size: 1.05 });
    var flow = boxes.concat(txts, arr, [fin]);

    S.step('Bạn vừa hoàn chỉnh bản vẽ <b>SC-1</b>: dim gá, mark, nét. BT-01 còn tám cột nữa, SC-2 đến SC-9.',
      [S.create(sheet, { dur: 1 }), S.write(sTag, { delay: 0.5 }), S.create(shaft, { delay: 0.8 }), S.create([q1, q2], { delay: 1.1 }), S.create(dl, { delay: 1.4 }), S.create(mk, { delay: 1.9 })]);
    S.step('<b>Clone</b>: Tekla nhân dim, mark và thuộc tính của bản gốc sang 8 cột còn lại; mỗi bản chỉ cần chỉnh gọn.',
      [S.write(cloneT, { delay: 0.2 }), S.create(cloneArrow, { delay: 0.5 }), S.show(clones), S.lag(clones.map(function (m, j) { return S.transform(m, slots[j], { dur: 1.3 }); }), 0.12, 0.8), S.lag(cl.map(function (t) { return S.write(t, { dur: 0.4 }); }), 0.12, 2)], { wait: 1 });
    S.step('Thời gian: làm tay $9 \\times 25 = ' + tSelf + '$ phút; Clone $25 + 8 \\times 6 = ' + tClone + '$ phút, tiết kiệm $' + tSave + '$ phút.',
      [S.fadeOut(cloneObjs.concat([sheet, sTag], inside), { dur: 0.6 }), S.write(bl1, { delay: 0.7 }), S.fadeIn([bar1, bar2], { delay: 0.8, dur: 0.2 }), S.set(v1, { v: tSelf }, { delay: 0.9, dur: 1.6 }),
       S.write(bl2, { delay: 2.6 }), S.set(v2, { v: tClone }, { delay: 2.7, dur: 1.2 }), S.write(bl3, { delay: 4 })], { wait: 1 });
    S.step('Bản vẽ gắn với mô hình. Khách đổi: <b>dời bản mã tầng 1 lên 35 mm</b>. Bản vẽ chưa đổi, trạng thái báo cần cập nhật.',
      [S.fadeOut(barObjs, { dur: 0.5 }), S.write(mTag, { delay: 0.6 }), S.create([mShaft, mP1, mP2], { delay: 0.7 }), S.create(dSheet, { delay: 0.9 }), S.write(dTag, { delay: 1.2 }),
       S.write([chainT, sumT, okT], { delay: 1.5 }), S.write(stT, { delay: 1.8 }), S.set(mv, { v: 35 }, { delay: 3.2, dur: 1.5 }), S.write(mHint, { delay: 3.4 })], { wait: 1 });
    S.step('<b>Update drawing</b>: dim cập nhật theo mô hình, đoạn giữa hai bản mã còn $5765 - (2800 + 220) = ' + (5765 - 3020) + '$; tổng vẫn khép kín $6000$.',
      [S.set(dv, { v: 35 }, { dur: 1.6 }), S.indicate([chainT, sumT], { delay: 1.6 })], { wait: 1 });
    S.step('In ra PDF bằng <b>@IN</b>: Scale 1, A3 ngang, đen trắng; nét chính dày $0{,}3$ mm, các nét khác $0{,}1$ mm.',
      [S.fadeOut(upObjs, { dur: 0.6 }), S.create(pg, { delay: 0.7 }), S.write(pgT, { delay: 0.9 }), S.create([pc, pq], { delay: 1.1 }), S.write([s1, s2], { delay: 1.3 }),
       S.create([w3, w1], { delay: 1.8 }), S.write([w3t, w1t], { delay: 2.1 }), S.write(sv, { delay: 2.6 })], { wait: 1 });
    S.step('Giao cho bên dùng CAD thì <b>File ▸ Export ▸ Drawing</b> ra DWG, và luôn mở thử trước khi giao.',
      [S.fadeOut([s1, s2, w3, w3t, w1, w1t, sv], { dur: 0.5 }), S.create(dwA, { delay: 0.6 }), S.write(dwE, { delay: 0.8 }), S.create(dw, { delay: 1 }), S.write(dwT, { delay: 1.3 }), S.write(dwW, { delay: 1.8 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> hoàn chỉnh một bản rồi Clone; mô hình đổi thì Numbering, Update drawing, kiểm tra, rồi mới in hoặc xuất.',
      [S.fadeOut(pdfObjs.concat(dwgObjs), { dur: 0.6 }), S.lag(boxes.map(function (b) { return S.create(b, { dur: 0.6 }); }), 0.3, 0.7), S.lag(txts.map(function (t) { return S.write(t, { dur: 0.5 }); }), 0.3, 0.9),
       S.lag(arr.map(function (t) { return S.create(t, { dur: 0.4 }); }), 0.3, 1.2), S.write(fin, { delay: 2.4 }), S.indicate(boxes[2], { delay: 3.2 })], { wait: 1.5 });
  }
});
