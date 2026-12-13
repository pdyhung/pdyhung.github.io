/* Hoạt hình ch03 bài 4: công suất điện P = UI = I²R = U²/R; độ sáng hai bóng nối tiếp/song song; hiệu suất nguồn */
GeoAnim.register('ch03_cong_suat_dien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var eps = 12, R1 = 6, R2 = 12, r = 2;
    function vn(x, d) { return S.fmt(x, d).replace('{,}', ','); }

    function along(P, s) {   // vị trí tại độ dài cung s trên đường gấp khúc kín P
      var n = P.length, i, tot = 0, seg = [];
      for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push(l); tot += l; }
      s = ((s % tot) + tot) % tot;
      for (i = 0; i < n; i++) { if (s <= seg[i] || i === n - 1) { var a = P[i], b = P[(i + 1) % n], t = s / seg[i]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; } s -= seg[i]; }
    }
    function rect(cx, cy, w, h, col, o) { o = o || {}; return S.polygon([[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]], { color: col, fill: o.fill || K.bg || '#0f1117', fillOpacity: o.op == null ? 1 : o.op, width: 3 }); }
    function cell(x, y, up, col) {   // pin: gạch dài là cực +, vẽ nằm ngang (up=true) hoặc đứng
      var L1 = 0.5, L2 = 0.25, g = 0.18, r = [];
      if (up) { r.push(S.segment([x - L1, y + g], [x + L1, y + g], { color: col, width: 4 })); r.push(S.segment([x - L2, y - g], [x + L2, y - g], { color: col, width: 4 })); }
      else { r.push(S.segment([x - g, y - L1], [x - g, y + L1], { color: col, width: 4 })); r.push(S.segment([x + g, y - L2], [x + g, y + L2], { color: col, width: 4 })); }
      return r;
    }

    function bulb(x, y, col) {
      var d = 0.35;
      return { c: S.circle([x, y], 0.5, { color: K.grey, fill: K.yellow, fillOpacity: 0.1, width: 3 }),
        x1: S.segment([x - d, y - d], [x + d, y + d], { color: K.grey, width: 2 }), x2: S.segment([x - d, y + d], [x + d, y - d], { color: K.grey, width: 2 }) };
    }
    function pl(a) { return a.map(function (p) { return S.polyline(p, { color: K.grey, width: 3 }); }); }
    // --- mạch nối tiếp
    var wS = pl([[[-7.2, -2.2], [-0.9, -2.2], [-0.9, 1.6], [-2.4, 1.6]], [[-5.1, 1.6], [-3.4, 1.6]], [[-7.2, -2.2], [-7.2, -0.48]], [[-7.2, -0.12], [-7.2, 1.6], [-6.1, 1.6]]]);
    var bS = cell(-7.2, -0.3, true, K.green);
    var b1 = bulb(-5.6, 1.6), b2 = bulb(-2.9, 1.6);
    var tS = S.text([-4.05, 2.8], '<b>nối tiếp</b>', { color: K.white, size: 0.95 });
    var eS = S.tex([-6.3, -0.3], '12\\ \\text{V}', { color: K.green, size: 0.8 });
    var rS1 = S.tex([-5.6, 0.85], 'R_1 = 6\\ \\Omega', { color: K.purple, size: 0.75 }), rS2 = S.tex([-2.9, 0.85], 'R_2 = 12\\ \\Omega', { color: K.purple, size: 0.75 });
    var Is = eps / (R1 + R2), Ps1 = Is * Is * R1, Ps2 = Is * Is * R2;
    var iS = S.tex([-4.05, -2.9], 'I = \\dfrac{12}{6 + 12} = ' + S.fmt(Is, 2) + '\\ \\text{A}', { color: K.orange, size: 0.85 });
    var pS1 = S.tex([-5.6, 0.1], 'P_1 = ' + S.fmt(Ps1, 2) + '\\ \\text{W}', { color: K.red, size: 0.75 }), pS2 = S.tex([-2.9, 0.1], 'P_2 = ' + S.fmt(Ps2, 2) + '\\ \\text{W}', { color: K.red, size: 0.75 });
    // --- mạch song song
    var wP = pl([[[0.5, -2.2], [5.3, -2.2], [5.3, -0.8]], [[2.6, -2.2], [2.6, -0.8]], [[0.5, 1.6], [5.3, 1.6], [5.3, 0.2]], [[2.6, 1.6], [2.6, 0.2]], [[0.5, -2.2], [0.5, -0.48]], [[0.5, -0.12], [0.5, 1.6]]]);
    var bP = cell(0.5, -0.3, true, K.green);
    var c1 = bulb(2.6, -0.3), c2 = bulb(5.3, -0.3);
    var tP = S.text([3.0, 2.8], '<b>song song</b>', { color: K.white, size: 0.95 });
    var eP = S.tex([1.3, -0.3], '12\\ \\text{V}', { color: K.green, size: 0.8 });
    var Ip1 = eps / R1, Ip2 = eps / R2, Pp1 = eps * eps / R1, Pp2 = eps * eps / R2;
    var rP1 = S.tex([3.2, 0.35], 'R_1 = 6\\ \\Omega', { color: K.purple, size: 0.75, anchor: 'left' }), rP2 = S.tex([5.95, 0.35], 'R_2 = 12\\ \\Omega', { color: K.purple, size: 0.75, anchor: 'left' });
    var pP1 = S.tex([3.2, -0.5], 'P_1 = ' + S.fmt(Pp1, 0) + '\\ \\text{W}', { color: K.red, size: 0.75, anchor: 'left' }), pP2 = S.tex([5.95, -0.5], 'P_2 = ' + S.fmt(Pp2, 0) + '\\ \\text{W}', { color: K.red, size: 0.75, anchor: 'left' });
    var iP = S.tex([3.0, -2.9], 'I_1 = ' + S.fmt(Ip1, 0) + '\\ \\text{A},\\ I_2 = ' + S.fmt(Ip2, 0) + '\\ \\text{A}', { color: K.orange, size: 0.85 });
    var fP = S.tex([0, 4.05], 'P = UI = I^2 R = \\dfrac{U^2}{R}', { color: K.red, size: 1.2 });
    var fC = S.text([0, 4.1], 'nối tiếp: $P = I^2R$ (R lớn sáng hơn) — song song: $P = U^2/R$ (R nhỏ sáng hơn)', { color: K.white, size: 0.85 });
    var circ1 = [].concat(wS, bS, [b1.c, b1.x1, b1.x2, b2.c, b2.x1, b2.x2, tS, eS, rS1, rS2, iS, pS1, pS2]);
    var circ2 = [].concat(wP, bP, [c1.c, c1.x1, c1.x2, c2.c, c2.x1, c2.x2, tP, eP, rP1, rP2, iP, pP1, pP2]);
    // --- đồ thị công suất và hiệu suất
    var gx = function (R) { return -6 + R; }, gy = function (P) { return -3.2 + 0.32 * P; }, gh = function (H) { return -3.2 + 6.4 * H; };
    var PR = function (R) { return eps * eps * R / ((R + r) * (R + r)); };
    function pts(f, a, b) { var p = [], i; for (i = 0; i <= 80; i++) { var R = a + (b - a) * i / 80; p.push(f(R)); } return p; }
    var ax1 = S.arrow([-6, -3.2], [6.7, -3.2], { color: K.grey, width: 2 }), ax2 = S.arrow([-6, -3.2], [-6, 3.7], { color: K.grey, width: 2 });
    var aR = S.tex([7.2, -3.2], 'R', { color: K.purple }), aP = S.tex([-6, 4.1], 'P_R', { color: K.red });
    var cP = S.path(pts(function (R) { return [gx(R), gy(PR(R))]; }, 0, 12), { color: K.red, width: 3.5 });
    var cH = S.path(pts(function (R) { return [gx(R), gh(R / (R + r))]; }, 0, 12), { color: K.teal, width: 3, dash: 8 });
    var lg1 = S.text([0.5, -3.95], '$P_R = \\varepsilon^2 R/(R + r)^2$', { color: K.red, size: 0.85, anchor: 'left' }), lg2 = S.text([0.5, -4.6], '$H = R/(R + r)$', { color: K.teal, size: 0.85, anchor: 'left' });
    var Rt = S.value(8);
    var pt = S.point(function () { return [gx(Rt.s.v), gy(PR(Rt.s.v))]; }, { color: K.yellow, r: 7 });
    var dr = S.segment(function () { return [gx(Rt.s.v), gy(PR(Rt.s.v))]; }, function () { return [gx(Rt.s.v), -3.2]; }, { color: K.yellow, dash: 5, width: 2 });
    var info = S.tex([-2.0, 4.3], function () { var R = Rt.s.v; return 'R = ' + S.fmt(R, 1) + '\\ \\Omega:\\ P_R = ' + S.fmt(PR(R), 1) + '\\ \\text{W},\\ H = ' + S.fmt(100 * R / (R + r), 0) + '\\%'; }, { color: K.white, size: 0.95 });
    var fin = S.tex([0, 4.05], 'P = UI = I^2R = \\dfrac{U^2}{R},\\qquad H = \\dfrac{R}{R + r}', { color: K.yellow, size: 1.1 });
    var br = function (o, v) { return S.set(o.c, { fillOpacity: 0.12 + 0.85 * v }, { dur: 1.2 }); };
    S.step('Hai bóng $R_1 = 6\\ \\Omega$, $R_2 = 12\\ \\Omega$ <b>nối tiếp</b> vào nguồn $12$ V. Dòng điện chung: $I = ' + S.fmt(Is, 2) + '$ A.',
      [S.lag(S.create(wS, { dur: 0.8 }), 0.1), S.create(bS, { delay: 0.5 }), S.create([b1.c, b1.x1, b1.x2, b2.c, b2.x1, b2.x2], { delay: 0.8 }), S.fadeIn([tS, eS, rS1, rS2], { delay: 1.2 }), S.write(iS, { delay: 1.6 })]);
    S.step('<b>Công suất điện</b> $P = UI$. Với điện trở: $P = I^2R$. Cùng dòng $I$ nên bóng $R_2$ lớn hơn toả nhiệt nhiều hơn: ' + vn(Ps2, 2) + ' W so với ' + vn(Ps1, 2) + ' W — nó sáng hơn.',
      [S.write(fP), S.fadeIn([pS1, pS2], { delay: 0.8 }), br(b1, Ps1 / 24), br(b2, Ps2 / 24)]);
    S.step('Mắc <b>song song</b>: cả hai cùng hiệu điện thế $12$ V, $P = U^2/R$. Giờ bóng $R_1$ nhỏ hơn sáng hơn: ' + vn(Pp1, 0) + ' W so với ' + vn(Pp2, 0) + ' W.',
      [S.lag(S.create(wP, { dur: 0.8 }), 0.1), S.create(bP, { delay: 0.5 }), S.create([c1.c, c1.x1, c1.x2, c2.c, c2.x1, c2.x2], { delay: 0.8 }), S.fadeIn([tP, eP, rP1, rP2], { delay: 1.2 }), S.write(iP, { delay: 1.5 }), S.fadeIn([pP1, pP2], { delay: 2 }), br(c1, Pp1 / 24), br(c2, Pp2 / 24)]);
    S.step('Nhớ cách chọn: các điện trở <b>nối tiếp</b> (cùng $I$) dùng $P = I^2R$; <b>song song</b> (cùng $U$) dùng $P = U^2/R$. Thứ tự độ sáng bị đảo ngược.',
      [S.fadeOut(fP, { dur: 0.4 }), S.fadeIn(fC, { delay: 0.5 }), S.indicate([b2.c, c1.c], { delay: 0.8 })], { wait: 1 });
    S.step('Nguồn $\\varepsilon = 12$ V, $r = 2\\ \\Omega$ cấp điện cho $R$. Công suất có ích $P_R$ và <b>hiệu suất</b> $H = R/(R + r)$ thay đổi thế nào theo $R$?',
      [S.fadeOut(circ1.concat(circ2, [fC]), { dur: 0.6 }), S.create([ax1, ax2], { delay: 0.7 }), S.fadeIn([aR, aP, lg1, lg2], { delay: 1 }), S.create(cP, { delay: 1.2, dur: 1.8 }), S.create(cH, { delay: 1.6, dur: 1.8 }), S.create([pt, dr], { delay: 3 }), S.fadeIn(info, { delay: 3 })]);
    S.step('Giảm $R$ đến $R = r$: $P_R$ đạt cực đại $\\varepsilon^2/(4r) = ' + S.fmt(eps * eps / (4 * r), 0) + '$ W, nhưng hiệu suất chỉ $50\\%$.',
      [S.set(Rt, { v: r }, { dur: 3.5, ease: 'inOut' })]);
    S.step('Tăng $R \\gg r$: hiệu suất cao ($H \\to 100\\%$) nhưng công suất cung cấp cho $R$ lại giảm. Phải cân bằng tuỳ mục đích dùng.',
      [S.set(Rt, { v: 12 }, { dur: 4, ease: 'inOut' })]);
    S.step('Tổng kết: $P = UI = I^2R = U^2/R$; hiệu suất nguồn $H = R/(R + r)$.',
      [S.fadeOut(info, { dur: 0.4 }), S.write(fin, { delay: 0.5 }), S.indicate(fin, { delay: 1.6, dur: 1.2 })], { wait: 1.5 });
  }
});
