/* Hoạt hình ch05 bài 3: thép mũ sàn dài >= L/4 tính từ mép dầm, phủ vùng moment âm */
GeoAnim.register('ch05_cau_tao_san', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var L = 5.5, k = 2, bw = 0.2, h = 100, cov = 15;
    var u0 = (3 - Math.sqrt(3)) / 6;               // điểm M = 0: -1 + 6u - 6u^2 = 0
    var zero = u0 * L, Lq = L / 4 * 1000, Lm = Math.round(Lq / 100) * 100;
    var xL = -L * k / 2, xR = L * k / 2, ye = (bw / 2) * k;
    var yb = 2.6, ys = -0.2, yt = -0.8, yBar = -0.3;
    function M(u) { return -1 + 6 * u - 6 * u * u; }
    function crv(n) { var p = [], i, u; for (i = 0; i <= n; i++) { u = i / n; p.push([xL + (xR - xL) * u, yb - 1.1 * M(u)]); } return p; }
    var slab = S.polygon([[xL, ys], [xR, ys], [xR, yt], [xL, yt]], { color: K.muted, fill: K.blue, fillOpacity: 0.16, width: 3 });
    var b1 = S.polygon([[xL - 0.2, ys], [xL + 0.2, ys], [xL + 0.2, -1.8], [xL - 0.2, -1.8]], { color: K.muted, fill: K.muted, fillOpacity: 0.35, width: 2.5 });
    var b2 = S.polygon([[xR - 0.2, ys], [xR + 0.2, ys], [xR + 0.2, -1.8], [xR - 0.2, -1.8]], { color: K.muted, fill: K.muted, fillOpacity: 0.35, width: 2.5 });
    var dim = S.arrow([xL, -2.4], [xR, -2.4], { color: K.muted, width: 2 }), dim2 = S.arrow([xR, -2.4], [xL, -2.4], { color: K.muted, width: 2 });
    var tL = S.tex([0, -2.9], 'L = ' + S.fmt(L, 1) + '\\ \\text{m}\\ (\\text{giữa hai trục dầm})', { color: K.text, size: 0.85 });
    var tS = S.text([0, -0.5], 'sàn $h = ' + h + '$ mm', { color: K.text, size: 0.75 });
    var bot = S.segment([xL + 0.2, -0.7], [xR - 0.2, -0.7], { color: K.orange, width: 3.5 });
    var mp = S.polygon([[xL, yb]].concat(crv(50), [[xR, yb]]), { color: K.purple, fill: K.purple, fillOpacity: 0.25, width: 3 });
    var tMg = S.tex([xL - 0.2, 3.95], 'M\\ \\text{âm}', { color: K.purple, size: 0.85 });
    var tMn = S.tex([0, 1.55], 'M\\ \\text{dương}', { color: K.purple, size: 0.85 });
    var z1 = S.segment([xL + u0 * L * k, yb], [xL + u0 * L * k, ys], { color: K.yellow, dash: 6, width: 2 });
    var z2 = S.segment([xR - u0 * L * k, yb], [xR - u0 * L * k, ys], { color: K.yellow, dash: 6, width: 2 });
    var zp = S.point([xL + u0 * L * k, yb], { color: K.yellow, r: 6 }), zq = S.point([xR - u0 * L * k, yb], { color: K.yellow, r: 6 });
    var tZ = S.tex([xL + u0 * L * k, 4.2], 'M = 0:\\ ' + S.fmt(zero, 2) + '\\ \\text{m}', { color: K.yellow, size: 0.8 });
    var xm = ye * 0 + (L * k / 2 - ye) - Lq / 1000 * k;    // đầu mút thép mũ (từ mép dầm vào)
    var hatL = S.polyline([[xL - 0.3, -1.1], [xL - 0.3, yBar], [-xm, yBar]], { color: K.red, width: 4 });
    var hatR = S.polyline([[xR + 0.3, -1.1], [xR + 0.3, yBar], [xm, yBar]], { color: K.red, width: 4 });
    var e1 = S.segment([xL + ye, 0.25], [xL + ye, ys], { color: K.yellow, dash: 5, width: 2 });
    var d1 = S.arrow([xL + ye, 0.25], [-xm, 0.25], { color: K.red, width: 2.5 }), d2 = S.arrow([-xm, 0.25], [xL + ye, 0.25], { color: K.red, width: 2.5 });
    var e2 = S.segment([-xm, 0.25], [-xm, yBar], { color: K.red, dash: 5, width: 2 });
    var tD = S.tex([(xL + ye - xm) / 2, 0.7], '\\ge L/4 = ' + S.fmt(Lq, 0) + '\\ \\to\\ ' + Lm, { color: K.red, size: 0.8 });
    var tMe = S.text([xL + 0.9, -1.45], 'mép dầm', { color: K.yellow, size: 0.7 });
    var c1 = S.tex([0, -3.6], 'L/4 = \\dfrac{' + L * 1000 + '}{4} = ' + S.fmt(Lq, 0) + '\\ \\text{mm} \\approx ' + Lm + '\\ \\text{mm}', { color: K.red, size: 0.95 });
    var c2 = S.tex([0, -4.4], '\\text{Ø}10\\text{ – a}150\\text{ – T}2\\ \\ (\\text{T: lớp trên})', { color: K.orange, size: 0.95 });

    S.step('Một sàn dày $h = ' + h + '$ mm gác lên hai dầm, nhịp $L = ' + S.fmt(L, 1) + '$ m. Thép nhịp (cam) nằm lớp dưới. Còn trên gối dầm thì sao?',
      [S.create(slab, { dur: 1 }), S.create([b1, b2], { delay: 0.5 }), S.create([dim, dim2], { delay: 1 }), S.write(tL, { delay: 1.3 }), S.fadeIn(tS, { delay: 1 }), S.create(bot, { delay: 1.4 })]);
    S.step('Sàn liên tục với dầm nên ngàm hai đầu: biểu đồ moment <b>âm</b> ở gối (thớ trên bị kéo), <b>dương</b> giữa nhịp (thớ dưới bị kéo).',
      [S.create(mp, { dur: 2 }), S.write([tMg, tMn], { delay: 1.8 })], { wait: 1 });
    S.step('Moment đổi dấu tại $u = \\dfrac{3-\\sqrt3}{6} \\approx 0{,}211$, cách gối $' + S.fmt(zero, 2) + '$ m. Từ gối đến điểm này thớ trên bị kéo: cần <b>thép lớp trên</b>.',
      [S.create([z1, z2], { dur: 1 }), S.create([zp, zq], { delay: 0.6 }), S.write(tZ, { delay: 0.8 })], { wait: 1 });
    S.step('Đó là <b>thép mũ</b>: thanh đặt lớp trên, móc xuống trong dầm, kéo vào ô sàn một đoạn tính từ <b>mép dầm</b>.',
      [S.fadeOut([tZ], { dur: 0.4 }), S.create([hatL, hatR], { dur: 1.6 }), S.fadeIn(tMe, { delay: 1 }), S.create(e1, { delay: 1 })], { wait: 1 });
    S.step('Quy ước của khóa: chiều dài mỗi bên $\\ge L/4$ tính từ mép dầm. Với $L = ' + S.fmt(L, 1) + '$ m: $L/4 = ' + S.fmt(Lq, 0) + '$ mm, làm tròn $' + Lm + '$ mm.',
      [S.create([d1, d2], { dur: 1 }), S.create(e2, { delay: 0.6 }), S.write(tD, { delay: 0.8 }), S.write(c1, { delay: 1.4 })], { wait: 1 });
    S.step('Kiểm tra: đầu thép mũ cách mép dầm $' + S.fmt(Lq / 1000, 2) + '$ m, vượt điểm $M = 0$ (cách gối $' + S.fmt(zero, 2) + '$ m). Thép mũ phủ trọn vùng moment âm.',
      [S.indicate([z1, z2], { dur: 1.2 }), S.indicate([hatL, hatR], { delay: 0.8 })], { wait: 1 });
    S.step('Trên bản vẽ ghi gọn: $\\text{Ø}10\\text{ – a}150\\text{ – T}2$, nghĩa là thép Ø10, bước 150 mm, lớp trên (T), nhóm số 2.',
      [S.write(c2)], { wait: 1 });
    S.step('<b>Tóm lại:</b> moment âm ở gối cần thép mũ lớp trên, dài $\\ge L/4$ mỗi bên tính từ mép dầm (hai ô khác nhịp thì lấy $L$ lớn hơn).',
      [S.indicate(c1, { dur: 1.2 }), S.indicate([hatL, hatR], { delay: 0.6 })], { wait: 1.5 });
  }
});
