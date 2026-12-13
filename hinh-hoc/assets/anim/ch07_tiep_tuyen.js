/* Hoạt hình ch07 bài 4: tiếp tuyến */
GeoAnim.register('ch07_tiep_tuyen', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var R = 3, O = [-4.6, 0], PI = Math.PI, tx = 4.3;
    function on(deg) { var a = deg * PI / 180; return [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)]; }
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, -0.35] });
    var circ = S.circle(O, R, { color: K.blue, width: 3 });

    /* Bước 1: đường thẳng a trượt xuống, khoảng cách d từ O tới a */
    var td = S.value(1.2);
    var yl = function () { return O[1] + td.s.v; };
    var la = S.segment(function () { return [-7.9, yl()]; }, function () { return [-1.0, yl()]; }, { color: K.orange, width: 3 });
    var lab = S.tex(function () { return [-0.5, yl()]; }, 'a', { color: K.orange });
    var foot = S.point(function () { return [O[0], yl()]; }, { color: K.purple, r: 3 });
    var dseg = S.segment(Op, foot, { color: K.purple, width: 3 });
    var dtex = S.tex([tx, 3.6], function () { return 'd = ' + S.fmt(td.s.v, 2) + ',\\quad r = ' + S.fmt(R, 0); }, { color: K.purple, size: 1.15 });
    function hw() { return Math.sqrt(Math.max(0, R * R - td.s.v * td.s.v)); }
    var X1 = S.point(function () { return [O[0] - hw(), yl()]; }, { color: K.yellow, visible: function () { return td.s.v < R - 0.02; } });
    var X2 = S.point(function () { return [O[0] + hw(), yl()]; }, { color: K.yellow, visible: function () { return td.s.v < R - 0.02; } });
    var XT = S.point(function () { return [O[0], yl()]; }, { color: K.yellow, label: 'T', labelDir: [0.3, 0.35], visible: function () { return Math.abs(td.s.v - R) <= 0.02; } });
    var s1 = S.tex([tx, 2.2], 'd < r:\\ \\text{cắt nhau, 2 điểm chung}', { color: K.green, size: 1.05, visible: function () { return td.s.v < R - 0.02; } });
    var s2 = S.tex([tx, 2.2], 'd = r:\\ \\text{tiếp xúc, 1 điểm chung}', { color: K.yellow, size: 1.05, visible: function () { return Math.abs(td.s.v - R) <= 0.02; } });
    var s3 = S.tex([tx, 2.2], 'd > r:\\ \\text{không giao nhau}', { color: K.red, size: 1.05, visible: function () { return td.s.v > R + 0.02; } });
    S.step('Cho đường thẳng $a$ trượt dần xuống đường tròn. Gọi $d$ là khoảng cách từ tâm $O$ tới $a$. Khi $d < r$, $a$ cắt đường tròn tại hai điểm.',
      [S.create(circ), S.create(Op), S.create([la, lab], { delay: 0.5 }), S.create([foot, dseg], { delay: 0.8 }), S.write(dtex, { delay: 1 }), S.fadeIn([s1, s2, s3], { dur: 0.1 }),
       S.set(td, { v: 2.2 }, { dur: 2, delay: 2 })]);
    S.step('Kéo $a$ lên xa dần: hai giao điểm sát lại nhau. Khi $d = r$ chỉ còn <b>một</b> điểm chung $T$: $a$ là <b>tiếp tuyến</b>, $T$ là tiếp điểm. Khi $d > r$, không còn điểm chung.',
      [S.set(td, { v: 3 }, { dur: 2.2 }), S.indicate(XT, { delay: 2.4 }), S.set(td, { v: 4.1 }, { dur: 2, delay: 4.6 })], { wait: 0.5 });

    /* Bước 2: tiếp tuyến vuông góc bán kính */
    var tA = S.value(90);
    var T = S.point(function () { return on(tA.s.v); }, { color: K.yellow, label: 'T', labelDir: [0, 0.45] });
    function u() { var a = tA.s.v * PI / 180; return [-Math.sin(a), Math.cos(a)]; }
    var tg = S.segment(function () { var t = on(tA.s.v), v = u(); return [t[0] + 2.6 * v[0], t[1] + 2.6 * v[1]]; },
      function () { var t = on(tA.s.v), v = u(); return [t[0] - 2.6 * v[0], t[1] - 2.6 * v[1]]; }, { color: K.orange, width: 3 });
    var OT = S.segment(Op, T, { color: K.green, width: 4 });
    var rt = S.angle(Op, T, function () { var t = on(tA.s.v), v = u(); return [t[0] + v[0], t[1] + v[1]]; }, { r: 0.4, right: true, color: K.red });
    var eq2 = S.tex([tx, 2.2], 'a \\perp OT', { color: K.red, size: 1.3 });
    var eq2b = S.tex([tx, 0.9], 'OT = r', { color: K.green, size: 1.15 });
    S.step('Tiếp tuyến tại $T$ luôn <b>vuông góc với bán kính $OT$</b>. Cho tiếp điểm chạy quanh đường tròn: góc vuông vẫn giữ nguyên.',
      [S.fadeOut([la, lab, foot, dseg, dtex, XT, s1, s2, s3]), S.create([T, OT], { delay: 0.6 }), S.create(tg, { delay: 1 }), S.create(rt, { delay: 1.6 }), S.write([eq2, eq2b], { delay: 1.8 }),
       S.set(tA, { v: 140 }, { dur: 2, delay: 3 }), S.set(tA, { v: 45 }, { dur: 2.6, delay: 5.2 }), S.set(tA, { v: 90 }, { dur: 1.2, delay: 8 })], { wait: 0.5 });

    /* Bước 3: hai tiếp tuyến từ M */
    var dd = S.value(5);
    function phi() { return Math.acos(R / dd.s.v) * 180 / PI; }
    var M = S.point(function () { return [O[0] + dd.s.v, O[1]]; }, { color: K.yellow, label: 'M', labelDir: [0.35, 0.35] });
    var T1 = S.point(function () { return on(phi()); }, { color: K.green, label: 'T', labelDir: [-0.1, 0.5] });
    var T2 = S.point(function () { return on(-phi()); }, { color: K.green, label: "T'", labelDir: [-0.1, -0.55] });
    var M1 = S.segment(M, T1, { color: K.orange, width: 4 }), M2 = S.segment(M, T2, { color: K.orange, width: 4 });
    var O1 = S.segment(Op, T1, { color: K.green, width: 2.5 }), O2 = S.segment(Op, T2, { color: K.green, width: 2.5 });
    var r1 = S.angle(Op, T1, M, { r: 0.35, right: true, color: K.red }), r2 = S.angle(Op, T2, M, { r: 0.35, right: true, color: K.red });
    var tk1 = S.ticks(M, T1, 1, { color: K.yellow }), tk2 = S.ticks(M, T2, 1, { color: K.yellow });
    var e1 = S.tex([tx, 3.6], function () { return 'OM = ' + S.fmt(dd.s.v, 2) + ',\\quad r = ' + S.fmt(R, 0); }, { color: K.text });
    var e2 = S.tex([tx, 2.3], 'MT = MT\'', { color: K.yellow, size: 1.3 });
    S.step('Từ điểm $M$ ngoài đường tròn kẻ hai tiếp tuyến $MT$ và $MT\'$. Hai tam giác vuông $OTM$, $OT\'M$ có chung cạnh huyền $OM$ và $OT = OT\' = r$ nên bằng nhau: $MT = MT\'$.',
      [S.fadeOut([tg, OT, rt, T, eq2, eq2b]), S.create(M, { delay: 0.6 }), S.create([O1, O2, M1, M2], { delay: 1 }), S.create([T1, T2], { delay: 1.2 }), S.create([r1, r2], { delay: 1.8 }),
       S.create([tk1, tk2], { delay: 2.2 }), S.write([e1, e2], { delay: 2.4 })], { wait: 0.5 });

    var e3 = S.tex([tx, 0.8], function () { var d = dd.s.v; return 'MT = \\sqrt{' + S.fmt(d * d, 2) + ' - ' + S.fmt(R * R, 0) + '} = ' + S.fmt(Math.sqrt(d * d - R * R), 2); }, { color: K.orange, size: 1.05 });
    S.step('Áp dụng Pythagore trong tam giác $OTM$ vuông tại $T$: $MT = \\sqrt{OM^2 - r^2}$. Với $OM = 5$, $r = 3$ ta được $MT = 4$. Kéo $M$ ra xa hoặc lại gần: hệ thức vẫn đúng.',
      [S.write(e3), S.set(dd, { v: 7 }, { dur: 2.4, delay: 1.2 }), S.set(dd, { v: 3.4 }, { dur: 2.6, delay: 3.8 }), S.set(dd, { v: 5 }, { dur: 1.6, delay: 6.6 })], { wait: 0.5 });

    var OM = S.segment(Op, M, { color: K.grey, width: 2, dash: 6 });
    var aM = S.angle(T1, M, T2, { r: 0.9, color: K.pink, fill: K.pink, fillOpacity: 0.25 });
    var aO = S.angle(T1, Op, T2, { r: 0.8, color: K.purple, fill: K.purple, fillOpacity: 0.25 });
    var f1 = S.tex([tx, -0.6], function () { return '\\widehat{TMT\'} = ' + S.fmt(aM.measure(), 1) + '^\\circ'; }, { color: K.pink });
    var f2 = S.tex([tx, -1.7], function () { return '\\widehat{TOT\'} = ' + S.fmt(aO.measure(), 1) + '^\\circ'; }, { color: K.purple });
    var f3 = S.tex([tx, -2.9], function () { return '\\widehat{M} + \\widehat{O} = ' + S.fmt(aM.measure() + aO.measure(), 1) + '^\\circ'; }, { color: K.white, size: 1.15 });
    S.step('$MO$ là tia phân giác của góc $\\widehat{TMT\'}$ và $OM$ là phân giác của $\\widehat{TOT\'}$. Tứ giác $OTMT\'$ có hai góc vuông nên hai góc còn lại <b>bù nhau</b>: tổng luôn bằng $180^\\circ$.',
      [S.fadeOut([e3]), S.create(OM), S.create([aM, aO], { delay: 0.6 }), S.write([f1, f2], { delay: 0.9 }), S.write(f3, { delay: 1.6 }),
       S.set(dd, { v: 3.8 }, { dur: 2, delay: 2.4 }), S.set(dd, { v: 6.5 }, { dur: 2.4, delay: 4.6 })], { wait: 0.5 });

    var z1 = S.tex([tx, 3.3], 'a \\text{ tiếp xúc } (O) \\iff d = r', { color: K.yellow, size: 1.05 });
    var z2 = S.tex([tx, 2.0], 'a \\perp OT \\text{ tại } T', { color: K.red, size: 1.05 });
    var z3 = S.tex([tx, 0.7], 'MT = MT\'', { color: K.orange, size: 1.05 });
    var z4 = S.tex([tx, -0.5], 'MT = \\sqrt{OM^2 - r^2}', { color: K.orange, size: 1.05 });
    S.step('Tổng kết: tiếp tuyến là đường thẳng có $d = r$, vuông góc với bán kính tại tiếp điểm; hai tiếp tuyến cắt nhau tại $M$ thì $MT = MT\'$ và $MT = \\sqrt{OM^2 - r^2}$.',
      [S.fadeOut([e1, e2, f1, f2, f3]), S.set(dd, { v: 5 }, { dur: 1.2 }), S.write([z1, z2, z3, z4], { delay: 0.8 }), S.indicate([M1, M2], { delay: 2.4 })], { wait: 1.5 });
  }
});
