/* Hoạt hình ch01 bài 3: vật 10 kN trên dốc góc α thay đổi; W tách thành W∥ = W sin α và W⊥ = W cos α. */
GeoAnim.register('ch01_doc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var W = 10, k = 0.24, D = Math.PI / 180, al = S.value(25), C = [-6.6, -2.9], L = 8, c = function () { return Math.cos(al.s.v * D); }, s = function () { return Math.sin(al.s.v * D); };
    var at = function (d, h) { return [C[0] + d * c() - h * s(), C[1] + d * s() + h * c()]; }, G = function () { return at(4.6, 0.5); }, cong = function (v) { var g = G(); return [g[0] + k * v[0], g[1] + k * v[1]]; };
    var doc = S.polygon(function () { return [C, [C[0] + L * c(), C[1]], at(L, 0)]; }, { color: K.grey, fill: K.grey, fillOpacity: 0.18 });
    var ga = S.arc(C, 1.3, 0, function () { return al.s.v; }, { color: K.yellow, width: 3 }), na = S.tex(function () { var a = al.s.v / 2 * D; return [C[0] + 1.85 * Math.cos(a), C[1] + 1.85 * Math.sin(a)]; }, '\\alpha', { color: K.yellow, size: 0.85, visible: function () { return al.s.v > 9; } });
    var vat = S.polygon(function () { return [at(3.8, 0), at(5.4, 0), at(5.4, 1), at(3.8, 1)]; }, { color: K.white, fill: K.white, fillOpacity: 0.15 });
    var w = S.arrow(G, function () { return cong([0, -W]); }, { color: K.blue, width: 6 }), nw = S.tex(function () { var p = cong([0, -W]); return [p[0] - 0.4, p[1] + 0.2]; }, '\\vec W', { color: K.blue, size: 0.85 });
    var tr = [S.segment(function () { return at(1.4, 0.5); }, function () { return at(8, 0.5); }, { color: K.muted, width: 1.8, dash: 7 }), S.segment(function () { return at(4.6, -2.6); }, function () { return at(4.6, 3); }, { color: K.muted, width: 1.8, dash: 7 })];
    var so = function () { return [-W * s() * c(), -W * s() * s()]; }, vg = function () { return [W * c() * s(), -W * c() * c()]; };                      // W∥ (xuống dốc), W⊥ (vào dốc)
    var a1 = S.arrow(G, function () { return cong(so()); }, { color: K.pink, width: 6, visible: function () { return s() > 0.02; } }), a2 = S.arrow(G, function () { return cong(vg()); }, { color: K.green, width: 6 });
    var g2 = S.arc(G, 1.05, 270, function () { return 270 + al.s.v; }, { color: K.yellow, width: 3 });
    var T = function (y, t, m, z) { return S.tex([4.9, y], t, { color: m, size: z || 0.9 }); };
    var t0 = T(4, function () { return '\\alpha = ' + S.fmt(al.s.v, 0) + '^\\circ'; }, K.yellow, 1), t1 = T(2.9, function () { return 'W_\\parallel = 10\\sin\\alpha = ' + S.fmt(W * s(), 2) + '\\text{ kN}'; }, K.pink), t2 = T(1.9, function () { return 'W_\\perp = 10\\cos\\alpha = ' + S.fmt(W * c(), 2) + '\\text{ kN}'; }, K.green);
    var fin = S.tex([1.2, -4.45], 'W_\\parallel = W\\sin\\alpha, \\qquad W_\\perp = W\\cos\\alpha', { color: K.yellow, size: 1 });
    S.step('Một khối hàng nặng $10$ kN nằm trên đường dốc.', [S.create(doc), S.create(vat, { delay: 0.7 }), S.create(ga, { delay: 1 }), S.write(na, { delay: 1.2 }), S.write(t0, { delay: 1.2 })]);
    S.step('Trọng lượng luôn hướng thẳng xuống. Nhưng khối hàng không thể đi xuyên mặt dốc.', [S.create(w), S.write(nw, { delay: 0.5 })]);
    S.step('Vì vậy, hãy chọn hai trục hợp với bài toán: một trục <b>dọc dốc</b>, một trục <b>vuông góc với dốc</b>.', [S.create(tr)]);
    S.step('Chiếu $\\vec W$ lên hai trục. Phần hồng kéo khối hàng trượt xuống, phần xanh lá ép nó vào mặt dốc.', [S.create(a1), S.create(a2, { delay: 0.8 })]);
    S.step('Góc giữa $\\vec W$ và phần xanh lá đúng bằng góc dốc $\\alpha$, vì hai cặp cạnh tương ứng vuông góc với nhau.', [S.create(g2), S.indicate(ga, { delay: 0.9 }), S.write(t1, { delay: 1.4 }), S.write(t2, { delay: 1.9 })]);
    S.step('Dựng dốc đứng dần lên: phần kéo trượt lớn lên, phần ép vào dốc nhỏ đi.', [S.set(al, { v: 55 }, { dur: 3, ease: 'inOut' })]);
    S.step('Hạ dốc cho nằm ngang: $W_\\parallel = 0$. Trên đường bằng, trọng lượng không làm xe tự trượt.', [S.set(al, { v: 0 }, { dur: 3, ease: 'inOut' })]);
    S.step('Hãy nhớ phép thử này: cho $\\alpha = 0$ là biết ngay phần nào đi với sin, phần nào đi với cos.', [S.set(al, { v: 30 }, { dur: 1.5 }), S.write(fin, { delay: 1 }), S.indicate(fin, { delay: 2.6 })], { wait: 1 });
  }
});
