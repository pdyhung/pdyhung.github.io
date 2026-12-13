/* Hoạt hình ch05 bài 1: động học quay — θ, ω, α của đĩa quay nhanh dần (ω0 = 2 rad/s, α = 1,5 rad/s²) */
GeoAnim.register('ch05_dong_hoc_quay', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var w0 = 2, al = 1.5, DEG = Math.PI / 180;
    var t = S.value(0);
    var th = function () { return w0 * t.s.v + 0.5 * al * t.s.v * t.s.v; };
    var om = function () { return w0 + al * t.s.v; };
    var C0 = [-4.6, 0.4], R = 2.1;
    var P = function () { return [C0[0] + R * Math.cos(th()), C0[1] + R * Math.sin(th())]; };
    var disc = S.circle(C0, R, { color: K.muted, width: 2.5, fill: K.muted, fillOpacity: 0.08 });
    var axis = S.point(C0, { color: K.white, r: 4 });
    var ref = S.segment(C0, [C0[0] + R + 0.7, C0[1]], { color: K.grey, dash: 6, width: 2 });
    var refL = S.tex([C0[0] + R + 1.0, C0[1] + 0.35], 'Ox', { color: K.grey, size: 0.8 });
    var spoke = S.segment(C0, P, { color: K.white, width: 3 });
    var Pt = S.point(P, { color: K.blue, r: 7 });
    var arcA = S.arc(C0, 0.8, 0, function () { return th() / DEG; }, { color: K.blue, width: 3 });
    var arcS = S.arc(C0, R, 0, function () { return th() / DEG; }, { color: K.blue, width: 6 });
    var thTx = S.tex([-4.6, -2.45], function () { return '\\theta = ' + S.fmt(th(), 2) + '\\text{ rad} \\approx ' + S.fmt(th() / DEG, 1) + '^\\circ'; }, { color: K.blue, size: 0.9 });
    var omTx = S.tex([-4.6, -3.45], function () { return '\\omega = ' + S.fmt(om(), 2) + '\\text{ rad/s}'; }, { color: K.green, size: 0.9 });
    var oneTurn = S.tex([-4.6, -4.4], '1\\text{ vòng} = 2\\pi\\text{ rad} \\approx ' + S.fmt(2 * Math.PI, 3) + '\\text{ rad}', { color: K.muted, size: 0.8 });

    /* đồ thị ω–t: t (s) -> x = 1 + 1.6 t ; ω -> y = -4 + 0.8 ω */
    var gx = function (tt) { return 1 + 1.6 * tt; }, gy = function (w) { return -4 + 0.8 * w; };
    var axT = S.arrow([0.7, -4], [7.9, -4], { color: K.muted, width: 2 });
    var axW = S.arrow([1, -4.3], [1, 3.6], { color: K.muted, width: 2 });
    var lT = S.tex([7.5, -3.55], 't\\ (\\text{s})', { color: K.muted, size: 0.8 });
    var lW = S.tex([1.7, 3.7], '\\omega\\ (\\text{rad/s})', { color: K.green, size: 0.8 });
    var l0 = S.tex([0.35, gy(w0)], '2', { color: K.green, size: 0.75 });
    var l4 = S.tex([gx(4), -4.5], '4', { color: K.muted, size: 0.75 });
    var graph = S.graph(function (x) { return gy(w0 + al * (x - 1) / 1.6); }, 1, gx(4), { color: K.green, width: 3.5 });
    var dot = S.point(function () { return [gx(t.s.v), gy(om())]; }, { color: K.green, r: 6 });
    var area = S.polygon(function () { var x = gx(t.s.v); return [[1, -4], [1, gy(w0)], [x, gy(om())], [x, -4]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 1.5 });
    var t1 = 1, t3 = 3, w1 = w0 + al * t1, w3 = w0 + al * t3;
    var tri = S.polyline([[gx(t1), gy(w1)], [gx(t3), gy(w1)], [gx(t3), gy(w3)]], { color: K.orange, width: 3 });
    var triH = S.tex([gx(2), gy(w1) - 0.45], '\\Delta t = ' + (t3 - t1), { color: K.orange, size: 0.8 });
    var triV = S.tex([gx(t3) + 0.95, (gy(w1) + gy(w3)) / 2], '\\Delta\\omega = ' + S.fmt(w3 - w1, 1), { color: K.orange, size: 0.8 });
    var alTx = S.tex([4.2, 3.0], '\\alpha = \\dfrac{\\Delta\\omega}{\\Delta t} = ' + S.fmt((w3 - w1) / (t3 - t1), 1) + '\\text{ rad/s}^2', { color: K.orange, size: 0.95 });
    var eq1 = S.tex([-4.6, 4.45], '\\omega = \\omega_0 + \\alpha t', { color: K.green, size: 0.95 });
    var eq2 = S.tex([-4.6, 3.6], '\\theta = \\omega_0 t + \\tfrac12\\alpha t^2', { color: K.blue, size: 0.95 });
    var T = 4, dth = w0 * T + 0.5 * al * T * T;
    var res = S.tex([-4.6, -4.4], '\\Delta\\theta = ' + S.fmt(dth, 0) + '\\text{ rad} \\approx ' + S.fmt(dth / (2 * Math.PI), 2) + '\\text{ vòng}', { color: K.yellow, size: 1.0 });
    var areaTx = S.tex([4.4, -1.7], '\\Delta\\theta = \\text{diện tích}', { color: K.blue, size: 0.85 });

    S.step('Một chiếc đĩa quay quanh trục qua tâm. Ta theo dõi một điểm trên mép đĩa và đo góc từ đường chuẩn $Ox$.',
      [S.create(disc), S.create(axis), S.create(ref), S.write(refL), S.create(spoke, { delay: 0.5 }), S.create(Pt, { delay: 0.7 })]);
    S.step('Đĩa quay ngược chiều kim đồng hồ (chiều dương). Cung chắn góc $s$ chia bán kính $r$ cho <b>tọa độ góc</b> $\\theta = s/r$ tính bằng radian; một vòng là $2\\pi$ rad.',
      [S.create(arcA), S.create(arcS), S.write(thTx, { delay: 0.3 }), S.write(oneTurn, { delay: 0.6 }), S.set(t, { v: 1, dur: 2.2, delay: 0.4, ease: 'inOut' })]);
    S.step('Đĩa càng lúc càng nhanh. <b>Tốc độ góc</b> $\\omega = d\\theta/dt$ cho biết góc quét mỗi giây; đồ thị $\\omega$–$t$ ở bên phải đi lên.',
      [S.fadeOut([arcA, arcS], { dur: 0.4 }), S.fadeOut(oneTurn), S.write(omTx), S.create([axT, axW]), S.write([lT, lW, l0, l4]), S.create(graph, { delay: 0.6, dur: 1.2 }), S.create(dot, { delay: 1.4 }), S.set(t, { v: 2, dur: 2, delay: 0.5, ease: 'linear' })]);
    S.step('Độ dốc của đồ thị $\\omega$–$t$ là <b>gia tốc góc</b> $\\alpha = \\Delta\\omega/\\Delta t$. Ở đây $\\omega$ tăng đều nên $\\alpha = 1{,}5$ rad/s² không đổi.',
      [S.create(tri, { dur: 1.2 }), S.write([triH, triV], { delay: 1 }), S.write(alTx, { delay: 1.6 })]);
    S.step('Với $\\alpha$ không đổi: $\\omega = \\omega_0 + \\alpha t$ và $\\theta = \\omega_0 t + \\tfrac12\\alpha t^2$ — giống chuyển động thẳng biến đổi đều.',
      [S.fadeOut([tri, triH, triV, alTx], { dur: 0.4 }), S.write(eq1, { delay: 0.5 }), S.write(eq2, { delay: 1.3 })]);
    S.step('Cho $t$ chạy tới $4$ s: góc quay thêm $\\Delta\\theta$ chính là <b>diện tích</b> dưới đồ thị $\\omega$–$t$.',
      [S.fadeIn(area), S.write(areaTx, { delay: 0.5 }), S.set(t, { v: 4, dur: 3.5, delay: 0.3, ease: 'linear' })]);
    S.step('Tính: $\\Delta\\theta = 2\\cdot 4 + \\tfrac12\\cdot 1{,}5\\cdot 4^2 = ' + S.fmt(dth, 0) + '$ rad, tức khoảng $' + S.fmt(dth / (2 * Math.PI), 2) + '$ vòng.',
      [S.fadeOut(areaTx, { dur: 0.3 }), S.write(res, { delay: 0.3 }), S.indicate(area, { delay: 0.5 })]);
    S.step('<b>Tổng kết:</b> $\\omega = d\\theta/dt$, $\\alpha = d\\omega/dt$; với $\\alpha$ không đổi dùng $\\omega = \\omega_0 + \\alpha t$, $\\theta = \\theta_0 + \\omega_0 t + \\tfrac12\\alpha t^2$. Độ dốc $\\omega$–$t$ là $\\alpha$, diện tích là $\\Delta\\theta$.',
      [S.indicate(eq1), S.indicate(eq2, { delay: 0.5 }), S.indicate(res, { delay: 1 })], { wait: 1.5 });
  }
});
