/* Hoạt hình ch05 bài 1: cắt dầm đơn giản tại x, xét phần bên trái để tìm V và M */
GeoAnim.register('ch05_mat_cat_dam', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var x0 = -6, Lv = 12, yb = 2, a = 4;          // dầm từ x0 tới x0 + Lv, lực P cách A một đoạn a (đơn vị vẽ)
    var cut = S.value(2);
    var beam = S.polygon([[x0, yb - 0.25], [x0 + Lv, yb - 0.25], [x0 + Lv, yb + 0.25], [x0, yb + 0.25]], { color: K.white, fill: K.blue, fillOpacity: 0.25, width: 2 });
    var sA = S.polygon([[x0, yb - 0.25], [x0 - 0.45, yb - 0.95], [x0 + 0.45, yb - 0.95]], { color: K.white, width: 2 });
    var sB = S.polygon([[x0 + Lv, yb - 0.25], [x0 + Lv - 0.45, yb - 0.95], [x0 + Lv + 0.45, yb - 0.95]], { color: K.white, width: 2 });
    var P = S.arrow([x0 + a, yb + 2], [x0 + a, yb + 0.3], { color: K.red, width: 3 });
    var lP = S.tex([x0 + a + 0.5, yb + 1.8], 'P', { color: K.red });
    var RA = S.arrow([x0, yb - 2.2], [x0, yb - 1.0], { color: K.green, width: 3 });
    var RB = S.arrow([x0 + Lv, yb - 2.2], [x0 + Lv, yb - 1.0], { color: K.green, width: 3 });
    var lRA = S.tex([x0 + 0.7, yb - 2], 'R_A', { color: K.green, size: 0.9 });
    var lRB = S.tex([x0 + Lv - 0.8, yb - 2], 'R_B', { color: K.green, size: 0.9 });
    var cl = S.segment(function () { return [x0 + cut.s.v, yb + 1.2]; }, function () { return [x0 + cut.s.v, yb - 1.2]; }, { color: K.yellow, width: 2.5, dash: 8 });
    var lx = S.tex(function () { return [x0 + cut.s.v + 0.4, yb + 1.3]; }, 'x', { color: K.yellow, size: 0.9 });
    /* phần bên trái tách ra phía dưới */
    var yl = -2;
    var left = S.polygon(function () { return [[x0, yl - 0.25], [x0 + cut.s.v, yl - 0.25], [x0 + cut.s.v, yl + 0.25], [x0, yl + 0.25]]; }, { color: K.white, fill: K.blue, fillOpacity: 0.25, width: 2 });
    var RA2 = S.arrow([x0, yl - 1.6], [x0, yl - 0.3], { color: K.green, width: 3 });
    var V = S.arrow(function () { return [x0 + cut.s.v + 0.25, yl + 1.1]; }, function () { return [x0 + cut.s.v + 0.25, yl + 0.05]; }, { color: K.orange, width: 3 });
    var lV = S.tex(function () { return [x0 + cut.s.v + 0.75, yl + 0.9]; }, 'V', { color: K.orange });
    var Mc = S.path(function () { var c = [x0 + cut.s.v + 0.2, yl], p = []; for (var i = 0; i <= 20; i++) { var t = -1.1 + 2.2 * i / 20; p.push([c[0] + 0.7 * Math.cos(t), c[1] + 0.7 * Math.sin(t)]); } return p; }, { color: K.purple || K.yellow, width: 3, arrow: true });
    var lM = S.tex(function () { return [x0 + cut.s.v + 1.3, yl - 0.6]; }, 'M', { color: K.purple || K.yellow });
    var P2 = S.arrow([x0 + a, yl + 1.7], [x0 + a, yl + 0.3], { color: K.red, width: 3 });
    var f1 = S.tex([3.2, -2.2], 'V = R_A,\\quad M = R_A\\,x', { color: K.white, size: 0.95 });
    var f2 = S.tex([3.2, -3.5], 'V = R_A - P,\\quad M = R_A x - P(x - a)', { color: K.white, size: 0.95 });
    S.step('Dầm đơn giản chịu lực $P$. Trước hết tìm phản lực $R_A$, $R_B$ từ cân bằng toàn dầm.',
      [S.create([beam, sA, sB]), S.create(P, { delay: 0.4 }), S.write(lP, { delay: 0.6 }), S.create([RA, RB], { delay: 1 }), S.write([lRA, lRB], { delay: 1.3 })]);
    S.step('Cắt dầm tại mặt cắt cách $A$ một khoảng $x$ (vạch vàng), ở bên trái lực $P$.',
      [S.create(cl), S.write(lx, { delay: 0.3 })]);
    S.step('Tách phần bên trái. Để phần này cân bằng, trên mặt cắt phải có <b>lực cắt</b> $V$ và <b>mômen uốn</b> $M$, do phần bên phải tác dụng.',
      [S.create([left, RA2]), S.create(V, { delay: 0.5 }), S.write(lV, { delay: 0.7 }), S.create(Mc, { delay: 1 }), S.write(lM, { delay: 1.2 })]);
    S.step('Cân bằng lực đứng và mômen quanh mặt cắt cho $V$ và $M$ trên đoạn này.', [S.write(f1)]);
    S.step('Dời mặt cắt sang bên phải lực $P$. Phần bên trái giờ chứa cả $P$, nên $V$ giảm đi $P$ (nhảy bậc) và $M$ có thêm số hạng $-P(x - a)$.',
      [S.set(cut, { v: 7.5 }, { dur: 2 }), S.create(P2, { delay: 1.6 }), S.write(f2, { delay: 2 })], { wait: 1 });
  }
});
