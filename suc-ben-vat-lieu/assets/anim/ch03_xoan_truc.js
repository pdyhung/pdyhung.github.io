/* Hoạt hình ch03 bài 1: trục tròn bị xoắn — đường sinh thành xoắn ốc, γ = ρφ/L, τ tăng tuyến tính theo ρ */
GeoAnim.register('ch03_xoan_truc', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var x0 = -7, x1 = 2, R = 1.6, y = 1.6, ry = 0.45;
    var tw = S.value(0);                        // góc xoắn đầu phải (rad), phóng đại
    var body = S.polygon([[x0, y - R], [x1, y - R], [x1, y + R], [x0, y + R]], { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 2 });
    var endL = S.path(S.circlePts([0, 0], 1, 0, 2 * Math.PI, 60).map(function (p) { return [x0 + ry * p[0], y + R * p[1]]; }), { color: K.blue, width: 2 });
    var endR = S.path(S.circlePts([0, 0], 1, 0, 2 * Math.PI, 60).map(function (p) { return [x1 + ry * p[0], y + R * p[1]]; }), { color: K.blue, width: 2 });
    var wall = S.segment([x0, y - 2.3], [x0, y + 2.3], { color: K.grey, width: 5 });
    /* các đường sinh trên mặt trụ: góc ban đầu a, điểm ở x có góc a + tw·(x − x0)/(x1 − x0) */
    function gen(a0) {
      return function () { var p = []; for (var i = 0; i <= 40; i++) { var x = x0 + (x1 - x0) * i / 40, a = a0 + tw.s.v * i / 40; if (Math.cos(a) < 0) { p.push([x, NaN]); continue; } p.push([x, y + R * Math.sin(a)]); } return p.filter(function (q) { return !isNaN(q[1]); }); };
    }
    var g = [-0.9, -0.3, 0.3].map(function (a) { return S.path(gen(a), { color: K.yellow, width: 2.5 }); });
    var Tarr = S.path(function () { var p = []; for (var i = 0; i <= 30; i++) { var a = -1.2 + 2.4 * i / 30; p.push([x1 + 0.8 + 0.5 * Math.cos(a), y + 2.1 * Math.sin(a)]); } return p; }, { color: K.red, width: 3.5, arrow: true });
    var lT = S.tex([x1 + 1.8, y + 2], 'T', { color: K.red });
    var phi = S.tex([x1 + 2, y - 0.2], '\\phi', { color: K.yellow });
    var gam = S.tex([-2.6, y + R + 0.5], '\\gamma = \\dfrac{\\rho\\,\\phi}{L}', { color: K.yellow, size: 0.9 });
    /* mặt cắt bên phải: phân bố τ */
    var cx = 5.6, cy = -1.6, Rc = 2.2;
    var sec = S.circle([cx, cy], Rc, { color: K.white, width: 2, fill: K.blue, fillOpacity: 0.15 });
    var arrs = [];
    [0.25, 0.5, 0.75, 1].forEach(function (k) {
      [Math.PI / 4, 3 * Math.PI / 4, 5 * Math.PI / 4, 7 * Math.PI / 4].forEach(function (a) {
        var p = [cx + Rc * k * Math.cos(a), cy + Rc * k * Math.sin(a)], t = [-Math.sin(a), Math.cos(a)], L = 1.1 * k;
        arrs.push(S.arrow(p, [p[0] + L * t[0], p[1] + L * t[1]], { color: K.orange, width: 2.5 }));
      });
    });
    var ftau = S.tex([-3.4, -2.3], '\\tau = G\\gamma = \\dfrac{T\\,\\rho}{J}', { color: K.orange, size: 1.15 });
    var fJ = S.tex([-3.4, -3.7], 'J = \\dfrac{\\pi c^4}{2}', { color: K.white, size: 0.9 });
    S.step('Trục tròn ngàm đầu trái. Vẽ vài <b>đường sinh</b> thẳng song song với trục trên mặt ngoài.',
      [S.create(wall), S.create([body, endL, endR], { delay: 0.3 }), S.create(g, { delay: 0.9 })], { wait: 0.3 });
    S.step('Đặt mômen xoắn $T$ ở đầu phải. Mặt cắt đầu phải xoay một góc $\\phi$; các đường sinh trở thành <b>đường xoắn ốc</b>.',
      [S.create(Tarr), S.write(lT, { delay: 0.5 }), S.set(tw, { v: 1.1 }, { dur: 2.5, delay: 0.8 }), S.write(phi, { delay: 3 })]);
    S.step('Mỗi mặt cắt vẫn phẳng và chỉ xoay. Góc lệch của đường sinh là biến dạng trượt; ở khoảng cách $\\rho$ tới tâm, $\\gamma = \\rho\\phi/L$.',
      [S.write(gam)]);
    S.step('Theo định luật Hooke khi trượt, ứng suất tiếp cũng tăng <b>tuyến tính</b> từ tâm ra mặt ngoài, có phương vuông góc với bán kính.',
      [S.create(sec), S.lag(arrs.map(function (a) { return S.create(a, { dur: 0.5 }); }), 0.08, 0.6)]);
    S.step('Tổng mômen của các ứng suất đó bằng $T$, cho công thức xoắn $\\tau = T\\rho/J$. Ứng suất lớn nhất ở mặt ngoài: $\\tau_{max} = Tc/J$.',
      [S.write(ftau), S.write(fJ, { delay: 1.2 })], { wait: 1 });
  }
});
