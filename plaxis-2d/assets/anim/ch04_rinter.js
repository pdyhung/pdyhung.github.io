/* Rinter: đường bao sức chống cắt của mặt tiếp xúc nằm dưới đường bao của đất */
GeoAnim.register('ch04_rinter', {
  bbox: [-2.4, 6.2, 10.6, -2],
  build: function (S, K) {
    var c = 8, ph = 20, R0 = 0.6, f = S.fmt, D = Math.PI / 180, tp = Math.tan(ph * D), sx = 0.09, sy = 0.1, sn = 50, smax = 100;
    var Rt = S.value(R0);
    function X(s) { return s * sx; } function Y(t) { return t * sy; }
    var ax = S.arrow([0, 0], [9.6, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 5.6], { color: K.grey, width: 2 });
    var ts = S.tex([9.5, -0.5], "\\sigma'_n", { color: K.grey, size: 1.0 }), tt = S.tex([-0.6, 5.5], '\\tau', { color: K.grey, size: 1.0 });
    var soil = S.segment([X(0), Y(c)], [X(smax), Y(c + smax * tp)], { color: K.blue, width: 4 });
    var tsoil = S.tex([4.6, 5.55], "\\tau = c' + \\sigma'_n\\tan\\varphi'", { color: K.blue, size: 0.95 });
    var itf = S.segment(function () { return [X(0), Y(Rt.s.v * c)]; }, function () { return [X(smax), Y(Rt.s.v * (c + smax * tp))]; }, { color: K.orange, width: 4 });
    var tint = S.tex([6.4, 0.5], "\\tau_i = R_{inter}\\,(c' + \\sigma'_n\\tan\\varphi')", { color: K.orange, size: 0.95 });
    var gap = S.polygon(function () { return [[X(0), Y(c)], [X(smax), Y(c + smax * tp)], [X(smax), Y(Rt.s.v * (c + smax * tp))], [X(0), Y(Rt.s.v * c)]]; }, { color: K.red, width: 0, fill: K.red, fillOpacity: 0.18 });
    var cc = S.tex([-1.35, Y(c)], "c'=" + c, { color: K.blue, size: 0.85 });
    var ci = S.tex(function () { return [-1.6, Y(Rt.s.v * c) - 0.5]; }, function () { return 'c_i=' + f(Rt.s.v * c, 1); }, { color: K.orange, size: 0.85 });
    var ph1 = S.tex([8.4, 5.0], "\\varphi' = " + ph + '^{\\circ}', { color: K.blue, size: 0.85 });
    var ph2 = S.tex(function () { return [8.0, 2.05]; }, function () { return '\\varphi_i = ' + f(Math.atan(Rt.s.v * tp) / D, 1) + '^{\\circ}'; }, { color: K.orange, size: 0.85 });
    var vl = S.segment([X(sn), 0], [X(sn), Y(c + sn * tp)], { color: K.white, width: 2, dash: 6 });
    var p1 = S.point([X(sn), Y(c + sn * tp)], { color: K.blue, r: 6 }), p2 = S.point(function () { return [X(sn), Y(Rt.s.v * (c + sn * tp))]; }, { color: K.orange, r: 6 });
    var t50 = S.tex([X(sn), -0.55], "\\sigma'_n=" + sn, { color: K.white, size: 0.85 });
    var r1 = S.tex([X(sn) - 0.9, Y(c + sn * tp) + 0.7], '\\tau=' + f(c + sn * tp, 1), { color: K.blue, size: 0.85 });
    var r2 = S.tex(function () { return [X(sn) + 1.2, Y(Rt.s.v * (c + sn * tp)) - 0.45]; }, function () { return '\\tau_i=' + f(Rt.s.v * (c + sn * tp), 1); }, { color: K.orange, size: 0.85 });
    var tR = S.tex(function () { return [1.7, 3.9]; }, function () { return 'R_{inter}=' + f(Rt.s.v, 2); }, { color: K.yellow, size: 1.0 });
    var tG = S.tex([5.0, -1.3], 'G_i = R_{inter}^{2}\\,G', { color: K.teal, size: 0.9 });
    S.step('Đất có sức chống cắt τ = c′ + σ′n·tanφ′. Đường bao này là đường xanh.', [S.create([ax, ay]), S.write([ts, tt], {}), S.create(soil, { delay: 0.5 }), S.write(tsoil, { delay: 1 }), S.write(cc, { delay: 1 }), S.write(ph1, { delay: 1.2 })]);
    S.step('Mặt tường nhẵn trượt trên đất dễ hơn đất trượt trên đất. Ta nhân hệ số Rinter &lt; 1.', [S.write(tR), S.show(itf), S.write(tint, { delay: 0.8 })]);
    S.step('Cả c và tanφ đều được nhân với Rinter: đường cam thấp hơn và thoải hơn.', [S.fadeIn(gap), S.write(ci, { delay: 0.4 }), S.write(ph2, { delay: 0.8 })]);
    S.step('Ví dụ tại σ′n = 50 kN/m²: đất chịu được 26,2, mặt tiếp xúc chỉ chịu được 15,7.', [S.create(vl), S.show([p1, p2], {}), S.write(t50), S.write([r1, r2], { delay: 0.5 })]);
    S.step('Thử cho Rinter tăng dần tới 1: hai đường trùng nhau, mặt tiếp xúc "dính" hoàn toàn như đất (Rigid).', [S.set(Rt, { v: 1 }, { dur: 3 })]);
    S.step('Rinter chỉ giảm độ bền; độ cứng của mặt tiếp xúc cũng giảm theo G_i = Rinter²·G.', [S.write(tG), S.indicate(tR, { delay: 0.6 })], { wait: 1 });
  }
});
