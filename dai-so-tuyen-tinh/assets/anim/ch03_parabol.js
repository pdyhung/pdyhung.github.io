/* Hoạt hình ch03 bài 2: p(t) = ‖t·y − x‖² không âm, lấy t ở đỉnh parabol ra bất đẳng thức Cauchy–Schwarz. */
GeoAnim.register('ch03_parabol', {
  bbox: [-4, 8, 12, -3], axes: false, grid: false,
  build: function (S, K) {
    var x = [1, 3], y = [3, 1];                 // hệ trục phụ cho hai vectơ, gốc tại (-2; 1)
    var G = [-3, 0.5], P0 = [4.2, 0];           // gốc đồ thị
    function V(p) { return [G[0] + p[0], G[1] + p[1]]; }
    var yy = y[0] * y[0] + y[1] * y[1], xy = x[0] * y[0] + x[1] * y[1], xx = x[0] * x[0] + x[1] * x[1], tStar = xy / yy;
    function p(t) { var a = t * y[0] - x[0], b = t * y[1] - x[1]; return a * a + b * b; }
    function Gr(t, val) { return [P0[0] + 3.4 * (t + 0.3), P0[1] + 0.35 * val]; }
    var t = S.value(0);
    var line = S.line(G, V(y), { color: K.grey, width: 1.5, dash: 6 });
    var vx = S.arrow(G, V(x), { color: K.purple, width: 5 }), vy = S.arrow(G, V(y), { color: K.orange, width: 5 });
    var lx = S.tex(V([0.4, 2.5]), '\\vec x', { color: K.purple }), ly = S.tex(V([3.3, 0.5]), '\\vec y', { color: K.orange });
    var ty = S.arrow(G, function () { return V([t.s.v * y[0], t.s.v * y[1]]); }, { color: K.yellow, width: 8 });
    var gap = S.segment(function () { return V([t.s.v * y[0], t.s.v * y[1]]); }, V(x), { color: K.red, width: 4 });
    var ax = S.arrow([P0[0], 0], [11.6, 0], { color: K.muted, width: 1.5 }), ay = S.arrow(Gr(0, 0), Gr(0, 18), { color: K.muted, width: 1.5 });
    var lt = S.tex([11.5, -0.6], 't', { color: K.muted }), lp = S.tex([5.6, 6.6], 'p(t)', { color: K.teal });
    var curve = S.path(Array.from({ length: 81 }, function (_, i) { var s = -0.3 + 2.0 * i / 80; return Gr(s, p(s)); }), { color: K.teal, width: 4, fillOpacity: 0 });
    var dot = S.point(function () { return Gr(t.s.v, p(t.s.v)); }, { color: K.red, r: 7 });
    var read = S.tex([8.2, 7.3], function () { return 't = ' + S.fmt(t.s.v, 2) + ',\\quad p(t) = \\|t\\vec y - \\vec x\\|^2 = ' + S.fmt(p(t.s.v), 2); }, { size: 0.85 });
    var f1 = S.tex([4, -1.2], 'p(t) = \\|\\vec y\\|^2 t^2 - 2(\\vec x\\cdot\\vec y)t + \\|\\vec x\\|^2 \\ge 0', { size: 0.95 });
    var f2 = S.tex([4, -2.2], 't = \\dfrac{\\vec x\\cdot\\vec y}{\\|\\vec y\\|^2} \\;\\Rightarrow\\; (\\vec x\\cdot\\vec y)^2 \\le \\|\\vec x\\|^2\\|\\vec y\\|^2', { color: K.yellow, size: 0.95 });

    S.step('Cho $\\vec x$ (tím) và $\\vec y$ (cam). Điểm $t\\vec y$ chạy trên đường thẳng chứa $\\vec y$.', [S.create(line), S.create([vx, vy], { delay: 0.5 }), S.write([lx, ly], { delay: 1 })]);
    S.step('Đoạn đỏ nối $t\\vec y$ với ngọn $\\vec x$. Gọi bình phương độ dài của nó là $p(t)$.', [S.create(ty), S.create(gap, { delay: 0.5 }), S.write(read, { delay: 0.8 })]);
    S.step('Cho $t$ thay đổi: $p(t)$ vẽ ra một parabol.', [S.create([ax, ay]), S.write([lt, lp], { delay: 0.4 }), S.create(dot, { delay: 0.8 }), S.create(curve, { delay: 1, dur: 2.5 }), S.set(t, { v: 1.5 }, { delay: 1, dur: 2.5 })]);
    S.step('Vì $p(t)$ là bình phương một độ dài, parabol <b>không bao giờ</b> xuống dưới trục $t$.', [S.write(f1), S.set(t, { v: -0.2 }, { delay: 0.8, dur: 2 })]);
    S.step('Chỗ thấp nhất: đoạn đỏ ngắn nhất, tức là vuông góc với $\\vec y$.', [S.set(t, { v: tStar }, { dur: 2 }), S.indicate(gap, { delay: 2.1 })]);
    S.step('Ngay tại đó $p$ vẫn không âm. Rút gọn lại, ta được <b>bất đẳng thức Cauchy–Schwarz</b>.', [S.write(f2), S.indicate(f2, { delay: 1.4 })], { wait: 1.2 });
  }
});
