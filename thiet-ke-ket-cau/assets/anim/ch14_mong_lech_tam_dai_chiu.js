/* Hoạt hình ch14 bài 5: móng lệch tâm, đài cứng tự chịu moment — thép lớp trên đài lớn, thép trên dầm móng không nhỏ hơn 30% */
GeoAnim.register('ch14_mong_lech_tam_dai_chiu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    // ---- số liệu (mm, kN·m, MPa) ----
    var M = 1179, b = 1700, h0 = 950, Rb = 11.5, Rs = 260;
    var am = M * 1e6 / (Rb * b * h0 * h0), xi = 1 - Math.sqrt(1 - 2 * am), As = Rb * b * h0 * xi / Rs;
    var a20 = Math.PI * 400 / 4, a16 = Math.PI * 256 / 4, n = Math.floor(b / 100);
    var A20 = n * a20, A16 = n * a16, Asmin = 0.001 * b * h0, top30 = 0.3 * A20, A25 = 4 * Math.PI * 625 / 4;
    // ---- hình xoay đài ----
    var th = S.value(0), pv = [-5.5, 0.2];
    function R(p) { var a = th.s.v * Math.PI / 180, dx = p[0] - pv[0], dy = p[1] - pv[1]; return [pv[0] + dx * Math.cos(a) - dy * Math.sin(a), pv[1] + dx * Math.sin(a) + dy * Math.cos(a)]; }
    function Rp(pts) { return function () { return pts.map(R); }; }
    var bnd = S.segment([-7.1, -4.0], [-7.1, 4.2], { color: K.white, width: 2, dash: 8 });
    var bndT = S.text([-7.4, -4.75], 'ranh đất', { color: K.muted, size: 0.7, anchor: 'left' });
    var cap1 = S.polygon(Rp(rect(-7.0, -0.4, -4.0, 0.8)), { color: K.grey, fill: K.grey, fillOpacity: 0.25, width: 3 });
    var col1 = S.polygon(Rp(rect(-7.0, 0.8, -6.3, 3.8)), { color: K.white, fill: K.white, fillOpacity: 0.25, width: 2.5 });
    var pil1 = [S.polygon(rect(-6.75, -3.6, -6.25, -0.4), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 }), S.polygon(rect(-4.75, -3.6, -4.25, -0.4), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 })];
    var cap2 = S.polygon(rect(-1.5, -0.4, 1.5, 0.8), { color: K.grey, fill: K.grey, fillOpacity: 0.2, width: 2.5 });
    var col2 = S.polygon(rect(-0.35, 0.8, 0.35, 3.8), { color: K.white, fill: K.white, fillOpacity: 0.25, width: 2.5 });
    var pil2 = [S.polygon(rect(-1.25, -3.6, -0.75, -0.4), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 }), S.polygon(rect(0.75, -3.6, 1.25, -0.4), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 })];
    var beam = S.polygon(function () { var p = R([-4.0, 0.6]), q = R([-4.0, -0.2]); return [p, [-1.5, 0.6], [-1.5, -0.2], q]; }, { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 2.5 });
    var Nar = S.arrow([-6.65, 4.9], [-6.65, 3.9], { color: K.red, width: 4 });
    var NT = S.tex([-6.3, 4.4], 'N,\\ e\\ \\Rightarrow\\ M=Ne', { color: K.red, size: 0.8, anchor: 'left' });
    var rotT = S.text([-5.0, 2.1], 'đài cứng xoay, kéo dầm móng xoay theo', { color: K.yellow, size: 0.7, anchor: 'left' });
    var mD = S.polygon([[-6.3, 0.8], [-6.3, 2.7], [-4.0, 0.8]], { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 2.5 });
    var mDT = S.tex([-3.9, 2.0], 'M\\approx' + M + '\\ \\text{kN}\\cdot\\text{m}', { color: K.purple, size: 0.85, anchor: 'left' });
    var tB = S.text([-2.75, -1.0], 'dầm móng', { color: K.teal, size: 0.7 });
    // ---- công thức ----
    var X = 2.1;
    var g3 = [S.tex([X, 3.9], '\\alpha_m=\\dfrac{M}{R_bbh_0^2}=' + S.fmt(am, 4), { color: K.white, size: 0.9, anchor: 'left' }),
      S.tex([X, 2.4], '\\xi=1-\\sqrt{1-2\\alpha_m}=' + S.fmt(xi, 4), { color: K.white, size: 0.9, anchor: 'left' }),
      S.tex([X, 0.9], 'A_s=\\dfrac{R_bbh_0\\,\\xi}{R_s}\\approx' + S.fmt(As, 0) + '\\ \\text{mm}^2', { color: K.orange, size: 1.0, anchor: 'left' }),
      S.text([X, -0.5], 'B20, CB300-T; b = 1,7 m, h = 1 m, h0 = 0,95 m', { color: K.muted, size: 0.62, anchor: 'left' })];
    // ---- mặt cắt đài (1 m = 3 đơn vị) ----
    var sx0 = 2.4, sy0 = -0.3, sec = S.polygon(rect(sx0, sy0, sx0 + 5.1, sy0 + 3.0), { color: K.grey, fill: K.grey, fillOpacity: 0.15, width: 2.5 });
    var tops = [], bots = [], i;
    for (i = 0; i < n; i++) {
      tops.push(S.circle([sx0 + 0.15 + i * 0.3, sy0 + 2.55], 0.09, { color: K.orange, fill: K.orange, fillOpacity: 0.9, width: 1 }));
      bots.push(S.circle([sx0 + 0.15 + i * 0.3, sy0 + 0.25], 0.075, { color: K.green, fill: K.green, fillOpacity: 0.9, width: 1 }));
    }
    var tT = S.tex([sx0 + 2.55, sy0 + 3.4], '\\Phi20a100:\\ ' + n + '\\times' + S.fmt(a20, 1) + '=' + S.fmt(A20, 0) + '\\ \\text{mm}^2', { color: K.orange, size: 0.8 });
    var bT = S.tex([sx0 + 2.55, sy0 - 0.5], '\\Phi16a100:\\ ' + S.fmt(A16, 0) + '\\ \\text{mm}^2', { color: K.green, size: 0.8 });
    var g5 = [S.tex([X, -1.6], 'A_{s,min}=0{,}1\\%\\,bh_0=' + S.fmt(Asmin, 0) + '\\ \\text{mm}^2', { color: K.yellow, size: 0.85, anchor: 'left' }),
      S.tex([X, -2.7], S.fmt(A16, 0) + '\\ge' + S.fmt(Asmin, 0) + '\\ \\Rightarrow\\ \\text{đạt}', { color: K.green, size: 0.9, anchor: 'left' }),
      S.text([X, -3.6], 'Lớp dưới nhỏ hơn vì moment nhỏ.', { color: K.muted, size: 0.65, anchor: 'left' })];
    var rows = [['\\text{thép trên đài}', A20, K.orange], ['0{,}3\\times\\text{thép trên đài}', top30, K.yellow], ['4\\Phi25\\ \\text{dầm móng}', A25, K.teal]], g6 = [], sc = 0.00093;
    rows.forEach(function (r, k) {
      var y = -1.75 - k * 1.15;
      g6.push(S.tex([X, y + 0.42], r[0] + '=' + S.fmt(r[1], 0) + '\\ \\text{mm}^2', { color: r[2], size: 0.72, anchor: 'left' }));
      g6.push(S.polygon(rect(X, y - 0.15, X + r[1] * sc, y + 0.15), { color: r[2], fill: r[2], fillOpacity: 0.45, width: 2 }));
    });
    var g6ok = S.text([X + 2.2, -4.05], 'đạt: ≥ 30%', { color: K.green, size: 0.75, anchor: 'left' });
    var g7 = [S.text([X, -1.7], 'PP1: dầm móng chịu M,', { color: K.teal, size: 0.75, anchor: 'left' }), S.text([X, -2.35], 'thép trên đài chỉ cấu tạo', { color: K.teal, size: 0.75, anchor: 'left' }),
      S.text([X, -3.2], 'PP2: đài chịu M, thép trên đài lớn,', { color: K.orange, size: 0.75, anchor: 'left' }), S.text([X, -3.85], 'thép trên dầm móng ≥ 30%', { color: K.orange, size: 0.75, anchor: 'left' })];

    S.step('Phương pháp 2: coi đài là <b>khối cứng</b>. Cột lệch tâm đè lên đài, đài xoay, và dầm móng gắn vào đài xoay theo cùng góc nên dầm gần như không còn bị moment lệch tâm.',
      [S.create(bnd), S.fadeIn(bndT, { delay: 0.3 }), S.create(cap1, { delay: 0.4 }), S.lag(pil1.map(function (p) { return S.create(p); }), 0.3, 0.6), S.create(col1, { delay: 1 }),
        S.create([cap2, col2], { delay: 1.2 }), S.lag(pil2.map(function (p) { return S.create(p); }), 0.3, 1.4), S.create(beam, { delay: 1.8 }), S.create(Nar, { delay: 2.2 }), S.write(NT, { delay: 2.5 }),
        S.set(th, { v: 4 }, { dur: 2, delay: 3 }), S.fadeIn(rotT, { delay: 3.2 })], { wait: 1.5 });
    S.step('Đổi lại, moment dồn hết vào đài: biểu đồ moment strip có đỉnh khoảng 1179 kN·m (căng thớ trên) ở phía cột lệch tâm.',
      [S.fadeOut(rotT), S.set(th, { v: 0 }, { dur: 1.2 }), S.create(mD, { delay: 1 }), S.write(mDT, { delay: 1.8 }), S.fadeIn(tB, { delay: 2 })], { wait: 1 });
    S.step('Thép lớp trên đài: $\\alpha_m=' + S.fmt(am, 4) + '$, $\\xi=' + S.fmt(xi, 4) + '$, $A_s\\approx' + S.fmt(As, 0) + '$ mm². Đây là lượng thép <b>rất lớn</b>.',
      [S.write(g3[0]), S.write(g3[1], { delay: 1 }), S.write(g3[2], { delay: 2 }), S.create(g3[3], { delay: 2.5 })], { wait: 1.5 });
    S.step('Chọn $\\Phi20a100$ trên bề rộng 1,7 m: $17$ thanh, $A_s=' + S.fmt(A20, 0) + '$ mm², lớn hơn ' + S.fmt(As, 0) + '. Đạt.',
      [S.fadeOut(g3), S.create(sec, { delay: 0.5 }), S.lag(tops.map(function (c) { return S.create(c, { dur: 0.3 }); }), 0.12, 1), S.write(tT, { delay: 3 })], { wait: 1.5 });
    S.step('Lớp dưới moment nhỏ, nhưng vẫn phải có $A_{s,min}=0{,}1\\%\\,bh_0=' + S.fmt(Asmin, 0) + '$ mm². Chọn $\\Phi16a100$: ' + S.fmt(A16, 0) + ' mm², đạt.',
      [S.lag(bots.map(function (c) { return S.create(c, { dur: 0.3 }); }), 0.1, 0.3), S.write(bT, { delay: 2 }), S.write(g5[0], { delay: 2.2 }), S.write(g5[1], { delay: 3 }), S.create(g5[2], { delay: 3.5 })], { wait: 1.5 });
    S.step('Thép trên <b>dầm móng</b> chỉ cần cấu tạo nhưng không được nhỏ hơn $30\\%$ thép lớp trên đài: $0{,}3\\times' + S.fmt(A20, 0) + '=' + S.fmt(top30, 0) + '$ mm². Ví dụ $4\\Phi25$ có ' + S.fmt(A25, 0) + ' mm², đạt.',
      [S.fadeOut(g5), S.fadeIn(g6, { delay: 0.6 }), S.fadeIn(g6ok, { delay: 2 })], { wait: 1.5 });
    S.step('<b>So sánh hai cách:</b> cả khối móng cùng chịu moment lệch tâm, chỉ khác ai gánh. Thép dầm móng và thép đài luôn phải bố trí tương ứng với nhau.',
      [S.fadeOut([g6, g6ok]), S.fadeIn(g7, { delay: 0.6 }), S.indicate(tT, { delay: 1.5 })], { wait: 2 });
  }
});
