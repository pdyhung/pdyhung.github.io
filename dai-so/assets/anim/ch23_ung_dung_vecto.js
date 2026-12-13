/* Hoạt hình ch23 bài 9: ứng dụng — kéo co, hợp lực hai lực vuông góc, độ dịch chuyển */
GeoAnim.register('ch23_ung_dung_vecto', {
  bbox: [-2, 5.5, 10, -1.5], grid: true, axes: true,
  build: function (S, K) {
    var D = 180 / Math.PI, O = [0, 0];
    var fe = 400, fn = 300, sc = 100;
    var res = Math.hypot(fe, fn), th = Math.atan2(fn, fe) * D;
    var A = [fe / sc, 0], B = [0, fn / sc], C = [fe / sc, fn / sc];
    var ra = S.arrow([5, 4.6], [5 + fe / sc, 4.6], { color: K.blue, width: 5 });
    var rb = S.arrow([5, 4.6], [5 - fn / sc, 4.6], { color: K.green, width: 5 });
    var ta = S.tex([7, 5.1], '400\\ \\text{N}', { color: K.blue, size: 0.9 });
    var tb = S.tex([3.5, 5.1], '300\\ \\text{N}', { color: K.green, size: 0.9 });
    var tn = S.tex([5, 3.6], '400 - 300 = 100\\ \\text{N (hướng đông)}', { color: K.yellow, size: 0.95 });
    var fa = S.arrow(O, A, { color: K.blue, width: 4 });
    var fb = S.arrow(O, B, { color: K.green, width: 4 });
    var la = S.tex([2, -0.6], '400\\ \\text{N (đông)}', { color: K.blue, size: 0.9 });
    var lb = S.tex([1.1, 1.6], '300\\ \\text{N}', { color: K.green, size: 0.9 });
    var lb2 = S.tex([1.1, 1.0], '\\text{(bắc)}', { color: K.green, size: 0.9 });
    var pa = S.segment(B, C, { color: K.blue, width: 3, dash: 8 });
    var pb = S.segment(A, C, { color: K.green, width: 3, dash: 8 });
    var par = S.polygon([O, A, C, B], { color: K.white, width: 0, fill: K.yellow, fillOpacity: 0.1 });
    var fr = S.arrow(O, C, { color: K.yellow, width: 5 });
    var tr = S.tex([2.0, 2.3], '\\vec{F}', { color: K.yellow, size: 1.1 });
    var c1 = S.tex([6.2, 3.2], '\\vec{F} = (400;\\, 300)', { color: K.yellow, size: 0.95, anchor: 'left' });
    var c2 = S.tex([6.2, 2.3], '|\\vec{F}| = \\sqrt{400^2 + 300^2} = ' + res + '\\ \\text{N}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var arc = S.arc(O, 1.0, 0, th, { color: K.orange, width: 3 });
    var c3 = S.tex([6.2, 1.4], '\\theta = \\arctan\\dfrac{300}{400} \\approx ' + S.fmt(th, 1) + '^{\\circ}', { color: K.orange, size: 0.95, anchor: 'left' });
    var path = S.polyline([O, A, C], { color: K.white, width: 3, dash: 8 });
    var c4 = S.tex([6.2, 0.4], '\\text{Đi } 4 + 3 = 7\\ \\text{km, nhưng dịch chuyển chỉ } 5\\ \\text{km}', { color: K.white, size: 0.85, anchor: 'left' });

    S.step('Kéo co trên một đường thẳng: đội A kéo $400$ N sang đông, đội B kéo $300$ N sang tây. Chọn đông là chiều dương.',
      [S.create(ra), S.create(rb, { delay: 0.6 }), S.write([ta, tb], { delay: 1.2 })]);
    S.step('Hợp lực là $400 - 300 = 100$ N hướng đông: dây dịch về phía đội A.',
      [S.write(tn)]);
    S.step('Khi các lực <b>không cùng đường thẳng</b>, ta cần vectơ. Một vật chịu $400$ N hướng đông và $300$ N hướng bắc.',
      [S.fadeOut([ra, rb, ta, tb, tn]), S.create(fa, { delay: 0.6 }), S.create(fb, { delay: 1.2 }), S.write([la, lb, lb2], { delay: 1.6 })]);
    S.step('Cộng vectơ (quy tắc hình bình hành): hợp lực $\\vec{F}$ là đường chéo, điểm cuối $(400; 300)$.',
      [S.create([pa, pb], { dur: 1.4 }), S.fadeIn(par, { delay: 1 }), S.create(fr, { delay: 1.2, dur: 1.4 }), S.write(tr, { delay: 2 }), S.write(c1, { delay: 2.4 })]);
    S.step('Độ lớn hợp lực: $\\sqrt{400^2 + 300^2} = ' + res + '$ N, đúng tam giác $3$–$4$–$5$ nhân $100$.',
      [S.write(c2)]);
    S.step('Hướng: góc $\\theta = \\arctan\\dfrac{300}{400} \\approx ' + S.fmt(th, 1) + '^{\\circ}$ tính từ hướng đông về phía bắc.',
      [S.create(arc), S.write(c3, { delay: 0.8 })]);
    S.step('Cùng hình này cho độ dịch chuyển: đi $4$ km đông rồi $3$ km bắc. <b>Quãng đường</b> $7$ km nhưng <b>độ dịch chuyển</b> chỉ $5$ km.',
      [S.create(path, { dur: 1.8 }), S.write(c4, { delay: 1.8 }), S.indicate(fr, { delay: 2.5 })]);
    S.step('Tổng kết: chọn hệ trục, viết mỗi đại lượng thành vectơ, cộng theo tọa độ, đọc độ dài và hướng kèm đơn vị.',
      [S.indicate([c1, c2, c3], { dur: 1.3 })], { wait: 1.5 });
  }
});
