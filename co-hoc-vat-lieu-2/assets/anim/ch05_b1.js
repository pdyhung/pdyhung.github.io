/* Hoạt hình ch05 bài 1: phân tố trên trục xoắn xoay θ, vòng tròn Mohr, các kiểu phá hoại. */
GeoAnim.register('ch05_b1', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180;
    var vePaths = function (L, o) { return L.map(function (l) { return S.path(l, o); }); };
    var trucVe = function (y, r, x0, x1) { var g = XO.shape.tru(x0, x1, r, { y: y }); return vePaths(g.vien, { color: K.white, width: 2.5 }).concat(vePaths(g.khuat, { color: K.grey, width: 1.5, dash: 6 })); };
    var mm = function (y, r, x0, x1) { return vePaths(XO.shape.mm(x0 - 0.45, r + 0.3, -1, { y: y }).concat(XO.shape.mm(x1 + 0.45, r + 0.3, 1, { y: y })), { color: K.purple, width: 4 }); };
    var t1 = trucVe(0, 1.3, -4.5, 4.5), m1 = mm(0, 1.3, -4.5, 4.5);
    var duong = vePaths(XO.shape.sinh(-4.5, 4.5, 1.3, 25, function (x) { return 4 * (x + 4.5); }), { color: K.red, width: 4 });
    var o0 = S.polygon([[-0.3, -0.3], [0.3, -0.3], [0.3, 0.3], [-0.3, 0.3]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.4 });
    S.step('Một trục tròn bị vặn bởi hai mômen $T$. Đường sinh nghiêng đi: mặt ngoài chịu trượt.', [S.create(t1), S.create(m1, { delay: 0.6 }), S.create(duong, { delay: 1.1 }), S.create(o0, { delay: 2 })]);
    var c = [-4, 0.2], a = 1.1, th = S.value(0), tau = 1, so = function () { return VL.rot({ x: 0, y: 0, xy: -tau }, th.s.v); };
    var P = function (u, v) { var q = th.s.v * D; return [c[0] + u * Math.cos(q) - v * Math.sin(q), c[1] + u * Math.sin(q) + v * Math.cos(q)]; };
    var khoi = S.polygon(function () { return [P(a, a), P(-a, a), P(-a, -a), P(a, -a)]; }, { color: K.white, fill: K.grey, fillOpacity: 0.2 });
    var mui = [];
    [0, 1, 2, 3].forEach(function (k) {
      var q = function () { return (th.s.v + 90 * k) * D; };
      var u = function () { return [Math.cos(q()), Math.sin(q())]; }, v = function () { return [-Math.sin(q()), Math.cos(q())]; };
      var sig = function () { var r = so(); return k % 2 ? r.y : r.x; };
      var ta = function () { return (k % 2 ? -1 : 1) * so().xy; };
      var diem = function (n, t) { var U = u(), V = v(); return [c[0] + U[0] * n + V[0] * t, c[1] + U[1] * n + V[1] * t]; };
      var ls = function () { return 1.25 * Math.abs(sig()) / tau; }, lt = function () { return 0.95 * ta() / tau; };
      mui.push(S.arrow(function () { return diem(sig() > 0 ? a + 0.18 : a + 0.18 + ls(), 0); }, function () { return diem(sig() > 0 ? a + 0.18 + ls() : a + 0.18, 0); }, { color: K.blue, width: 5, visible: function () { return Math.abs(sig()) > 0.06; } }));
      mui.push(S.arrow(function () { return diem(a + 0.2, -lt()); }, function () { return diem(a + 0.2, lt()); }, { color: K.orange, width: 4, visible: function () { return Math.abs(ta()) > 0.06; } }));
    });
    var tTh = S.tex([-4, 4.2], function () { return '\\theta = ' + S.fmt(th.s.v, 0) + '^\\circ'; }, { color: K.green, size: 1.2 });
    var tat1 = t1.concat(m1, duong, [o0]);
    S.step('Phóng to một ô vuông nhỏ ở mặt trước: chỉ có ứng suất tiếp $\\tau$. Đó là <b>trượt thuần túy</b>.', [S.fadeOut(tat1), S.create(khoi, { delay: 0.8 }), S.fadeIn(mui, { delay: 1.4 }), S.write(tTh, { delay: 1.6 })]);
    var oc = [3.6, 0.2], R = 2.3;
    var tr1 = S.segment([0.6, 0.2], [6.9, 0.2], { color: K.grey, width: 2 }), tr2 = S.segment([3.6, 3.3], [3.6, -3.1], { color: K.grey, width: 2 });
    var ns = S.tex([7.2, 0.2], '\\sigma', { color: K.grey }), nt = S.tex([3.95, -3.05], '\\tau', { color: K.grey });
    var tron = S.circle(oc, R, { color: K.blue, width: 3 });
    var N = function () { return [oc[0] - R * Math.sin(2 * th.s.v * D), oc[1] + R * Math.cos(2 * th.s.v * D)]; };
    var bk = S.segment(oc, N, { color: K.red, width: 3 }), pn = S.point(N, { color: K.red, r: 8 });
    var gt = S.tex([0, -4.4], function () { var r = so(); return '\\sigma = ' + S.fmt(r.x, 2) + '\\,\\tau,\\qquad \\tau_{nt} = ' + S.fmt(r.xy, 2) + '\\,\\tau'; }, { color: K.yellow, size: 1.2 });
    S.step('Vòng tròn Mohr của trượt thuần túy có tâm ở gốc, bán kính đúng bằng $\\tau$. Điểm đỏ là mặt đang xét.', [S.create([tr1, tr2]), S.fadeIn([ns, nt]), S.create(tron, { delay: 0.5 }), S.create(bk, { delay: 1.2 }), S.fadeIn(pn, { delay: 1.4 }), S.write(gt, { delay: 1.5 })]);
    S.step('Xoay phân tố đi $\\theta$ thì điểm trên vòng tròn đi $2\\theta$ cùng chiều. Ứng suất pháp bắt đầu xuất hiện.', [S.set(th, { v: -22.5 }, { dur: 2.5 })]);
    S.step('Tại $\\theta = -45^\\circ$: không còn ứng suất tiếp. Một phương <b>kéo</b> $+\\tau$, phương vuông góc <b>nén</b> $-\\tau$.', [S.set(th, { v: -45 }, { dur: 2 })], { wait: 1.5 });
    var tat2 = [khoi, tTh, tr1, tr2, ns, nt, tron, bk, pn, gt].concat(mui);
    var t2 = trucVe(1.9, 0.95, -4.5, 4.5), m2 = mm(1.9, 0.95, -4.5, 4.5);
    var oc45 = vePaths(XO.shape.sinh(-1.3, -1.3 + 2 * Math.PI * 0.95, 0.95, -90, function (x) { return -(x + 1.3) / 0.95 / D; }, { y: 1.9 }), { color: K.red, width: 6 });
    var tg = S.text([0, 0.2], 'Giòn (phấn, gang): kéo đứt trên mặt xoắn ốc $45^\\circ$', { color: K.yellow });
    S.step('Vật liệu giòn chịu kéo kém: nứt <b>vuông góc</b> phương kéo, tạo mặt xoắn ốc $45^\\circ$.', [S.fadeOut(tat2), S.create(t2, { delay: 0.8 }), S.create(m2, { delay: 1 }), S.create(oc45, { delay: 1.6 }), S.write(tg, { delay: 2 })]);
    var t3 = trucVe(-2.3, 0.95, -4.5, 4.5), m3 = mm(-2.3, 0.95, -4.5, 4.5);
    var ngang = vePaths(XO.shape.vong(0.4, 0.95, { y: -2.3 }), { color: K.red, width: 6 });
    var td = S.text([0, -4.1], 'Dẻo (thép mềm): trượt đứt phẳng theo mặt cắt ngang', { color: K.yellow });
    S.step('Thép mềm chịu trượt kém hơn chịu kéo: chảy dẻo rồi đứt phẳng theo mặt cắt ngang.', [S.create(t3), S.create(m3, { delay: 0.3 }), S.create(ngang, { delay: 1 }), S.write(td, { delay: 1.3 })]);
    var doc = vePaths(XO.shape.sinh(-3.5, 3.5, 0.95, -10, null, { y: 1.9 }), { color: K.orange, width: 6 });
    var tw = S.text([0, 0.2], 'Gỗ: thớ dọc yếu khi trượt nên tách dọc', { color: K.orange });
    var kq = S.tex([0, 4.3], '\\sigma_1 = \\tau,\\quad \\sigma_2 = -\\tau,\\quad \\tau_{max} = \\tau', { color: K.yellow, size: 1.3 });
    S.step('Gỗ lại tách dọc thớ. Cùng một trạng thái ứng suất, vật liệu yếu kiểu nào thì hỏng kiểu đó.', [S.fadeOut(oc45.concat([tg])), S.create(doc, { delay: 0.6 }), S.write(tw, { delay: 1 }), S.write(kq, { delay: 1.6 })], { wait: 1.5 });
  }
});
