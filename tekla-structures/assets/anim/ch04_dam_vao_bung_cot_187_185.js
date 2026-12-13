/* Hoạt hình ch04: 187 (dầm vào bụng cột) và 185 (dầm vào dầm) — bản mã 3 bu lông trong bụng dầm H250 */
GeoAnim.register('ch04_dam_vao_bung_cot_187_185', {
  bbox: [-9, 5.5, 9, -5.5],
  build: function (S, K) {
    /* ---------- sơ đồ mặt bằng: cột H, dầm vào bụng, sườn ---------- */
    var px = -4.5, py = -0.5;
    var fl1 = S.polygon([[px - 2, py - 2.4], [px - 1.8, py - 2.4], [px - 1.8, py + 2.4], [px - 2, py + 2.4]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2.5 });
    var fl2 = S.polygon([[px + 1.8, py - 2.4], [px + 2, py - 2.4], [px + 2, py + 2.4], [px + 1.8, py + 2.4]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2.5 });
    var web = S.polygon([[px - 1.8, py - 0.1], [px + 1.8, py - 0.1], [px + 1.8, py + 0.1], [px - 1.8, py + 0.1]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2.5 });
    var lcol = S.text([px, py - 3.0], 'cột (nhìn từ trên)', { color: K.blue, size: 0.85 });
    var beamP = S.polygon([[px - 0.6, py + 0.7], [px + 0.6, py + 0.7], [px + 0.6, py + 4.6], [px - 0.6, py + 4.6]], { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2.5 });
    var lbeam = S.text([px + 2.4, py + 3.6], 'dầm', { color: K.white, size: 0.9 });
    var shear = S.polygon([[px - 0.07, py + 0.1], [px + 0.07, py + 0.1], [px + 0.07, py + 0.75], [px - 0.07, py + 0.75]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.6, width: 2 });
    var lsh = S.text([px + 1.2, py + 1.0], 'bản mã', { color: K.yellow, size: 0.8 });
    var stN = [S.polygon([[px - 1.8, py - 0.1], [px - 0.1, py - 0.1], [px - 0.1, py - 0.5], [px - 1.8, py - 0.5]], { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2 }),
      S.polygon([[px + 0.1, py - 0.1], [px + 1.8, py - 0.1], [px + 1.8, py - 0.5], [px + 0.1, py - 0.5]], { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2 })];
    var lst = S.text([px, py - 1.2], 'sườn tăng cứng', { color: K.green, size: 0.85 });
    var plan = [fl1, fl2, web, lcol, beamP, lbeam, shear, lsh].concat(stN, [lst]);

    /* ---------- mặt đứng đầu dầm H250 ---------- */
    var k = 0.03, tf = 9, h = 250, d = 20, s = 60, e = 40, et = 21;
    var bx0 = -6.6, bx1 = 0.2, ytop = 3.75;
    function Y(mm) { return ytop - mm * k; }
    var colw = S.polygon([[bx0 - 0.3, 4.6], [bx0, 4.6], [bx0, -4.6], [bx0 - 0.3, -4.6]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2.5 });
    var lc = S.text([bx0 - 0.9, 0.0], 'cột', { color: K.blue, size: 0.85 });
    var fT = S.polygon([[bx0, Y(0)], [bx1, Y(0)], [bx1, Y(tf)], [bx0, Y(tf)]], { color: K.white, fill: K.white, fillOpacity: 0.25, width: 2.5 });
    var fB = S.polygon([[bx0, Y(h - tf)], [bx1, Y(h - tf)], [bx1, Y(h)], [bx0, Y(h)]], { color: K.white, fill: K.white, fillOpacity: 0.25, width: 2.5 });
    var lh = S.tex([bx1 - 1.2, Y(h) - 0.45], 'H250:\\; h = 250,\\; t_f = 9', { color: K.white, size: 0.8 });
    var plH = 2 * e + 2 * s, plW = 2 * e;
    var plate = S.polygon([[bx0, Y(et)], [bx0 + plW * k, Y(et)], [bx0 + plW * k, Y(et + plH)], [bx0, Y(et + plH)]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.16, width: 3 });
    var bxc = bx0 + e * k, ys = [et + e, et + e + s, et + e + 2 * s];
    var bolts = ys.map(function (y) { return S.circle([bxc, Y(y)], (d + 2) / 2 * k, { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 3 }); });
    /* kích thước (đặt bên phải bản mã) */
    var xd = bx0 + plW * k + 0.7;
    var marks = [0, et, et + e, et + e + s, et + e + 2 * s, et + plH], names = [et, e, s, s, e];
    var dimsA = [], dimsB = [];
    for (var i = 0; i < 5; i++) {
      var col = i === 0 ? K.purple : (i === 2 || i === 3 ? K.green : K.blue);
      dimsA.push(S.segment([xd, Y(marks[i])], [xd, Y(marks[i + 1])], { color: col, width: 2 }));
      dimsA.push(S.tex([xd + 0.5, (Y(marks[i]) + Y(marks[i + 1])) / 2], String(names[i]), { color: col, size: 0.7 }));
    }
    var yb = et + plH, margin = (h - tf) - yb;
    var segM = S.segment([xd, Y(yb)], [xd, Y(h - tf)], { color: K.red, width: 2 });
    var lM = S.tex([xd + 0.5, (Y(yb) + Y(h - tf)) / 2], String(margin), { color: K.red, size: 0.7 });
    var e61 = S.tex([4.4, 3.2], '21 + 40 = ' + (et + e), { color: K.purple, size: 1.1 });
    var eH = S.tex([4.4, 2.0], '40 + 2\\cdot 60 + 40 = ' + plH, { color: K.yellow, size: 1.1 });
    var eB = S.tex([4.4, 0.8], '21 + ' + plH + ' = ' + yb, { color: K.yellow, size: 1.1 });
    var eF = S.tex([4.4, -0.4], '250 - 9 = ' + (h - tf) + ' > ' + yb, { color: K.green, size: 1.1 });
    var eM = S.tex([4.4, -1.6], '\\text{dư } ' + margin + '\\text{ mm: vừa bụng dầm}', { color: K.green, size: 0.95 });
    var s185 = S.tex([4.4, -3.0], '185:\\; \\text{Steel stiffener} = \\text{None}', { color: K.orange, size: 0.95 });
    var fin = S.tex([4.4, -4.2], '\\text{187-H250} \\;\\&\\; \\text{185-H250}', { color: K.yellow, size: 1.1 });

    S.step('Dầm phương Y bắt vào <b>bụng cột</b>, nhìn từ trên xuống. Cột chữ H có hai cánh và một bụng nằm giữa.',
      [S.create([fl1, fl2, web], { dur: 1.2 }), S.write(lcol, { delay: 0.8 }), S.create(beamP, { delay: 1 }), S.write(lbeam, { delay: 1.6 })]);
    S.step('Giữa dầm và bụng cột là <b>bản mã</b> hàn vào cột, dầm bắt bu lông vào bản mã. Đó là component <b>187</b>.',
      [S.create(shear, { dur: 1 }), S.write(lsh, { delay: 0.7 })]);
    S.step('Bụng cột mỏng nên 187 thêm <b>sườn tăng cứng</b> ở hai phía bụng (near side, far side), cao độ cánh dầm.',
      [S.create(stN, { dur: 1.2 }), S.write(lst, { delay: 0.8 })]);
    S.step('Giờ nhìn vào đầu dầm H250: $h = 250$, $t_f = 9$. Bản mã cách đỉnh dầm $e_t = 21$.',
      [S.fadeOut(plan, { dur: 0.7 }), S.create(colw, { delay: 0.7 }), S.write(lc, { delay: 0.9 }), S.create([fT, fB], { delay: 1.0 }), S.write(lh, { delay: 1.6 }),
        S.create(plate, { delay: 1.8, dur: 1.2 })], { wait: 0.8 });
    S.step('3 bu lông M20 cách nhau <b>60</b>, cách mép bản mã <b>40</b>; lỗ Ø22. Bu lông đầu cách đỉnh dầm $21 + 40 = ' + (et + e) + '$.',
      [S.lag(S.create(bolts, { dur: 0.6 }), 0.2), S.lag(S.create(dimsA, { dur: 0.5 }), 0.1, 0.8), S.write(e61, { delay: 1.8 })]);
    S.step('Chiều cao bản mã $40 + 2\\cdot 60 + 40 = ' + plH + '$ mm, nên đáy bản mã cách đỉnh dầm $21 + ' + plH + ' = ' + yb + '$ mm.',
      [S.write(eH), S.write(eB, { delay: 0.9 })]);
    S.step('Mặt trong cánh dưới cách đỉnh dầm $250 - 9 = ' + (h - tf) + '$ mm, lớn hơn ' + yb + ': bản mã nằm <b>gọn trong bụng</b>, còn dư ' + margin + ' mm.',
      [S.create(segM), S.write(lM, { delay: 0.4 }), S.write(eF, { delay: 0.5 }), S.write(eM, { delay: 1.3 })]);
    S.step('<b>185</b> (dầm phụ vào dầm chính) dùng cùng số liệu, nhưng dầm chính đi liền nên sườn để <b>None</b>. Cả hai lưu thành -H250.',
      [S.write(s185), S.write(fin, { delay: 1.2 }), S.indicate(plate, { delay: 0.5 })], { wait: 1.5 });
  }
});
