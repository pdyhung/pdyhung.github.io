/* Hoạt hình ch01 bài 4: thuyền qua sông — v_t = 4 m/s (so với nước), v_n = 3 m/s (nước so với bờ), sông rộng 60 m */
GeoAnim.register('ch01_van_toc_tuong_doi', {
  bbox: [-5, 8.2, 12, -2],
  build: function (S, K) {
    var vt = 4, vn = 3, W = 60, SC = 0.1, KV = 0.5;       // 1 m = 0,1 đơn vị; vectơ vẽ 0,5 đơn vị/(m/s)
    var vtb = Math.hypot(vt, vn), T1 = W / vt, drift = vn * T1;
    var th = Math.asin(vn / vt) * 180 / Math.PI, vy2 = Math.sqrt(vt * vt - vn * vn), T2 = W / vy2;
    var Wd = W * SC;
    var river = S.polygon([[-5, 0], [12, 0], [12, Wd], [-5, Wd]], { color: K.blue, fill: K.blue, fillOpacity: 0.12, width: 0 });
    var bank1 = S.segment([-5, 0], [12, 0], { color: K.green, width: 3 });
    var bank2 = S.segment([-5, Wd], [12, Wd], { color: K.green, width: 3 });
    var flow = [];
    [[-3.5, 1.2], [4.5, 2.3], [9, 4], [-1, 4.8]].forEach(function (p) { flow.push(S.arrow(p, [p[0] + 1.2, p[1]], { color: K.blue, width: 2 })); });
    var flowT = S.tex([8.5, 5.4], '\\text{nước chảy } v_n', { color: K.green, size: 0.85 });
    var wl = S.tex([-4.2, Wd / 2], 'd = ' + W + '\\ \\text{m}', { color: K.white, size: 0.9 });
    var wseg = S.arrow([-3.4, 0], [-3.4, Wd], { color: K.white, width: 2 });
    var t1 = S.value(0), t2 = S.value(0), hd = S.value(0);   // thời gian của thuyền 1, thuyền 2 và góc lái (độ)
    var rad = function (d) { return d * Math.PI / 180; };
    var B1 = function () { return [vn * SC * t1.s.v, vt * SC * t1.s.v]; };
    var B2 = function () { return [vn * SC * t2.s.v - vt * SC * Math.sin(rad(th)) * t2.s.v, vy2 * SC * t2.s.v]; };
    var boat1 = S.point(B1, { color: K.orange, r: 8 });
    var boat2 = S.point(B2, { color: K.pink, r: 8 });
    var trail1 = S.path(function () { var e = Math.max(t1.s.v, 0.01); return [[0, 0], B1(), [vn * SC * e, vt * SC * e]]; }, { color: K.orange, width: 2, dash: 6 });
    var trail2 = S.path(function () { return [[0, 0], B2()]; }, { color: K.pink, width: 2, dash: 6 });
    var target = S.point([0, Wd], { color: K.white, r: 5, label: 'B', labelDir: [-0.4, 0.3] });
    var start = S.point([0, 0], { color: K.white, r: 5, label: 'A', labelDir: [-0.4, -0.45] });
    // vectơ vận tốc, gắn với thuyền 1 (bước 2-3) rồi thuyền 2 (bước 5)
    var head = function () { return [-vt * KV * Math.sin(rad(hd.s.v)), vt * KV * Math.cos(rad(hd.s.v))]; };
    var anchor = function () { return hd.s.v > 0 ? [0, 0] : B1(); };
    var aVt = S.arrow(function () { return anchor(); }, function () { var a = anchor(), h = head(); return [a[0] + h[0], a[1] + h[1]]; }, { color: K.blue, width: 4 });
    var aVn = S.arrow(function () { var a = anchor(), h = head(); return [a[0] + h[0], a[1] + h[1]]; }, function () { var a = anchor(), h = head(); return [a[0] + h[0] + vn * KV, a[1] + h[1]]; }, { color: K.green, width: 4 });
    var aVtb = S.arrow(function () { return anchor(); }, function () { var a = anchor(), h = head(); return [a[0] + h[0] + vn * KV, a[1] + h[1]]; }, { color: K.yellow, width: 4.5 });
    var lVt = S.tex([-2, 1.0], '\\vec v_{t/n}: 4\\ \\text{m/s}', { color: K.blue, size: 0.85 });
    var lVn = S.tex([2.6, 0.45], '\\vec v_{n/b}: 3', { color: K.green, size: 0.85 });
    var lVtb = S.tex([3.6, 3.2], function () { return 'v_{t/b} = \\sqrt{4^2 + 3^2} = ' + S.fmt(vtb, 0) + '\\ \\text{m/s}'; }, { color: K.yellow, size: 0.9 });
    var f1 = S.tex([8.6, 7.4], 't = \\dfrac{d}{v_y} = \\dfrac{' + W + '}{' + vt + '} = ' + S.fmt(T1, 0) + '\\ \\text{s}', { color: K.white, size: 0.95 });
    var f2 = S.tex([8.6, 6.4], '\\text{trôi } ' + vn + '\\cdot ' + S.fmt(T1, 0) + ' = ' + S.fmt(drift, 0) + '\\ \\text{m}', { color: K.red, size: 0.95 });
    var drLine = S.segment([0, Wd + 0.35], [drift * SC, Wd + 0.35], { color: K.red, width: 3 });
    var f3 = S.tex([-1.5, 7.3], '\\sin\\theta = \\dfrac{v_n}{v_t} = \\dfrac{3}{4}\\ \\Rightarrow\\ \\theta = ' + S.fmt(th, 1) + '^\\circ', { color: K.blue, size: 0.95 });
    var f4 = S.tex([8.6, 7.4], 'v_y = \\sqrt{4^2 - 3^2} = ' + S.fmt(vy2, 2) + '\\ \\text{m/s}', { color: K.yellow, size: 0.95 });
    var f5 = S.tex([8.6, 6.4], 't = \\dfrac{' + W + '}{' + S.fmt(vy2, 2) + '} = ' + S.fmt(T2, 1) + '\\ \\text{s}', { color: K.yellow, size: 0.95 });
    var sum = S.tex([3.5, -1.2], 'v_{AC} = v_{AB} + v_{BC} \\quad\\text{(cộng vectơ)}', { color: K.yellow, size: 1.05 });

    S.step('Một con sông rộng $60$ m, nước chảy sang phải. Thuyền xuất phát ở $A$ và muốn sang bờ bên kia.',
      [S.create([river, bank1, bank2]), S.lag(S.create(flow), 0.2, 0.3), S.write(flowT, { delay: 1 }), S.create([wseg], { delay: 1.2 }), S.write(wl, { delay: 1.4 }), S.create([start, target, boat1], { delay: 1.5 })]);
    S.step('Thuyền chạy $4$ m/s <b>so với nước</b> (mũi tên xanh dương, hướng thẳng sang bờ đối diện). Nước chảy $3$ m/s <b>so với bờ</b> (mũi tên xanh lục).',
      [S.create(aVt), S.write(lVt, { delay: 0.5 }), S.create(aVn, { delay: 1.2 }), S.write(lVn, { delay: 1.7 })]);
    S.step('So với bờ, vận tốc thuyền là tổng vectơ: hai vận tốc vuông góc nên $v = \\sqrt{4^2 + 3^2} = 5$ m/s, thuyền đi chéo.',
      [S.create(aVtb), S.write(lVtb, { delay: 0.8 })]);
    S.step('Thuyền chạy bằng đường chéo: sang bờ mất $t = 60/4 = 15$ s, và bị nước đẩy trôi $3 \\cdot 15 = 45$ m, không tới được $B$.',
      [S.fadeOut([lVt, lVn, lVtb], { dur: 0.4 }), S.fadeIn(trail1), S.set(t1, { v: T1, dur: 5, delay: 0.5, ease: 'linear' }), S.write(f1, { delay: 5.5 }), S.write(f2, { delay: 6 }), S.create(drLine, { delay: 6 })]);
    S.step('Muốn tới đúng $B$, phải lái mũi thuyền <b>chếch ngược dòng</b> một góc $\\theta$ sao cho thành phần ngang $v_t\\sin\\theta$ triệt tiêu dòng nước.',
      [S.fadeOut([boat1, trail1, aVt, aVn, aVtb, f1, f2, drLine], { dur: 0.5 }), S.fadeIn([boat2], { delay: 0.6 }), S.set(hd, { v: th, dur: 0 }), S.fadeIn([aVt, aVn, aVtb], { delay: 0.7 }), S.write(f3, { delay: 1 })]);
    S.step('Khi đó vận tốc so với bờ hướng thẳng ngang qua sông: $v_y = \\sqrt{4^2 - 3^2} \\approx 2{,}65$ m/s, nên thuyền đi chậm hơn.',
      [S.write(f4), S.fadeIn(trail2, { delay: 0.5 }), S.set(t2, { v: T2, dur: 5, delay: 1, ease: 'linear' }), S.write(f5, { delay: 5.5 })]);
    S.step('<b>Tổng kết:</b> vận tốc tương đối cộng như vectơ. Lái thẳng thì nhanh ($15$ s) nhưng trôi $45$ m; lái chếch $' + S.fmt(th, 1) + '^\\circ$ thì tới đúng $B$ nhưng mất $' + S.fmt(T2, 1) + '$ s.',
      [S.write(sum), S.indicate(sum, { delay: 1 })], { wait: 1.5 });
  }
});
