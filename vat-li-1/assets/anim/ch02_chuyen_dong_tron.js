/* Hoạt hình ch02 bài 8: chuyển động tròn đều, gia tốc và lực hướng tâm */
GeoAnim.register('ch02_chuyen_dong_tron', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var rm = 2, v = 4, m = 0.5, w = v / rm, T = 2 * Math.PI / w, a = v * v / rm, F = m * a;
    var R = 3.2, C = [-3.4, 0], H = [5, 2.2], sv = 0.4, sa = 0.2, hr = v * sv;
    var th = S.value(0), cut = S.value(0), u = S.value(0);
    var pos = function (t) { return [C[0] + R * Math.cos(t), C[1] + R * Math.sin(t)]; };
    var tan = function (t) { return [-Math.sin(t), Math.cos(t)]; };
    var ball = function () {
      var t = th.s.v, P = pos(t);
      if (cut.s.v < 0.5) return P;
      var d = tan(t); return [P[0] + d[0] * u.s.v, P[1] + d[1] * u.s.v];
    };
    var circ = S.circle(C, R, { color: K.grey, width: 2, dash: 6 });
    var O = S.point(C, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, -0.4] });
    var B = S.point(ball, { color: K.yellow, r: 8 });
    var ghost = S.circle(function () { return pos(th.s.v + 0.8); }, 0.22, { color: K.grey, dash: 4, width: 2 });
    var rad = S.segment(C, function () { return pos(th.s.v); }, { color: K.orange, width: 3, visible: function () { return cut.s.v < 0.5; } });
    var vA = S.arrow(ball, function () { var b = ball(), d = tan(th.s.v); return [b[0] + d[0] * v * sv, b[1] + d[1] * v * sv]; }, { color: K.blue, width: 4 });
    var vL = S.tex(function () { var b = ball(), d = tan(th.s.v); return [b[0] + d[0] * (v * sv + 0.5), b[1] + d[1] * (v * sv + 0.5)]; }, '\\vec v', { color: K.blue });
    var aA = S.arrow(function () { return pos(th.s.v); }, function () { var P = pos(th.s.v); return [P[0] + (C[0] - P[0]) / R * a * sa, P[1] + (C[1] - P[1]) / R * a * sa]; }, { color: K.green, width: 4, visible: function () { return cut.s.v < 0.5; } });
    var aL = S.tex(function () { var P = pos(th.s.v); return [P[0] + (C[0] - P[0]) / R * (a * sa * 0.5) - 0.55 * tan(th.s.v)[0], P[1] + (C[1] - P[1]) / R * (a * sa * 0.5) - 0.55 * tan(th.s.v)[1]]; }, '\\vec a_{ht}', { color: K.green });
    var Tt = S.arrow(function () { return pos(th.s.v); }, function () { var P = pos(th.s.v); return [P[0] + (C[0] - P[0]) / R * F * 0.4, P[1] + (C[1] - P[1]) / R * F * 0.4]; }, { color: K.red, width: 4, visible: function () { return cut.s.v < 0.5; } });
    // đồ thị vectơ vận tốc (gốc chung)
    var hc = S.circle(H, hr, { color: K.grey, width: 2, dash: 5 });
    var hH = S.point(H, { color: K.white, r: 3 });
    var tip = function (t) { var d = tan(t); return [H[0] + d[0] * hr, H[1] + d[1] * hr]; };
    var hv = S.arrow(H, function () { return tip(th.s.v); }, { color: K.blue, width: 3 });
    var hv2 = S.arrow(H, function () { return tip(th.s.v + 0.8); }, { color: K.blue, width: 3, dash: 5 });
    var dv = S.arrow(function () { return tip(th.s.v); }, function () { return tip(th.s.v + 0.8); }, { color: K.green, width: 4 });
    var hl = S.text([H[0], H[1] + hr + 0.45], 'các vectơ $\\vec v$ cùng gốc', { color: K.muted, size: 0.85 });
    var dl = S.tex([H[0] + hr + 0.6, H[1] - 1.3], '\\Delta\\vec v', { color: K.green, size: 0.95 });
    var nm = S.tex([-7.4, 4.5], 'm = ' + S.fmt(m, 1) + '\\ \\text{kg},\\ |\\vec v| = ' + v + '\\ \\text{m/s},\\ r = ' + rm + '\\ \\text{m}', { color: K.blue, size: 0.9, anchor: 'left' });
    var e1 = S.tex([2.4, -0.3], 'T = \\dfrac{2\\pi r}{v} = ' + S.fmt(T, 2) + '\\ \\text{s}', { color: K.white, size: 0.9, anchor: 'left' });
    var e1b = S.tex([2.4, -1.4], '\\omega = \\dfrac{v}{r} = ' + S.fmt(w, 0) + '\\ \\text{rad/s}', { color: K.white, size: 0.9, anchor: 'left' });
    var e2 = S.tex([2.4, -2.5], 'a_{ht} = \\dfrac{v^2}{r} = ' + S.fmt(a, 0) + '\\ \\text{m/s}^2', { color: K.green, size: 1 , anchor: 'left' });
    var e3 = S.tex([2.4, -3.5], 'F_{ht} = ma_{ht} = ' + S.fmt(F, 0) + '\\ \\text{N}', { color: K.red, size: 1, anchor: 'left' });
    var tL = S.tex(function () { var P = pos(th.s.v); return [P[0] + (C[0] - P[0]) / R * F * 0.4 * 0.5 - 0.3 * Math.cos(th.s.v + 1.57) , P[1] + (C[1] - P[1]) / R * F * 0.4 * 0.5 - 0.3 * Math.sin(th.s.v + 1.57)]; }, '\\vec T', { color: K.red });
    var e4 = S.tex([2.4, -4.4], '\\sum\\vec F = \\vec 0 \\Rightarrow \\text{đi thẳng đều}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var fin = S.tex([4.4, -4.0], 'F_{ht} = \\dfrac{mv^2}{r}', { color: K.yellow, size: 1.5 });

    S.step('Một viên bi $m = ' + m + '$ kg buộc vào dây, quay đều trên đường tròn bán kính $r = ' + rm + '$ m với tốc độ $v = ' + v + '$ m/s.',
      [S.create([circ, O]), S.create(B, { delay: 0.6 }), S.write(nm, { delay: 0.9 }), S.set(th, { v: Math.PI, dur: 2.5, delay: 1, ease: 'linear' })]);
    S.step('Vận tốc $\\vec v$ (xanh dương) luôn tiếp tuyến với đường tròn. Độ lớn không đổi nhưng <b>hướng đổi liên tục</b>.',
      [S.fadeIn([vA, vL], { dur: 0.6 }), S.set(th, { v: 3 * Math.PI, dur: 4.5, delay: 0.3, ease: 'linear' }), S.write([e1, e1b], { delay: 1.5 })]);
    S.step('Vectơ vận tốc đổi hướng thì có gia tốc. Vẽ các vectơ $\\vec v$ chung gốc: đầu mút chạy trên một đường tròn, độ biến thiên $\\Delta\\vec v$ hướng vào tâm.',
      [S.create([hc, hH], { dur: 0.6 }), S.fadeIn([hv, hv2, dv, ghost], { delay: 0.6 }), S.write([hl, dl], { delay: 0.8 }), S.set(th, { v: 5 * Math.PI, dur: 5, delay: 0.3, ease: 'linear' })]);
    S.step('Gia tốc hướng tâm $\\vec a_{ht}$ (xanh lá) luôn hướng vào tâm, vuông góc với $\\vec v$: $a_{ht} = v^2/r = ' + S.fmt(a, 0) + '$ m/s².',
      [S.fadeOut([hc, hH, hv, hv2, dv, ghost, hl, dl], { dur: 0.6 }), S.create([aA, rad], { delay: 0.5 }), S.write([aL, e2], { delay: 0.9 }), S.set(th, { v: 7 * Math.PI, dur: 5, delay: 0.3, ease: 'linear' })]);
    S.step('Theo định luật II Newton, cần một hợp lực hướng vào tâm: lực căng dây $\\vec T$ đóng vai trò lực hướng tâm, $F_{ht} = ma_{ht} = ' + S.fmt(F, 0) + '$ N.',
      [S.fadeOut(aA, { dur: 0.4 }), S.fadeOut(aL, { dur: 0.4 }), S.create(Tt, { delay: 0.5 }), S.write([tL, e3], { delay: 0.9 }), S.set(th, { v: 8 * Math.PI, dur: 3, delay: 0.3, ease: 'linear' })]);
    S.step('Nếu dây đứt: không còn lực hướng tâm, hợp lực bằng $0$, bi bay thẳng theo phương tiếp tuyến (định luật I Newton).',
      [S.fadeOut([Tt, tL, rad], { dur: 0.3 }), S.set(cut, { v: 1, dur: 0.01, delay: 0.3 }), S.set(u, { v: 3.4, dur: 3, delay: 0.5, ease: 'linear' }), S.write(e4, { delay: 1 })]);
    S.step('<b>Tổng kết:</b> lực hướng tâm không phải lực mới, mà là hợp lực hướng vào tâm: $F_{ht} = m\\dfrac{v^2}{r} = m\\omega^2 r$.',
      [S.fadeOut([e1, e1b, e2, e3, e4], { dur: 0.5 }), S.write(fin, { delay: 0.6 }), S.indicate(fin, { delay: 1.8 })], { wait: 1 });
  }
});
