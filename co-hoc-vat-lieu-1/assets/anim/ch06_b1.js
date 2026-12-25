/* Hoạt hình ch06 bài 1: Saint-Venant và dòng lực quanh lỗ. */
GeoAnim.register('ch06_b1', {
  bbox: [-7.2, 4.4, 7.2, -4.4],
  build: function (S, K) {
    var W = window.CH06;
    var x0 = -5.6, h = 1.8, b = 2 * h;
    var thanh = S.polygon([[x0, -h], [5.6, -h], [5.6, h], [x0, h]], { color: K.white, fill: K.grey, fillOpacity: 0.16 });
    var P = S.arrow([x0 - 0.05, 0], [x0 - 1.4, 0], { color: K.blue, width: 6 });
    var tP = S.tex([x0 - 1, 0.5], 'P', { color: K.blue, size: 1.2 });
    var xb = S.value(0.25), sc = 1.1;
    var cache = {}, prof = function () { var k = xb.s.v.toFixed(3); return cache[k] || (cache[k] = W.sv(xb.s.v)); };
    var X = function () { return x0 + xb.s.v * b; };
    var cat = S.segment(function () { return [X(), -h - 0.35]; }, function () { return [X(), h + 0.35]; }, { color: K.red, width: 4 });
    var duong = S.path(function () { var f = prof().f, p = []; for (var i = 0; i <= 50; i++) { var y = -h + i * b / 50; p.push([X() + sc * f(y / b), y]); } return p; }, { color: K.blue, width: 4 });
    var mui = [0, 1, 2, 3, 4, 5, 6].map(function (i) { var y = -h + i * b / 6; return S.arrow(function () { return [X(), y]; }, function () { return [X() + sc * prof().f(y / b), y]; }, { color: K.blue, width: 3 }); });
    var tb = S.segment(function () { return [X() + sc, -h - 0.2]; }, function () { return [X() + sc, h + 0.2]; }, { color: K.green, width: 3, dash: 8 });
    var so = S.tex([0, -3.1], function () { var r = prof(); return 'x = ' + S.fmt(xb.s.v, 2) + '\\,b:\\quad \\sigma_{max} = ' + S.fmt(r.hi, 2) + '\\,\\sigma_{tb}'; }, { color: K.yellow, size: 1.2 });
    var ct = S.tex([0, 3.2], '\\sigma_{tb} = \\dfrac{P}{A}', { color: K.green, size: 1.2 });
    S.step('Một thanh dẹt bề rộng $b$, bị kéo bởi lực tập trung $P$ đặt giữa đầu thanh.', [S.create(thanh), S.create(P, { delay: 0.6 }), S.write(tP, { delay: 1 })]);
    S.step('Cắt thanh tại $x = b/4$. Ứng suất dồn vào giữa, gần đường tác dụng của lực.', [S.create(cat), S.create(mui, { delay: 0.4 }), S.create(duong, { delay: 0.8 }), S.write(so, { delay: 1.2 })]);
    S.step('Nét xanh lá là ứng suất trung bình $\\sigma_{tb} = P/A$. Đỉnh cao hơn nó rất nhiều.', [S.create(tb), S.write(ct, { delay: 0.5 })]);
    S.step('Dời mặt cắt ra $x = b/2$: phân bố thoải hơn hẳn.', [S.set(xb, { v: 0.5 }, { dur: 2.4 })]);
    S.step('Ra tới $x = b$: ứng suất gần như đều. Đó là <b>nguyên lý Saint-Venant</b>.', [S.set(xb, { v: 1 }, { dur: 2.6 })], { wait: 1 });
    var tat = [P, tP, cat, duong, tb, so, ct].concat(mui);
    var a = 1.05, lo = S.circle([0, 0], a, { color: K.red, fill: K.red, fillOpacity: 0.25, width: 4 });
    var dl = [-1.25, -0.9, -0.55, -0.2, 0.2, 0.55, 0.9, 1.25].map(function (c) { return S.path(W.dong(a, c, 5.6), { color: K.teal, width: 3 }); });
    var t1 = S.tex([0, 3.2], '\\text{Dòng lực quanh lỗ}', { color: K.teal, size: 1.2 });
    var t2 = S.tex([0, -3.1], 'K = \\dfrac{\\sigma_{max}}{\\sigma_{tb}}', { color: K.yellow, size: 1.3 });
    S.step('Lỗ khoan giữa thanh cũng làm phân bố bị méo. Hãy tưởng tượng lực chảy thành từng dòng.', [S.fadeOut(tat), S.create(lo, { delay: 0.6 }), S.create(dl, { delay: 1 }), S.write(t1, { delay: 1 })]);
    S.step('Sát mép lỗ, các dòng lực bị ép sít lại: ứng suất ở đó tăng vọt.', [S.indicate(dl[3]), S.indicate(dl[4])]);
    S.step('Mức tăng được đo bằng <b>hệ số tập trung ứng suất</b> $K$.', [S.write(t2), S.indicate(lo, { delay: 1 })], { wait: 1.5 });
  }
});
