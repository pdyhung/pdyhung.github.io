/* Hoạt hình ch06 bài 3: tính thép dọc dầm 200x400 — cân bằng C = T, alpha_m, xi, As, Mn theo số thanh, điều kiện xi <= xi_R */
GeoAnim.register('ch06_tinh_thep_doc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var b = 200, h = 400, a = 40, h0 = h - a, Rb = 11.5, Rs = 260, M = 79, d = 16, Es = 200000;
    var Ab = Math.PI * d * d / 4;
    function xOf(n) { return Rs * n * Ab / (Rb * b); }
    function Mn(n) { var x = xOf(n); return Rs * n * Ab * (h0 - x / 2) / 1e6; }
    var am = M * 1e6 / (Rb * b * h0 * h0), xi = 1 - Math.sqrt(1 - 2 * am), As = Rb * b * xi * h0 / Rs;
    var xiR = 0.8 / (1 + (Rs / Es) / 0.0035);
    var n5 = 5, x5 = xOf(n5), As5 = n5 * Ab, Mn5 = Mn(n5), xi5 = x5 / h0, mu5 = As5 / (b * h) * 100;
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var u = 0.0125, ox = -6.2, oy = -3.6, W = b * u, H = h * u, top = oy + H, i;
    var sec = S.polygon(rect(ox, oy, ox + W, top), { color: K.grey, fill: K.grey, fillOpacity: 0.15, width: 2.5 });
    var stir = S.polygon(rect(ox + 0.25, oy + 0.25, ox + W - 0.25, top - 0.25), { color: K.purple, width: 2.5 });
    var ybar = oy + a * u, bars = [];
    for (i = 0; i < 5; i++) bars.push(S.circle([ox + 0.55 + i * (W - 1.1) / 4, ybar], 0.14, { color: K.red, fill: K.red, fillOpacity: 0.9, width: 1.5 }));
    var title = S.text([ox + W / 2, top + 0.45], 'Dầm $200 \\times 400$, $a = 40$', { color: K.muted, size: 0.8 });
    var dh0 = S.arrow([ox - 0.4, top], [ox - 0.4, ybar], { color: K.green, width: 2 });
    var lh0 = S.tex([ox - 0.9, 0], 'h_0', { color: K.green, size: 0.85 });
    // vùng nén, khối ứng suất, lực
    var xc = x5 * u, sx = ox + W + 0.35, yc = top - xc / 2;
    var comp = S.polygon(rect(ox, top - xc, ox + W, top), { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 });
    var block = S.polygon(rect(sx, top - xc, sx + 0.8, top), { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 });
    var na = S.segment([ox - 0.1, top - xc], [sx + 0.8, top - xc], { color: K.white, width: 1.5, dash: 6 });
    var lx = S.tex([sx + 1.15, top - xc + 0.35], 'x', { color: K.blue, size: 0.85 });
    var aC = S.arrow([sx + 2.5, yc], [sx + 0.9, yc], { color: K.blue, width: 3 });
    var aT = S.arrow([ox + W, ybar], [sx + 2.5, ybar], { color: K.red, width: 3 });
    var lC = S.tex([sx + 2.9, yc], 'C', { color: K.blue, size: 0.95 });
    var lT = S.tex([sx + 2.9, ybar + 0.4], 'T', { color: K.red, size: 0.95 });
    var dz = S.arrow([sx + 3.5, ybar], [sx + 3.5, yc], { color: K.yellow, width: 2 });
    var lz = S.tex([sx + 3.05, (ybar + yc) / 2], 'z', { color: K.yellow, size: 0.9 });
    var tx = 0.6;
    var e1 = S.tex([tx, 3.6], 'C = R_b\\,b\\,x,\\qquad T = R_s A_s', { size: 0.85, anchor: 'left' });
    var e2 = S.tex([tx, 2.5], 'C = T \\Rightarrow x = \\dfrac{R_s A_s}{R_b b}', { color: K.blue, size: 0.85, anchor: 'left' });
    var e3 = S.tex([tx, 1.2], 'M = T\\,z = R_s A_s\\Big(h_0 - \\dfrac{x}{2}\\Big)', { color: K.yellow, size: 0.85, anchor: 'left' });
    var g1 = S.tex([tx, 3.6], 'M = ' + M + '\\ \\mathrm{kN{\\cdot}m},\\ B20,\\ CB300\\text{-}T', { size: 0.85, anchor: 'left' });
    var g2 = S.tex([tx, 2.5], '\\alpha_m = \\dfrac{M}{R_b b h_0^2} = ' + S.fmt(am, 3), { color: K.orange, size: 0.85, anchor: 'left' });
    var g3 = S.tex([tx, 1.3], '\\xi = 1 - \\sqrt{1 - 2\\alpha_m} = ' + S.fmt(xi, 3), { color: K.blue, size: 0.85, anchor: 'left' });
    var g4 = S.tex([tx, 0.1], 'A_s = \\dfrac{R_b b \\xi h_0}{R_s} = ' + S.fmt(As, 0) + '\\ \\mathrm{mm^2}', { color: K.green, size: 0.85, anchor: 'left' });
    var h1 = S.tex([tx, -1.3], '5\\phi16:\\ A_s = ' + S.fmt(As5, 0) + '\\ \\mathrm{mm^2},\\ x = ' + S.fmt(x5, 1) + '\\ \\mathrm{mm}', { color: K.red, size: 0.85, anchor: 'left' });
    var h2 = S.tex([tx, -2.5], 'M_n = ' + S.fmt(Mn5, 1) + ' \\ge ' + M + '\\ \\checkmark', { color: K.yellow, size: 0.9, anchor: 'left' });
    var ruleOut = [e1, e2, e3, g1, g2, g3, g4, h1, h2];

    // biểu đồ Mn theo số thanh
    var cb = -3.4, cs = 0.045, bars2 = [], lab = [], i2;
    var chT = S.text([4, 3.9], 'Khả năng chịu mô-men $M_n$ theo số thanh $\\phi16$ (kN·m)', { color: K.muted, size: 0.75 });
    var base = S.segment([0.3, cb], [7.7, cb], { color: K.white, width: 1.5 });
    for (i2 = 2; i2 <= 7; i2++) {
      var bx = 0.7 + (i2 - 2) * 1.15, ok = i2 <= 5, col = ok ? K.green : K.red, bh = Mn(i2) * cs;
      bars2.push(S.polygon(rect(bx, cb, bx + 0.85, cb + bh), { color: col, fill: col, fillOpacity: 0.3, width: 2.5, dash: ok ? 0 : 6 }));
      lab.push(S.tex([bx + 0.42, cb - 0.4], i2 + '\\phi16', { color: ok ? K.text : K.red, size: 0.75 }));
      lab.push(S.tex([bx + 0.42, cb + bh + 0.3], S.fmt(Mn(i2), 1), { color: col, size: 0.75 }));
    }
    var lim = S.segment([0.3, cb + M * cs], [7.7, cb + M * cs], { color: K.yellow, width: 2, dash: 8 });
    var limL = S.tex([2.1, cb + M * cs + 0.35], 'M = ' + M, { color: K.yellow, size: 0.8 });
    var note6 = S.text([5.0, -4.55], '$6\\phi16$ trở lên: không đủ chỗ một lớp', { color: K.red, size: 0.72 });

    // thước ξ
    var gx = 0.8, gw = 6.6, gy = 0.2;
    var nn = S.value(2);
    var gSafe = S.polygon(rect(gx, gy - 0.3, gx + gw * xiR, gy + 0.3), { color: K.green, fill: K.green, fillOpacity: 0.25, width: 2 });
    var gBad = S.polygon(rect(gx + gw * xiR, gy - 0.3, gx + gw, gy + 0.3), { color: K.red, fill: K.red, fillOpacity: 0.25, width: 2 });
    var gT = S.text([gx + gw / 2, gy + 1.9], 'Điều kiện phá hoại dẻo: $\\xi \\le \\xi_R$', { color: K.muted, size: 0.8 });
    var gl0 = S.tex([gx, gy - 0.8], '0', { size: 0.8 });
    var gl1 = S.tex([gx + gw, gy - 0.8], '1', { size: 0.8 });
    var glR = S.tex([gx + gw * xiR, gy - 0.8], '\\xi_R = ' + S.fmt(xiR, 3), { color: K.red, size: 0.85 });
    var gmark = S.point(function () { return [gx + gw * xOf(nn.s.v) / h0, gy + 0.3]; }, { color: K.yellow, r: 7 });
    var gml = S.tex(function () { return [gx + gw * xOf(nn.s.v) / h0, gy + 1.0]; }, function () { return '\\xi = ' + S.fmt(xOf(nn.s.v) / h0, 2); }, { color: K.yellow, size: 0.85 });
    var gsafe = S.text([gx + gw * xiR / 2, gy], 'thép chảy trước', { color: K.green, size: 0.7 });
    var gbad = S.text([gx + gw * (1 + xiR) / 2, gy], 'giòn', { color: K.red, size: 0.7 });
    var gnote = S.tex([gx, -1.6], '\\mu = \\dfrac{A_s}{bh} = ' + S.fmt(mu5, 2) + '\\%\\ \\in [0{,}1\\%;\\ 3\\%]', { color: K.orange, size: 0.85, anchor: 'left' });
    var gnote2 = S.text([gx + 3.3, -2.5], 'tăng thép thì $\\xi$ tăng: nhồi quá nhiều, bê tông nén vỡ trước', { color: K.muted, size: 0.7 });
    var sum = S.tex([tx, -3.9], '\\alpha_m \\to \\xi \\to A_s,\\quad \\xi \\le \\xi_R,\\quad 0{,}1\\% \\le \\mu \\le 3\\%', { color: K.yellow, size: 0.78, anchor: 'left' });

    S.step('Cho dầm $200 \\times 400$ chịu mô-men dương $M = ' + M + '$ kN·m. Thép chịu kéo nằm gần mặt dưới, cách đáy $a = 40$ mm, nên chiều cao làm việc $h_0 = ' + h0 + '$ mm.',
      [S.create(sec), S.create(stir, { delay: 0.3 }), S.fadeIn(bars, { delay: 0.8, scale: 0.2 }), S.write(title, { delay: 0.4 }), S.create(dh0, { delay: 1.2 }), S.write(lh0, { delay: 1.4 })]);
    S.step('Dầm uốn: thớ trên bị <b>nén</b>, thớ dưới bị <b>kéo</b>. Bê tông nén trong vùng chiều cao $x$, thép gánh toàn bộ lực kéo.',
      [S.fadeIn(comp, { dur: 1 }), S.create(na, { delay: 0.6 }), S.create(block, { delay: 0.8 }), S.write(lx, { delay: 1.2 }), S.write(e1, { delay: 1.4 })], { wait: 0.6 });
    S.step('Hai hợp lực $C$ (bê tông) và $T$ (thép) cân bằng: $C = T$ cho ta $x$. Cặp lực cách nhau $z = h_0 - x/2$ tạo mô-men $M = Tz$.',
      [S.create(aC), S.write(lC, { delay: 0.3 }), S.create(aT, { delay: 0.5 }), S.write(lT, { delay: 0.8 }), S.create(dz, { delay: 1.2 }), S.write(lz, { delay: 1.4 }), S.write(e2, { delay: 1 }), S.write(e3, { delay: 2 })], { wait: 0.6 });
    S.step('Đảo bài toán: biết $M$, tìm $A_s$. Tính $\\alpha_m = ' + S.fmt(am, 3) + '$, rồi $\\xi = ' + S.fmt(xi, 3) + '$, cuối cùng <b>$A_s \\approx ' + S.fmt(As, 0) + '$ mm²</b>.',
      [S.fadeOut([e1, e2, e3], { dur: 0.5 }), S.write(g1, { delay: 0.5 }), S.write(g2, { delay: 1.2 }), S.write(g3, { delay: 2.2 }), S.write(g4, { delay: 3.2 })], { wait: 0.8 });
    S.step('Chọn thép: $5\\phi16$ có $A_s = ' + S.fmt(As5, 0) + '$ mm², vùng nén $x = ' + S.fmt(x5, 1) + '$ mm, cho $M_n = ' + S.fmt(Mn5, 1) + ' \\ge ' + M + '$ kN·m, <b>đạt</b>.',
      [S.write(h1), S.write(h2, { delay: 1 }), S.indicate(bars, { delay: 1.2 })], { wait: 0.8 });
    S.step('Thêm thanh thì $M_n$ tăng, nhưng dầm rộng $200$ chỉ xếp tối đa $5\\phi16$ một lớp; $6$ thanh trở lên phải xếp hai lớp ($a$ tăng, $h_0$ giảm).',
      [S.fadeOut(ruleOut.concat([aC, aT, lC, lT, dz, lz]), { dur: 0.6 }), S.write(chT, { delay: 0.7 }), S.create(base, { delay: 0.7 }), S.fadeIn(bars2, { delay: 1, dur: 0.8 }), S.fadeIn(lab, { delay: 1.4 }), S.create(lim, { delay: 2.2 }), S.write(limL, { delay: 2.4 }), S.write(note6, { delay: 2.6 })], { wait: 1 });
    S.step('Nhồi thêm thép còn làm vùng nén $\\xi$ tăng. Phải giữ $\\xi \\le \\xi_R = ' + S.fmt(xiR, 3) + '$, nếu không bê tông vỡ trước khi thép chảy: <b>phá hoại giòn</b>.',
      [S.fadeOut([chT, base, lim, limL, note6].concat(bars2, lab), { dur: 0.6 }), S.write(gT, { delay: 0.7 }), S.create(gSafe, { delay: 0.8 }), S.create(gBad, { delay: 0.8 }), S.write([gl0, gl1, glR], { delay: 1.2 }),
        S.fadeIn(gmark, { delay: 1.5 }), S.write(gml, { delay: 1.5 }), S.write([gsafe, gbad], { delay: 1.6 }), S.set(nn, { v: 7 }, { dur: 2.5, delay: 2 })], { wait: 0.8 });
    S.step('Tóm lại: $5\\phi16$ cho $\\xi = ' + S.fmt(xi5, 2) + ' \\le \\xi_R$ và $\\mu = ' + S.fmt(mu5, 2) + '\\%$ nằm trong $[0{,}1\\%;\\ 3\\%]$. Đủ thép chưa đủ: phải đạt cả ba điều kiện.',
      [S.set(nn, { v: 5 }, { dur: 1 }), S.write(gnote, { delay: 0.8 }), S.write(gnote2, { delay: 1.2 }), S.write(sum, { delay: 1.8 }), S.indicate(sum, { delay: 2.6 })], { wait: 1.2 });
  }
});
