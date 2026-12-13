/* Hoạt hình ch07 bài 4: bản thang nghiêng, thép chủ theo L_n, thép phân bố, khối lượng */
GeoAnim.register('ch07_thep_cau_thang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var H = 1800, n = 11, t = 280, w = 1200, cv = 20, dm = 12, sm = 150, dd = 8, sd = 200, La = 300, i;
    var rs = H / n, Lm = (n - 1) * t, Ln = Math.hypot(Lm, H), Lb = Ln + 2 * La;
    var nm = Math.floor((w - 2 * cv) / sm) + 1, nd = Math.floor(Ln / sd) + 1, ld = w - 2 * cv;
    var kgM = nm * Lb / 1000 * 0.00617 * dm * dm, kgD = nd * ld / 1000 * 0.00617 * dd * dd, kgT = kgM + kgD, ks = kgT / (Ln * w / 1e6);
    var tan = rs / t, al = Math.atan(tan) * 180 / Math.PI, two = 2 * rs + t, lack = (Ln - Lm) / Ln * 100;
    var k = 0.0029, Ox = -5.6, Oy = -4.2, vo = 0.55;
    function P(a, b) { return [Ox + a * k, Oy + b * k]; }
    var pts = [P(0, 0)];
    for (i = 0; i < n; i++) { pts.push(P(i * t, (i + 1) * rs)); if (i < n - 1) pts.push(P((i + 1) * t, (i + 1) * rs)); }
    var body = pts.slice(); body.push([Ox + Lm * k, Oy + H * k - vo], [Ox, Oy - vo]);
    var stair = S.polygon(body, { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3 });
    var floor = S.segment([Ox - 0.8, Oy], [Ox, Oy], { color: K.grey, width: 3 });
    var land = S.segment([Ox + Lm * k, Oy + H * k], [Ox + Lm * k + 0.8, Oy + H * k], { color: K.grey, width: 3 });
    var tH = S.tex([Ox - 0.25, Oy + H * k / 2], 'H = 1800', { color: K.red, size: 0.65, anchor: 'right' });
    var tN = S.tex([Ox + 2.2, Oy + 3.9], 'n = 11\\ \\text{chiều cao bậc}', { color: K.white, size: 0.75 });
    // một bậc
    var sx = Ox + 5 * t * k, sy = Oy + 5 * rs * k;
    var rr = S.segment([sx + t * k, sy], [sx + t * k, sy + rs * k], { color: K.red, width: 5 });
    var tt = S.segment([sx, sy], [sx + t * k, sy], { color: K.orange, width: 5 });
    var tR = S.tex([sx + t * k + 0.55, sy + rs * k / 2], 'r', { color: K.red, size: 0.85 });
    var tTr = S.tex([sx + t * k / 2, sy - 0.35], 't = 280', { color: K.orange, size: 0.7 });
    var hy = S.segment([Ox, Oy], [Ox + Lm * k, Oy + H * k], { color: K.yellow, width: 3.5 });
    var hz = S.segment([Ox, Oy], [Ox + Lm * k, Oy], { color: K.orange, width: 2.5, dash: 8 });
    var vt = S.segment([Ox + Lm * k, Oy], [Ox + Lm * k, Oy + H * k], { color: K.red, width: 2.5, dash: 8 });
    var tLm = S.tex([Ox + Lm * k / 2, Oy - 0.45], 'L_m = 10 \\cdot 280 = ' + Lm, { color: K.orange, size: 0.7 });
    var tLn = S.tex([Ox + 3.6, Oy + 0.8], 'L_n', { color: K.yellow, size: 0.9 });
    var px = 3.0;
    var r1 = S.tex([px, 3.9], 'r = \\dfrac{H}{n} = \\dfrac{1800}{11} \\approx ' + S.fmt(rs, 1), { color: K.red, size: 0.8, anchor: 'left' });
    var r2 = S.tex([px, 2.7], '\\tan\\alpha = \\dfrac{r}{t} \\approx ' + S.fmt(tan, 3) + ' \\Rightarrow \\alpha \\approx ' + S.fmt(al, 1) + '^\\circ', { color: K.white, size: 0.72, anchor: 'left' });
    var l1 = S.tex([px, 1.5], 'L_n = \\sqrt{' + Lm + '^2 + 1800^2}', { color: K.yellow, size: 0.8, anchor: 'left' });
    var l2 = S.tex([px, 0.6], '\\approx ' + S.fmt(Ln, 1) + '\\ \\text{mm}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var l3 = S.tex([px, -0.5], '\\text{Dùng } L_m \\text{ sẽ thiếu } ' + S.fmt(lack, 1) + '\\%', { color: K.red, size: 0.75, anchor: 'left' });
    var ux = Lm / Ln, uy = H / Ln, off = 0.3 + 0.0;
    var A0 = [Ox - La * ux * k, Oy - La * uy * k - 0.3], A1 = [Ox + (Lm + La * ux) * k, Oy + (H + La * uy) * k - 0.3];
    var bar = S.segment(A0, A1, { color: K.blue, width: 4 });
    var tLa = S.tex([A0[0] + 0.1, A0[1] - 0.45], 'L_a = 300', { color: K.blue, size: 0.65 });
    var b1 = S.tex([px, -0.5], 'L_b = L_n + 2L_a = ' + S.fmt(Lb, 1) + '\\ \\text{mm}', { color: K.blue, size: 0.8, anchor: 'left' });
    var b2 = S.tex([px, -1.5], 'n_{\\text{chủ}} = \\lfloor 1160/150 \\rfloor + 1 = ' + nm, { color: K.blue, size: 0.8, anchor: 'left' });
    var dots = [];
    for (i = 0; i < nd; i++) { var f = i * sd / Ln; dots.push(S.circle([Ox + f * Lm * k, Oy + f * H * k - 0.12], 0.1, { color: K.orange, fill: K.orange, fillOpacity: 0.9 })); }
    var d1 = S.tex([px, -2.5], 'n_{\\text{pb}} = \\lfloor ' + S.fmt(Ln, 1) + '/200 \\rfloor + 1 = ' + nd, { color: K.orange, size: 0.8, anchor: 'left' });
    var m1 = S.tex([px, 3.9], 'm_{\\text{chủ}} \\approx ' + S.fmt(kgM, 1) + '\\ \\text{kg}', { color: K.blue, size: 0.8, anchor: 'left' });
    var m2 = S.tex([px, 2.9], 'm_{\\text{pb}} \\approx ' + S.fmt(kgD, 1) + '\\ \\text{kg}', { color: K.orange, size: 0.8, anchor: 'left' });
    var m3 = S.tex([px, 1.7], 'm \\approx ' + S.fmt(kgT, 1) + '\\ \\text{kg}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var m4 = S.tex([px, 0.7], '\\approx ' + S.fmt(ks, 2) + '\\ \\text{kg/m}^2', { color: K.yellow, size: 0.9, anchor: 'left' });
    var e1 = S.tex([px, -0.6], '2r + t = ' + S.fmt(two, 1) + '\\ \\text{mm}', { color: K.white, size: 0.85, anchor: 'left' });
    var e2 = S.tex([px, -1.7], '600 \\le ' + S.fmt(two, 1) + ' \\le 630 \\ \\checkmark', { color: K.green, size: 0.8, anchor: 'left' });

    S.step('Nhìn từ bên cạnh, một vế thang là đường dốc: cao $H = 1800$ mm, gồm $n = 11$ chiều cao bậc.',
      [S.create(stair, { dur: 2 }), S.create([floor, land]), S.write(tH, { delay: 1.2 }), S.write(tN, { delay: 1.6 })]);
    S.step('Mỗi bậc có chiều cao $r = H/n \\approx ' + S.fmt(rs, 1) + '$ mm và bề rộng mặt bậc $t = 280$ mm; độ dốc $\\tan\\alpha = r/t$.',
      [S.create([rr, tt]), S.write(tR, { delay: 0.5 }), S.write(tTr, { delay: 0.6 }), S.write(r1, { delay: 0.8 }), S.write(r2, { delay: 1.6 })]);
    S.step('Vế có $n - 1 = 10$ mặt bậc nên hình chiếu bằng $L_m = 10 \\cdot 280 = ' + Lm + '$ mm. Bản nghiêng là cạnh huyền của tam giác $L_m$ và $H$.',
      [S.fadeOut([rr, tt, tR, tTr, tN], { dur: 0.4 }), S.create(hz), S.create(vt, { delay: 0.3 }), S.create(hy, { delay: 0.6 }), S.write(tLm, { delay: 1 }), S.write(tLn, { delay: 1.4 })]);
    S.step('Chiều dài bản nghiêng $L_n = \\sqrt{L_m^2 + H^2} \\approx ' + S.fmt(Ln, 1) + '$ mm. Tính theo $L_m$ sẽ thiếu khoảng $' + S.fmt(lack, 1) + '\\%$ thép.',
      [S.write(l1), S.write(l2, { delay: 0.8 }), S.write(l3, { delay: 1.6 }), S.indicate(hy, { delay: 0.5 })]);
    S.step('<b>Thép chủ</b> chạy dọc bản nghiêng, đặt ở lớp dưới, neo vào dầm mỗi đầu $L_a = 300$: $L_b = L_n + 2L_a \\approx ' + S.fmt(Lb, 1) + '$ mm.',
      [S.fadeOut([hz, vt, tLm, tLn, l1, l2, l3, r1, r2], { dur: 0.4 }), S.create(bar, { delay: 0.5, dur: 1.5 }), S.write(tLa, { delay: 1.2 }), S.write(b1, { delay: 1.4 })]);
    S.step('Thép chủ trải trên bề rộng vế $1200$ mm (bước $150$): $n = \\lfloor 1160/150 \\rfloor + 1 = ' + nm + '$ thanh. <b>Thép phân bố</b> Ø8 bước $200$ nằm ngang, vuông góc, dọc theo bản.',
      [S.write(b2), S.lag(S.create(dots), 0.1, 0.8), S.write(d1, { delay: 2.4 })]);
    S.step('Khối lượng: thép chủ $' + S.fmt(kgM, 1) + '$ kg cộng thép phân bố $' + S.fmt(kgD, 1) + '$ kg.',
      [S.fadeOut([b1, b2, d1], { dur: 0.4 }), S.write(m1, { delay: 0.5 }), S.write(m2, { delay: 1.2 }), S.write(m3, { delay: 1.9 }), S.write(m4, { delay: 2.5 })]);
    S.step('Kiểm tra bậc thang êm chân: $2r + t = ' + S.fmt(two, 1) + '$ mm nằm trong khoảng $600$ đến $630$ mm.',
      [S.fadeOut([m1, m2, m3, m4], { dur: 0.4 }), S.write(e1, { delay: 0.5 }), S.write(e2, { delay: 1.3 })]);
    S.step('<b>Tóm lại:</b> $r = H/n$, $L_m = (n-1)t$, $L_n = \\sqrt{L_m^2 + H^2}$; thép chủ dài $L_n + 2L_a$, thép phân bố vuông góc với thép chủ.',
      [S.indicate(bar, { dur: 1.2 }), S.indicate(e2, { delay: 0.6 })], { wait: 1.5 });
  }
});
