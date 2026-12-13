/* Hoạt hình ch06 b1: đọc hồ sơ BT-02 — lưới mặt bằng, cao độ, độ dốc, thứ tự dựng */
GeoAnim.register('ch06_doc_ho_so', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var spans = [10000, 10000, 8000, 8000], B = 11800;
    var total = spans.reduce(function (a, b) { return a + b; }, 0);
    var k = 13.6 / total, x0 = -6.8, yA = -1.3, yB = yA + B * k;
    /* --- mặt bằng --- */
    var xs = [x0], i;
    for (i = 0; i < spans.length; i++) xs.push(xs[i] + spans[i] * k);
    var plan = [], axLab = [], spLab = [];
    plan.push(S.segment([x0 - 0.5, yA], [xs[4] + 0.5, yA], { color: K.muted, width: 2 }));
    plan.push(S.segment([x0 - 0.5, yB], [xs[4] + 0.5, yB], { color: K.muted, width: 2 }));
    axLab.push(S.tex([x0 - 1, yA], 'A', { color: K.teal }), S.tex([x0 - 1, yB], 'B', { color: K.teal }));
    for (i = 0; i < 5; i++) {
      plan.push(S.segment([xs[i], yA - 0.5], [xs[i], yB + 0.5], { color: K.teal, width: 2.5 }));
      axLab.push(S.tex([xs[i], yB + 0.95], String(i + 1), { color: K.teal }));
    }
    for (i = 0; i < 4; i++) spLab.push(S.tex([(xs[i] + xs[i + 1]) / 2, yB + 1.55], S.fmt(spans[i], 0).replace(/(\d)(\d{3})$/, '$1\\,$2'), { color: K.yellow, size: 0.9 }));
    var tot = S.tex([0, -4.3], '10\\,000+10\\,000+8\\,000+8\\,000 = ' + String(total).replace(/(\d)(\d{3})$/, '$1\\,$2') + '\\ \\text{mm}', { color: K.yellow, size: 1 });
    var bdim = S.tex([x0 - 1, (yA + yB) / 2], '11\\,800', { color: K.yellow, size: 0.8 });
    /* --- mặt đứng khung --- */
    var s = 0.8e-3, gy = -4.2, half = 5900, hx = half * s;
    function Y(z) { return gy + z * s; }
    var zs = [0, 400, 5300, 6240], zl = ['\\pm 0.00', '+0.40', '+5.30', '+6.24'], zc = [K.grey, K.blue, K.green, K.orange];
    var lev = [], levT = [];
    zs.forEach(function (z, j) {
      lev.push(S.segment([-7.4, Y(z)], [7.4, Y(z)], { color: zc[j], width: 1.5, dash: 8 }));
      levT.push(S.tex([-7.5, Y(z) + 0.28], zl[j], { color: zc[j], size: 0.8, anchor: 'left' }));
    });
    var colL = S.segment([-hx, Y(400)], [-hx, Y(5300)], { color: K.white, width: 5 });
    var colR = S.segment([hx, Y(400)], [hx, Y(5300)], { color: K.white, width: 5 });
    var rafL = S.segment([-hx, Y(5300)], [0, Y(6240)], { color: K.orange, width: 5 });
    var rafR = S.segment([0, Y(6240)], [hx, Y(5300)], { color: K.orange, width: 5 });
    var rise = 6240 - 5300, pct = rise / half * 100, deg = Math.atan(rise / half) * 180 / Math.PI;
    var dh = S.segment([0, Y(5300)], [hx, Y(5300)], { color: K.yellow, width: 2.5 });
    var dv = S.segment([0, Y(5300)], [0, Y(6240)], { color: K.yellow, width: 2.5 });
    var tH = S.tex([hx / 2, Y(5300) - 0.35], '5\\,900', { color: K.yellow, size: 0.85 });
    var tV = S.tex([0.75, Y(5300) + 0.35], '940', { color: K.yellow, size: 0.85 });
    var tS = S.tex([4.6, 1.95], '\\dfrac{940}{5\\,900} \\approx ' + S.fmt(pct, 1) + '\\,\\% \\;(' + S.fmt(deg, 2) + '^\\circ)', { color: K.yellow, size: 1.05 });
    /* --- hai hướng dựng --- */
    function box(cx, cy, w, h, col) { return S.polygon([[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]], { color: col, fill: col, fillOpacity: 0.12, width: 2.5 }); }
    var bP = box(-3.8, 1.2, 6.4, 3.2, K.muted), bK = box(3.8, 1.2, 6.4, 3.2, K.green);
    var tP1 = S.text([-3.8, 2.2], '<b>PEB Tool</b>', { color: K.muted, size: 1.1 });
    var tP2 = S.text([-3.8, 1.2], 'PEB Member, Knee joint,', { color: K.text, size: 0.85 });
    var tP3 = S.text([-3.8, 0.55], 'Splice, AntiSag', { color: K.text, size: 0.85 });
    var tK1 = S.text([3.8, 2.2], '<b>Component 94</b>', { color: K.green, size: 1.1 });
    var tK2 = S.text([3.8, 1.2], 'cùng liên kết 1068, 93, 200', { color: K.text, size: 0.85 });
    var tK3 = S.text([3.8, 0.55], 'dùng lại được liên kết', { color: K.text, size: 0.85 });
    var pick = S.tex([0, -2.2], '\\text{Khóa chọn } 94', { color: K.yellow, size: 1.3 });
    /* --- thứ tự làm --- */
    var names = ['Lưới, cao độ', 'Nền CAD', 'Work plane', 'Cột, kèo', 'Liên kết', 'Xà gồ, giằng'];
    var bw = 2.3, gap = 0.28, sx = -8 + (16 - (6 * bw + 5 * gap)) / 2 + bw / 2;
    var flow = [], flowT = [], flowA = [];
    names.forEach(function (n, j) {
      var cx = sx + j * (bw + gap);
      flow.push(box(cx, 0, bw, 1.5, K.teal));
      flowT.push(S.text([cx, 0], '<b>' + (j + 1) + '</b> ' + n, { color: K.text, size: 0.62 }));
    });
    var tOrder = S.tex([0, -2.1], '\\text{Làm đúng thứ tự: } \\text{lưu mô hình } 5 \\text{ phút/lần}', { color: K.yellow, size: 1 });

    S.step('Nhà xưởng BT-02 nhìn từ trên xuống: <b>5 trục dọc</b> (1–5) và <b>2 trục ngang</b> (A, B). Đọc bản vẽ trước, dựng sau.',
      [S.lag(S.create(plan, { dur: 0.8 }), 0.12), S.lag(S.write(axLab), 0.1, 1.2)]);
    S.step('Các nhịp $10\\,000 - 10\\,000 - 8\\,000 - 8\\,000$ cộng lại thành nhà dài <b>' + total / 1000 + ' m</b>; nhịp ngang $11\\,800$ mm.',
      [S.lag(S.write(spLab), 0.2), S.write(bdim, { delay: 0.8 }), S.write(tot, { delay: 1.2 })]);
    S.step('Chuyển sang <b>mặt đứng</b> một khung. Cao độ nhập tuyệt đối: $\\pm 0.00$ nền, $+0.40$ mặt bản đế, $+5.30$ nách khung, $+6.24$ đỉnh kèo.',
      [S.fadeOut([plan, axLab, spLab, tot, bdim], { dur: 0.6 }), S.lag(S.create(lev, { dur: 0.7 }), 0.15, 0.7), S.lag(S.write(levT), 0.15, 0.9),
       S.create([colL, colR], { delay: 1.6 }), S.create([rafL, rafR], { delay: 2.2 })], { wait: 0.4 });
    S.step('Mái dốc: lên $940$ trên bề ngang $5\\,900$, tức độ dốc $\\approx ' + S.fmt(pct, 1) + '\\,\\%$, góc $\\approx ' + S.fmt(deg, 2) + '^\\circ$.',
      [S.create([dh, dv]), S.write([tH, tV], { delay: 0.5 }), S.write(tS, { delay: 1 })], { wait: 0.6 });
    S.step('Dựng khung có <b>hai hướng</b>: tiện ích PEB Tool, hoặc component 94 có sẵn của Tekla.',
      [S.fadeOut([lev, levT, colL, colR, rafL, rafR, dh, dv, tH, tV, tS], { dur: 0.6 }), S.create([bP, bK], { delay: 0.7 }), S.write([tP1, tP2, tP3, tK1, tK2, tK3], { delay: 1.1 })]);
    S.step('Khóa chọn <b>94</b>, vì dùng lại được các liên kết 1068 (chân cột), 93 (nách), 200 (đỉnh).',
      [S.indicate(bK, { dur: 1.2 }), S.write(pick, { delay: 0.5 })]);
    S.step('Cuối cùng là <b>thứ tự làm</b>: lưới và cao độ, nền CAD, Work plane, rồi cột kèo, liên kết, xà gồ giằng.',
      [S.fadeOut([bP, bK, tP1, tP2, tP3, tK1, tK2, tK3, pick], { dur: 0.5 }), S.lag(S.create(flow, { dur: 0.6 }), 0.25, 0.6), S.lag(S.write(flowT), 0.25, 0.8)]);
    S.step('<b>Tóm lại:</b> đọc đủ số liệu, đặt Work plane đúng, dựng theo thứ tự và lưu mô hình thường xuyên (5 phút một lần).',
      [S.write(tOrder), S.indicate(flow[3], { delay: 0.6, dur: 1.2 })], { wait: 1.5 });
  }
});
