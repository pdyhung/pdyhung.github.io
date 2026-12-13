/* Hoạt hình ch14 bài 3: rút gọn căn — hình vuông diện tích 72 gồm 36 ô diện tích 2, nên căn 72 = 6 căn 2 */
GeoAnim.register('ch14_rut_gon_can', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var k = 0.5, s2 = Math.sqrt(2), side = 6 * s2 * k, cs = s2 * k, X0 = -7.2, Y0 = -3.0;
    var sqr = S.polygon([[X0, Y0], [X0 + side, Y0], [X0 + side, Y0 + side], [X0, Y0 + side]], { color: K.blue, fill: K.blue, fillOpacity: 0.12, width: 3 });
    var area = S.tex([X0 + side / 2, Y0 + side / 2], '72', { color: K.white, size: 1.6 });
    var sideL = S.tex([X0 + side / 2, Y0 - 0.55], '\\sqrt{72}', { color: K.green, size: 1.05 });
    var cells = [], i, j;
    for (i = 0; i < 6; i++) for (j = 0; j < 6; j++) {
      var cx = X0 + i * cs, cy = Y0 + j * cs;
      cells.push(S.polygon([[cx, cy], [cx + cs, cy], [cx + cs, cy + cs], [cx, cy + cs]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 1.5 }));
    }
    var cellOne = S.polygon([[X0, Y0], [X0 + cs, Y0], [X0 + cs, Y0 + cs], [X0, Y0 + cs]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.55, width: 3 });
    var c1 = S.tex([X0 + cs * 3, Y0 + side + 0.6], '6\\text{ ô, mỗi ô cạnh }\\sqrt{2}', { color: K.yellow, size: 0.95 });
    var q1 = S.tex([2.2, 3.4], '72=36\\cdot 2', { color: K.blue, size: 1.2 });
    var q2 = S.tex([2.2, 2.0], '\\sqrt{72}=\\sqrt{36}\\cdot\\sqrt{2}=6\\sqrt{2}', { color: K.yellow, size: 1.2 });
    var q3 = S.tex([2.2, 0.6], '6\\sqrt2\\approx ' + S.fmt(6 * s2, 3) + '\\;=\\;\\sqrt{72}\\approx ' + S.fmt(Math.sqrt(72), 3), { color: K.muted, size: 0.9 });
    // phần cộng căn đồng dạng
    var UL = 0.85, seg = [], j2;
    for (j2 = 0; j2 < 8; j2++) seg.push(S.segment([-6 + j2 * UL, 2.4], [-6 + (j2 + 1) * UL - 0.06, 2.4], { color: j2 < 3 ? K.blue : K.green, width: 7 }));
    var bl = S.tex([-6 + 1.5 * UL, 3.1], '3\\sqrt{2}', { color: K.blue, size: 1.05 });
    var gl = S.tex([-6 + 5.5 * UL, 3.1], '5\\sqrt{2}', { color: K.green, size: 1.05 });
    var sm = S.tex([0, 1.2], '3\\sqrt2+5\\sqrt2=(3+5)\\sqrt2=8\\sqrt2', { color: K.yellow, size: 1.2 });
    var smn = S.tex([0, 0.2], '3\\sqrt2+5\\sqrt2\\approx ' + S.fmt(3 * s2 + 5 * s2, 3) + '\\;=\\;8\\sqrt2\\approx ' + S.fmt(8 * s2, 3), { color: K.muted, size: 0.9 });
    // trục căn thức
    var r1 = S.tex([0, -1.6], '\\dfrac{6}{\\sqrt3}=\\dfrac{6\\cdot\\sqrt3}{\\sqrt3\\cdot\\sqrt3}=\\dfrac{6\\sqrt3}{3}=2\\sqrt3', { color: K.orange, size: 1.2 });
    var r2 = S.tex([0, -3.4], '\\dfrac{6}{\\sqrt3}\\approx ' + S.fmt(6 / Math.sqrt(3), 3) + ',\\quad 2\\sqrt3\\approx ' + S.fmt(2 * Math.sqrt(3), 3), { color: K.muted, size: 0.9 });
    var t1 = S.tex([0, 3.6], '\\sqrt[n]{a^{n}\\cdot b}=a\\sqrt[n]{b}', { color: K.yellow, size: 1.3 });
    var t2 = S.tex([0, 2.2], '\\sqrt{72}=6\\sqrt2,\\quad \\sqrt[3]{54}=3\\sqrt[3]{2}', { color: K.blue, size: 1.1 });
    var t3 = S.tex([0, 0.8], '\\text{cộng, trừ chỉ khi cùng phần căn}', { color: K.green, size: 1.05 });
    var t4 = S.tex([0, -0.6], '\\text{không để căn ở mẫu}', { color: K.orange, size: 1.05 });

    S.step('$\\sqrt{72}$ là cạnh của hình vuông có diện tích $72$. Con số $8{,}485\\ldots$ khó nhớ — ta tìm dạng gọn hơn.',
      [S.create(sqr, { dur: 1.4 }), S.write(area, { delay: 0.8 }), S.write(sideL, { delay: 1.2 })]);
    S.step('Chia hình vuông thành $6\\times6=36$ ô nhỏ. Mỗi ô có diện tích $2$, tức cạnh $\\sqrt2$; vậy $72=36\\cdot 2$.',
      [S.fadeOut(area, { dur: 0.3 }), S.lag(S.create(cells, { dur: 0.4 }), 0.02, 0.2), S.create(cellOne, { delay: 1.6 }), S.write(q1, { delay: 1.8 })]);
    S.step('Cạnh lớn gồm $6$ cạnh ô, mỗi cạnh $\\sqrt2$. Vậy $\\sqrt{72}=\\sqrt{36}\\cdot\\sqrt2=6\\sqrt2$ — đưa thừa số chính phương ra ngoài.',
      [S.write(c1), S.write(q2, { delay: 1.0 }), S.write(q3, { delay: 2.2 }), S.indicate(sideL, { delay: 1.6, color: K.yellow })]);
    S.step('Cộng, trừ: chỉ cộng được các căn <b>đồng dạng</b>, như $3$ đoạn $\\sqrt2$ cộng $5$ đoạn $\\sqrt2$ được $8$ đoạn $\\sqrt2$.',
      [S.fadeOut([sqr, sideL, c1, q1, q2, q3, cellOne].concat(cells), { dur: 0.5 }), S.lag(S.create(seg, { dur: 0.35 }), 0.15, 0.6), S.write(bl, { delay: 1.2 }), S.write(gl, { delay: 1.8 }), S.write(sm, { delay: 2.4 }), S.write(smn, { delay: 3.2 })]);
    S.step('Căn ở mẫu: nhân cả tử và mẫu với $\\sqrt3$ để mẫu thành số nguyên: $\\dfrac{6}{\\sqrt3}=2\\sqrt3$.',
      [S.write(r1, { delay: 0.3 }), S.write(r2, { delay: 2.0 }), S.indicate(r1, { delay: 2.6 })]);
    S.step('Tổng kết: đưa thừa số ra ngoài, cộng căn đồng dạng, trục căn ở mẫu; luôn kiểm tra bằng số.',
      [S.fadeOut(seg.concat([bl, gl, sm, smn, r1, r2]), { dur: 0.5 }), S.write(t1, { delay: 0.6 }), S.write(t2, { delay: 1.6 }), S.write(t3, { delay: 2.6 }), S.write(t4, { delay: 3.4 }), S.indicate(t1, { delay: 4.4 })], { wait: 1.2 });
  }
});
