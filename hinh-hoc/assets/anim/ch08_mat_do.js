/* Hoạt hình ch08: mật độ theo diện tích và thể tích */
GeoAnim.register('ch08_mat_do', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
  var PI = Math.PI;
  function proj(o, k) { var c = Math.cos(0.62) * k, s = Math.sin(0.62) * k; return function (x, y, z) { return [o[0] + x + c * y, o[1] + z + s * y]; }; }
  function ell(c, rx, ry, t0, t1, n) { var a = [], i, t; for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; a.push([c[0] + rx * Math.cos(t), c[1] + ry * Math.sin(t)]); } return a; }
  var tx = 0.0;
  /* mật độ theo diện tích: mỗi chấm = 1000 người */
  var kA = 6, kB = 2, nA = 12, nB = 6;
  var sA = Math.sqrt(kA) * 1.5, sB = Math.sqrt(kB) * 1.5, cA = [-5.5, 0.2], cB = [-2.5, 0.2], yb = -2.0;
  function sq(c, s) { return [[c[0] - s / 2, yb], [c[0] + s / 2, yb], [c[0] + s / 2, yb + s], [c[0] - s / 2, yb + s]]; }
  var qA = S.polygon(sq(cA, sA), { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.12 });
  var qB = S.polygon(sq(cB, sB), { color: K.orange, width: 3, fill: K.orange, fillOpacity: 0.12 });
  function dots(c, s, cols, rows, col) {
    var arr = [], i, j;
    for (i = 0; i < cols; i++) for (j = 0; j < rows; j++) arr.push(S.point([c[0] - s / 2 + s * (i + 0.5) / cols, yb + s * (j + 0.5) / rows], { color: col, r: 5 }));
    return arr;
  }
  var dA = dots(cA, sA, 4, 3, K.blue), dB = dots(cB, sB, 3, 2, K.orange);
  var lA = S.tex([cA[0], yb - 0.5], 'A:\\ ' + kA + '\\ \\text{km}^2', { color: K.blue, size: 0.9 });
  var lB = S.tex([cB[0], yb - 0.5], 'B:\\ ' + kB + '\\ \\text{km}^2', { color: K.orange, size: 0.9 });
  var legend = S.text([-3.6, 3.7], 'Mỗi chấm là $1000$ người', { color: K.muted, size: 0.95 });
  var dA2 = S.tex([-0.6, 2.6], '\\text{A: } \\dfrac{12\\,000}{6} = ' + (nA * 1000 / kA) + '\\ \\text{người/km}^2', { color: K.blue, size: 1.05, anchor: 'left' });
  var dB2 = S.tex([-0.6, 1.0], '\\text{B: } \\dfrac{6\\,000}{2} = ' + (nB * 1000 / kB) + '\\ \\text{người/km}^2', { color: K.orange, size: 1.05, anchor: 'left' });
  var dC = S.text([-0.6, -0.4], 'B đông đúc hơn, dù ít người hơn!', { color: K.yellow, anchor: 'left' });
  /* mật độ theo thể tích */
  var tkx = [-7.2, -3.4], ty0 = -4.4, ys = -1.4, s = 2.2;
  var water = S.polygon([[tkx[0], ty0], [tkx[1], ty0], [tkx[1], ys], [tkx[0], ys]], { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.25 });
  var tank = S.polyline([[tkx[0], ys + 1.8], [tkx[0], ty0], [tkx[1], ty0], [tkx[1], ys + 1.8]], { color: K.white, width: 3 });
  var surf = S.segment([tkx[0], ys], [tkx[1], ys], { color: K.blue, width: 2, dash: 6 });
  var by = S.value(1.2), bx = -5.3;
  var Dw = 0.6, Wd = 1.0;
  var wood = S.polygon(function () { var y = by.s.v; return [[bx - s / 2, y], [bx + s / 2, y], [bx + s / 2, y + s], [bx - s / 2, y + s]]; }, { color: K.orange, width: 3, fill: K.orange, fillOpacity: 0.5 });
  var vW = 10 * 10 * 10, mW = 0.6 * vW;
  var w1 = S.tex([-2.6, 3.3], 'V = 10^3 = ' + vW + '\\ \\text{cm}^3', { color: K.white, size: 1.05, anchor: 'left' });
  var w2 = S.tex([-2.6, 2.1], 'm = D \\cdot V = 0{,}6 \\cdot ' + vW + ' = ' + mW + '\\ \\text{g}', { color: K.yellow, size: 1.05, anchor: 'left' });
  var w3 = S.tex([-2.6, 0.7], '0{,}6 < 1 \\Rightarrow \\text{nổi, } 60\\%\\ \\text{chìm}', { color: K.green, size: 1.05, anchor: 'left' });
  var Dfe = 7.87, rr = 2, vFe = 4 / 3 * Math.PI * rr * rr * rr, mFe = Dfe * vFe;
  var sy = S.value(1.8), sr = 0.9;
  var iron = S.circle(function () { return [bx, sy.s.v]; }, sr, { color: K.purple, width: 3, fill: K.purple, fillOpacity: 0.5 });
  var f1 = S.tex([-2.6, 3.3], 'V = \\tfrac43 \\pi \\cdot 2^3 \\approx ' + S.fmt(vFe, 2) + '\\ \\text{cm}^3', { color: K.white, size: 1.05, anchor: 'left' });
  var f2 = S.tex([-2.6, 2.1], 'm = 7{,}87 \\cdot ' + S.fmt(vFe, 2) + ' \\approx ' + S.fmt(mFe, 1) + '\\ \\text{g}', { color: K.yellow, size: 1.05, anchor: 'left' });
  var f3 = S.tex([-2.6, 0.7], '7{,}87 > 1 \\Rightarrow \\text{chìm}', { color: K.red, size: 1.1, anchor: 'left' });
  var r1 = S.tex([-2.6, -0.6], 'D < 1:\\ \\text{nổi}', { color: K.green, size: 1.05, anchor: 'left' });
  var r2 = S.tex([-2.6, -1.7], 'D = 1:\\ \\text{lơ lửng}', { color: K.yellow, size: 1.05, anchor: 'left' });
  var r3 = S.tex([-2.6, -2.8], 'D > 1:\\ \\text{chìm}', { color: K.red, size: 1.05, anchor: 'left' });
  var fm = S.tex([-2.6, 3.3], 'D = \\dfrac{m}{V}, \\quad m = D \\cdot V, \\quad V = \\dfrac{m}{D}', { color: K.white, size: 1.05, anchor: 'left' });

  S.step('Hai khu vực: $A$ rộng $6$ km² có $12\\,000$ người, $B$ rộng $2$ km² có $6\\,000$ người. Mỗi chấm là $1000$ người. Khu nào đông đúc hơn?',
    [S.create([qA, qB]), S.lag(dA.map(function (p) { return S.create(p); }), 0.08, 0.5), S.lag(dB.map(function (p) { return S.create(p); }), 0.08, 0.9), S.write([lA, lB, legend], { delay: 1.5 })]);
  S.step('So sánh bằng <b>mật độ</b> = số lượng chia cho diện tích. A có $2000$ người/km², B có $3000$ người/km²: chấm ở B dày hơn.',
    [S.write(dA2), S.write(dB2, { delay: 1.5 }), S.write(dC, { delay: 3 }), S.indicate(qB, { delay: 3 })]);
  S.step('Với vật rắn, mật độ là <b>khối lượng riêng</b> $D = \\dfrac{m}{V}$. Khúc gỗ lập phương cạnh $10$ cm có $D = 0{,}6$ g/cm³ nên $m = 600$ g.',
    [S.fadeOut([qA, qB, lA, lB, legend, dA2, dB2, dC].concat(dA, dB), { dur: 0.6 }), S.create([tank, surf], { delay: 0.7 }), S.fadeIn(water, { delay: 0.7 }), S.fadeIn(wood, { delay: 1 }), S.write([w1, w2], { delay: 1.6 })]);
  S.step('Thả vào nước ($D = 1$ g/cm³): vì $0{,}6 < 1$, khúc gỗ <b>nổi</b>, phần chìm chiếm $\\dfrac{0{,}6}{1} = 60\\%$ thể tích.',
    [S.set(by, { v: ys - Dw * s * Wd }, { dur: 2.6, ease: 'out' }), S.write(w3, { delay: 2.4 })], { wait: 0.5 });
  S.step('Quả cầu sắt đặc bán kính $2$ cm có $D = 7{,}87$ g/cm³: $V = \\tfrac43 \\pi \\cdot 2^3 \\approx ' + S.fmt(vFe, 2) + '$ cm³, nặng $m \\approx ' + S.fmt(mFe, 1) + '$ g. Thả vào nước thì sao?',
    [S.fadeOut([wood, w1, w2, w3], { dur: 0.6 }), S.fadeIn(iron, { delay: 0.7 }), S.write([f1, f2], { delay: 1 })]);
  S.step('Vì $7{,}87 > 1$ nên quả cầu sắt <b>chìm</b> xuống đáy.',
    [S.set(sy, { v: ty0 + sr }, { dur: 2.2, ease: 'inOut' }), S.write(f3, { delay: 1.8 }), S.indicate(f3, { delay: 2.4 })], { wait: 0.5 });
  S.step('<b>Tổng kết:</b> so với nước ($1$ g/cm³): $D < 1$ thì nổi, $D = 1$ thì lơ lửng, $D > 1$ thì chìm.',
    [S.fadeOut([iron, f1, f2, f3], { dur: 0.6 }), S.write(fm, { delay: 0.7 }), S.write([r1, r2, r3], { delay: 1.4 }), S.indicate(fm, { delay: 2.5 })], { wait: 1 });
  }
});
