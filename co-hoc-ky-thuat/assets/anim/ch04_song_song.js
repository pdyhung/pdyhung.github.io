/* Hoạt hình ch04 bài 5: mặt bằng sàn 4 m × 6 m nhìn từ trên; chấm xanh có diện tích theo tải, chấm vàng là tâm hệ lực. */
GeoAnim.register('ch04_song_song', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 1.2, O = [-5.6, -3.6], m = function (q) { return [O[0] + s * q[0], O[1] + s * q[1]]; }, VI = [[0, 0], [4, 0], [4, 6], [0, 6]];
    var F = [S.value(200), S.value(200), S.value(200), S.value(200)];
    var tam = function () { var R = 0, x = 0, y = 0; VI.forEach(function (v, i) { R += F[i].s.v; x += F[i].s.v * v[0]; y += F[i].s.v * v[1]; }); return [x / R, y / R, R]; };
    var san = S.polygon(VI.map(m), { color: K.white, fill: K.white, fillOpacity: 0.08 });
    var truc = [S.arrow(O, m([5, 0]), { color: K.grey, width: 2 }), S.arrow(O, m([0, 6.9]), { color: K.grey, width: 2 })];
    var nx = S.tex(m([5.3, 0]), 'x', { color: K.grey }), ny = S.tex(m([-0.3, 6.9]), 'y', { color: K.grey });
    var cham = VI.map(function (v, i) { return S.circle(m(v), function () { return 0.55 * Math.sqrt(Math.max(1, F[i].s.v) / 300); }, { color: K.blue, fill: K.blue, fillOpacity: 0.5 }); });
    var nF = VI.map(function (v, i) { var p = m(v); return S.tex([p[0] + (v[0] ? 1.25 : -1.25), p[1] + (v[1] ? -0.1 : 0.6)], function () { return S.fmt(F[i].s.v, 0) + '\\text{ kN}'; }, { color: K.blue, size: 0.8 }); });
    var G = function () { var t = tam(); return m([t[0], t[1]]); };
    var g = S.point(G, { color: K.yellow, r: 10 }), gx = S.segment(G, function () { return [G()[0], O[1]]; }, { color: K.yellow, width: 2, dash: 7 }), gy = S.segment(G, function () { return [O[0], G()[1]]; }, { color: K.yellow, width: 2, dash: 7 });
    var T = function (y, t, c, z) { return S.tex([3.8, y], t, { color: c, size: z || 0.9 }); };
    var t0 = T(3.2, function () { return 'F_R = ' + S.fmt(tam()[2], 0) + '\\text{ kN}'; }, K.white), t1 = T(1.9, function () { return '\\bar x = ' + S.fmt(tam()[0], 2) + '\\text{ m}'; }, K.yellow), t2 = T(0.8, function () { return '\\bar y = ' + S.fmt(tam()[1], 2) + '\\text{ m}'; }, K.yellow);
    var fin = T(-2, '\\bar x = \\dfrac{\\sum F_i x_i}{\\sum F_i},\\quad \\bar y = \\dfrac{\\sum F_i y_i}{\\sum F_i}', K.yellow, 1);
    var doi = function (a, o) { return F.map(function (v, i) { return S.set(v, { v: a[i] }, o || { dur: 2 }); }); };
    S.step('Nhìn bản sàn $4 \\times 6$ m từ trên xuống. Bốn cột đặt bốn tải thẳng đứng, chấm to hơn là tải lớn hơn.', [S.create(san), S.create(truc, { delay: 0.4 }), S.write(nx, { delay: 0.8 }), S.write(ny, { delay: 0.8 }), S.create(cham, { delay: 1 }), S.lag(nF.map(function (n) { return S.write(n); }), 0.2, 1.4)]);
    S.step('Bốn tải bằng nhau: hợp lực $800$ kN đi qua đúng tâm sàn.', [S.create(g), S.create(gx, { delay: 0.4 }), S.create(gy, { delay: 0.4 }), S.write(t0, { delay: 0.6 }), S.write(t1, { delay: 1 }), S.write(t2, { delay: 1.3 })]);
    S.step('Tăng hai tải ở phía $x = 4$ m. Tâm hệ lực trượt về phía nặng hơn.', doi([200, 300, 300, 200]), { wait: 1 });
    S.step('Đổi sang bộ tải của ví dụ 1: $200$, $300$, $250$, $150$ kN.', doi([200, 300, 250, 150]), { wait: 1 });
    S.step('Dồn gần hết tải vào một góc: tâm chạy sát góc đó.', doi([30, 30, 400, 30]), { wait: 1 });
    S.step('Trở lại bộ tải ví dụ 1. Tọa độ tâm là trung bình có trọng số của tọa độ các cột.', doi([200, 300, 250, 150], { dur: 1.5 }).concat([S.write(fin, { delay: 1.2 }), S.indicate(fin, { delay: 2.7 })]), { wait: 1 });
  }
});
