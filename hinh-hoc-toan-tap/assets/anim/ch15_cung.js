/* Hoạt hình ch15 bài 2: số đo cung và độ dài cung */
GeoAnim.register('ch15_cung', {
  bbox: [-7.2, 4.2, 7.2, -4.4],
  build: function (S, K) {
    var R = 3, O = [-2, 0], tx = 4.6, PI = Math.PI;
    function on(deg) { var a = deg * PI / 180; return [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)]; }
    var tN = S.value(45), tC = S.value(22.5);
    var circ = S.circle(O, R, { color: K.grey, width: 2.5 });
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, -0.35] });
    var rays = [];
    for (var k = 0; k < 8; k++) rays.push(S.segment(O, on(45 * k), { color: K.muted, width: 2 }));
    var A = S.point(on(0), { color: K.blue, label: 'A', labelDir: [0.4, -0.1] });
    var B = S.point(function () { return on(tN.s.v); }, { color: K.blue, label: 'B', labelDir: [0.1, 0.45] });
    var OA = S.segment(Op, A, { color: K.purple, width: 3 }), OB = S.segment(Op, B, { color: K.purple, width: 3 });
    var arcAB = S.arc(O, R, 0, function () { return tN.s.v; }, { color: K.blue, width: 6 });
    var big = S.arc(O, R, function () { return tN.s.v; }, 360, { color: K.orange, width: 6 });
    var ang = S.angle(A, Op, B, { r: 0.7, color: K.purple, fill: K.purple, fillOpacity: 0.25 });
    var Cp = S.point(function () { return on(tC.s.v); }, { color: K.green, label: 'C', labelDir: [0.1, 0.45] });
    var arcAC = S.arc(O, R, 0, function () { return tC.s.v; }, { color: K.green, width: 6 });
    var arcCB = S.arc(O, R, function () { return tC.s.v; }, function () { return tN.s.v; }, { color: K.yellow, width: 6 });
    var fr = '\\overset{\\frown}{AB}';
    var pz = S.tex([tx, 1.4], '\\dfrac{360^\\circ}{8} = ' + S.fmt(360 / 8, 0) + '^\\circ', { color: K.blue });
    var pz2 = S.text([tx, 0.2], 'mỗi miếng: cung $45^\\circ$', { color: K.blue, size: 0.9 });
    var m1 = S.tex([tx, 1.6], function () { return '\\widehat{AOB} = ' + S.fmt(tN.s.v, 0) + '^\\circ'; }, { color: K.purple });
    var m2 = S.tex([tx, 0.5], function () { return '\\operatorname{sđ}' + fr + ' = ' + S.fmt(tN.s.v, 0) + '^\\circ'; }, { color: K.blue });
    var m3 = S.tex([tx, -0.8], function () { return '360^\\circ - ' + S.fmt(tN.s.v, 0) + '^\\circ = ' + S.fmt(360 - tN.s.v, 0) + '^\\circ'; }, { color: K.orange });
    var m3t = S.text([tx, -1.7], 'số đo <b>cung lớn</b>', { color: K.orange, size: 0.9 });
    var a1 = S.tex([tx, 1.6], function () { return '\\operatorname{sđ}\\widehat{AC} = ' + S.fmt(tC.s.v, 0) + '^\\circ'; }, { color: K.green, size: 0.95 });
    var a2 = S.tex([tx, 0.5], function () { return '\\operatorname{sđ}\\widehat{CB} = ' + S.fmt(tN.s.v - tC.s.v, 0) + '^\\circ'; }, { color: K.yellow, size: 0.95 });
    var a3 = S.tex([tx, -0.8], function () { return '\\operatorname{sđ}\\widehat{AB} = ' + S.fmt(tN.s.v, 0) + '^\\circ'; }, { color: K.blue, size: 0.95 });
    var x0 = -5, x1 = 1, by = -3.85;
    var barBg = S.segment([x0, by], [x1, by], { color: K.muted, width: 9 });
    var barFg = S.segment([x0, by], function () { return [x0 + (x1 - x0) * tN.s.v / 360, by]; }, { color: K.teal, width: 9 });
    var l1 = S.tex([tx, 2.2], function () { return 'n = ' + S.fmt(tN.s.v, 0) + '^\\circ'; }, { color: K.blue });
    var l2 = S.tex([tx, 0.9], 'l = \\dfrac{2\\pi r\\, n}{360}', { color: K.white });
    var l3 = S.tex([tx, -0.4], function () { return 'l = ' + S.fmt(2 * PI * R * tN.s.v / 360, 2); }, { color: K.teal });
    var L = 2 * PI * 15 * 45 / 360;
    var e1 = S.tex([tx, 1.2], 'r = 15,\\ n = 45^\\circ', { color: K.blue, size: 0.95 });
    var e2 = S.tex([tx, -0.1], 'l = \\dfrac{2\\pi\\cdot 15\\cdot 45}{360} \\approx ' + S.fmt(L, 2), { color: K.teal, size: 0.95 });
    var fin1 = S.tex([tx, 1.6], 'l = \\dfrac{2\\pi r\\, n}{360}', { color: K.teal, size: 1.1 });
    var fin2 = S.tex([tx, 0.3], '\\operatorname{sđ}' + fr + ' = \\widehat{AOB}', { color: K.blue, size: 1 });
    var fin3 = S.tex([tx, -0.9], '\\widehat{AC}+\\widehat{CB}=\\widehat{AB}', { color: K.yellow, size: 0.95 });

    S.step('Chiếc pizza chia đều thành 8 miếng: cả vòng $360^\\circ$ nên mỗi miếng ứng với một cung $360^\\circ : 8 = 45^\\circ$.',
      [S.create(circ, { dur: 1.2 }), S.create(Op), S.lag(rays.map(function (r) { return S.create(r, { dur: 0.5 }); }), 0.2), S.create(arcAB, { delay: 2.2, dur: 1 }), S.write(pz, { delay: 2.6 }), S.write(pz2, { delay: 3.2 })]);
    S.step('Cung này chắn góc ở tâm $\\widehat{AOB}$. <b>Số đo cung nhỏ bằng số đo góc ở tâm</b> chắn nó. Mở rộng góc: cung lớn dần, tới $180^\\circ$ là nửa đường tròn.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.fadeOut(rays.slice(1)), S.fadeOut([pz, pz2]), S.fadeIn(A), S.fadeIn(B), S.create([OA, OB], { delay: 0.4 }), S.create(ang, { delay: 0.8 }), S.write([m1, m2], { delay: 1 }),
       S.set(tN, { v: 120 }, { dur: 2, delay: 2.2 }), S.set(tN, { v: 180 }, { dur: 1.6, delay: 4.5 }), S.set(tN, { v: 120 }, { dur: 1.2, delay: 6.5 })], { wait: 0.5 });
    S.step('Phần còn lại của đường tròn là <b>cung lớn</b>, có số đo $360^\\circ$ trừ số đo cung nhỏ.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.create(big, { dur: 1.6 }), S.write(m3, { delay: 1.2 }), S.fadeIn(m3t, { delay: 1.6 }), S.set(tN, { v: 80 }, { dur: 1.6, delay: 3 }), S.set(tN, { v: 120 }, { dur: 1.4, delay: 4.8 })], { wait: 0.5 });
    S.step('Lấy $C$ trên cung $AB$: số đo cung <b>cộng được</b>, $\\widehat{AC} + \\widehat{CB} = \\widehat{AB}$. Cho $C$ trượt, tổng vẫn không đổi.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.fadeOut([big, m1, m2, m3, m3t, ang, OA, OB]), S.create(Cp, { delay: 0.4 }), S.create([arcAC, arcCB], { delay: 0.6 }), S.write([a1, a2, a3], { delay: 1 }),
       S.set(tC, { v: 90 }, { dur: 1.8, delay: 2 }), S.set(tC, { v: 40 }, { dur: 1.8, delay: 4 })], { wait: 0.5 });
    S.step('Độ dài cung: cả đường tròn dài $2\\pi r$, cung $n^\\circ$ chiếm $\\dfrac{n}{360}$ đường tròn. Thanh dưới là cả chu vi; phần xanh là độ dài cung.',
      [S.fadeOut([Cp, arcAC, arcCB, a1, a2, a3]), S.set(arcAB, { width: 6 }), S.create([barBg, barFg], { delay: 0.5 }), S.write([l1, l2], { delay: 0.8 }), S.write(l3, { delay: 1.4 }),
       S.set(tN, { v: 60 }, { dur: 1.5, delay: 2.2 }), S.set(tN, { v: 240 }, { dur: 2.4, delay: 4 }), S.set(tN, { v: 120 }, { dur: 1.6, delay: 6.6 })], { wait: 0.5 });
    S.step('Gấp đôi số đo cung thì độ dài cung cũng gấp đôi: độ dài cung <b>tỉ lệ thuận</b> với số đo cung.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.set(tN, { v: 60 }, { dur: 1.4 }), S.indicate(l3, { delay: 1.6 }), S.set(tN, { v: 120 }, { dur: 1.4, delay: 2.2 }), S.indicate(l3, { delay: 3.8 })], { wait: 0.5 });
    S.step('Áp dụng: bánh pizza bán kính $15$ cm, một miếng cung $45^\\circ$ có viền cong dài khoảng $' + S.fmt(L, 2) + '$ cm.',
      [S.fadeOut([l1, l2, l3]), S.write([e1, e2], { delay: 0.4 }), S.indicate(e2, { delay: 1.6 })], { wait: 1 });
    S.step('Tổng kết: số đo cung nhỏ = góc ở tâm; số đo cung cộng được; độ dài cung $l = \\dfrac{2\\pi r n}{360}$.',
      [S.fadeOut([e1, e2]), S.write([fin1, fin2, fin3], { delay: 0.5 }), S.indicate(fin1, { delay: 2, dur: 1.2 })], { wait: 1.5 });
  }
});
