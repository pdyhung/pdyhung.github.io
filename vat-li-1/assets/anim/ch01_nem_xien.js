/* Hoạt hình ch01 bài 5: ném xiên, v0 = 20 m/s, góc 45 độ — hai chuyển động độc lập */
GeoAnim.register('ch01_nem_xien', {
  bbox: [-5, 25, 45, -4.5],
  build: function (S, K) {
    var g = 9.8, v0 = 20, RAD = Math.PI / 180;
    var traj = function (al) {
      var vx = v0 * Math.cos(al * RAD), vy = v0 * Math.sin(al * RAD), T = 2 * vy / g;
      return { vx: vx, vy: vy, T: T, R: vx * T, H: vy * vy / (2 * g) };
    };
    var p = traj(45), pa = traj(30), pb = traj(60);
    var pts = function (q, n) { var r = []; for (var k = 0; k <= n; k++) { var t = q.T * k / n; r.push([q.vx * t, q.vy * t - g * t * t / 2]); } return r; };
    var tt = S.value(0), KV = 0.45;
    var pos = function () { var t = tt.s.v; return [p.vx * t, p.vy * t - g * t * t / 2]; };
    var ground = S.segment([-3, 0], [43, 0], { color: K.grey, width: 3 });
    var gun = S.polygon([[-0.7, 0], [0.7, 0], [0, 1.0]], { color: K.white, fill: K.white, fillOpacity: 0.3, width: 2 });
    var v0arr = S.arrow([0, 0], [KV * p.vx, KV * p.vy], { color: K.yellow, width: 4.5 });
    var v0l = S.tex([KV * p.vx + 2.2, KV * p.vy + 0.5], '\\vec v_0 = 20\\ \\text{m/s}', { color: K.yellow, size: 0.9 });
    var ang = S.arc([0, 0], 3, 0, 45, { color: K.yellow, width: 2.5 });
    var angl = S.tex([4.3, 1.1], '45^\\circ', { color: K.yellow, size: 0.85 });
    var vxA = S.segment([0, 0], [KV * p.vx, 0], { color: K.blue, width: 4 });
    var vyA = S.segment([KV * p.vx, 0], [KV * p.vx, KV * p.vy], { color: K.green, width: 4 });
    var vxl = S.tex([KV * p.vx / 2, -1.2], 'v_{0x} = v_0\\cos\\alpha = ' + S.fmt(p.vx, 1), { color: K.blue, size: 0.85 });
    var vyl = S.tex([KV * p.vx + 5.2, KV * p.vy / 2 - 0.5], 'v_{0y} = v_0\\sin\\alpha = ' + S.fmt(p.vy, 1), { color: K.green, size: 0.85 });
    var ball = S.point(pos, { color: K.orange, r: 8 });
    var arrX = S.arrow(pos, function () { var b = pos(); return [b[0] + KV * p.vx, b[1]]; }, { color: K.blue, width: 3.5 });
    var arrY = S.arrow(pos, function () { var b = pos(); return [b[0], b[1] + KV * (p.vy - g * tt.s.v)]; }, { color: K.green, width: 3.5 });
    var shX = S.point(function () { return [pos()[0], 0]; }, { color: K.blue, r: 6 });
    var shY = S.point(function () { return [-2.5, pos()[1]]; }, { color: K.green, r: 6 });
    var wall = S.segment([-2.5, 0], [-2.5, 12], { color: K.grey, width: 1.5, dash: 5 });
    var lx = S.tex([30, 4.5], '\\text{ngang: đều, } x = v_{0x}t', { color: K.blue, size: 0.9 });
    var ly = S.tex([30, 6.7], '\\text{đứng: biến đổi đều, } a = -g', { color: K.green, size: 0.9 });
    var trail = S.path(function () { var e = Math.max(tt.s.v, 0.001), r = []; for (var k = 0; k <= 40; k++) { var t = e * k / 40; r.push([p.vx * t, p.vy * t - g * t * t / 2]); } return r; }, { color: K.orange, width: 2.5 });
    var clk = S.tex([36, 22.5], function () { return 't = ' + S.fmt(tt.s.v, 2) + '\\ \\text{s}'; }, { color: K.white, size: 0.95 });
    var topDash = S.segment([p.vx * p.T / 2, 0], [p.vx * p.T / 2, p.H], { color: K.green, dash: 6, width: 2 });
    var hl = S.tex([p.vx * p.T / 2 + 4.3, p.H / 2], 'H = ' + S.fmt(p.H, 1) + '\\ \\text{m}', { color: K.green, size: 0.9 });
    var rseg = S.arrow([0, -1.7], [p.R, -1.7], { color: K.yellow, width: 3.5 });
    var rl = S.tex([p.R / 2, -3.2], 'R = ' + S.fmt(p.R, 1) + '\\ \\text{m}', { color: K.yellow, size: 0.95 });
    var f = S.tex([22, 22.6], 'T = \\dfrac{2v_0\\sin\\alpha}{g} = ' + S.fmt(p.T, 2) + '\\ \\text{s}', { color: K.white, size: 0.95 });
    var f2 = S.tex([22, 19.4], 'H = \\dfrac{v_0^2\\sin^2\\alpha}{2g},\\quad R = \\dfrac{v_0^2\\sin 2\\alpha}{g}', { color: K.white, size: 0.95 });
    var ta = S.path(pts(pa, 40), { color: K.teal, width: 2.5, dash: 8 });
    var tb = S.path(pts(pb, 40), { color: K.purple, width: 2.5, dash: 8 });
    var tm = S.path(pts(p, 40), { color: K.orange, width: 2.5 });
    var la = S.tex([pa.R + 0.5, 6.2], '30^\\circ', { color: K.teal, size: 0.9, anchor: 'left' });
    var lb = S.tex([pb.R * 0.33, pb.H + 1.4], '60^\\circ', { color: K.purple, size: 0.9 });
    var lr = S.tex([22, 15.5], 'R_{30^\\circ} = R_{60^\\circ} = ' + S.fmt(pa.R, 1) + '\\ \\text{m} < R_{45^\\circ}', { color: K.white, size: 0.9 });
    var sum = S.tex([22, 22.4], '\\text{Hai chuyển động độc lập, } R_{max}\\text{ khi } \\alpha = 45^\\circ', { color: K.yellow, size: 1.05 });

    S.step('Ném một quả bóng với vận tốc đầu $v_0 = 20$ m/s, hợp với phương ngang góc $\\alpha = 45^\\circ$. Bỏ qua sức cản không khí.',
      [S.create([ground, gun]), S.create(v0arr, { delay: 0.5 }), S.create(ang, { delay: 0.8 }), S.write([v0l, angl], { delay: 1.2 })]);
    S.step('Bí quyết: tách $\\vec v_0$ thành hai thành phần, <b>ngang</b> $v_{0x} = v_0\\cos\\alpha$ và <b>đứng</b> $v_{0y} = v_0\\sin\\alpha$.',
      [S.create(vxA), S.create(vyA, { delay: 0.8 }), S.write(vxl, { delay: 0.6 }), S.write(vyl, { delay: 1.4 })]);
    S.step('Bây giờ thả bóng bay (chiếu chậm). Chấm xanh dương là hình chiếu xuống mặt đất, chấm xanh lục là hình chiếu lên một thanh thẳng đứng.',
      [S.fadeOut([vxA, vyA, vxl, vyl, v0l, angl, ang], { dur: 0.5 }), S.fadeIn([wall, ball, shX, shY, arrX, arrY, trail, clk], { delay: 0.5 }), S.set(tt, { v: p.T, dur: 5.5, delay: 1, ease: 'linear' })], { wait: 0.5 });
    S.step('Hình chiếu ngang chuyển động <b>đều</b> ($v_x$ không đổi); hình chiếu đứng lên rồi xuống như vật ném thẳng đứng, $v_y = v_{0y} - gt$. Hai chuyển động không ảnh hưởng nhau.',
      [S.write([lx, ly])]);
    S.step('Đỉnh quỹ đạo khi $v_y = 0$, tại $t = T/2$. Độ cao cực đại $H = \\dfrac{v_0^2\\sin^2\\alpha}{2g} \\approx 10{,}2$ m.',
      [S.fadeOut([lx, ly], { dur: 0.4 }), S.create(topDash, { delay: 0.4 }), S.write(hl, { delay: 0.8 }), S.indicate(topDash, { delay: 1.4 })]);
    S.step('Thời gian bay $T = \\dfrac{2v_0\\sin\\alpha}{g} \\approx 2{,}88$ s, tầm xa $R = v_{0x}T = \\dfrac{v_0^2\\sin 2\\alpha}{g} \\approx 40{,}8$ m.',
      [S.write(f), S.create(rseg, { delay: 0.6 }), S.write(rl, { delay: 1 }), S.write(f2, { delay: 1.8 })]);
    S.step('Thử các góc khác với cùng $v_0$: $30^\\circ$ và $60^\\circ$ (bù nhau) cho <b>cùng tầm xa</b>, ngắn hơn tầm xa ở $45^\\circ$.',
      [S.fadeOut([f, f2, hl, topDash, ball, shX, shY, arrX, arrY, wall, clk, trail], { dur: 0.5 }), S.fadeIn(tm, { delay: 0.5 }), S.create(ta, { delay: 0.8, dur: 1.6 }), S.create(tb, { delay: 2.4, dur: 1.6 }), S.write([la, lb], { delay: 3.6 }), S.write(lr, { delay: 4 })]);
    S.step('<b>Tổng kết:</b> ném xiên = chuyển động đều theo phương ngang cộng với chuyển động biến đổi đều theo phương đứng; tầm xa lớn nhất khi $\\alpha = 45^\\circ$.',
      [S.fadeOut(lr, { dur: 0.4 }), S.write(sum, { delay: 0.5 }), S.indicate(tm, { delay: 1.2 })], { wait: 1.5 });
  }
});
