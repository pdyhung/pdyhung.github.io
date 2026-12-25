/* Hoạt hình ch08 bài 7: hoa điện trở → biến dạng → ứng suất → vòng tròn Mohr → hệ số an toàn; rồi tăng số đọc. */
GeoAnim.register('ch08_b7', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, k = S.value(1);
    var tinh = function () { var e = VL.hoa([0, 45, 90], [600, 150, -200].map(function (x) { return x * 1e-6 * k.s.v; })), s = VL.ungSuatPhang(200000, 0.3, e), p = VL.chinh(s); return { e: e, s: s, p: p, n: Math.min(250 / Math.abs(p.s1), 145 / p.tabs) }; };
    var goc = [-6.6, 1.4];
    var tam = S.polygon([[-7.5, 0.5], [-3.2, 0.5], [-3.2, 4.4], [-7.5, 4.4]], { color: K.grey, fill: K.grey, fillOpacity: 0.15 });
    var la = [0, 45, 90].map(function (a) { var u = [Math.cos(a * D), Math.sin(a * D)]; return S.segment([goc[0] + 0.6 * u[0], goc[1] + 0.6 * u[1]], [goc[0] + 2 * u[0], goc[1] + 2 * u[1]], { color: K.orange, width: 9 }); });
    var doc = [S.tex([-4, 1.4], function () { return S.fmt(600 * k.s.v, 0); }, { color: K.orange, size: 0.95 }), S.tex([-4.6, 3.3], function () { return S.fmt(150 * k.s.v, 0); }, { color: K.orange, size: 0.95 }), S.tex([-6.6, 3.9], function () { return S.fmt(-200 * k.s.v, 0); }, { color: K.orange, size: 0.95 })];
    var t1 = S.tex([2.3, 4.2], function () { return '\\gamma_{xy} = 2\\varepsilon_{45}-\\varepsilon_0-\\varepsilon_{90} = ' + S.fmt(tinh().e.g * 1e6, 0) + '\\,\\mu\\varepsilon'; }, { color: K.orange, size: 0.95 });
    var t2 = S.tex([2.3, 3], function () { var s = tinh().s; return '\\sigma_x = ' + S.fmt(s.x, 1) + ',\\ \\sigma_y = ' + S.fmt(s.y, 1) + ',\\ \\tau_{xy} = ' + S.fmt(s.xy, 1); }, { color: K.blue, size: 0.95 });
    var O = [-1, -2], u = 0.028, q = function (s, t) { return [O[0] + s * u, O[1] - t * u]; };
    var truc = [S.arrow([-3, -2], [6.4, -2], { color: K.grey, width: 2 }), S.arrow([O[0], 0.6], [O[0], -4.6], { color: K.grey, width: 2 })];
    var nt = [S.tex([6.7, -2], '\\sigma', { color: K.muted }), S.tex([O[0] - 0.4, -4.5], '\\tau', { color: K.muted })];
    var vong = S.circle(function () { return q(tinh().p.C, 0); }, function () { return tinh().p.R * u; }, { color: K.blue, width: 3 });
    var kinh = S.segment(function () { var s = tinh().s; return q(s.x, s.xy); }, function () { var s = tinh().s; return q(s.y, -s.xy); }, { color: K.orange, width: 3 });
    var p1 = S.point(function () { return q(tinh().p.s1, 0); }, { color: K.green, r: 7 }), p2 = S.point(function () { return q(tinh().p.s2, 0); }, { color: K.green, r: 7 });
    var s1 = S.tex(function () { var a = q(tinh().p.s1, 0); return [a[0] + 0.9, -1.45]; }, function () { return '\\sigma_1 = ' + S.fmt(tinh().p.s1, 0); }, { color: K.green, size: 0.95 });
    var s2 = S.tex(function () { var a = q(tinh().p.s2, 0); return [a[0] - 1, -1.45]; }, function () { return '\\sigma_2 = ' + S.fmt(tinh().p.s2, 0); }, { color: K.green, size: 0.95 });
    var tn = S.tex([5, -3.9], function () { return 'n = ' + S.fmt(tinh().n, 2); }, { color: K.yellow, size: 1.5 });
    S.step('Trên bản mã dán một <b>hoa điện trở</b> ba nhánh $0^\\circ, 45^\\circ, 90^\\circ$.', [S.create(tam), S.create(la, { delay: 0.5 })]);
    S.step('Đọc ba biến dạng (đơn vị $\\mu\\varepsilon$).', [S.fadeIn(doc)]);
    S.step('Từ ba số đọc suy ra đủ $\\varepsilon_x, \\varepsilon_y, \\gamma_{xy}$.', [S.write(t1)]);
    S.step('Định luật Hooke cho ứng suất (MPa).', [S.write(t2)]);
    S.step('Vòng tròn Mohr cho hai ứng suất chính.', [S.create(truc), S.fadeIn(nt), S.create(kinh, { delay: 0.6 }), S.create(vong, { delay: 1 }), S.show([p1, p2], { delay: 1.8 }), S.fadeIn([s1, s2], { delay: 1.8 })]);
    S.step('So với giới hạn chảy kéo $250$ và chảy cắt $145$ MPa, được hệ số an toàn.', [S.write(tn)], { wait: 1 });
    S.step('Tải tăng làm số đọc tăng $1{,}5$ lần: mọi ứng suất tăng theo, $n$ giảm tương ứng.', [S.set(k, { v: 1.5 }, { dur: 3 })], { wait: 1.5 });
  }
});
