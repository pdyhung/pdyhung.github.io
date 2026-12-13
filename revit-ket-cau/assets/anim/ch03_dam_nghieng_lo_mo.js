/* Hoạt hình ch03 b5: dầm nghiêng (độ dốc, góc, chiều dài thực), lỗ xuyên dầm, Shaft Opening */
GeoAnim.register('ch03_dam_nghieng_lo_mo', {
  bbox: [-3, 6, 17, -6],
  build: function (S, K) {
    var L = 4, dh = 2, k = 1.8, Lt = Math.sqrt(L * L + dh * dh);
    var pct = dh / L * 100, ang = Math.atan(dh / L) * 180 / Math.PI;
    var b = 0.3, h = 0.7, V = b * h * Lt;
    var Lx = L * k, t = S.value(0), th = 0.55;
    function R(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var x0 = 0, y0 = -3.2;
    var colA = S.polygon(R(x0 - 0.4, y0 - 1.5, x0 + 0.1, y0 + 0.1), { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 });
    var colB = S.polygon(function () { return R(x0 + Lx - 0.1, y0 - 1.5, x0 + Lx + 0.4, y0 + 0.1 + dh * k * t.s.v); }, { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 });
    var beam = S.polygon(function () {
      var z = dh * k * t.s.v;
      return [[x0, y0], [x0 + Lx, y0 + z], [x0 + Lx, y0 + z + th], [x0, y0 + th]];
    }, { color: K.green, fill: K.green, fillOpacity: 0.45, width: 3 });
    var lvl = S.line([x0 - 2, y0], [x0 + Lx + 2, y0], { color: K.muted, width: 1.5, dash: 6 });
    var lvlT = S.text([x0 - 1.6, y0 - 0.4], 'Level', { color: K.muted, size: 0.75 });
    var eo = S.tex(function () { return [x0 + Lx + 1.9, y0 + dh * k * t.s.v + 0.3]; }, '\\text{End Offset}', { color: K.yellow, size: 0.75 });
    var tri = S.polygon([[x0, y0], [x0 + Lx, y0], [x0 + Lx, y0 + dh * k]], { color: K.white, width: 2, dash: 7 });
    var lL = S.tex([x0 + Lx / 2, y0 - 0.55], 'L = ' + L + '\\ \\text{m}', { color: K.blue, size: 0.85 });
    var lH = S.tex([x0 + Lx + 0.85, y0 + dh * k / 2 - 0.2], '\\Delta h = ' + dh + '\\ \\text{m}', { color: K.orange, size: 0.85 });
    var lT = S.tex([x0 + Lx / 2 - 1.1, y0 + dh * k / 2 + 0.8], 'L_{thực} = ' + S.fmt(Lt, 2), { color: K.yellow, size: 0.85 });
    var ang1 = S.angle([x0 + Lx, y0], [x0, y0], [x0 + Lx, y0 + dh * k], { r: 1.1, color: K.pink, label: '\\alpha' });
    var f1 = S.tex([12.2, 3.9], 'i = \\dfrac{\\Delta h}{L}\\cdot 100 = ' + S.fmt(pct, 0) + '\\%', { color: K.white, size: 0.95 });
    var f2 = S.tex([12.2, 2.4], '\\alpha = \\arctan\\dfrac{' + dh + '}{' + L + '} = ' + S.fmt(ang, 1) + '^\\circ', { color: K.pink, size: 0.95 });
    var f3 = S.tex([12.2, 0.9], 'L_{thực} = \\sqrt{' + L + '^2 + ' + dh + '^2} = ' + S.fmt(Lt, 2), { color: K.yellow, size: 0.95 });
    var f4 = S.tex([12.2, -0.8], 'V \\approx ' + S.fmt(b, 1) + '\\cdot' + S.fmt(h, 1) + '\\cdot' + S.fmt(Lt, 2) + ' = ' + S.fmt(V, 3) + '\\ \\text{m}^3', { color: K.green, size: 0.95 });
    /* phần lỗ xuyên dầm */
    var L2 = 4.2, dz = 0.6, Lt2 = Math.sqrt(L2 * L2 + dz * dz), bb = 0.22, hh = 0.4, n = 5, dd = 0.1;
    var Vg = bb * hh * Lt2, Vh = n * Math.PI * dd * dd / 4 * bb, Vn = Vg - Vh;
    var bx0 = 0.6, bx1 = 9.4, by = -1.2, bh = 1.4, ang2 = dz / L2 * 8.8 * 0.6;
    var beam2 = S.polygon([[bx0, by], [bx1, by + ang2], [bx1, by + ang2 + bh], [bx0, by + bh]], { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var holes = [];
    for (var i = 0; i < n; i++) {
      var u = (i + 0.5) / n, cx = bx0 + u * (bx1 - bx0);
      holes.push(S.circle([cx, by + u * ang2 + bh / 2], 0.28, { color: K.red, fill: K.bg || '#0f1117', fillOpacity: 1, width: 2.5 }));
    }
    var hT = S.tex([5, 3.1], '\\text{Opening by Face: } ' + n + '\\ \\text{lỗ } \\varnothing 100', { color: K.red, size: 0.9 });
    var hV1 = S.tex([5, -3.1], 'V_{đặc} = ' + S.fmt(bb, 2) + '\\cdot' + S.fmt(hh, 1) + '\\cdot' + S.fmt(Lt2, 2) + ' = ' + S.fmt(Vg, 4) + '\\ \\text{m}^3', { color: K.green, size: 0.85 });
    var hV2 = S.tex([5, -4.1], '\\text{trừ lỗ: } ' + n + '\\cdot\\dfrac{\\pi 0{,}1^2}{4}\\cdot' + S.fmt(bb, 2) + ' = ' + S.fmt(Vh, 4), { color: K.red, size: 0.85 });
    var hV3 = S.tex([5, -5.1], 'V = ' + S.fmt(Vn, 4) + '\\ \\text{m}^3', { color: K.yellow, size: 1 });
    /* Shaft */
    var fl = [], sh;
    for (i = 0; i < 3; i++) fl.push(S.polygon(R(0.5, -4 + i * 2.6 - 0.15, 9.5, -4 + i * 2.6 + 0.15), { color: K.grey, fill: K.grey, fillOpacity: 0.55, width: 2.5 }));
    sh = S.polygon(R(4, -4.4, 6, 3.7), { color: K.yellow, fill: K.yellow, fillOpacity: 0.12, width: 2.5, dash: 8 });
    var shT = S.text([5, 4.5], 'Shaft Opening xuyên nhiều sàn', { color: K.yellow, size: 0.9 });
    var shN = S.text([5, -5.3], 'dùng cho ô cầu thang, ống kỹ thuật', { color: K.muted, size: 0.75 });
    var mid = [beam2].concat(holes);

    S.step('Dầm bình thường nằm ngang giữa hai đầu cột, ở cao độ Level.',
      [S.create([colA, colB, lvl, beam]), S.fadeIn(lvlT, { delay: 0.5 })]);
    S.step('Đặt <b>End Level Offset</b> = 2000: đầu cuối dầm được nâng lên 2 m so với đầu kia — dầm trở nên nghiêng.',
      [S.fadeIn(eo, { delay: 0.2 }), S.tween(function (u) { t.s.v = u; }, { dur: 2 })]);
    S.step('Hình chiếu bằng $L = 4$ m, chênh cao $\\Delta h = 2$ m và chiều dài dọc tim $L_{thực}$ tạo thành một tam giác vuông.',
      [S.create(tri), S.write(lL, { delay: 0.5 }), S.write(lH, { delay: 0.9 }), S.write(lT, { delay: 1.3 })]);
    S.step('Độ dốc và góc nghiêng: $i = \\Delta h / L = ' + S.fmt(pct, 0) + '\\%$ và $\\alpha = \\arctan(2/4) \\approx ' + S.fmt(ang, 1) + '^\\circ$.',
      [S.create(ang1), S.write(f1, { delay: 0.5 }), S.write(f2, { delay: 1.2 })]);
    S.step('Chiều dài thực theo Pythagore: $L_{thực} = \\sqrt{4^2 + 2^2} \\approx ' + S.fmt(Lt, 2) + '$ m. Thể tích dầm tính theo chiều dài này: $V \\approx ' + S.fmt(V, 3) + '$ m³.',
      [S.write(f3), S.write(f4, { delay: 1 }), S.indicate(lT)]);
    S.step('Dầm còn bị ống kỹ thuật xuyên qua. Dầm 220×400 dài ' + S.fmt(L2, 1) + ' m (nghiêng 0,6 m) được đục ' + n + ' lỗ tròn $\\varnothing 100$ bằng <b>Opening by Face</b>.',
      [S.fadeOut([colA, colB, lvl, lvlT, beam, eo, tri, lL, lH, lT, ang1, f1, f2, f3, f4]), S.create(beam2, { delay: 0.8 }), S.lag(S.create(holes), 0.2, 1.4), S.write(hT, { delay: 1.5 })]);
    S.step('Thể tích còn lại = thể tích dầm đặc trừ các lỗ: ' + S.fmt(Vg, 4) + ' − ' + S.fmt(Vh, 4) + ' = ' + S.fmt(Vn, 4) + ' m³ — lỗ rất nhỏ so với cả dầm.',
      [S.write(hV1), S.write(hV2, { delay: 0.8 }), S.write(hV3, { delay: 1.6 })]);
    S.step('Với lỗ mở sàn nhiều tầng, dùng <b>Shaft Opening</b>: vẽ chu vi một lần, lỗ xuyên suốt các sàn.',
      [S.fadeOut(mid.concat([hT, hV1, hV2, hV3])), S.lag(S.create(fl), 0.2, 0.5), S.create(sh, { delay: 1.3 }), S.write(shT, { delay: 1.6 }), S.fadeIn(shN, { delay: 2 })]);
    S.step('<b>Tổng kết:</b> dầm nghiêng — $i=\\Delta h/L$, $L_{thực}=\\sqrt{L^2+\\Delta h^2}$; lỗ xuyên — trừ thể tích lỗ; lỗ thông tầng — Shaft.',
      [S.indicate([shT, sh])], { wait: 1.5 });
  }
});
