/* Hoạt hình ch13 bài 6: đo chiều cao cây bằng góc nâng 40° và khoảng cách 30 m */
GeoAnim.register('ch13_goc_nang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, sc = 0.2, G = -3.2;
    var d = 30, e = 1.6, al = 40, h = d * Math.tan(al * D), H = e + h;
    var ox = -7, tx = ox + d * sc, ey = G + e * sc;
    var topY = G + H * sc;
    var tA = S.value(0);
    var ground = S.segment([-8, G], [8, G], { color: K.grey, width: 3 });
    var trunk = S.polygon([[tx - 0.14, G], [tx + 0.14, G], [tx + 0.14, topY - 1.8], [tx - 0.14, topY - 1.8]], { color: K.orange, fill: K.orange, fillOpacity: 0.5, width: 2 });
    var crown = S.circle([tx, topY - 0.9], 0.9, { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var top = S.point([tx, topY], { color: K.yellow, r: 5, label: 'N', labelDir: [-0.4, 0.3] });
    var eye = S.point([ox, ey], { color: K.white, r: 5, label: '\\text{mắt}', labelDir: [-0.2, 0.55] });
    var body = S.segment([ox, G], [ox, ey], { color: K.white, width: 4 });
    var foot = S.point([tx, G], { color: K.white, r: 4, label: 'G', labelDir: [0.3, -0.4] });
    var horiz = S.segment([ox, ey], [tx, ey], { color: K.green, width: 3, dash: 8 });
    var vert = S.segment([tx, ey], [tx, topY], { color: K.blue, width: 3 });
    var dim = S.segment([ox, G - 0.95], [tx, G - 0.95], { color: K.green, width: 3 });
    var dimT = S.tex([(ox + tx) / 2, G - 1.4], 'd = 30\\text{ m}', { color: K.green, size: 0.9 });
    var eT = S.tex([ox + 0.95, G - 0.45], 'e = 1{,}6\\text{ m}', { color: K.white, size: 0.75 });
    var tip = S.point(function () { var a = tA.s.v * D; return [tx, ey + (tx - ox) * Math.tan(a)]; }, { color: K.yellow, r: 3 });
    var ray = S.segment(eye, tip, { color: K.yellow, width: 4 });
    var ang = S.angle(function () { return [ox + 5, ey]; }, eye, tip, { r: 1.3, color: K.orange, fill: K.orange, fillOpacity: 0.25 });
    var angT = S.tex(function () { return [ox + 2.0, ey + 0.35 + 0.4 * Math.tan(tA.s.v * D)]; }, function () { return S.fmt(tA.s.v, 0) + '^\\circ'; }, { color: K.orange, size: 0.9 });
    var hl = S.tex([tx + 1.5, (ey + topY) / 2], 'h', { color: K.blue, size: 0.95 });
    var px = 1.0;
    var f1 = S.tex([px, 3.7], '\\tan 40^\\circ = \\dfrac{h}{30}', { color: K.white, size: 0.9, anchor: 'left' });
    var f2 = S.tex([px, 2.2], 'h = 30\\tan 40^\\circ \\approx ' + S.fmt(h, 2) + '\\text{ m}', { color: K.blue, size: 0.9, anchor: 'left' });
    var f3 = S.tex([px, 0.7], 'H = e + h \\approx 1{,}6 + ' + S.fmt(h, 2) + ' \\approx ' + S.fmt(H, 1) + '\\text{ m}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var dn = S.segment(top, eye, { color: K.purple, width: 3, dash: 8 });
    var hz2 = S.segment([tx, topY], [tx - 5, topY], { color: K.grey, width: 2, dash: 8 });
    var an2 = S.angle(function () { return [tx - 5, topY]; }, top, eye, { r: 1.3, color: K.purple, fill: K.purple, fillOpacity: 0.25 });
    var an2T = S.tex([tx - 2.2, topY - 0.5], '40^\\circ', { color: K.purple, size: 0.9 });
    var tx2 = S.text([px, -1.0], 'Góc hạ từ ngọn cây xuống mắt', { color: K.purple, size: 0.85, anchor: 'left' });
    var tx3 = S.tex([px, -2.0], '= \\text{góc nâng} = 40^\\circ \\ (\\text{so le trong})', { color: K.purple, size: 0.85, anchor: 'left' });

    S.step('Làm sao biết cây cao bao nhiêu mà <b>không cần trèo</b>? Ta chỉ cần một góc đo được và một khoảng cách.',
      [S.create(ground), S.create(trunk, { delay: 0.3 }), S.create(crown, { delay: 0.6 }), S.create(foot, { delay: 1 }), S.create(top, { delay: 1.3 }), S.create(body, { delay: 1.2 }), S.create(eye, { delay: 1.5 })]);
    S.step('Bạn đứng cách gốc cây $d = 30$ m, mắt cao $e = 1{,}6$ m so với mặt đất.',
      [S.create(dim), S.write(dimT, { delay: 0.6 }), S.write(eT, { delay: 1 })]);
    S.step('Kẻ đường nằm ngang qua mắt tới thân cây. Phần cây phía trên đường này có chiều cao $h$ chưa biết.',
      [S.create(horiz), S.create(vert, { delay: 0.8 }), S.write(hl, { delay: 1.4 })]);
    S.step('Ngắm lên ngọn cây: góc giữa tia nhìn và đường nằm ngang là <b>góc nâng</b> $40^\\circ$. Ta đã có một tam giác vuông!',
      [S.show(tip), S.create(ray, { dur: 0.2 }), S.create(ang, { dur: 0.2 }), S.fadeIn(angT, { dur: 0.2 }), S.set(tA, { v: al }, { dur: 3, delay: 0.3 })], { wait: 0.5 });
    S.step('Trong tam giác vuông này $h$ là cạnh <b>đối</b>, $d = 30$ là cạnh <b>kề</b> của góc nâng, nên dùng $\\tan$: $\\tan 40^\\circ = \\dfrac{h}{30}$.',
      [S.indicate(vert), S.indicate(horiz, { delay: 0.5 }), S.write(f1, { delay: 0.8 })]);
    S.step('Suy ra $h = 30\\tan 40^\\circ \\approx ' + S.fmt(h, 2) + '$ m.',
      [S.write(f2), S.retex(hl, 'h \\approx ' + S.fmt(h, 1), { delay: 1 })]);
    S.step('Đừng quên cộng chiều cao của mắt: $H = e + h \\approx ' + S.fmt(H, 1) + '$ m. Cây cao khoảng $' + S.fmt(H, 1) + '$ m.',
      [S.write(f3), S.indicate(top, { delay: 0.6 })]);
    S.step('Từ ngọn cây nhìn xuống mắt, đó là <b>góc hạ</b>. Hai đường nằm ngang song song nên góc hạ bằng góc nâng (so le trong).',
      [S.create(hz2), S.create(dn, { delay: 0.5 }), S.create(an2, { delay: 1.2 }), S.write(an2T, { delay: 1.4 }), S.write(tx2, { delay: 1.8 }), S.write(tx3, { delay: 2.2 })]);
    S.step('<b>Công thức:</b> $H = e + d\\tan\\alpha$, với $e$ là độ cao của mắt, $d$ là khoảng cách tới chân vật, $\\alpha$ là góc nâng.',
      [S.indicate(f3, { dur: 1.2 })], { wait: 1.5 });
  }
});
