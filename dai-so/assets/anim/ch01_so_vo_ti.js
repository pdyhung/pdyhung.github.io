/* Hoạt hình ch01 bài 4: đường chéo hình vuông cạnh 1 là √2 — số vô tỉ; kẹp √2; chứng minh phản chứng */
GeoAnim.register('ch01_so_vo_ti', {
  bbox: [-0.7, 3.2, 6.3, -1.6], axes: 'numbers',
  build: function (S, K) {
    var r2 = Math.sqrt(2);
    var sq = S.polygon([[0, 0], [1, 0], [1, 1], [0, 1]], { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 3 });
    var dg = S.segment([0, 0], [1, 1], { color: K.yellow, width: 3.5 });
    var s1 = S.tex([0.5, -0.28], '1', { color: K.blue, size: 0.9 });
    var s2 = S.tex([1.2, 0.5], '1', { color: K.blue, size: 0.9 });
    var dl = S.tex([0.3, 0.75], 'd', { color: K.yellow, size: 1.0 });
    var eq = S.tex([3.9, 2.7], 'd^2 = 1^2 + 1^2 = 2', { color: K.yellow, size: 1.2 });
    var eq2 = S.tex([3.9, 2.05], 'd = \\sqrt{2}', { color: K.yellow, size: 1.3 });
    var swing = S.arc([0, 0], r2, 45, 0, { color: K.yellow, width: 2.5, dash: 6 });
    var dg2 = S.segment([0, 0], [r2, 0], { color: K.yellow, width: 4 });
    var pt = S.point([r2, 0], { color: K.yellow, r: 7, label: '\\sqrt{2}', labelDir: [0, -0.5] });
    var lines = [];
    var k, lo, hi;
    for (k = 1; k <= 4; k++) {
      lo = Math.floor(r2 * Math.pow(10, k)) / Math.pow(10, k); hi = lo + Math.pow(10, -k);
      lines.push(S.tex([4.2, 2.9 - (k - 1) * 0.5], S.fmt(lo, k) + ' < \\sqrt{2} < ' + S.fmt(hi, k), { color: K.green, size: 0.95 }));
    }
    var dig = S.tex([2.8, -1.0], '\\sqrt{2} = 1{,}41421356\\ldots \\quad \\text{không lặp lại}', { color: K.orange, size: 1.0 });
    var q = S.tex([3.5, 2.9], '\\text{hữu tỉ: } 0{,}75;\\ 0{,}(3);\\ \\tfrac{22}{7}', { color: K.green, size: 1.0 });
    var irr = S.tex([3.5, 2.25], '\\text{vô tỉ: } \\sqrt{2};\\ \\sqrt{3};\\ \\pi', { color: K.yellow, size: 1.0 });
    var p1 = S.tex([3.5, 2.9], '\\sqrt{2} = \\tfrac{a}{b}\\ \\text{tối giản} \\Rightarrow a^2 = 2b^2', { color: K.text, size: 0.95 });
    var p2 = S.tex([3.5, 2.3], 'a^2 \\text{ chẵn} \\Rightarrow a = 2c \\Rightarrow b^2 = 2c^2', { color: K.text, size: 0.95 });
    var p3 = S.tex([3.5, 1.7], 'a,\\ b \\text{ cùng chẵn: mâu thuẫn!}', { color: K.red, size: 1.1 });
    var r1 = S.tex([3.5, 2.9], '\\text{hữu tỉ} + \\text{vô tỉ} = \\text{vô tỉ}', { color: K.yellow, size: 1.0 });
    var r2t = S.tex([3.5, 2.3], '3 + \\sqrt{2},\\ 5\\sqrt{2} \\text{ vô tỉ}', { color: K.text, size: 1.0 });
    var r3 = S.tex([3.5, 1.7], '\\sqrt{2} \\cdot \\sqrt{2} = 2 \\text{ hữu tỉ}', { color: K.green, size: 1.0 });

    S.step('Vẽ hình vuông cạnh $1$ và đường chéo $d$ của nó.',
      [S.create(sq), S.create(dg, { delay: 0.8 }), S.write([s1, s2, dl], { delay: 1.2 })]);
    S.step('Theo Pythagore, $d^2 = 1^2 + 1^2 = 2$, nên đường chéo dài $d = \\sqrt{2}$.',
      [S.write(eq), S.write(eq2, { delay: 1 })]);
    S.step('Quay đường chéo xuống trục số: nó chạm trục tại đúng một điểm, $\\sqrt{2} \\approx ' + S.fmt(r2, 4) + '$.',
      [S.fadeOut(sq, { dur: 0.4 }), S.fadeOut([s1, s2, dl], { dur: 0.4 }), S.create(swing, { dur: 1.8 }), S.create(dg2, { delay: 1.4 }), S.fadeIn(pt, { delay: 1.8 })]);
    S.step('Kẹp $\\sqrt{2}$ giữa hai số thập phân gần nhau dần: khoảng kẹp nhỏ lại mãi nhưng không bao giờ trúng.',
      [S.fadeOut([eq, eq2], { dur: 0.4 }), S.lag(S.write(lines), 0.6, 0.5)]);
    S.step('Các chữ số của $\\sqrt{2}$ chạy mãi, <b>không tuần hoàn</b>: đó là <b>số vô tỉ</b>, không viết được thành phân số.',
      [S.write(dig), S.indicate(pt, { delay: 0.6 })]);
    S.step('Số hữu tỉ viết được dưới dạng $\\tfrac{a}{b}$, thập phân hữu hạn hoặc tuần hoàn. Số vô tỉ như $\\sqrt{2}$, $\\pi$ thì không.',
      [S.fadeOut(lines, { dur: 0.4 }), S.fadeOut(dig, { dur: 0.4 }), S.write(q, { delay: 0.5 }), S.write(irr, { delay: 1.4 })]);
    S.step('Vì sao $\\sqrt{2}$ vô tỉ? Giả sử $\\sqrt{2} = \\tfrac{a}{b}$ tối giản, ta suy ra cả $a$ và $b$ đều chẵn: mâu thuẫn.',
      [S.fadeOut([q, irr], { dur: 0.4 }), S.write(p1, { delay: 0.5 }), S.write(p2, { delay: 1.6 }), S.write(p3, { delay: 2.8 })]);
    S.step('<b>Tóm lại:</b> hữu tỉ + vô tỉ luôn vô tỉ; còn vô tỉ × vô tỉ có thể hữu tỉ, như $\\sqrt{2} \\cdot \\sqrt{2} = 2$.',
      [S.fadeOut([p1, p2, p3], { dur: 0.4 }), S.write([r1, r2t, r3], { delay: 0.5 })], { wait: 1.5 });
  }
});
