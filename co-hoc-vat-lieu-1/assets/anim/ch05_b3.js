/* Hoạt hình ch05 bài 3: đọc σ1, σ2, θp, τmax trên vòng tròn, phân tố xoay đồng bộ. */
GeoAnim.register('ch05_b3', {
  bbox: [-9, 5.6, 9, -5.8],
  build: function (S, K) {
    var s = { x: 60, y: -20, xy: 30 }, th = S.value(0), p = VL.chinh(s);
    var g = CH05A.phanTo(S, K, [-6, 0.6], 1.15, function () { return th.s.v; }, s);
    var tth = S.tex([-6, -3], function () { return '\\theta=' + S.fmt(th.s.v, 1) + '^\\circ'; }, { color: K.yellow, size: 1.15 });
    var m = CH05A.he(S, K, { s: s, k: 0.072, O: [0.4, -0.3], x0: -2.7, x1: 8.1, h: 4.3 });
    var vong = S.circle(m.C, m.r, { color: K.blue, width: 4, fill: K.blue, fillOpacity: 0.06 });
    var C = S.point(m.C, { color: K.white, r: 6 }), tC = S.tex([m.C[0] - 0.4, m.C[1] - 0.45], 'C', { color: K.white });
    var pX = S.point(m.P(0), { color: K.orange, r: 8 }), tX = S.tex([m.P(0)[0] + 1.15, m.P(0)[1] - 0.3], 'X(60;\\,30)', { color: K.orange, size: 0.9 });
    var M = S.point(function () { return m.P(th.s.v); }, { color: K.red, r: 8 });
    var ban = S.segment(m.C, function () { return m.P(th.s.v); }, { color: K.red, width: 4 }), cx0 = S.segment(m.C, m.P(0), { color: K.orange, width: 3 });
    var s1 = S.point([m.X(70), m.C[1]], { color: K.green, r: 8 }), t1 = S.tex([m.X(70) + 0.2, m.C[1] + 0.6], '\\sigma_1=70', { color: K.green });
    var s2 = S.point([m.X(-30), m.C[1]], { color: K.green, r: 8 }), t2 = S.tex([m.X(-30) - 0.1, m.C[1] + 0.6], '\\sigma_2=-30', { color: K.green });
    var day = S.point([m.C[0], m.C[1] - m.r], { color: K.purple, r: 8 }), tday = S.tex([m.C[0] + 1.7, m.C[1] - m.r - 0.25], '\\tau_{max}=R=50', { color: K.purple });
    var goc = S.arc(m.C, 1.2, -2 * p.t1, 0, { color: K.yellow, width: 4 });
    var tg = S.tex([m.C[0] + 2.1, m.C[1] - 0.45], '2\\theta_p=36{,}9^\\circ', { color: K.yellow, size: 0.95 });
    var gocS = S.arc(m.C, 0.8, -90, -2 * p.t1, { color: K.purple, width: 4 });
    var f1 = S.tex([3.4, 4.9], '\\sigma_{1,2}=\\sigma_{tb}\\pm R=20\\pm 50', { color: K.green, size: 1.1 });
    var f2 = S.tex([3.4, 4.9], '\\tan 2\\theta_p=\\dfrac{\\tau_{xy}}{(\\sigma_x-\\sigma_y)/2}=\\dfrac{30}{40}', { color: K.yellow });
    var f3 = S.tex([3.4, 4.9], '\\theta_s=\\theta_p-45^\\circ=-26{,}6^\\circ', { color: K.purple, size: 1.1 });
    S.step('Phân tố có $\\sigma_x=60$, $\\sigma_y=-20$, $\\tau_{xy}=30$ MPa và vòng tròn của nó.', [S.create(g.all), S.write(tth), S.create(m.truc), S.create(vong, { delay: 0.6, dur: 1.5 }), S.create([C, pX], { delay: 1.8 }), S.create(cx0, { delay: 1.8 }), S.write([tC, tX], { delay: 2 })]);
    S.step('Hai điểm trên trục $\\sigma$ có $\\tau=0$: đó là hai <b>ứng suất chính</b>.', [S.create([s1, s2]), S.write([t1, t2], { delay: 0.4 }), S.write(f1, { delay: 1 })]);
    S.step('Từ X đến điểm $\\sigma_1$ phải quay một cung $2\\theta_p$, ngược chiều kim đồng hồ.', [S.fadeOut(f1), S.create(goc), S.write(tg, { delay: 0.5 }), S.write(f2, { delay: 0.8 })]);
    S.step('Phân tố chỉ cần quay một <b>nửa</b>: $\\theta_p=18{,}4^\\circ$. Ứng suất tiếp biến mất.', [S.create([M, ban], { dur: 0.3 }), S.set(th, { v: p.t1 }, { dur: 2.5, delay: 0.4 })], { wait: 1.5 });
    S.step('Đi thêm $180^\\circ$ trên vòng tròn (mặt vuông góc) tới $\\sigma_2$.', [S.fadeOut([goc, tg, f2]), S.set(th, { v: p.t1 + 90 }, { dur: 3 })], { wait: 1.2 });
    S.step('Điểm thấp nhất của vòng tròn có $\\tau$ dương lớn nhất, bằng bán kính $R$.', [S.create(day), S.write(tday, { delay: 0.4 }), S.set(th, { v: p.ts }, { dur: 3, delay: 0.8 })]);
    S.step('Từ X tới điểm đó quay <b>thuận</b> chiều kim đồng hồ, nên $\\theta_s$ âm.', [S.create(gocS), S.write(f3, { delay: 0.6 })]);
    S.step('Trên mặt ấy vẫn còn ứng suất pháp $\\sigma_{tb}=20$ MPa.', [S.indicate(g.box), S.indicate(C, { delay: 0.3 })], { wait: 1.5 });
  }
});
