/* Hoạt hình ch19 bài 3: bài toán nhiều đơn vị — chuyến đi, hai người cùng làm (cộng tỉ lệ), tốc độ trung bình */
GeoAnim.register('ch19_nhieu_don_vi', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var d = S.value(0);
    var road = S.segment([-6, 3.2], [6, 3.2], { color: K.grey, width: 3 });
    var car = S.point(function () { return [-6 + 12 * d.s.v, 3.2]; }, { color: K.yellow, r: 8 });
    var r0 = S.tex([-6, 2.5], '0', { color: K.muted, size: 0.9 });
    var r1 = S.tex([6, 2.5], '150\\ \\text{km}', { color: K.muted, size: 0.9 });
    var live = S.tex([0, 4.2], function () { return S.fmt(d.s.v * 150, 0) + '\\ \\text{km đã đi}'; }, { color: K.yellow, size: 0.95 });
    var tt = 150 / 50, fuel = 150 * 7 / 100;
    var e1 = S.tex([0, 1.3], 't = \\dfrac{150\\ \\text{km}}{50\\ \\text{km/giờ}} = ' + tt + '\\ \\text{giờ}', { color: K.blue, size: 1.1 });
    var e2 = S.tex([0, -0.8], '150\\ \\cancel{\\text{km}}\\cdot\\dfrac{7\\ \\text{lít}}{100\\ \\cancel{\\text{km}}} = ' + String(fuel).replace('.', '{,}') + '\\ \\text{lít}', { color: K.green, size: 1.1 });

    var T = S.value(0);
    var fx = -6, fw = 12;
    var frame = S.polygon([[fx, 0.9], [fx + fw, 0.9], [fx + fw, -0.3], [fx, -0.3]], { color: K.white, width: 3 });
    var segA = S.polygon(function () { var a = fw * T.s.v / 4; return [[fx, 0.9], [fx + a, 0.9], [fx + a, -0.3], [fx, -0.3]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 0 });
    var segB = S.polygon(function () { var a = fw * T.s.v / 4, b = fw * T.s.v / 12; return [[fx + a, 0.9], [fx + a + b, 0.9], [fx + a + b, -0.3], [fx + a, -0.3]]; }, { color: K.green, fill: K.green, fillOpacity: 0.5, width: 0 });
    var jt = S.tex([0, 1.7], '\\text{một công việc} = 1', { color: K.white, size: 1 });
    var ra = S.tex([-4, 3.5], 'A:\\ 4\\ \\text{giờ}\\Rightarrow \\dfrac14\\ \\text{việc/giờ}', { color: K.blue, size: 1 });
    var rb = S.tex([4, 3.5], 'B:\\ 12\\ \\text{giờ}\\Rightarrow \\dfrac1{12}\\ \\text{việc/giờ}', { color: K.green, size: 1 });
    var tl = S.tex([0, -1.2], function () { return 'T = ' + S.fmt(T.s.v, 1) + '\\ \\text{giờ}'; }, { color: K.yellow, size: 1 });
    var sumr = S.tex([0, -2.4], '\\dfrac14 + \\dfrac1{12} = \\dfrac13\\ \\text{việc/giờ}', { color: K.yellow, size: 1.1 });
    var sumt = S.tex([0, -3.8], 't = \\dfrac{1}{\\frac14 + \\frac1{12}} = 3\\ \\text{giờ}', { color: K.yellow, size: 1.1 });

    var g1 = S.polygon([[-6, 1.6], [-6 + 2 * 2.4, 1.6], [-6 + 2 * 2.4, 0.4], [-6, 0.4]], { color: K.blue, fill: K.blue, fillOpacity: 0.45 });
    var g2 = S.polygon([[-6 + 4.8, 1.6], [-6 + 4.8 + 3 * 2.4, 1.6], [-6 + 4.8 + 3 * 2.4, 0.4], [-6 + 4.8, 0.4]], { color: K.orange, fill: K.orange, fillOpacity: 0.45 });
    var gl1 = S.tex([-6 + 2.4, 1.0], '60\\ \\text{km/h}\\cdot 2\\ \\text{h}', { color: K.blue, size: 0.8 });
    var gl2 = S.tex([-6 + 4.8 + 3.6, 1.0], '40\\ \\text{km/h}\\cdot 3\\ \\text{h}', { color: K.orange, size: 0.8 });
    var gh = S.text([0, 2.6], 'Đi 120 km rồi quay về 120 km', { color: K.white });
    var avg = S.tex([0, -0.9], 'v_{tb} = \\dfrac{240\\ \\text{km}}{5\\ \\text{giờ}} = ' + 240 / 5 + '\\ \\text{km/giờ}', { color: K.yellow, size: 1.1 });
    var avg2 = S.tex([0, -2.4], '\\text{không phải } \\dfrac{60 + 40}{2} = 50', { color: K.red, size: 1 });
    var sm = S.tex([0, -3.8], '\\text{cộng tỉ lệ, không cộng thời gian}', { color: K.yellow, size: 1 });

    S.step('Đi $150$ km với tốc độ $50$ km/giờ. Đơn vị cho biết phải chia: km ÷ (km/giờ) = giờ.',
      [S.create(road), S.write(r0), S.write(r1), S.fadeIn([car, live], { delay: 0.5 }), S.set(d, { v: 1, dur: 3, delay: 1, ease: 'linear' }), S.write(e1, { delay: 1.5 })]);
    S.step('Xe tiêu thụ $7$ lít mỗi $100$ km: nhân $150$ km với $\\dfrac{7\\ \\text{lít}}{100\\ \\text{km}}$, km triệt tiêu, còn $' + fuel + '$ lít.',
      [S.write(e2), S.indicate(e2, { delay: 1.2 })]);
    S.step('Bài toán khác: A làm xong một việc trong $4$ giờ, B trong $12$ giờ. Mỗi giờ A làm $\\dfrac14$ việc, B làm $\\dfrac1{12}$ việc.',
      [S.fadeOut([road, car, r0, r1, live, e1, e2], { dur: 0.5 }), S.write(ra, { delay: 0.6 }), S.write(rb, { delay: 1.5 }), S.create(frame, { delay: 2 }), S.write(jt, { delay: 2.4 })]);
    S.step('Cho hai người cùng làm: phần việc của A (xanh dương) và của B (xanh lá) cộng dồn cho tới khi đầy thanh công việc.',
      [S.fadeIn([segA, segB, tl]), S.set(T, { v: 3, dur: 5, delay: 0.3, ease: 'linear' })]);
    S.step('Ta <b>cộng các tỉ lệ</b>, không cộng thời gian: $\\dfrac14 + \\dfrac1{12} = \\dfrac13$ việc mỗi giờ, nên cả hai xong sau $3$ giờ.',
      [S.write(sumr), S.write(sumt, { delay: 1.3 }), S.indicate(sumt, { delay: 2.4 })]);
    S.step('Tốc độ trung bình: đi $120$ km với $60$ km/h mất $2$ giờ, về $120$ km với $40$ km/h mất $3$ giờ.',
      [S.fadeOut([frame, segA, segB, jt, ra, rb, tl, sumr, sumt], { dur: 0.5 }), S.write(gh, { delay: 0.6 }), S.create(g1, { delay: 1 }), S.create(g2, { delay: 1.8 }), S.write(gl1, { delay: 2.4 }), S.write(gl2, { delay: 3 })]);
    S.step('Tốc độ trung bình = tổng quãng đường ÷ tổng thời gian $= 240 : 5 = 48$ km/giờ, <b>không</b> phải trung bình cộng $50$.',
      [S.write(avg), S.write(avg2, { delay: 1.4 })]);
    S.step('<b>Tổng kết:</b> viết chuỗi tỉ lệ để đơn vị triệt tiêu; hai đối tượng cùng làm thì cộng tỉ lệ; tốc độ trung bình là tổng quãng đường chia tổng thời gian.',
      [S.fadeOut([gh, g1, g2, gl1, gl2], { dur: 0.4 }), S.write(sm, { delay: 0.5 }), S.indicate(sm, { delay: 1.5 })], { wait: 1.5 });
  }
});
