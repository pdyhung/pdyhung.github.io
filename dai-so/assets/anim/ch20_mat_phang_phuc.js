/* Hoạt hình ch20 bài 2: mặt phẳng phức, cộng (hình bình hành) và trừ số phức */
GeoAnim.register('ch20_mat_phang_phuc', {
  bbox: [-2, 5.4, 10, -2.1], axes: 'numbers', grid: true,
  build: function (S, K) {
    var a1 = 3, b1 = 1, a2 = 1, b2 = 2, sa = a1 + a2, sb = b1 + b2, da = a1 - a2, db = b1 - b2;
    function cx(a, b) { return a + (b < 0 ? ' - ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'i'; }
    var lRe = S.tex([9.5, -0.5], '\\text{Re}', { color: K.muted, size: 0.8, show: true });
    var lIm = S.tex([0.5, 5.1], '\\text{Im}', { color: K.muted, size: 0.8, show: true });
    var v1 = S.arrow([0, 0], [a1, b1], { color: K.blue, width: 3.5 });
    var p1 = S.point([a1, b1], { color: K.blue, r: 6, label: 'z_1', labelDir: [0.1, -0.5] });
    var h1 = S.segment([a1, 0], [a1, b1], { color: K.blue, dash: 6, width: 2 });
    var v2 = S.arrow([0, 0], [a2, b2], { color: K.green, width: 3.5 });
    var p2 = S.point([a2, b2], { color: K.green, r: 6, label: 'z_2', labelDir: [-0.7, 0.2] });
    var h2 = S.segment([a2, 0], [a2, b2], { color: K.green, dash: 6, width: 2 });
    var t1 = S.tex([7.8, 4.4], 'z_1 = ' + cx(a1, b1), { color: K.blue, size: 1.1 });
    var t2 = S.tex([7.8, 3.5], 'z_2 = ' + cx(a2, b2), { color: K.green, size: 1.1 });
    var ts = S.tex([7.8, 2.4], '(' + a1 + '+' + a2 + ') + (' + b1 + '+' + b2 + ')i = ' + cx(sa, sb), { color: K.yellow, size: 1.05 });
    var s1 = S.segment([a1, b1], [sa, sb], { color: K.green, dash: 8, width: 2 });
    var s2 = S.segment([a2, b2], [sa, sb], { color: K.blue, dash: 8, width: 2 });
    var vs = S.arrow([0, 0], [sa, sb], { color: K.yellow, width: 4 });
    var ps = S.point([sa, sb], { color: K.yellow, r: 7, label: 'z_1 + z_2', labelDir: [0.25, 0.3] });
    var vd = S.arrow([a2, b2], [a1, b1], { color: K.red, width: 3.5 });
    var td = S.tex([7.8, 1.3], '(' + a1 + '-' + a2 + ') + (' + b1 + '-' + b2 + ')i = ' + cx(da, db), { color: K.red, size: 1.05 });
    var vd0 = S.arrow([0, 0], [da, db], { color: K.red, width: 3.5, dash: 0 });
    var pd = S.point([da, db], { color: K.red, r: 6, label: 'z_1 - z_2', labelDir: [0.25, -0.5] });
    var td2 = S.tex([7.8, 0.2], '\\overrightarrow{M_2M_1} = z_1 - z_2', { color: K.red, size: 1 });
    var fin = S.tex([7.8, -1.1], '\\text{cộng, trừ = cộng, trừ vectơ}', { color: K.yellow, size: 0.95 });

    S.step('Số phức $z = a + bi$ ứng với <b>điểm</b> $(a;\\, b)$ trên mặt phẳng phức: trục hoành là trục thực, trục tung là trục ảo.',
      [S.create(v1), S.create(h1, { delay: 0.5 }), S.create(p1, { delay: 0.8 }), S.write(t1, { delay: 1 })]);
    S.step('Số phức thứ hai $z_2 = 1 + 2i$ ứng với điểm $(1;\\, 2)$.',
      [S.create(v2), S.create(h2, { delay: 0.5 }), S.create(p2, { delay: 0.8 }), S.write(t2, { delay: 1 })]);
    S.step('Muốn <b>cộng</b>: cộng phần thực với phần thực, phần ảo với phần ảo.',
      [S.write(ts)]);
    S.step('Hình học: dựng <b>hình bình hành</b> trên hai vectơ $z_1$, $z_2$ — đỉnh còn lại chính là tổng $z_1 + z_2$.',
      [S.create([s1, s2]), S.create(vs, { delay: 0.8 }), S.create(ps, { delay: 1.4 }), S.indicate(ps, { delay: 2 })]);
    S.step('<b>Trừ</b>: $z_1 - z_2$ là vectơ đi từ điểm $z_2$ tới điểm $z_1$ (màu đỏ).',
      [S.fadeOut([s1, s2, vs, ps], { dur: 0.6 }), S.create(vd, { delay: 0.7 }), S.write(td, { delay: 1 })]);
    S.step('Dời vectơ ấy về gốc $O$: đầu mút là điểm $' + cx(da, db) + '$, đúng kết quả phép trừ.',
      [S.create(vd0), S.create(pd, { delay: 0.8 }), S.write(td2, { delay: 1 })]);
    S.step('<b>Tổng kết:</b> mỗi số phức là một điểm (vectơ) trên mặt phẳng; cộng, trừ số phức chính là cộng, trừ vectơ.',
      [S.write(fin), S.indicate([vd, vd0], { delay: 0.6 })], { wait: 1.5 });
  }
});
