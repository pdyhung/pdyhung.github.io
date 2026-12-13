/* Hoạt hình ch04: end plate 144 — bản mã PL-140X260X10 = tổng khoảng cách bu lông */
GeoAnim.register('ch04_dam_vao_canh_cot_144', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var k = 0.022, cx = -3.2, cy = 0.4, Wp = 140, Hp = 260, d = 20;
    var vs = [65, 60, 60, 75], hs = [40, 60, 40];
    var top = cy + Hp / 2 * k, left = cx - Wp / 2 * k;
    function P(x, y) { return [left + x * k, top - y * k]; } /* x,y tính bằng mm từ góc trên trái bản mã */
    var H = vs.reduce(function (a, b) { return a + b; }, 0), W = hs.reduce(function (a, b) { return a + b; }, 0);
    var tv = S.value(0);
    var flange = S.polygon([[cx - 2.0, cy - 3.1], [cx + 2.0, cy - 3.1], [cx + 2.0, cy + 3.8], [cx - 2.0, cy + 3.8]], { color: K.muted, fill: K.muted, fillOpacity: 0.12, width: 2 });
    var lfl = S.text([cx, cy + 4.25], 'cánh cột', { color: K.muted, size: 0.85 });
    var plate = S.polygon(function () { var s = tv.s.v * 0.9; return [P(0, 0), P(W, 0), P(W, H), P(0, H)].map(function (p) { return [p[0], p[1] + s]; }); },
      { color: K.yellow, fill: K.yellow, fillOpacity: 0.14, width: 3 });
    var lplate = S.tex([cx, cy + 3.5], '\\text{bản mã đầu}', { color: K.yellow, size: 0.85 });
    var bx = [hs[0], hs[0] + hs[1]], by = [vs[0], vs[0] + vs[1], vs[0] + 2 * vs[1]];
    var bolts = [];
    by.forEach(function (y) { bx.forEach(function (x) { bolts.push(S.circle(P(x, y), (d + 2) / 2 * k, { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 3 })); }); });
    var lhole = S.tex([3.9, 3.4], '6 \\text{ lỗ } \\varnothing' + (d + 2) + '\\;(\\text{M}' + d + ' + 2)', { color: K.orange, size: 1.0 });
    /* kích thước đứng (xanh dương) */
    var xv = left - 0.6, vd = [], ycum = [0, vs[0], vs[0] + vs[1], vs[0] + 2 * vs[1], H];
    for (var i = 0; i < 4; i++) {
      var a = P(0, ycum[i])[1], b = P(0, ycum[i + 1])[1];
      vd.push(S.segment([xv, a], [xv, b], { color: K.blue, width: 2 }));
      vd.push(S.tex([xv - 0.5, (a + b) / 2], String(vs[i]), { color: K.blue, size: 0.7 }));
    }
    var eqH = S.tex([4.3, 2.4], '65 + 2\\cdot 60 + 75 = ' + H, { color: K.blue, size: 1.1 });
    var lH = S.tex([left + W * k + 0.55, cy], H, { color: K.yellow, size: 0.9 });
    var segH = S.segment([left + W * k + 0.25, top], [left + W * k + 0.25, top - H * k], { color: K.yellow, width: 2 });
    /* kích thước ngang (xanh lá) */
    var yh = top - H * k - 0.5, hd = [], xcum = [0, hs[0], hs[0] + hs[1], W];
    for (var j = 0; j < 3; j++) {
      var p = P(xcum[j], 0)[0], q = P(xcum[j + 1], 0)[0];
      hd.push(S.segment([p, yh], [q, yh], { color: K.green, width: 2 }));
      hd.push(S.tex([(p + q) / 2, yh - 0.35], String(hs[j]), { color: K.green, size: 0.7 }));
    }
    var eqW = S.tex([4.3, 1.2], '2\\cdot 40 + 60 = ' + W, { color: K.green, size: 1.1 });
    var size = S.tex([4.3, -0.1], '\\text{PL-}' + W + '\\times' + H + '\\times 10', { color: K.yellow, size: 1.15 });
    var chk1 = S.tex([4.3, -1.3], '40 \\ge 1{,}5\\cdot' + d + ' = ' + 1.5 * d, { color: K.orange, size: 0.95 });
    var chk2 = S.tex([4.3, -2.2], '60 \\ge 2{,}5\\cdot' + d + ' = ' + 2.5 * d, { color: K.purple, size: 0.95 });
    var okk = S.tex([4.3, -3.1], '\\text{đạt cả hai ngưỡng}', { color: K.green, size: 0.9 });
    var topLbl = S.tex([4.3, -4.0], '\\text{sai Top} \\Rightarrow \\text{bản mã lệch lên}', { color: K.red, size: 0.9 });
    var name = S.tex([4.3, 4.5], '\\text{144-H250}', { color: K.yellow, size: 1.2 });

    S.step('Nhìn thẳng vào <b>cánh cột</b>: bản mã đầu hàn vào đầu dầm sẽ nằm áp lên mặt cánh cột và bắt bu lông xuyên qua.',
      [S.create(flange), S.write(lfl, { delay: 0.5 }), S.create(plate, { delay: 0.8, dur: 1.4 }), S.write(lplate, { delay: 1.5 })]);
    S.step('Bu lông M20 cấp 8.8XOX, dung sai 2 mm nên lỗ khoét <b>Ø22</b>. Nhóm gồm 3 hàng × 2 cột = <b>6</b> bu lông.',
      [S.lag(S.create(bolts, { dur: 0.6 }), 0.15), S.write(lhole, { delay: 1.2 })]);
    S.step('Theo phương đứng, bản vẽ ghi các khoảng cách <b>65 – 60 – 60 – 75</b> (mm).',
      [S.lag(S.create(vd, { dur: 0.6 }), 0.12)]);
    S.step('Cộng lại: chiều cao bản mã $H = 65 + 2\\cdot 60 + 75 = ' + H + '$ mm — không có ô nào để nhập 260, Tekla tự tính.',
      [S.create(segH), S.write(lH, { delay: 0.4 }), S.write(eqH, { delay: 0.6 })]);
    S.step('Theo phương ngang: <b>40 – 60 – 40</b>, nên bề rộng $W = 2\\cdot 40 + 60 = ' + W + '$ mm.',
      [S.lag(S.create(hd, { dur: 0.6 }), 0.12), S.write(eqW, { delay: 1.0 })]);
    S.step('Bản mã là <b>PL-' + W + 'X' + H + 'X10</b>. Kiểm tra khoảng cách: mép $40 \\ge 1{,}5d = ' + 1.5 * d + '$ và giữa hai bu lông $60 \\ge 2{,}5d = ' + 2.5 * d + '$.',
      [S.write(size), S.write(chk1, { delay: 0.8 }), S.write(chk2, { delay: 1.4 }), S.write(okk, { delay: 2 })]);
    S.step('Lỗi hay gặp: nhập sai trường <b>Top</b> thì bản mã bị đẩy lệch so với nhóm bu lông. Nhập đúng thì khít trở lại.',
      [S.write(topLbl), S.tween(function (t) { tv.s.v = Math.sin(t * Math.PI) * 1; }, { dur: 2.4, ease: 'linear', delay: 0.4 }), S.indicate(plate, { delay: 0.4, dur: 1.5, color: K.red })]);
    S.step('<b>Tổng kết:</b> $H = e_t + (n-1)s + e_b$, $W = 2e + (n_c-1)s_c$. Lưu thành <b>144-H250</b> rồi sao chép sang các nút giống nhau.',
      [S.write(name), S.indicate(plate, { dur: 1.2 }), S.indicate(size, { delay: 0.3 })], { wait: 1.5 });
  }
});
