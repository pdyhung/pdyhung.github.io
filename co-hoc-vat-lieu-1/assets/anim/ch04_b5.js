/* Hoạt hình ch04 bài 5: xoay tới θs; so τ trong mặt phẳng và tuyệt đối. */
GeoAnim.register('ch04_b5', {
  bbox: [-9, 5.4, 9, -5.4],
  build: function (S, K) {
    var s = { x: 90, y: 30, xy: 40 }, p = VL.chinh(s), th = S.value(p.t1);
    var g = CH04A.phanTo(S, K, [-4.8, 0.6], 1.4, function () { return th.s.v; }, s);
    var tth = S.tex([-4.8, -3.2], function () { return '\\theta=' + S.fmt(th.s.v, 1) + '^\\circ'; }, { color: K.yellow, size: 1.1 });
    var val = S.tex([-4.8, -4.4], function () { var r = VL.rot(s, th.s.v); return '\\sigma=' + S.fmt(r.x, 1) + ',\\ \\tau=' + S.fmt(r.xy, 1); }, { color: K.white });
    var t1 = S.tex([4, 4.6], '\\sigma_1=110,\\ \\sigma_2=10,\\ \\sigma_3=0\\ \\text{(MPa)}', { color: K.green, size: 0.95 });
    var X = function (v) { return 0.4 + v / 110 * 6.6; };
    var truc = S.arrow([-0.4, 0], [8.4, 0], { color: K.grey, width: 2 });
    var ts = S.tex([8.4, -0.5], '\\sigma', { color: K.grey });
    var tron = function (u, v, color, w) { return S.circle([(X(u) + X(v)) / 2, 0], (X(u) - X(v)) / 2, { color: color, width: w }); };
    var c12 = tron(110, 10, K.blue, 4), c23 = tron(10, 0, K.grey, 3), c13 = tron(110, 0, K.purple, 5);
    var d12 = S.point([X(60), 3], { color: K.blue, r: 7 }), d13 = S.point([X(55), 3.3], { color: K.purple, r: 7 });
    var l12 = S.tex([X(60) + 0.3, 2.3], 'R=50', { color: K.blue });
    var l13 = S.tex([X(55) - 1.9, 3.7], '\\tau_{abs}=55', { color: K.purple });
    var dm = [0, 10, 110].map(function (v, i) { return S.tex([X(v) + (i === 0 ? -0.3 : i === 1 ? 0.35 : 0.5), -0.45], '' + v, { color: K.green, size: 0.85 }); });
    var ct = S.tex([3.8, -4.5], '\\tau_{abs}=\\dfrac{\\sigma_{max}-\\sigma_{min}}{2}=\\dfrac{110-0}{2}=55', { color: K.purple });
    S.step('Phân tố đang ở mặt chính: $\\sigma_1=110$, $\\sigma_2=10$ MPa, không có $\\tau$.', [S.create([g.box].concat(g.sig, g.tau)), S.write([tth, val], { delay: 0.8 })]);
    S.step('Xoay dần khỏi mặt chính: ứng suất tiếp (cam) xuất hiện và lớn lên.', [S.set(th, { v: p.t1 - 20 }, { dur: 2.5 })]);
    S.step('Quay đủ $45^\\circ$ tới $\\theta_s=-18{,}4^\\circ$: $\\tau$ đạt lớn nhất $R=50$, còn $\\sigma=60$ trên cả bốn mặt.', [S.set(th, { v: p.ts }, { dur: 2.5 })], { wait: 1.5 });
    S.step('Đó mới là xoay quanh trục $z$. Vẽ ba ứng suất chính lên một trục, kể cả $\\sigma_3=0$.', [S.create(truc), S.write(ts), S.write(t1), S.write(dm, { delay: 0.8 })]);
    S.step('Vòng tròn qua $\\sigma_1$, $\\sigma_2$ có bán kính $50$: đó là trượt trong mặt phẳng $xy$.', [S.create(c12), S.create(d12, { delay: 1 }), S.write(l12, { delay: 1.2 })]);
    S.step('Xoay quanh trục chính khác ta được vòng qua $\\sigma_2$, $\\sigma_3$ (nhỏ)...', [S.create(c23)]);
    S.step('... và vòng qua $\\sigma_1$, $\\sigma_3$, <b>lớn nhất</b>, bán kính $55$ MPa.', [S.create(c13, { dur: 1.8 }), S.create(d13, { delay: 1.8 }), S.write(l13, { delay: 2 })]);
    S.step('Vì $\\sigma_1,\\sigma_2$ cùng dương, trượt nguy hiểm nhất nằm <b>ngoài</b> mặt phẳng $xy$.', [S.write(ct), S.indicate(c13, { delay: 1 })], { wait: 1.5 });
  }
});
