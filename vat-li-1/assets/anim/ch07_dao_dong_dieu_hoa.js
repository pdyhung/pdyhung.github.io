/* Hoạt hình ch07 bài 1: lực hồi phục F = -kx và dao động điều hòa */
GeoAnim.register('ch07_dao_dong_dieu_hoa', {
  bbox: [-8, 5.5, 8, -4.5],
  build: function (S, K) {
  function zig(x0, x1, y) { var n = 10, p = [[x0, y]], i; for (i = 0; i < n; i++) p.push([x0 + (x1 - x0) * (i + 0.5) / n, y + (i % 2 ? -0.3 : 0.3)]); p.push([x1, y]); return p; }
  function box(cx, y, w) { w = w || 0.6; return [[cx - w, y - 0.45], [cx + w, y - 0.45], [cx + w, y + 0.45], [cx - w, y + 0.45]]; }
    var A = 2.5, X0 = -1.5, WALL = -7.2, Y = 3.2, W = 1.5, GO = [-6.5, -1.8], KS = 50, CM = 4; // 1 đơn vị = 4 cm
    var am = S.value(0), tt = S.value(0);
    function pos() { return am.s.v * Math.cos(tt.s.v); }
    function mx() { return X0 + pos(); }
    var wall = S.segment([WALL, Y - 0.9], [WALL, Y + 0.9], { color: K.grey, width: 6 });
    var floor = S.segment([WALL, Y - 0.45], [3, Y - 0.45], { color: K.grey, width: 2 });
    var spring = S.polyline(function () { return zig(WALL, mx() - 0.6, Y); }, { color: K.grey, width: 3 });
    var mass = S.polygon(function () { return box(mx(), Y); }, { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 3 });
    var eq = S.segment([X0, Y - 1.3], [X0, Y + 1.5], { color: K.white, dash: 6, width: 2 });
    var O = S.tex([X0, Y - 1.7], 'O', { color: K.white, size: 0.9 });
    var vt = S.text([X0, Y + 1.9], 'vị trí cân bằng', { color: K.white, size: 0.9 });
    var xa = S.arrow([X0, Y + 1.1], function () { return [mx(), Y + 1.1]; }, { color: K.green, width: 4 });
    var xl = S.tex(function () { return [X0 + pos() / 2, Y + 1.6]; }, 'x', { color: K.green, size: 1 });
    var xt = S.tex([5.4, 3.9], function () { return 'x = ' + S.fmt(pos() * CM, 1) + '\\ \\text{cm}'; }, { color: K.green, size: 1 });
    var Fa = S.arrow(function () { return [mx(), Y]; }, function () { return [mx() - pos() * 0.7, Y]; }, { color: K.red, width: 5 });
    var Fl = S.tex(function () { return [mx() - pos() * 0.35, Y - 0.95]; }, 'F', { color: K.red, size: 1 });
    var Ft = S.tex([5.4, 2.8], function () { return 'F = -kx = ' + S.fmt(-KS * pos() * CM / 100, 2) + '\\ \\text{N}'; }, { color: K.red, size: 1 });
    var ax1 = S.segment([GO[0], GO[1]], [0.6, GO[1]], { color: K.grey, width: 2 });
    var ax2 = S.segment([GO[0], GO[1] - 1.6], [GO[0], GO[1] + 1.6], { color: K.grey, width: 2 });
    var axl = [S.tex([-6.9, -0.4], 'x', { color: K.green, size: 0.9 }), S.tex([1.0, GO[1] - 0.05], 't', { color: K.white, size: 0.9 })];
    function gx() { return GO[0] + tt.s.v * 0.5; }
    var trace = S.path(function () { var p = [], n = Math.max(2, Math.floor(tt.s.v / 0.05)), i; for (i = 0; i <= n; i++) { var u = tt.s.v * i / n; p.push([GO[0] + u * 0.5, GO[1] + 0.5 * am.s.v * Math.cos(u)]); } return p; }, { color: K.green, width: 3 });
    var head = S.point(function () { return [gx(), GO[1] + 0.5 * pos()]; }, { color: K.yellow, r: 5 });
    var eq1 = S.tex([4.6, -1.3], 'F = -kx', { color: K.yellow, size: 1.5 });
    var eq2 = S.tex([4.6, -2.6], 'a = -\\dfrac{k}{m}\\,x', { color: K.orange, size: 1.2 });
    var spr = [wall, floor, spring, mass, eq, O, vt, xa, xl, xt, Fa, Fl, Ft, ax1, ax2, axl[0], axl[1], trace, head, eq2];
    var gO = [-5, -3.5], th = S.value(1.1);
    function gy(X) { return gO[1] + 6 * Math.sin((X - gO[0]) / 6); }
    var l1 = S.segment(gO, [gO[0] + 7.2, gO[1] + 7.2], { color: K.yellow, width: 3 });
    var l2 = S.graph(gy, gO[0], gO[0] + 7.2, { color: K.blue, width: 3 });
    var a1 = S.tex([gO[0] + 7.6, gO[1] + 7.2], '\\theta', { color: K.yellow, size: 1 });
    var a2 = S.tex([gO[0] + 7.7, gO[1] + 5.6], '\\sin\\theta', { color: K.blue, size: 1 });
    var ah = S.segment(gO, [gO[0] + 7.6, gO[1]], { color: K.grey, width: 2 });
    var pa = S.point(function () { return [gO[0] + 6 * th.s.v, gO[1] + 6 * th.s.v]; }, { color: K.yellow, r: 5 });
    var pb = S.point(function () { return [gO[0] + 6 * th.s.v, gO[1] + 6 * Math.sin(th.s.v)]; }, { color: K.blue, r: 5 });
    var pd = S.segment(function () { return [gO[0] + 6 * th.s.v, gO[1]]; }, function () { return [gO[0] + 6 * th.s.v, gO[1] + 6 * th.s.v]; }, { color: K.white, dash: 5, width: 2 });
    var pt1 = S.tex([5.4, 2.6], function () { var t = th.s.v; return '\\theta = ' + S.fmt(t, 3) + '\\ \\text{rad} = ' + S.fmt(t / Math.PI * 180, 1) + '^\\circ'; }, { color: K.yellow, size: 0.95 });
    var pt2 = S.tex([5.4, 1.5], function () { var t = th.s.v; return '\\sin\\theta = ' + S.fmt(t > 0 ? Math.sin(t) : 0, 4); }, { color: K.blue, size: 0.95 });
    var pt3 = S.tex([5.4, 0.4], function () { var t = th.s.v; return '\\text{lệch } ' + S.fmt(Math.abs(t - Math.sin(t)) / Math.sin(t) * 100, 2) + '\\ \\%'; }, { color: K.white, size: 0.95 });
    var pgr = [l1, l2, a1, a2, ah, pa, pb, pd, pt1, pt2, pt3];
    var fin = S.tex([4.6, -3.4], 'F = -kx \\;\\Rightarrow\\; \\text{điều hòa}', { color: K.yellow, size: 1.2 });

    S.step('Con lắc lò xo nằm ngang. Gốc $O$ đặt ở <b>vị trí cân bằng</b>, nơi lò xo không giãn.',
      [S.create([wall, floor], { dur: 0.8 }), S.create(spring, { delay: 0.5 }), S.create(mass, { delay: 0.9 }), S.create(eq, { delay: 1.3 }), S.write([O, vt], { delay: 1.5 })]);
    S.step('Kéo vật ra xa $O$ một đoạn bằng <b>biên độ</b> $A$. <b>Li độ</b> $x$ là tọa độ của vật so với $O$.',
      [S.set(am, { v: A, dur: 1.5, ease: 'inOut' }), S.fadeIn([xa, xl, xt], { delay: 1.2 })]);
    S.step('Lò xo kéo vật về phía $O$ bằng <b>lực hồi phục</b> $F = -kx$. Dấu trừ: lực <b>ngược chiều</b> li độ, độ lớn tỉ lệ với $|x|$.',
      [S.create(Fa), S.write([Fl, Ft], { delay: 0.5 })]);
    S.step('Buông tay (ở đây quay chậm để dễ nhìn). Đồ thị li độ theo thời gian được vẽ song song với chuyển động.',
      [S.fadeIn([ax1, ax2, axl[0], axl[1], head, trace]), S.set(tt, { v: 2 * Math.PI, dur: 4.2, delay: 0.4, ease: 'linear' })]);
    S.step('Vật qua $O$ thì lực bằng $0$; càng ra xa $O$ lực càng lớn, lớn nhất ở hai <b>biên</b> $x = \\pm A$, và luôn hướng về $O$.',
      [S.set(tt, { v: 4 * Math.PI, dur: 4.2, ease: 'linear' })]);
    S.step('Vậy dao động có lực hồi phục <b>tỉ lệ với li độ và ngược chiều li độ</b> $F = -kx$ gọi là <b>dao động điều hòa</b>. Gia tốc cũng vậy: $a = -\\dfrac{k}{m}x$.',
      [S.write(eq1), S.write(eq2, { delay: 0.8 }), S.indicate(Fa, { delay: 0.5 })]);
    S.step('Con lắc đơn thì sao? Lực hồi phục là $-mg\\sin\\theta$. Khi góc nhỏ, đường $\\sin\\theta$ gần như trùng đường $\\theta$.',
      [S.fadeOut(spr.concat([eq1]), { dur: 0.6 }), S.fadeIn(pgr.slice(0, 5), { delay: 0.8 }), S.fadeIn([pa, pb, pd, pt1, pt2, pt3], { delay: 1.2 }), S.set(th, { v: 10 * Math.PI / 180, dur: 4, delay: 1.5, ease: 'inOut' })]);
    S.step('<b>Tổng kết:</b> hợp lực $F = -kx$ (hoặc $\\approx -\\dfrac{mg}{L}s$ với con lắc đơn góc nhỏ) cho ta dao động điều hòa.',
      [S.write(fin), S.indicate(fin, { delay: 1 })], { wait: 1.5 });
  }
});
