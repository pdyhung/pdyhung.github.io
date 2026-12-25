/* Hoạt hình ch06 bài 4: thêm áp suất rồi thêm xoắn: phân tố và vòng tròn Mohr. */
GeoAnim.register('ch06_b4', {
  bbox: [-7.6, 5.6, 7.6, -4.4],
  build: function (S, K) {
    var p = S.value(0), q = S.value(0), c = [-4.2, 0.4], a = 1.1, O = [0.9, 0.4], k = 0.062;
    var sd = function () { return 20 * p.s.v; }, sv = function () { return 40 * p.s.v; }, tau = function () { return 30 * q.s.v; };
    var cen = function () { return (sd() + sv()) / 2; }, R = function () { return Math.hypot((sv() - sd()) / 2, tau()); };
    var hop = S.polygon([[c[0] - a, c[1] - a], [c[0] + a, c[1] - a], [c[0] + a, c[1] + a], [c[0] - a, c[1] + a]], { color: K.white, fill: K.grey, fillOpacity: 0.2 });
    var mt = function (u, v, col, g) { return S.arrow(function () { return u(); }, function () { return v(); }, { color: col, width: 6, visible: function () { return g.s.v > 0.02; } }); };
    var lx = function () { return 0.02 + 0.055 * sd(); }, ly = function () { return 0.02 + 0.045 * sv(); }, lt = function () { return 0.03 * tau(); };
    var mui = [
      mt(function () { return [c[0] + a + 0.1, c[1]]; }, function () { return [c[0] + a + 0.1 + lx(), c[1]]; }, K.blue, p),
      mt(function () { return [c[0] - a - 0.1, c[1]]; }, function () { return [c[0] - a - 0.1 - lx(), c[1]]; }, K.blue, p),
      mt(function () { return [c[0], c[1] + a + 0.1]; }, function () { return [c[0], c[1] + a + 0.1 + ly()]; }, K.green, p),
      mt(function () { return [c[0], c[1] - a - 0.1]; }, function () { return [c[0], c[1] - a - 0.1 - ly()]; }, K.green, p)];
    var sh = [
      mt(function () { return [c[0] + a + 0.15, c[1] - lt()]; }, function () { return [c[0] + a + 0.15, c[1] + lt()]; }, K.orange, q),
      mt(function () { return [c[0] - a - 0.15, c[1] + lt()]; }, function () { return [c[0] - a - 0.15, c[1] - lt()]; }, K.orange, q),
      mt(function () { return [c[0] - lt(), c[1] + a + 0.15]; }, function () { return [c[0] + lt(), c[1] + a + 0.15]; }, K.orange, q),
      mt(function () { return [c[0] + lt(), c[1] - a - 0.15]; }, function () { return [c[0] - lt(), c[1] - a - 0.15]; }, K.orange, q)];
    var ox = S.arrow([O[0] - 0.9, O[1]], [7.2, O[1]], { color: K.grey, width: 2 }), oy = S.arrow([O[0], 3.6], [O[0], -2.8], { color: K.grey, width: 2 });
    var ts = S.tex([7.2, O[1] - 0.4], '\\sigma', { color: K.white }), tt = S.tex([O[0] - 0.4, -2.7], '\\tau', { color: K.white });
    var X = function (s) { return O[0] + k * s; };
    var tron = S.path(function () { return S.circlePts([X(cen()), O[1]], Math.max(k * R(), 0.001), 0, 2 * Math.PI, 90); }, { color: K.yellow, width: 4 });
    var PX = S.circle(function () { return [X(sd()), O[1] - k * tau()]; }, 0.14, { color: K.blue, fill: K.blue, fillOpacity: 1 });
    var PY = S.circle(function () { return [X(sv()), O[1] + k * tau()]; }, 0.14, { color: K.green, fill: K.green, fillOpacity: 1 });
    var dk = S.segment(function () { return [X(sd()), O[1] - k * tau()]; }, function () { return [X(sv()), O[1] + k * tau()]; }, { color: K.grey, width: 2, dash: 8 });
    var so = S.tex([0, -3.9], function () { return '\\sigma_1 = ' + S.fmt(cen() + R(), 1) + '\\quad \\sigma_2 = ' + S.fmt(cen() - R(), 1) + '\\quad \\tau_{xy} = ' + S.fmt(tau(), 1) + '\\ \\text{MPa}'; }, { color: K.yellow, size: 1.15 });
    var tp = S.tex([0, 4.7], '\\sigma_d = \\dfrac{pD}{4t},\\quad \\sigma_v = \\dfrac{pD}{2t},\\quad \\tau = \\dfrac{T}{2\\pi r^2 t}', { color: K.white, size: 1.05 });
    S.step('Một phân tố trên vỏ ống: trục $x$ dọc ống, trục $y$ theo chu vi. Lúc đầu ống chưa chịu gì.', [S.create(hop), S.create([ox, oy], { delay: 0.5 }), S.write(ts, { delay: 0.8 }), S.write(tt, { delay: 0.8 }), S.show([PX, PY, tron, dk].concat(mui, sh))]);
    S.step('Bơm <b>áp suất</b>: xuất hiện $\\sigma_d$ (xanh dương) và $\\sigma_v = 2\\sigma_d$ (xanh lá). Vòng tròn Mohr nằm hẳn bên phải trục $\\tau$.', [S.set(p, { v: 1 }, { dur: 3 }), S.write(so, { delay: 0.5 })]);
    S.step('Vặn thêm <b>mômen xoắn</b>: ứng suất tiếp (cam) làm tâm giữ nguyên, bán kính lớn dần.', [S.set(q, { v: 0.7 }, { dur: 3 })]);
    S.step('Khi $\\tau^2 = \\sigma_d\\sigma_v$, vòng tròn chạm gốc: $\\sigma_2 = 0$.', [S.set(q, { v: Math.sqrt(800) / 30 }, { dur: 1.6 })]);
    S.step('Xoắn mạnh hơn: $\\sigma_2 < 0$, có một phương bị <b>nén</b> dù bên trong là áp suất.', [S.set(q, { v: 1.6 }, { dur: 2.5 })]);
    S.step('Ba công thức, một phân tố, một vòng tròn: cộng tác dụng đúng khi vật liệu còn đàn hồi.', [S.write(tp), S.indicate(tron, { delay: 0.8 })], { wait: 1.5 });
  }
});
