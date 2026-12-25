/* Hoạt hình ch03 bài 6: bỏ một cặp ứng suất tiếp thì phân tố quay. */
GeoAnim.register('ch03_truot', {
  bbox: [-8, 5.2, 8, -5.2],
  build: function (S, K) {
    var C = [-3, 0], a = 2;
    var th = S.value(0);
    var R = function (x, y) { var t = th.s.v * Math.PI / 180; return [C[0] + x * Math.cos(t) - y * Math.sin(t), C[1] + x * Math.sin(t) + y * Math.cos(t)]; };
    var F = function (x, y) { return function () { return R(x, y); }; };
    var box = S.polygon(function () { return [R(-a, -a), R(a, -a), R(a, a), R(-a, a)]; }, { color: K.white, fill: K.teal, fillOpacity: 0.18 });
    var w = a + 0.45, k = 1.5;
    var r = S.arrow(F(w, -k), F(w, k), { color: K.orange, width: 6 }), l = S.arrow(F(-w, k), F(-w, -k), { color: K.orange, width: 6 });
    var top = S.arrow(F(-k, w), F(k, w), { color: K.purple, width: 6 }), bot = S.arrow(F(k, -w), F(-k, -w), { color: K.purple, width: 6 });
    var tr = S.tex(F(w + 0.55, 0), '\\tau', { color: K.orange, size: 1.2 }), tt = S.tex(F(0, w + 0.55), "\\tau'", { color: K.purple, size: 1.2 });
    var dx = S.tex(F(0, -1.55), 'dx', { color: K.grey }), dy = S.tex(F(-1.45, 0), 'dy', { color: K.grey });
    var m1 = S.tex([4.4, 3], '\\text{lực mặt đứng} = \\tau\\,dy\\,t', { color: K.orange });
    var m2 = S.tex([4.4, 1.6], 'M_1 = (\\tau\\,dy\\,t)\\,dx', { color: K.orange });
    var m3 = S.tex([4.4, 0.2], "M_2 = (\\tau'\\,dx\\,t)\\,dy", { color: K.purple });
    var eq = S.tex([4.4, -1.6], "M_1 = M_2 \\Rightarrow \\tau' = \\tau", { color: K.yellow, size: 1.25 });
    var kl = S.tex([4.4, -3.2], '\\tau_{xy} = \\tau_{yx}', { color: K.green, size: 1.3 });
    S.step('Cắt ra một phân tố chữ nhật nhỏ, cạnh $dx$, $dy$, bề dày $t$.', [S.create(box), S.write([dx, dy], { delay: 0.5 })]);
    S.step('Mặt phải có ứng suất tiếp $\\tau$ hướng lên. Cân bằng lực đòi mặt trái có $\\tau$ hướng xuống.', [S.create(r), S.write(tr), S.create(l, { delay: 1 }), S.write(m1, { delay: 1.3 })]);
    S.step('Hai lực này ngược chiều, không cùng đường tác dụng: chúng tạo <b>ngẫu lực</b> $M_1$.', [S.write(m2)]);
    S.step('Nếu chỉ có vậy, phân tố sẽ <b>quay</b> ngược chiều kim đồng hồ mãi.', [S.fadeOut([dx, dy]), S.set(th, { v: 90 }, { dur: 2.5, ease: 'inOut' })]);
    S.step('Nó đứng yên được, nên mặt trên và mặt dưới phải có ứng suất tiếp $\\tau\\,\'$ quay ngược lại.', [S.set(th, { v: 0 }, { dur: 1 }), S.create([top, bot], { delay: 1 }), S.write(tt, { delay: 1.5 }), S.write(m3, { delay: 1.8 })]);
    S.step('Cân bằng mômen: hai ngẫu lực bằng nhau, nên $\\tau\\,\' = \\tau$ dù $dx \\ne dy$.', [S.write(eq)]);
    S.step('Đó là <b>ứng suất tiếp đối ứng</b>: chúng luôn đi thành bộ bốn, mũi tên chụm vào nhau hoặc rời nhau tại góc.', [S.write(kl), S.indicate([r, top], { delay: 0.6 })], { wait: 1.5 });
  }
});
