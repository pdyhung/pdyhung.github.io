/* Hoạt hình ch02 bài 6: đếm m, r, j khi thêm bớt thanh (kiểm bằng hạng ma trận trong CH02.phanLoai nếu có). */
GeoAnim.register('ch02_on_dinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var sx = S.value(0), th = S.value(0), XY = { A: [0, 0], B: [3, 0], C: [6, 0], D: [0, 2], E: [3, 2], F: [6, 2] };
    /* sx: xô đỉnh khi chưa có thanh chéo; th: khối ABED quay quanh A (C trượt trên gối, F theo EF và CF) */
    var model = function (k) {
      var p = XY[k], u = sx.s.v, a = th.s.v;
      if (a < 1e-6) return p[1] ? [p[0] + u, Math.sqrt(p[1] * p[1] - u * u)] : p;
      var quay = function (q) { return [q[0] * Math.cos(a) + q[1] * Math.sin(a), -q[0] * Math.sin(a) + q[1] * Math.cos(a)]; };
      if (k !== 'C' && k !== 'F') return quay(p);
      var b = quay(XY.B), c = [b[0] + Math.sqrt(9 - b[1] * b[1]), 0]; if (k === 'C') return c;
      var e = quay(XY.E), dx = c[0] - e[0], dy = c[1] - e[1], d = Math.hypot(dx, dy), l = (9 - 4 + d * d) / (2 * d), h = Math.sqrt(9 - l * l);
      return [e[0] + l * dx / d - h * dy / d, e[1] + l * dy / d + h * dx / d];
    };
    var Q = function (k) { return function () { var p = model(k); return [-4.8 + p[0] * 1.6, -1.6 + p[1] * 1.6]; }; };
    var seg = function (m, col) { return S.segment(Q(m[0]), Q(m[1]), { color: col || K.white, width: 7 }); };
    var frame = ['AB', 'BC', 'DE', 'EF', 'AD', 'BE', 'CF'].map(function (m) { return seg(m); });
    var d1 = seg('AE', K.blue), d2 = seg('EC', K.blue), d3 = seg('BD', K.green), d4 = seg('BF', K.green);
    var pts = 'ABCDEF'.split('').map(function (k) { return S.point(Q(k), { color: K.yellow, r: 6 }); });
    var lab = 'ABCDEF'.split('').map(function (k) { return S.tex(function () { var p = Q(k)(); return XY[k][1] ? [p[0], p[1] + 0.45] : k === 'B' ? [p[0], p[1] - 0.45] : [p[0] + (k === 'A' ? -0.6 : 0.6), p[1] + 0.05]; }, k, { size: 0.9 }); });
    var goi = [S.path([[-4.8, -1.6], [-5.2, -2.4], [-4.4, -2.4], [-4.8, -1.6]], { color: K.orange, width: 4 }), S.path(function () { var p = Q('C')(); return [p, [p[0] - 0.4, p[1] - 0.6], [p[0] + 0.4, p[1] - 0.6], p]; }, { color: K.orange, width: 4 }), S.segment([4.3, -2.5], [5.3, -2.5], { color: K.orange, width: 4 })];
    var push = S.arrow([-7, 1.6], [-5.1, 1.6], { color: K.red, width: 6 });
    var eq = S.tex([0, 3.8], 'm + r = 7 + 3 = 10 < 2j = 12', { color: K.yellow }), kl = S.tex([0, -3.8], '\\text{Thiếu thanh: biến hình}', { color: K.red });
    S.step('Hai khoang chữ nhật: 6 nút, 7 thanh, gối cố định ở A, di động ở C.', [S.create(frame), S.create(goi, { delay: 0.6 }), S.show(pts, { delay: 0.8 }), S.write(lab, { delay: 1 }), S.write(eq, { delay: 1.4 })]);
    S.step('Đẩy ngang: các khoang xô lệch.', [S.create(push), S.set(sx, { v: 0.6 }, { dur: 1.6, delay: 0.5 }), S.write(kl, { delay: 1.8 })]);
    S.step('Thêm một thanh chéo cho mỗi khoang: hai thanh.', [S.set(sx, { v: 0 }, { dur: 1 }), S.create([d1, d2], { delay: 1 }), S.retex(eq, 'm + r = 9 + 3 = 12 = 2j', { delay: 1.2 }), S.retex(kl, '\\text{Tĩnh định và ổn định}', { delay: 1.4 }), S.set(kl, { color: K.green }, { delay: 2.4 })]);
    S.step('Bây giờ chuyển thanh chéo bên phải sang khoang trái. Số đếm không đổi.', [S.fadeOut(d2), S.create(d3, { delay: 0.8 })]);
    S.step('Nhưng khoang phải đổi hình được, khối trái quay quanh A: <b>đủ số chưa chắc đã cứng</b>.', [S.set(th, { v: 0.16 }, { dur: 1.8 }), S.retex(kl, '\\text{Vẫn biến hình!}', { delay: 1 }), S.set(kl, { color: K.red }, { delay: 2 })]);
    S.step('Đủ cả bốn thanh chéo thì thừa hai thanh: siêu tĩnh bậc 2.', [S.set(th, { v: 0 }, { dur: 1 }), S.fadeOut(push), S.create([d2, d4], { delay: 1 }), S.retex(eq, 'm + r = 11 + 3 = 14 > 2j = 12', { delay: 1.4 }), S.retex(kl, '\\text{Siêu tĩnh bậc 2}', { delay: 1.4 }), S.set(kl, { color: K.yellow }, { delay: 2.4 })], { wait: 1.5 });
  }
});
