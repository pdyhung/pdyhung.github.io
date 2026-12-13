/* Hoạt hình ch23 bài 8: cộng hai vectơ cho bằng độ dài và góc: đổi tọa độ, cộng, đổi lại */
GeoAnim.register('ch23_cong_theo_do_dai_huong', {
  bbox: [-4, 8.5, 10, -2.5], grid: true, axes: true,
  build: function (S, K) {
    var D = Math.PI / 180, O = [0, 0];
    var ang = function (x, y) { return (Math.atan2(y, x) / D + 360) % 360; };
    var lu = 6, tu = 20, lv = 4, tv = 100;
    var u = [lu * Math.cos(tu * D), lu * Math.sin(tu * D)], v = [lv * Math.cos(tv * D), lv * Math.sin(tv * D)];
    var s = [u[0] + v[0], u[1] + v[1]], ls = Math.hypot(s[0], s[1]), ts = ang(s[0], s[1]);
    var f = function (x) { return S.fmt(x, 2); };
    var au = S.arrow(O, u, { color: K.blue, width: 4 });
    var av = S.arrow(O, v, { color: K.green, width: 4 });
    var tu_ = S.tex([4.4, 0.4], '\\vec{u}:\\ 6,\\ 20^{\\circ}', { color: K.blue, size: 0.9 });
    var tv_ = S.tex([-2.2, 3.6], '\\vec{v}:\\ 4,\\ 100^{\\circ}', { color: K.green, size: 0.9 });
    var cu = S.tex([-3.6, 7.8], '\\vec{u} = (6\\cos 20^{\\circ};\\, 6\\sin 20^{\\circ}) = (' + f(u[0]) + ';\\, ' + f(u[1]) + ')', { color: K.blue, size: 0.9, anchor: 'left' });
    var cv = S.tex([-3.6, 6.8], '\\vec{v} = (4\\cos 100^{\\circ};\\, 4\\sin 100^{\\circ}) = (' + f(v[0]) + ';\\, ' + f(v[1]) + ')', { color: K.green, size: 0.9, anchor: 'left' });
    var av2 = S.arrow(u, s, { color: K.green, width: 3, dash: 8 });
    var as = S.arrow(O, s, { color: K.yellow, width: 5 });
    var cs = S.tex([-3.6, 5.8], '\\vec{s} = \\vec{u} + \\vec{v} = (' + f(u[0]) + ' + (' + f(v[0]) + ');\\, ' + f(u[1]) + ' + ' + f(v[1]) + ') = (' + f(s[0]) + ';\\, ' + f(s[1]) + ')', { color: K.yellow, size: 0.9, anchor: 'left' });
    var cl = S.tex([-3.6, 4.6], '|\\vec{s}| = \\sqrt{' + f(s[0]) + '^2 + ' + f(s[1]) + '^2} \\approx ' + f(ls), { color: K.yellow, size: 0.9, anchor: 'left' });
    var ct = S.tex([-3.6, 3.6], '\\theta = \\arctan\\dfrac{' + f(s[1]) + '}{' + f(s[0]) + '} \\approx ' + S.fmt(ts, 1) + '^{\\circ}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var arc = S.arc(O, 1.4, 0, ts, { color: K.orange, width: 3 });
    var warn = S.tex([6.9, 1.2], '6 + 4 = 10 \\ne ' + f(ls), { color: K.red, size: 1.0 });
    var wr = S.text([6.9, 0.1], 'không cộng độ dài!', { color: K.red });

    S.step('Cho $\\vec{u}$ dài $6$, góc $20^{\\circ}$ và $\\vec{v}$ dài $4$, góc $100^{\\circ}$. Cộng chúng thế nào?',
      [S.create(au), S.create(av, { delay: 0.6 }), S.write([tu_, tv_], { delay: 1.2 })]);
    S.step('Bước 1: đổi từng vectơ sang <b>tọa độ</b> bằng $(|\\vec{v}|\\cos\\theta;\\ |\\vec{v}|\\sin\\theta)$.',
      [S.write(cu), S.write(cv, { delay: 1.4 })]);
    S.step('Hình học: nối đuôi $\\vec{v}$ vào đầu $\\vec{u}$; tổng $\\vec{s}$ là vectơ từ gốc đến điểm cuối.',
      [S.create(av2, { dur: 1.4 }), S.create(as, { delay: 1.4, dur: 1.4 })]);
    S.step('Bước 2: cộng các tọa độ tương ứng để có tọa độ của tổng $\\vec{s}$.',
      [S.write(cs)]);
    S.step('Bước 3: tính độ dài $\\sqrt{x^2 + y^2}$ rồi góc hướng của $\\vec{s}$ (góc phần tư I nên $\\theta = \\arctan\\frac{y}{x}$).',
      [S.write(cl), S.write(ct, { delay: 1.4 }), S.create(arc, { delay: 1.8 })]);
    S.step('Chú ý: $|\\vec{u}| + |\\vec{v}| = 10$ nhưng $|\\vec{s}| \\approx ' + f(ls) + '$. <b>Không được</b> cộng độ dài với độ dài hay góc với góc.',
      [S.write([warn, wr]), S.indicate(as, { delay: 0.8 })]);
    S.step('Tổng kết: đổi sang tọa độ, cộng, rồi đổi ngược về độ dài và hướng.',
      [S.indicate([cs, cl, ct], { dur: 1.3 })], { wait: 1.5 });
  }
});
