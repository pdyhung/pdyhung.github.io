/* Hoạt hình ch02 bài 5: ∫u dv + ∫v du = uv trên đường cong v = √u, 0 ≤ u ≤ 4 */
GeoAnim.register('ch02_tung_phan', {
  bbox: [-1.2, 3.6, 6.6, -1.0], axes: false,
  build: function (S, K) {
    var U = 4, v = function (u) { return Math.sqrt(u); }, V = v(U);
    var I1 = 2 / 3 * Math.pow(U, 1.5), I2 = V * V * V / 3, tot = U * V;
    if (Math.abs(I1 + I2 - tot) > 1e-9) throw new Error('sai');
    var ax = S.arrow([-0.4, 0], [5.2, 0], { color: K.muted, width: 1.5 }), ay = S.arrow([0, -0.3], [0, 3.1], { color: K.muted, width: 1.5 });
    var lu = S.tex([5.3, -0.3], 'u', { color: K.muted, size: 0.85 }), lv = S.tex([-0.3, 3.1], 'v', { color: K.muted, size: 0.85 });
    var l4 = S.tex([U, -0.3], '4', { color: K.muted, size: 0.8 }), l2 = S.tex([-0.3, V], '2', { color: K.muted, size: 0.8 });
    var cv = S.graph(v, 0, U, { color: K.green, width: 3.5 });
    var tc = S.tex([4.3, 2.55], 'v = \\sqrt{u}', { color: K.green, size: 0.9, anchor: 'left' });
    var pts = (function () { var p = [], i; for (i = 0; i <= 80; i++) p.push([U * i / 80, v(U * i / 80)]); return p; })();
    var blue = S.polygon(pts.concat([[U, 0], [0, 0]]), { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.4 });
    var orange = S.polygon(pts.concat([[0, V]]), { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.4 });
    var rect = S.polyline([[0, 0], [U, 0], [U, V], [0, V], [0, 0]], { color: K.white, width: 2, dash: 8 });
    var t1 = S.tex([2.6, 0.6], '\\int v\\,du', { color: K.blue, size: 0.9 }), t2 = S.tex([0.75, 1.65], '\\int u\\,dv', { color: K.orange, size: 0.9 });
    var c1 = S.tex([-1.0, -0.65], '\\int_0^{4} v\\,du = \\int_0^{4}\\sqrt u\\,du = \\dfrac{16}{3} \\approx ' + S.fmt(I1, 3), { color: K.blue, size: 0.85, anchor: 'left' });
    var c2 = S.tex([-1.0, -0.65], '\\int_0^{2} u\\,dv = \\int_0^{2} v^2\\,dv = \\dfrac{8}{3} \\approx ' + S.fmt(I2, 3), { color: K.orange, size: 0.85, anchor: 'left' });
    var c3 = S.tex([-1.0, -0.65], '\\dfrac{16}{3} + \\dfrac{8}{3} = 8 = 4\\cdot 2 = u\\,v', { color: K.yellow, size: 0.95, anchor: 'left' });
    var c4 = S.tex([-1.0, -0.65], '\\int u\\,dv = uv - \\int v\\,du', { color: K.yellow, size: 1.05, anchor: 'left' });
    var c5 = S.tex([-1.0, -0.65], '\\int_0^{2} u\\,dv = 8 - \\int_0^{4} v\\,du = 8 - \\dfrac{16}{3} = \\dfrac{8}{3}', { color: K.yellow, size: 0.9, anchor: 'left' });
    S.step('Vẽ đường cong $v = \\sqrt u$ với $u$ từ $0$ đến $4$ (trục ngang là $u$, trục đứng là $v$). Điểm cuối là $(4;\\,2)$.',
      [S.create([ax, ay], { dur: 0.8 }), S.fadeIn([lu, lv, l4, l2], { delay: 0.5 }), S.create(cv, { delay: 0.5, dur: 1.4 }), S.fadeIn(tc, { delay: 1.2 })]);
    S.step('Miền <b>dưới</b> đường cong có diện tích $\\int v\\,du$: ở đây bằng $\\dfrac{16}{3}$.',
      [S.fadeIn(blue, { delay: 0.2 }), S.fadeIn(t1, { delay: 0.6 }), S.write(c1, { delay: 0.8 })]);
    S.step('Miền <b>bên trái</b> đường cong (từ trục đứng) có diện tích $\\int u\\,dv$, với $v$ chạy từ $0$ đến $2$: bằng $\\dfrac{8}{3}$.',
      [S.fadeOut(c1, { dur: 0.3 }), S.fadeIn(orange, { delay: 0.3 }), S.fadeIn(t2, { delay: 0.6 }), S.write(c2, { delay: 0.8 })]);
    S.step('Hai miền ghép lại vừa khít <b>hình chữ nhật $4 \\times 2$</b>: $\\int v\\,du + \\int u\\,dv = uv$.',
      [S.fadeOut(c2, { dur: 0.3 }), S.create(rect, { delay: 0.3, dur: 1.2 }), S.write(c3, { delay: 0.8 }), S.indicate([blue, orange], { delay: 1.8 })]);
    S.step('Chuyển vế, ta có công thức <b>tích phân từng phần</b>: $\\int u\\,dv = uv - \\int v\\,du$.',
      [S.fadeOut(c3, { dur: 0.3 }), S.write(c4, { delay: 0.3 }), S.indicate(c4, { delay: 1.3 })]);
    S.step('Biết $\\int v\\,du = \\dfrac{16}{3}$ thì suy ra ngay $\\int u\\,dv = 8 - \\dfrac{16}{3} = \\dfrac{8}{3}$: đổi một tích phân khó lấy một tích phân dễ hơn.',
      [S.fadeOut(c4, { dur: 0.3 }), S.write(c5, { delay: 0.3 }), S.indicate(c5, { delay: 1.5 })], { wait: 1.5 });
  }
});
