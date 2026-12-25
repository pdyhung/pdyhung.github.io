/* Hoạt hình ch05 bài 1: xoay mặt cắt, điểm (σ; τ) vẽ ra đường tròn. */
GeoAnim.register('ch05_b1', {
  bbox: [-9, 5.4, 9, -5.8],
  build: function (S, K) {
    var s = { x: 90, y: 30, xy: 40 }, th = S.value(0), vet = S.value(0);
    var g = CH05A.phanTo(S, K, [-6, 0.6], 1.15, function () { return th.s.v; }, s);
    var tth = S.tex([-6, -3], function () { return '\\theta=' + S.fmt(th.s.v, 0) + '^\\circ'; }, { color: K.yellow, size: 1.15 });
    var m = CH05A.he(S, K, { s: s, k: 0.066, O: [-2, -0.4], x0: -2.7, x1: 7.6, h: 4.2 });
    var M = S.point(function () { return m.P(th.s.v); }, { color: K.red, r: 8 });
    var v1 = S.tex([-0.4, 4.6], function () { return '\\sigma=' + S.fmt(VL.rot(s, th.s.v).x, 1); }, { color: K.blue, size: 1.1 });
    var v2 = S.tex([4.4, 4.6], function () { return '\\tau=' + S.fmt(VL.rot(s, th.s.v).xy, 1); }, { color: K.orange, size: 1.1 });
    var duong = S.path(function () { var L = [], n = Math.max(2, Math.ceil(vet.s.v / 2)), i; for (i = 0; i <= n; i++) L.push(m.P(vet.s.v * i / n)); return L; }, { color: K.yellow, width: 5 });
    var C = S.point(m.C, { color: K.white, r: 6 }), tC = S.tex([m.C[0] - 1.15, m.C[1] - 0.5], 'C\\,(60;\\,0)', { color: K.white, size: 0.95 });
    var ban = S.segment(function () { return m.C; }, function () { return m.P(th.s.v); }, { color: K.purple, width: 4 });
    var tR = S.tex([m.C[0] + 1.3, m.C[1] + 0.45], 'R=50', { color: K.purple });
    var pt = S.tex([2, -5.1], '(\\sigma-60)^2+\\tau^2=50^2', { color: K.yellow, size: 1.2 });
    var g1 = S.arc([-6, 0.6], 2.2, 0, function () { return th.s.v + 0.01; }, { color: K.yellow, width: 3 });
    var g2 = S.arc(m.C, 1.0, function () { return VL.chinh(s).t1 * -2; }, function () { return VL.chinh(s).t1 * -2 + 2 * th.s.v + 0.01; }, { color: K.yellow, width: 4 });
    var hai = S.tex([2, -5.1], '\\text{mặt quay }\\theta\\;\\Longrightarrow\\;\\text{điểm quay }2\\theta', { color: K.yellow, size: 1.1 });
    S.step('Một điểm trong vật chịu $\\sigma_x=90$, $\\sigma_y=30$, $\\tau_{xy}=40$ MPa.', [S.create(g.all), S.write(tth, { delay: 0.8 })]);
    S.step('Lập mặt phẳng ứng suất: $\\sigma$ sang phải, $\\tau$ dương hướng <b>xuống</b>.', [S.create(m.truc)]);
    S.step('Mặt đang xét cho một cặp $(\\sigma;\\tau)$, tức là một <b>điểm</b> M.', [S.create(M), S.write([v1, v2])]);
    S.step('Xoay mặt cắt. Điểm M chạy và để lại vết.', [S.create(duong, { dur: 0.1 }), S.set(th, { v: 45 }, { dur: 3 }), S.set(vet, { v: 45 }, { dur: 3 })], { wait: 1 });
    S.step('Tới $\\theta=90^\\circ$: M là ứng suất trên mặt $y$. Vết đã được nửa vòng.', [S.set(th, { v: 90 }, { dur: 2.5 }), S.set(vet, { v: 90 }, { dur: 2.5 })]);
    S.step('Mới xoay đến $180^\\circ$, vết đã khép kín: một <b>đường tròn</b>.', [S.set(th, { v: 180 }, { dur: 3.5 }), S.set(vet, { v: 180 }, { dur: 3.5 })]);
    S.step('Tâm nằm trên trục $\\sigma$ tại $\\sigma_{tb}=60$, bán kính $R=50$.', [S.create(C), S.write(tC), S.create(ban, { delay: 0.5 }), S.write(tR, { delay: 0.9 })]);
    S.step('Mọi mặt đi qua điểm này đều thỏa một phương trình.', [S.write(pt)]);
    S.step('Đặt lại $\\theta=0$, rồi xoay mặt cắt $30^\\circ$: bán kính CM quay $60^\\circ$, gấp đôi.', [S.fadeOut(pt), S.set(th, { v: 0 }, { dur: 1 }), S.create([g1, g2], { delay: 1, dur: 0.1 }), S.set(th, { v: 30 }, { dur: 2.5, delay: 1.2 }), S.write(hai, { delay: 3.8 })], { wait: 2 });
  }
});
