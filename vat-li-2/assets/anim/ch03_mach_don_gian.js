/* Hoạt hình ch03 bài 2: mạch đơn giản — suất điện động ε, điện trở trong r, I = ε/(R + r), U = ε − Ir */
GeoAnim.register('ch03_mach_don_gian', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var eps = 12, r = 2;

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

    var P = [[-7, 2.2], [-1.6, 2.2], [-1.6, -2.2], [-7, -2.2]];
    var wires = [S.polyline([[-7, -1.28], [-7, -2.2], [-1.6, -2.2], [-1.6, -0.7]], { color: K.grey, width: 3 }),
      S.polyline([[-7, -0.92], [-7, 0.1]], { color: K.grey, width: 3 }),
      S.polyline([[-7, 1.3], [-7, 2.2], [-1.6, 2.2], [-1.6, 0.7]], { color: K.grey, width: 3 })];
    var bat = cell(-7, -1.1, true, K.green);
    var rR = rect(-1.6, 0, 0.7, 1.4, K.purple), rr = rect(-7, 0.7, 0.6, 1.2, K.pink);
    var lE = S.tex([-6.0, -1.1], '\\varepsilon', { color: K.green }), lr = S.tex([-6.1, 0.7], 'r', { color: K.pink }), lR = S.tex([-0.8, 0], 'R', { color: K.purple });
    var box = S.polygon([[-7.7, -1.9], [-6.3, -1.9], [-6.3, 1.7], [-7.7, 1.7]], { color: K.yellow, width: 2, dash: 7, fill: K.yellow, fillOpacity: 0.07 });
    var boxT = S.text([-5.9, 1.65], 'nguồn thật', { color: K.yellow, size: 0.85, anchor: 'left' });
    var def = S.tex([-4.3, 3.9], '\\varepsilon = \\dfrac{A_{\\text{nguồn}}}{q} = ' + eps + '\\ \\text{V},\\quad r = ' + r + '\\ \\Omega', { color: K.white, size: 0.9 });
    var cur = S.value(0), ph = S.value(0), tot = 19.6, dots = [];
    for (var k = 0; k < 10; k++) (function (k) { dots.push(S.point(function () { return along(P, k * tot / 10 + ph.s.v); }, { color: K.orange, r: 4.5 })); })(k);
    function Rv() { return eps / Math.max(cur.s.v, 1e-9) - r; }
    var panel = S.tex([-4.3, 3.9], function () {
      var c = cur.s.v, R = c < 0.01 ? '\\infty' : S.fmt(Math.max(Rv(), 0), 1) + '\\ \\Omega';
      return 'R = ' + R + '\\quad I = ' + S.fmt(c, 2) + '\\ \\text{A}\\quad U = ' + S.fmt(eps - c * r, 1) + '\\ \\text{V}';
    }, { color: K.white, size: 0.9 });
    var gx = function (I) { return 2.2 + 0.9 * I; }, gy = function (U) { return -3 + 0.5 * U; };
    var ax1 = S.arrow([2.2, -3], [7.9, -3], { color: K.grey, width: 2 }), ax2 = S.arrow([2.2, -3], [2.2, 3.6], { color: K.grey, width: 2 });
    var aI = S.tex([4.9, -3.55], 'I', { color: K.orange }), aU = S.tex([2.2, 4.0], 'U', { color: K.teal });
    var tE = S.tex([1.5, gy(eps)], '\\varepsilon', { color: K.green }), tIm = S.tex([gx(6), -3.55], '\\varepsilon / r', { color: K.yellow, size: 0.9 });
    var line = S.segment([gx(0), gy(eps)], [gx(eps / r), gy(0)], { color: K.teal, width: 3.5 });
    var pt = S.point(function () { return [gx(cur.s.v), gy(eps - cur.s.v * r)]; }, { color: K.yellow, r: 7 });
    var dv = S.segment(function () { return [gx(cur.s.v), gy(eps - cur.s.v * r)]; }, function () { return [gx(cur.s.v), -3]; }, { color: K.orange, dash: 5, width: 2 });
    var f1 = S.tex([-4.3, -3.9], 'I = \\dfrac{\\varepsilon}{R + r},\\quad U = \\varepsilon - I\\,r', { color: K.yellow, size: 1.1 });
    var I4 = eps / (4 + r), I5 = eps / (1 + r), I6 = eps / r;
    S.step('Một <b>mạch kín</b>: nguồn điện, điện trở $R$ và dây nối tạo thành vòng liên tục thì mới có dòng điện chạy.',
      [S.lag(S.create(wires, { dur: 1 }), 0.2), S.create(bat, { delay: 0.6 }), S.create([rR, rr], { delay: 1 }), S.fadeIn(lR, { delay: 1.4 }), S.fadeIn(dots, { delay: 1.6, scale: 0.2 })]);
    S.step('Nguồn thật có <b>suất điện động</b> $\\varepsilon$ (công trên mỗi đơn vị điện tích) và <b>điện trở trong</b> $r$ mắc nối tiếp.',
      [S.create(box), S.fadeIn([lE, lr, boxT], { delay: 0.6 }), S.write(def, { delay: 0.8 })]);
    S.step('<b>Mạch hở</b>: $I = 0$ nên không có độ sụt thế trên $r$, và hiệu điện thế đầu cực $U = \\varepsilon = 12$ V. Vôn kế khi đó đo đúng $\\varepsilon$.',
      [S.fadeOut(def, { dur: 0.4 }), S.fadeIn(panel, { delay: 0.5 }), S.create([ax1, ax2], { delay: 0.6 }), S.fadeIn([aI, aU, tE, tIm], { delay: 1 }), S.create(line, { delay: 1.3 }), S.create([pt, dv], { delay: 1.9 })]);
    S.step('Mắc tải $R = 4\\ \\Omega$: $I = \\dfrac{\\varepsilon}{R + r} = \\dfrac{12}{4 + 2} = ' + S.fmt(I4, 1) + '$ A. Đầu cực tụt xuống $U = \\varepsilon - Ir = ' + S.fmt(eps - I4 * r, 1) + '$ V.',
      [S.set(cur, { v: I4 }, { dur: 3 }), S.set(ph, { v: 5 }, { dur: 4, ease: 'linear' })]);
    S.step('Giảm $R$ xuống $1\\ \\Omega$: dòng tăng lên $' + S.fmt(I5, 1) + '$ A còn $U$ giảm còn $' + S.fmt(eps - I5 * r, 1) + '$ V. Dòng càng lớn, $U$ càng nhỏ.',
      [S.set(cur, { v: I5 }, { dur: 3 }), S.set(ph, { v: 12 }, { dur: 4, ease: 'linear' })]);
    S.step('<b>Đoản mạch</b> ($R \\approx 0$): $I = \\varepsilon / r = ' + S.fmt(I6, 0) + '$ A, $U = 0$. Dòng rất lớn, pin nóng lên, rất nguy hiểm.',
      [S.set(cur, { v: I6 }, { dur: 3 }), S.set(ph, { v: 22 }, { dur: 4, ease: 'linear' }), S.indicate(rR, { delay: 2, color: K.red })]);
    S.step('Tổng kết: $I = \\dfrac{\\varepsilon}{R + r}$ và $U = \\varepsilon - Ir$. Đồ thị $U$–$I$ là đường thẳng từ $(0;\\varepsilon)$ đến $(\\varepsilon/r;\\,0)$.',
      [S.write(f1), S.indicate(line, { delay: 1, dur: 1.2 })], { wait: 1.5 });
  }
});
