/* Hoạt hình ch06 bài 4: dẫn εx′ từ độ giãn của đường chéo, rồi xoay phân tố. */
GeoAnim.register('ch06_b4', {
  bbox: [-7.2, 4.4, 7.2, -4.4],
  build: function (S, K) {
    var O = [-5.5, -2.2], w = 4.4, h = 3.3, B = [O[0] + w, O[1]], P = [O[0] + w, O[1] + h], D = Math.PI / 180;
    var cheo = S.arrow(O, P, { color: K.green, width: 5 });
    var cx = S.segment(O, B, { color: K.grey, width: 3, dash: 8 }), cy = S.segment(B, P, { color: K.grey, width: 3, dash: 8 });
    var goc = S.arc(O, 0.9, 0, Math.atan2(h, w) / D, { color: K.green });
    var t0 = [S.tex([-4.3, -1.85], '\\theta', { color: K.green }), S.tex([-3.3, -2.65], 'dx = ds\\cos\\theta', { color: K.white, size: 0.9 }), S.tex([0.3, -0.6], 'dy = ds\\sin\\theta', { color: K.white, size: 0.9 }), S.tex([-3.9, 0.1], 'ds', { color: K.green, size: 1.2 })];
    var u = [w / 5.5, h / 5.5];
    var buoc = function (v, color, y, tex) {
      var q = [P[0] + v[0], P[1] + v[1]], p = v[0] * u[0] + v[1] * u[1], f = [P[0] + p * u[0], P[1] + p * u[1]];
      return [S.arrow(P, q, { color: color, width: 5 }), S.segment(q, f, { color: K.grey, dash: 6, width: 2 }), S.segment(P, f, { color: K.yellow, width: 7 }), S.tex([3.8, y], tex, { color: color, size: 1.05 })];
    };
    var s1 = buoc([1.1, 0], K.blue, 2.6, '\\varepsilon_x\\,dx\\cos\\theta');
    var s2 = buoc([0, 0.9], K.teal, 1.5, '\\varepsilon_y\\,dy\\sin\\theta');
    var s3 = buoc([0.9, 0], K.orange, 0.4, '\\gamma_{xy}\\,dy\\cos\\theta');
    var tong = S.tex([3.4, -1.1], '\\text{cộng lại, chia cho } ds', { color: K.yellow, size: 0.95 });
    var kq = S.tex([3.1, -2.5], '\\varepsilon_{x\'} = \\varepsilon_x c^2 + \\varepsilon_y s^2 + \\gamma_{xy}\\, s c', { color: K.yellow, size: 1.1 });
    S.step('Lấy một đoạn $ds$ nghiêng góc $\\theta$. Nó là đường chéo của hình chữ nhật $dx$, $dy$.', [S.create([cx, cy]), S.create(cheo, { delay: 0.5 }), S.create(goc, { delay: 1 }), S.fadeIn(t0, { delay: 1 })]);
    S.step('Phân tố giãn theo $x$: đầu mút dịch ngang $\\varepsilon_x dx$. Chiếu lên $ds$ được phần giãn thứ nhất.', [S.create(s1.slice(0, 3)), S.write(s1[3], { delay: 0.8 })]);
    S.step('Giãn theo $y$: đầu mút dịch lên $\\varepsilon_y dy$.', [S.fadeOut(s1.slice(0, 3)), S.create(s2.slice(0, 3), { delay: 0.4 }), S.write(s2[3], { delay: 1.1 })]);
    S.step('Trượt $\\gamma_{xy}$: cạnh trên trượt ngang $\\gamma_{xy} dy$.', [S.fadeOut(s2.slice(0, 3)), S.create(s3.slice(0, 3), { delay: 0.4 }), S.write(s3[3], { delay: 1.1 })]);
    S.step('Ba phần cộng lại là độ giãn của $ds$. Chia cho $ds$ được $\\varepsilon_{x\'}$ (viết $c=\\cos\\theta$, $s=\\sin\\theta$).', [S.write(tong), S.write(kq, { delay: 0.8 })], { wait: 1.5 });
    var cu = [cheo, cx, cy, goc, tong, kq, s1[3], s2[3], s3[3]].concat(t0, s3.slice(0, 3));
    var e = { x: 600, y: -200, g: 600 }, th = S.value(0), C = [-3.3, 0], a = 1.6, k = 0.00045;
    var Pt = function (i, j, d) {
      var r = VL.rotE(e, th.s.v), kk = d ? k : 0, X = i * a * (1 + kk * r.x) + kk * r.g / 2 * j * a, Y = j * a * (1 + kk * r.y) + kk * r.g / 2 * i * a, t = th.s.v * D;
      return [C[0] + X * Math.cos(t) - Y * Math.sin(t), C[1] + X * Math.sin(t) + Y * Math.cos(t)];
    };
    var vg = S.polygon(function () { return [Pt(-1, -1), Pt(1, -1), Pt(1, 1), Pt(-1, 1)]; }, { color: K.grey, dash: 8 });
    var vm = S.polygon(function () { return [Pt(-1, -1, 1), Pt(1, -1, 1), Pt(1, 1, 1), Pt(-1, 1, 1)]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 4 });
    var mx = S.arrow(C, function () { var t = th.s.v * D; return [C[0] + 3 * Math.cos(t), C[1] + 3 * Math.sin(t)]; }, { color: K.green, width: 4 });
    var r = function () { return VL.rotE(e, th.s.v); };
    var so = [S.tex([3.6, 2.3], function () { return '\\theta = ' + S.fmt(th.s.v, 1) + '^\\circ'; }, { color: K.green, size: 1.2 }),
      S.tex([3.6, 1.0], function () { return '\\varepsilon_{x\'} = ' + S.fmt(r().x, 0) + '\\times10^{-6}'; }, { color: K.blue, size: 1.1 }),
      S.tex([3.6, -0.1], function () { return '\\varepsilon_{y\'} = ' + S.fmt(r().y, 0) + '\\times10^{-6}'; }, { color: K.teal, size: 1.1 }),
      S.tex([3.6, -1.2], function () { return '\\gamma_{x\'y\'} = ' + S.fmt(r().g, 0) + '\\times10^{-6}'; }, { color: K.orange, size: 1.1 })];
    var tp = VL.chinhE(e).t1;
    var chinh = S.tex([0, -3.6], '\\gamma_{x\'y\'} = 0:\\ \\text{phương chính}', { color: K.yellow, size: 1.15 });
    S.step('Cùng một trạng thái biến dạng, nhìn theo phân tố xoay góc $\\theta$ thì ba con số đổi.', [S.fadeOut(cu), S.create(vg, { delay: 0.6 }), S.create(vm, { delay: 0.8 }), S.create(mx, { delay: 1 }), S.write(so, { delay: 1 })]);
    S.step('Xoay dần: $\\varepsilon_{x\'}$, $\\varepsilon_{y\'}$ đổi nhưng <b>tổng</b> của chúng không đổi.', [S.set(th, { v: 60 }, { dur: 3 })], { wait: 0.8 });
    S.step('Tại $\\theta \\approx ' + String(Math.round(tp * 10) / 10).replace('.', '{,}') + '^\\circ$ góc vuông không bị méo: đó là phương của biến dạng chính.', [S.set(th, { v: tp }, { dur: 2.5 }), S.write(chinh, { delay: 2 })], { wait: 1.5 });
  }
});
