/* Hoạt hình ch05 bài 4: xoay phân tố ↔ điểm chạy trên vòng tròn; cuối cùng là ba vòng tròn. */
GeoAnim.register('ch05_b4', {
  bbox: [-9, 5.6, 9, -5.8],
  build: function (S, K) {
    var s = { x: 110, y: 30, xy: 30 }, th = S.value(0), p = VL.chinh(s);
    var g = CH05A.phanTo(S, K, [-6, 0.6], 1.15, function () { return th.s.v; }, s);
    var matN = S.segment(function () { var t = th.s.v * Math.PI / 180, c = Math.cos(t), n = Math.sin(t); return [-6 + 1.15 * (c + n), 0.6 + 1.15 * (n - c)]; },
      function () { var t = th.s.v * Math.PI / 180, c = Math.cos(t), n = Math.sin(t); return [-6 + 1.15 * (c - n), 0.6 + 1.15 * (n + c)]; }, { color: K.red, width: 7 });
    var tth = S.tex([-6, -3], function () { return '\\theta=' + S.fmt(th.s.v, 0) + '^\\circ'; }, { color: K.yellow, size: 1.15 });
    var m = CH05A.he(S, K, { s: s, k: 0.066, O: [-1.4, -0.3], x0: -2.7, x1: 7.9, h: 4.2 });
    var vong = S.circle(m.C, m.r, { color: K.blue, width: 4, fill: K.blue, fillOpacity: 0.06 });
    var C = S.point(m.C, { color: K.white, r: 6 });
    var pX = S.point(m.P(0), { color: K.orange, r: 8 }), tX = S.tex([m.P(0)[0] + 0.55, m.P(0)[1] - 0.35], 'X', { color: K.orange });
    var cx0 = S.segment(m.C, m.P(0), { color: K.orange, width: 3 });
    var N = S.point(function () { return m.P(th.s.v); }, { color: K.red, r: 8 });
    var ban = S.segment(m.C, function () { return m.P(th.s.v); }, { color: K.red, width: 4 });
    var V = S.point(function () { return m.P(th.s.v + 90); }, { color: K.teal, r: 8 });
    var banV = S.segment(m.C, function () { return m.P(th.s.v + 90); }, { color: K.teal, width: 3, dash: 7 });
    var cung = S.arc(m.C, 1.1, -2 * p.t1, function () { return -2 * p.t1 + 2 * th.s.v + 0.01; }, { color: K.yellow, width: 4 });
    var so = S.tex([2.4, 4.8], function () { var r = VL.rot(s, th.s.v); return '\\sigma_n=' + S.fmt(r.x, 1) + ',\\quad\\tau_{nt}=' + S.fmt(r.xy, 1); }, { color: K.red, size: 1.15 });
    var t2 = S.tex([2.4, -5.1], '\\text{đi }2\\theta=60^\\circ\\text{ từ X, cùng chiều}', { color: K.yellow });
    var d0 = S.point([m.X(0), m.C[1]], { color: K.white, r: 6 }), tO = S.tex([m.X(0) - 0.4, m.C[1] - 0.45], '\\sigma_3', { color: K.white });
    var p3 = VL.chinh(s);
    var v2 = S.circle([m.X(p3.s2 / 2), m.C[1]], 0.066 * Math.abs(p3.s2) / 2 + 0.001, { color: K.green, width: 4 });
    var v3 = S.circle([m.X(p3.s1 / 2), m.C[1]], 0.066 * p3.s1 / 2, { color: K.purple, width: 4 });
    var t3 = S.tex([2.4, -5.1], '\\sigma_1=120,\\;\\sigma_2=20,\\;\\sigma_3=0', { color: K.white });
    S.step('Trạng thái $\\sigma_x=110$, $\\sigma_y=30$, $\\tau_{xy}=30$ MPa: vòng tròn tâm $(70;0)$, $R=50$.', [S.create(g.all), S.write(tth), S.create(m.truc), S.create(vong, { delay: 0.5, dur: 1.5 }), S.create([C, pX, cx0], { delay: 1.8 }), S.write(tX, { delay: 2 })]);
    S.step('Cần ứng suất trên mặt đỏ, pháp tuyến hợp với $x$ góc $\\theta$. Lúc $\\theta=0$, mặt đỏ ứng với X.', [S.create(matN), S.create([N, ban], { delay: 0.5 }), S.write(so, { delay: 0.8 })]);
    S.step('Xoay mặt đỏ $30^\\circ$: bán kính quay $60^\\circ$ theo cùng chiều.', [S.create(cung, { dur: 0.1 }), S.set(th, { v: 30 }, { dur: 3 }), S.write(t2, { delay: 2.6 })], { wait: 1.5 });
    S.step('Toạ độ điểm mới là câu trả lời: $\\sigma_n\\approx 116$, $\\tau_{nt}\\approx -19{,}6$ MPa.', [S.indicate(N), S.indicate(so)], { wait: 1.5 });
    S.step('Mặt vuông góc nằm ở đầu kia đường kính. Hai hoành độ cộng lại luôn bằng $140$.', [S.create([banV, V])]);
    S.step('Góc âm thì đi thuận chiều kim đồng hồ: thử $\\theta=-30^\\circ$.', [S.fadeOut([t2, banV, V]), S.set(th, { v: -30 }, { dur: 3.5 })], { wait: 1.5 });
    S.step('Xoay đủ $180^\\circ$, điểm đi trọn một vòng.', [S.set(th, { v: 150 }, { dur: 5, ease: 'linear' })]);
    S.step('Thêm phương thứ ba $\\sigma_3=0$: được thêm hai vòng tròn. Vòng lớn nhất cho $\\tau_{abs}=60$ MPa.', [S.fadeOut([ban, N, cung, so, matN, cx0, pX, tX]), S.create([d0], { delay: 0.6 }), S.write(tO, { delay: 0.8 }), S.create([v2, v3], { delay: 1 }), S.write(t3, { delay: 1.2 })], { wait: 2 });
  }
});
