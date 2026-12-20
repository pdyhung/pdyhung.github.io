/* Ba vòng Mohr từ ba mẫu CD (sét nửa cứng lớp 5: c′ = 30, φ′ = 24°; đơn vị đồ thị 100 kN/m²) → đường bao và c′, φ′ */
GeoAnim.register('ch08_vong_mohr_ba_mau', {
  bbox: [-1.3, 5.4, 9.7, -2.4],
  build: function (S, K) {
    var c = 0.3, ph = 24 * Math.PI / 180, kp = Math.pow(Math.tan(Math.PI / 4 + ph / 2), 2), s3 = [1, 2, 3], s1 = s3.map(function (v) { return Math.round((v * kp + 2 * c * Math.sqrt(kp)) * 100) / 100; });
    var ax = S.arrow([-0.4, 0], [9.4, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, -0.3], [0, 5.0], { color: K.grey, width: 2 });
    var tx = S.tex([9.2, -0.45], "\\sigma'", { color: K.grey }), ty = S.tex([0.35, 4.85], '\\tau', { color: K.grey });
    var cols = [K.blue, K.green, K.orange], vs = s3.map(function () { return S.value(0.001); });
    var circ = s3.map(function (a, i) {
      return S.polyline(function () { var o = [], R = (s1[i] - a) / 2 * vs[i].s.v, m = a + R; for (var j = 0; j <= 60; j++) { var t = Math.PI * j / 60; o.push([m + R * Math.cos(t), R * Math.sin(t)]); } return o; }, { color: cols[i], width: 4 });
    });
    var lab = s3.map(function (a, i) { return S.tex([a, -0.45], "\\sigma'_3", { color: cols[i], size: 0.85 }); });
    var lab1 = s3.map(function (a, i) { return S.tex([s1[i], -1.0], "\\sigma'_{1f}", { color: cols[i], size: 0.85 }); });
    var pts = s3.map(function (a, i) { return S.point([(a + s1[i]) / 2, (s1[i] - a) / 2], { color: K.yellow, r: 6 }); });
    var env = S.segment([0, c], [9.0, c + 9.0 * Math.tan(ph)], { color: K.red, width: 3 });
    var tEnv = S.tex([4.0, 4.75], "\\tau_f = c' + \\sigma'\\tan\\varphi'", { color: K.red, size: 0.9, anchor: 'left' });
    var pc = S.point([0, c], { color: K.red, r: 6 }), tc = S.tex([-0.5, c + 0.4], "c'", { color: K.red });
    var ang = S.angle([2.5, c], [0, c], [2.5, c + 2.5 * Math.tan(ph)], { r: 1.6, color: K.red, label: "\\varphi'" });
    var hz = S.segment([0, c], [3.2, c], { color: K.red, dash: 6, width: 1.5 });
    var sT = (function () { var m = 0, i; var sx = 0, sy = 0, sxx = 0, sxy = 0; s3.forEach(function (a, i) { var s = (a + s1[i]) / 2, t = (s1[i] - a) / 2; sx += s; sy += t; sxx += s * s; sxy += s * t; }); var b = (3 * sxy - sx * sy) / (3 * sxx - sx * sx), aa = (sy - b * sx) / 3, p = Math.asin(b); return { phi: p * 180 / Math.PI, c: aa / Math.cos(p) * 100 }; })();
    var res = S.tex([4.0, -1.85], "\\sin\\varphi' = \\tan\\alpha,\\quad c' = \\dfrac{a}{\\cos\\varphi'} \\Rightarrow \\varphi' = " + S.fmt(sT.phi, 1) + "^\\circ,\\ c' = " + S.fmt(sT.c, 1), { color: K.yellow, size: 0.9 });
    S.step('Ba mẫu sét nửa cứng cùng chế độ thoát nước, nén ở ba áp lực buồng khác nhau. Trục ngang là $\\sigma\'$, trục đứng là $\\tau$ (đơn vị 100 kN/m²).', [S.create([ax, ay]), S.write([tx, ty], { delay: 0.5 })]);
    S.step('Mẫu 1: giữ $\\sigma\'_3 = 100$ kN/m², tăng $\\sigma\'_1$ cho đến khi mẫu phá hoại. Vòng Mohr to dần đến $\\sigma\'_{1f}$.', [S.show(circ[0]), S.fadeIn(lab[0]), S.set(vs[0], { v: 1 }, { dur: 2 }), S.fadeIn(lab1[0], { delay: 1.5 })]);
    S.step('Mẫu 2 và mẫu 3 làm tương tự, ở $\\sigma\'_3 = 200$ và $300$ kN/m². Áp lực buồng lớn thì vòng phá hoại lớn hơn.', [S.show([circ[1], circ[2]]), S.fadeIn([lab[1], lab[2]]), S.set(vs[1], { v: 1 }, { dur: 2 }), S.set(vs[2], { v: 1 }, { dur: 2, delay: 1.2 }), S.fadeIn([lab1[1], lab1[2]], { delay: 2.5 })]);
    S.step('Mỗi vòng ứng với một lần phá hoại. Mọi vòng cùng chạm một <b>đường bao</b> Mohr–Coulomb.', [S.create(env, { dur: 1.5 }), S.write(tEnv, { delay: 1 })]);
    S.step('Điểm cắt trục $\\tau$ là lực dính $c\'$. Góc nghiêng của đường so với phương ngang là góc ma sát trong $\\varphi\'$.', [S.create(pc), S.write(tc), S.create(hz), S.create(ang, { delay: 0.5 })]);
    S.step('Cách tính tay chính xác hơn: lấy đỉnh vòng $(s, t)$ với $s = (\\sigma_1+\\sigma_3)/2$, $t = (\\sigma_1-\\sigma_3)/2$ rồi hồi quy đường thẳng qua ba điểm.', [S.create(pts, { dur: 1.2 }), S.indicate(pts, { delay: 1.2 })]);
    S.step('Từ hệ số góc và tung độ gốc của đường thẳng $t = a + s\\tan\\alpha$ suy ra $\\varphi\'$ và $c\'$. Kết quả khớp với số liệu đã dùng để tạo mẫu.', [S.write(res), S.indicate(env, { delay: 0.8 })], { wait: 1.2 });
  }
});
