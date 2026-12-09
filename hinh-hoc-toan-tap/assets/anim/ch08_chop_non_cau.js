/* Hoạt hình ch08 bài 4: đổ nước từ nón sang trụ đúng 3 lần (V = 1/3 B·h); nón : cầu : trụ = 1 : 2 : 3 */
GeoAnim.register('ch08_chop_non_cau', {
  bbox: [-8.5, 7.4, 8.5, -3.2],
  build: function (S, K) {
    var PI = Math.PI;
    function arc(cx, cy, rx, ry, a0, a1, n) {
      var pts = [], i; n = n || 40;
      for (i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
      return pts;
    }
    // ---------- phần A: đổ nước ----------
    var R = 1.5, H = 3, ry = 0.45, cx1 = -3.8, cx2 = 2.6;
    var l = S.value(0), lev = S.value(0), cnt = S.value(0);
    var coneOut = S.polyline([[cx1 - R, H], [cx1, 0], [cx1 + R, H]], { color: K.yellow, width: 3 });
    var coneTop = S.polygon(arc(cx1, H, R, ry, 0, 2 * PI), { color: K.yellow, width: 3 });
    var cylSide = S.polyline([[cx2 - R, H], [cx2 - R, 0], [cx2 + R, 0], [cx2 + R, H]], { color: K.blue, width: 3 });
    var cylBot = S.polyline(arc(cx2, 0, R, ry, PI, 2 * PI), { color: K.blue, width: 3 });
    var cylTop = S.polygon(arc(cx2, H, R, ry, 0, 2 * PI), { color: K.blue, width: 3 });
    var dashes = [S.segment([cx2 - R, H / 3], [cx2 + R, H / 3], { color: K.grey, width: 1.5, dash: 6 }), S.segment([cx2 - R, 2 * H / 3], [cx2 + R, 2 * H / 3], { color: K.grey, width: 1.5, dash: 6 })];
    var wCone = S.polygon(function () {
      var h = l.s.v * H, w = R * l.s.v;
      return [[cx1, 0], [cx1 + w, h], [cx1 - w, h]];
    }, { color: K.teal, fill: K.teal, fillOpacity: 0.55, width: 0.5 });
    var wConeTop = S.polygon(function () { var h = l.s.v * H, w = R * l.s.v; return arc(cx1, h, w, ry * l.s.v, 0, 2 * PI, 30); },
      { color: K.teal, fill: K.teal, fillOpacity: 0.7, width: 0.5 });
    var wCyl = S.polygon(function () {
      var h = lev.s.v * H;
      return arc(cx2, 0, R, ry, PI, 2 * PI, 24).concat([[cx2 + R, h], [cx2 - R, h]]);
    }, { color: K.teal, fill: K.teal, fillOpacity: 0.5, width: 0.5 });
    var wCylTop = S.polygon(function () { var h = lev.s.v * H; return arc(cx2, h, R, ry, 0, 2 * PI, 30); },
      { color: K.teal, fill: K.teal, fillOpacity: 0.7, width: 0.5 });
    var lc = S.tex([cx1 - 2.3, H / 2], 'h', { color: K.orange, size: 1 });
    var lr = S.tex([cx1, H + 1], 'r', { color: K.green, size: 1 });
    var lc2 = S.tex([cx2 + 2.1, H / 2], 'h', { color: K.orange, size: 1 });
    var lr2 = S.tex([cx2, H + 1], 'r', { color: K.green, size: 1 });
    var counter = S.text([cx2, -1.4], function () {
      var k = cnt.s.v; return 'Đã đổ ' + (k < 0.5 ? '0' : String(Math.round(k))) + ' lần';
    }, { color: K.teal, size: 1 });
    var Vtru = PI * R * R * H, Vnon = Vtru / 3;
    var f1 = S.tex([0, 6.4], 'V_{\\text{nón}} = \\tfrac{1}{3} V_{\\text{trụ}} = \\tfrac{1}{3} \\pi r^2 h', { color: K.yellow, size: 1.3 });
    var f2 = S.tex([0, 5.0], '\\tfrac{1}{3} \\cdot \\pi \\cdot 1{,}5^2 \\cdot 3 = ' + S.fmt(Vnon / PI, 2) + '\\pi \\approx ' + S.fmt(Vnon, 2), { color: K.white, size: 1.05 });

    // ---------- phần B: nón - cầu - trụ ----------
    var Rb = 1.2, Hb = 2 * Rb, yb = 0.3, xc = -5.2, xs = 0, xt = 5.2, rb = 0.4;
    var bCone = S.polyline([[xc - Rb, yb], [xc, yb + Hb], [xc + Rb, yb]], { color: K.yellow, width: 3 });
    var bConeBase = S.polygon(arc(xc, yb, Rb, rb, 0, 2 * PI), { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 3 });
    var bSph = S.circle([xs, yb + Rb], Rb, { color: K.red, fill: K.red, fillOpacity: 0.2, width: 3 });
    var bSphEq = S.polyline(arc(xs, yb + Rb, Rb, rb, PI, 2 * PI), { color: K.red, width: 2 });
    var bSphEq2 = S.polyline(arc(xs, yb + Rb, Rb, rb, 0, PI), { color: K.red, width: 2, dash: 6 });
    var bCyl = S.polyline([[xt - Rb, yb + Hb], [xt - Rb, yb], [xt + Rb, yb], [xt + Rb, yb + Hb]], { color: K.blue, width: 3 });
    var bCylBot = S.polyline(arc(xt, yb, Rb, rb, PI, 2 * PI), { color: K.blue, width: 3 });
    var bCylTop = S.polygon(arc(xt, yb + Hb, Rb, rb, 0, 2 * PI), { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 3 });
    var bCylFill = S.polygon([[xt - Rb, yb], [xt + Rb, yb], [xt + Rb, yb + Hb], [xt - Rb, yb + Hb]], { color: K.blue, fill: K.blue, fillOpacity: 0.12, width: 0.5 });
    var gShapes = [bCone, bConeBase, bSph, bSphEq, bSphEq2, bCyl, bCylBot, bCylTop, bCylFill];
    var vC = S.tex([xc, -0.9], 'V = \\tfrac{2}{3}\\pi R^3', { color: K.yellow, size: 1 });
    var vS = S.tex([xs, -0.9], 'V = \\tfrac{4}{3}\\pi R^3', { color: K.red, size: 1 });
    var vT = S.tex([xt, -0.9], 'V = 2\\pi R^3', { color: K.blue, size: 1 });
    var ratio = S.tex([0, 5.4], '\\text{nón} : \\text{cầu} : \\text{trụ} = 1 : 2 : 3', { color: K.white, size: 1.4 });
    var sArea = S.tex([0, 4.0], 'S_{\\text{cầu}} = 4\\pi R^2 = 4 \\cdot \\pi R^2', { color: K.red, size: 1.15 });
    var hh = S.tex([xt + 2.2, yb + Hb / 2], 'h = 2R', { color: K.orange, size: 0.9 });

    S.step('Hình nón và hình trụ có <b>cùng đáy</b> (bán kính $r$) và <b>cùng chiều cao</b> $h$. Nón chứa ít hơn trụ bao nhiêu?',
      [S.create([coneOut, coneTop], { dur: 1.2 }), S.create([cylSide, cylBot, cylTop], { dur: 1.2, delay: 0.5 }), S.lag([S.write(lc), S.write(lr), S.write(lc2), S.write(lr2)], 0.15)]);
    S.step('Đổ đầy nước vào hình nón.',
      [S.fadeIn([wCone, wConeTop], { dur: 0.1 }), S.set(l, { v: 1 }, { dur: 1.6 }), S.create(dashes, { delay: 1.4 })]);
    S.step('Bây giờ đổ nước từ nón sang trụ. Mỗi lần nón cạn, ta lại múc đầy nón rồi đổ tiếp. Hãy đếm số lần!',
      [S.fadeIn([wCyl, wCylTop], { dur: 0.1 }), S.write(counter, { delay: 0.2 }),
        S.tween(function (t) {
          var j = Math.min(2, Math.floor(t * 3)), u = t * 3 - j, p = Math.min(1, u / 0.75);
          if (t >= 1 || (j === 2 && u >= 0.75)) { l.s.v = 0; lev.s.v = 1; cnt.s.v = 3; return; }
          if (u < 0.75) { l.s.v = Math.pow(1 - p, 1 / 3); lev.s.v = (j + p) / 3; cnt.s.v = j + (p > 0.02 ? 1 : 0); }
          else { l.s.v = (u - 0.75) / 0.25; lev.s.v = (j + 1) / 3; cnt.s.v = j + 1; }
        }, { dur: 10, ease: 'linear', delay: 0.4 })], { wait: 0.4 });
    S.step('Đúng $3$ lần thì trụ đầy! Vậy thể tích nón bằng <b>một phần ba</b> thể tích trụ cùng đáy, cùng chiều cao. Hình chóp cũng thế: $V = \\frac13 B h$.',
      [S.write(f1), S.indicate([wCyl, wCylTop], { delay: 1, dur: 1 })]);
    S.step('Ví dụ với $r = 1{,}5$ và $h = 3$: thể tích trụ là $\\pi r^2 h = 6{,}75\\pi$, nên thể tích nón như dòng dưới.',
      [S.write(f2, { dur: 1.6 })]);
    S.step('Thêm hình cầu bán kính $R$. Archimedes đặt nón, cầu, trụ cùng chiều rộng $2R$ và cùng chiều cao $h = 2R$ cạnh nhau.',
      [S.fadeOut([coneOut, coneTop, cylSide, cylBot, cylTop, wCone, wConeTop, wCyl, wCylTop, lc, lr, lc2, lr2, counter, f1, f2].concat(dashes), { dur: 0.6 }),
        S.create(gShapes, { delay: 0.7, dur: 1.4 }), S.write(hh, { delay: 1.6 })]);
    S.step('Thể tích trụ là $\\pi R^2 \\cdot 2R = 2\\pi R^3$; nón bằng $\\frac13$ của nó, cầu bằng $\\frac23$ của nó. Tỉ lệ thể tích nón : cầu : trụ $= 1 : 2 : 3$.',
      [S.write(vC, { delay: 0.2 }), S.write(vS, { delay: 1 }), S.write(vT, { delay: 1.8 }), S.write(ratio, { delay: 2.6 })]);
    S.step('<b>Tổng kết:</b> $V_{\\text{chóp}} = \\frac13 B h$, $V_{\\text{nón}} = \\frac13 \\pi r^2 h$, $V_{\\text{cầu}} = \\frac43 \\pi R^3$. Mặt cầu có diện tích $S = 4\\pi R^2$, gấp $4$ lần hình tròn lớn.',
      [S.write(sArea), S.indicate(ratio, { delay: 1, dur: 1.2 })], { wait: 1.5 });
  }
});
