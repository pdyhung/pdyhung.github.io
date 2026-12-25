/* Hoạt hình ch05 bài 4: lõi nhôm trong ống thép. */
GeoAnim.register('ch05_b4', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var r1 = 20, r2 = 28, L = 600, lop = [{ ri: 0, ro: r1, G: 27000, ty: 140 }, { ri: r1, ro: r2, G: 80000, ty: 150 }];
    var f = S.value(0.05), k = function () { return f.s.v * Math.PI / 180 / L; };
    var c = [-4.6, 0.8], R = 2.5, a = r1 / r2 * R;
    var tron = function (b) { return S.circlePts(c, b, 0, 2 * Math.PI, 72); };
    var loi = S.polygon(function () { return tron(a); }, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 2 });
    var ong = S.polygon(function () { return tron(R).concat(tron(a).reverse()); }, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 0 });
    var bien = S.circle(c, R, { color: K.white, width: 3 });
    var deo = [0, 1].map(function (i) {
      var mep = function () { return Math.max(lop[i].ri, Math.min(lop[i].ro, XO.lop(k(), lop).ry[i])); };
      return S.polygon(function () { return tron(lop[i].ro / r2 * R).concat(tron(Math.max(mep(), 0.01) / r2 * R).reverse()); }, { color: K.red, fill: K.red, fillOpacity: 0.5, width: 0, visible: function () { return mep() < lop[i].ro - 0.01; } });
    });
    var ox = -0.8, W = 7.6, X = function (x) { return ox + x / r2 * W; };
    var truc = function (y0, H) { return [S.arrow([ox, y0], [ox + W + 0.5, y0], { color: K.grey, width: 2 }), S.arrow([ox, y0], [ox, y0 + H], { color: K.grey, width: 2 }), S.segment([X(r1), y0], [X(r1), y0 + H - 0.3], { color: K.grey, width: 1.5, dash: 8 })]; };
    var yg = 1.1, yt = -3.2, tg = truc(yg, 2.9), tt = truc(yt, 3.3);
    var ng = [S.tex([ox + 0.9, yg + 2.85], '\\gamma(\\rho)', { color: K.green }), S.tex([ox + 0.9, yt + 3.35], '\\tau(\\rho)', { color: K.yellow }), S.tex([X(r1), yt - 0.4], 'r_1', { color: K.grey }), S.tex([X(r2), yt - 0.4], 'r_2', { color: K.grey })];
    var g = S.segment([ox, yg], function () { return [X(r2), yg + Math.min(2.6, k() * r2 / 0.008 * 2.6)]; }, { color: K.green, width: 5 });
    var tau = [0, 1].map(function (i) {
      return S.polyline(function () { var p = [], j; for (j = 0; j <= 60; j++) { var x = lop[i].ri + (lop[i].ro - lop[i].ri) * j / 60; p.push([X(x), yt + Math.min(lop[i].ty, lop[i].G * k() * x) / 160 * 3]); } return p; }, { color: i ? K.blue : K.orange, width: 5 });
    });
    var so = S.tex([0, -4.45], function () { var q = XO.lop(k(), lop); return '\\varphi = ' + S.fmt(f.s.v, 2) + '^\\circ,\\quad T_{Al} = ' + S.fmt(q.Ti[0] / 1e6, 2) + ',\\quad T_{thép} = ' + S.fmt(q.Ti[1] / 1e6, 2) + '\\ \\text{kN}\\cdot\\text{m}'; }, { color: K.white, size: 1.05 });
    var ten = [S.tex([c[0], c[1]], '\\text{nhôm}', { color: K.orange }), S.tex([c[0], c[1] + (R + a) / 2], '\\text{thép}', { color: K.blue })];
    var deg = function (kk) { return kk * L * 180 / Math.PI; }, fa = deg(150 / 80000 / r2), fb = deg(150 / 80000 / r1), fc = deg(140 / 27000 / r1);
    S.step('Lõi <b>nhôm</b> dán chặt trong ống <b>thép</b>. Không lớp nào trượt trên lớp nào.', [S.create(bien), S.fadeIn([loi, ong], { delay: 0.4 }), S.show(deo), S.write(ten[0], { delay: 1 }), S.write(ten[1], { delay: 1 })]);
    S.step('Vặn một góc nhỏ. Biến dạng trượt $\\gamma = \\rho\\varphi/L$ là <b>một đường thẳng</b> qua cả hai lớp.', [S.create(tg), S.fadeIn(ng), S.create(g, { delay: 0.6 }), S.set(f, { v: 1.5 }, { dur: 2, delay: 0.8 }), S.write(so, { delay: 1 })]);
    S.step('Đổi sang ứng suất bằng $G$ của từng lớp: $\\tau$ <b>nhảy bậc</b> ở mặt tiếp giáp.', [S.create(tt), S.create(tau, { delay: 0.6 })], { wait: 1 });
    S.step('Thép chạm $\\tau_{ch}$ ở mép ngoài trước tiên.', [S.set(f, { v: fa }, { dur: 2, ease: 'linear' })], { wait: 0.8 });
    S.step('Vùng chảy lan vào trong ống thép cho tới mặt tiếp giáp, trong khi nhôm vẫn đàn hồi.', [S.set(f, { v: fb }, { dur: 2.5, ease: 'linear' })], { wait: 0.8 });
    S.step('Vặn thêm nhiều nữa nhôm mới tới giới hạn ở mép ngoài của lõi.', [S.set(f, { v: fc }, { dur: 3, ease: 'linear' })], { wait: 1 });
    S.step('Quy tắc: lớp có $\\gamma_{ch}/r_{ngoài}$ nhỏ nhất sẽ chảy trước.', [S.indicate(so)], { wait: 1.5 });
  }
});
