/* Hoạt hình ch06 b6: sàn thao tác — giằng chữ V L50, Bolted gusset, Custom component LKG, cầu thang 11 bậc */
GeoAnim.register('ch06_san_thao_tac_giang_v', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 500, gy = -4.7, zb = 2600, zs = 2750;
    var yb = gy + zb / s, yT = gy + zs / s, bd = 200 / s;
    function R(x0, y0, x1, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    var ground = S.segment([-7.5, gy], [7.2, gy], { color: K.grey, width: 2 });
    var c1x = -5.5, c2x = -1.5, hw = 0.1;
    var cols = [c1x, c2x].map(function (x) { return R(x - hw, gy, x + hw, yb - bd, { color: K.white, fill: K.white, fillOpacity: 0.3, width: 2.5 }); });
    var beam = R(c1x - 1.6, yb - bd, c2x + 1.4, yb, { color: K.green, fill: K.green, fillOpacity: 0.5, width: 2.5 });
    var tZ = S.tex([-7.3, yb + 0.35], '+2.60', { color: K.green, size: 0.85, anchor: 'left' });
    var tC = S.tex([c1x - 0.6, gy + 1.2], 'H150', { color: K.text, size: 0.85, anchor: 'right' });
    var tB = S.tex([c2x + 0.9, yb + 0.4], 'H200', { color: K.green, size: 0.85 });
    var a = 700 / s, L = Math.sqrt(2) * 700, vy = yb - bd - a;
    function brace(cx, sg, o) { return S.segment([cx + sg * a, yb - bd], [cx, vy], o); }
    var bo = { color: K.orange, width: 4 };
    var V1 = [brace(c1x, -1, bo), brace(c1x, 1, bo)], V2 = [brace(c2x, -1, bo), brace(c2x, 1, bo)];
    var dH = [S.arrow([c1x, vy - 0.45], [c1x + a, vy - 0.45], { color: K.yellow, width: 2 }), S.arrow([c1x + a, vy - 0.45], [c1x, vy - 0.45], { color: K.yellow, width: 2 })];
    var tH = S.tex([c1x + a / 2, vy - 0.9], '700', { color: K.yellow, size: 0.85 });
    var dV = [S.arrow([c1x + a + 0.4, yb - bd], [c1x + a + 0.4, vy], { color: K.yellow, width: 2 }), S.arrow([c1x + a + 0.4, vy], [c1x + a + 0.4, yb - bd], { color: K.yellow, width: 2 })];
    var tV = S.tex([c1x + a + 0.95, (yb - bd + vy) / 2], '700', { color: K.yellow, size: 0.85 });
    var tL = S.tex([-7.4, 3.7], 'L = \\sqrt{700^2+700^2} \\approx ' + S.fmt(L, 1) + '\\ \\text{mm}\\ (45^\\circ,\\ 1{:}1)', { color: K.orange, size: 0.85, anchor: 'left' });
    var A = 6 * (2 * 50 - 6), kgL = A * 7850e-6, kg2 = 2 * L / 1000 * kgL;
    var tM = S.tex([-7.4, 2.9], 'L50{\\times}6:\\ ' + S.fmt(kgL, 2) + '\\ \\text{kg/m};\\quad 2\\ \\text{thanh} \\approx ' + S.fmt(kg2, 2) + '\\ \\text{kg}', { color: K.text, size: 0.8, anchor: 'left' });
    /* gusset + bu lông */
    var g1 = S.polygon([[c1x - 0.35, vy + 0.1], [c1x + 0.35, vy + 0.1], [c1x, vy - 0.35]], { color: K.blue, fill: K.blue, fillOpacity: 0.7, width: 2 });
    var bl = [], sg, j;
    [c1x, c2x].forEach(function (cx) { [-1, 1].forEach(function (sgn) { [0.35, 0.7].forEach(function (f) { bl.push(S.point([cx + sgn * a * f, vy + (yb - bd - vy) * f], { color: K.yellow, r: 5 })); }); }); });
    var g2 = S.polygon([[c2x - 0.35, vy + 0.1], [c2x + 0.35, vy + 0.1], [c2x, vy - 0.35]], { color: K.blue, fill: K.blue, fillOpacity: 0.7, width: 2 });
    var tG = S.tex([-7.4, 3.3], '\\text{Bolted gusset (11): bản mã + } 2 \\text{ bu lông M16 mỗi thanh}', { color: K.blue, size: 0.8, anchor: 'left' });
    var node = R(c1x - a - 0.3, vy - 0.5, c1x + a + 0.3, yb + 0.05, { color: K.yellow, width: 2.5, dash: 8 });
    var tLKG = S.tex([-4.6, yb + 1.4], '\\text{Custom component: LKG}', { color: K.yellow, size: 0.85 });
    /* thang: 11 bậc, rise 250, tread 250 */
    var n = 11, R0 = zs / n, T = 250, sx = 0.6;
    var pts = [[sx, yT]], px = sx, py = yT;
    for (j = 0; j < n; j++) { px += T / s; pts.push([px, py]); py -= R0 / s; pts.push([px, py]); }
    var steps = S.polyline(pts, { color: K.teal, width: 3 });
    var lim = S.segment([sx, yT], [sx + n * T / s, gy], { color: K.purple, width: 4 });
    var strL = Math.sqrt(zs * zs + (n * T) * (n * T)), ang = Math.atan2(zs, n * T) * 180 / Math.PI;
    var tR = S.tex([sx + 4.5, yT - 0.2], 'R = \\dfrac{2\\,750}{11} = ' + S.fmt(R0, 0), { color: K.teal, size: 0.85 });
    var tA = S.tex([sx + 5.1, gy + 0.7], S.fmt(ang, 0) + '^\\circ', { color: K.orange, size: 0.85 });
    var tS = S.tex([7.6, 2.0], '\\text{limon C200: } \\sqrt{2\\,750^2+2\\,750^2} \\approx ' + S.fmt(strL, 1) + '\\ \\text{mm}', { color: K.purple, size: 0.8, anchor: 'right' });
    var tSum = S.tex([4.2, 3.2], 'L50 \\ \\to\\ 11 \\ \\to\\ LKG', { color: K.yellow, size: 1.05 });
    var nodeAll = [V1, dH, tH, dV, tV, tL, tM];

    S.step('Sàn thao tác nhỏ cạnh nhà xưởng: hai cột <b>H150</b> đỡ dầm <b>H200</b> ở cao độ $+2.60$.',
      [S.create(ground), S.create(cols, { delay: 0.3 }), S.create(beam, { delay: 1 }), S.write([tZ, tC, tB], { delay: 1.6 })]);
    S.step('Giữa cột và dầm là giằng <b>chữ V</b> bằng hai thanh L50: mỗi thanh lệch $700$ ngang và $700$ đứng, tức dốc $1{:}1$.',
      [S.create(V1, { dur: 1 }), S.create([dH, dV], { delay: 1 }), S.write([tH, tV], { delay: 1.5 })]);
    S.step('Hai cạnh bằng nhau nên thanh dài $\\sqrt{2}\\cdot700 \\approx ' + S.fmt(L, 1) + '$ mm, nghiêng $45^\\circ$; hai thanh nặng $\\approx ' + S.fmt(kg2, 2) + '$ kg.',
      [S.write(tL), S.write(tM, { delay: 1 })], { wait: 0.6 });
    S.step('Đầu thanh gắn vào cột bằng component <b>Bolted gusset (11)</b>: một bản mã và 2 bu lông trên mỗi thanh.',
      [S.fadeOut([dH, tH, dV, tV, tL, tM], { dur: 0.5 }), S.create(g1, { delay: 0.5 }), S.lag(S.create(bl.slice(0, 4)), 0.2, 0.8), S.write(tG, { delay: 1.2 })]);
    S.step('Nút giằng giống nhau ở mọi cột nên gom thành <b>Custom component LKG</b>, rồi gọi lại cho cột còn lại thay vì làm từng nút.',
      [S.create(node, { dur: 0.8 }), S.write(tLKG, { delay: 0.6 }), S.create(V2, { delay: 1.8 }), S.create(g2, { delay: 2 }), S.lag(S.create(bl.slice(4)), 0.2, 2.2)], { wait: 0.6 });
    S.step('Cầu thang: cao $2\\,750$ chia $11$ bậc, mỗi bậc cao $' + S.fmt(R0, 0) + '$, mặt bậc $250$, nên dốc $' + S.fmt(ang, 0) + '^\\circ$. Limon C200 dài $\\approx ' + S.fmt(strL, 1) + '$ mm.',
      [S.fadeOut([tG, tLKG, node], { dur: 0.5 }), S.create(steps, { delay: 0.6, dur: 1.6 }), S.create(lim, { delay: 1.6 }), S.write([tR, tA], { delay: 2.2 }), S.write(tS, { delay: 2.6 })], { wait: 0.6 });
    S.step('<b>Ghi nhớ:</b> giằng V L50 dốc $1{:}1$ gắn bằng gusset 11, gom nút lặp thành Custom component, và thang chia bậc đều nhau.',
      [S.write(tSum), S.indicate([V1, V2, steps], { delay: 0.6, dur: 1.2 })], { wait: 1.5 });
  }
});
