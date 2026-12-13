/* Hoạt hình ch11 bài 5: phản lực cọc trong nhóm 8 cọc dưới bệ trụ, P = N/n + Mx y/Σy² + My x/Σx² */
GeoAnim.register('ch11_tru_mong_coc', {
  bbox: [-8, 5, 8, -4.5],
  build: function (S, K) {
    var f = S.fmt, xs = [-4.5, -1.5, 1.5, 4.5], ys = [-1.5, 1.5], pil = [], i, j;
    xs.forEach(function (x) { ys.forEach(function (y) { pil.push({ x: x, y: y }); }); });
    var Sxx = 0, Syy = 0; pil.forEach(function (q) { Sxx += q.x * q.x; Syy += q.y * q.y; });
    var N = 15900, Mx = 2400, My = 4500, n = pil.length, QR = 3225;
    var mx = S.value(0), my = S.value(0), on = S.value(0), cy = 1.3;
    function P(q) { return on.s.v * N / n + mx.s.v * Mx * q.y / Syy + my.s.v * My * q.x / Sxx; }
    var Pmax = N / n + Mx * 1.5 / Syy + My * 4.5 / Sxx, Pmin = N / n - Mx * 1.5 / Syy - My * 4.5 / Sxx;
    var cap = S.polygon([[-5.8, cy - 2.4], [5.8, cy - 2.4], [5.8, cy + 2.4], [-5.8, cy + 2.4]], { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2.5 });
    var circles = [], labs = [];
    pil.forEach(function (q) {
      circles.push(S.circle([q.x, cy + q.y], 0.62, { color: function () { var v = P(q); return on.s.v < 0.5 ? K.teal : v > 0.95 * Pmax ? K.red : v < N / n - 0.6 * (Pmax - N / n) ? K.blue : K.teal; }, fill: K.teal, fillOpacity: 0.2, width: 3 }));
      labs.push(S.tex([q.x, cy + q.y], function () { return f(P(q), 0); }, { color: K.white, size: 0.75 }));
    });
    var tN = S.tex([0, 4.45], 'N = ' + f(N, 0) + '\\ \\mathrm{kN}', { color: K.yellow, size: 1 });
    var tM = S.tex([0, -1.7], 'M_x = ' + f(Mx, 0) + ',\\ M_y = ' + f(My, 0) + '\\ \\mathrm{kN{\\cdot}m}', { color: K.orange, size: 0.9 });
    var tF = S.tex([0, -2.9], 'P = \\dfrac{N}{n} + \\dfrac{M_x y}{\\sum y^2} + \\dfrac{M_y x}{\\sum x^2}', { color: K.white, size: 0.95 });
    var tU = S.tex([0, -2.4], 'N/n = ' + f(N / n, 1) + '\\ \\mathrm{kN}', { color: K.teal, size: 0.9 });
    var tMax = S.tex([0, -2.4], 'P_{max} = ' + f(Pmax, 1) + ',\\ P_{min} = ' + f(Pmin, 1), { color: K.red, size: 0.9 });
    var tQ = S.tex([0, -3.3], 'P_{max} \\le Q_R = ' + f(QR, 0) + '\\ (\\text{dự trữ } ' + f(QR / Pmax, 2) + ')', { color: K.yellow, size: 0.95 });
    S.step('Móng trụ là <b>8 cọc khoan nhồi</b> dưới bệ, xếp 4 hàng, 2 cọc mỗi hàng, vẽ ở dạng nhìn từ trên.',
      [S.create(cap), S.lag(S.create(circles, { dur: 0.6 }), 0.1, 0.5)]);
    S.step('Phản lực đứng $N = ' + f(N, 0) + '$ kN. Nếu chỉ có $N$, 8 cọc chịu đều nhau $N/n = ' + f(N / n, 1) + '$ kN.',
      [S.write(tN), S.set(on, { v: 1, dur: 1 }), S.fadeIn(labs, { delay: 0.3 }), S.write(tU, { delay: 0.8 })]);
    S.step('Trụ còn truyền mô men $M_x$ làm cọc phía $y>0$ nặng hơn, phía $y<0$ nhẹ hơn.',
      [S.fadeOut(tU), S.write(tM), S.set(mx, { v: 1, dur: 1.8, ease: 'inOut' })]);
    S.step('Mô men $M_y$ làm cọc xa trục $x$ chịu thêm: cọc góc ở $x = 4{,}5$ m nhận phản lực lớn nhất.',
      [S.set(my, { v: 1, dur: 1.8, ease: 'inOut' }), S.write(tF, { delay: 0.8 })]);
    S.step('Cọc góc chịu $P_{max} = ' + f(Pmax, 1) + '$ kN (đỏ), cọc đối diện chỉ $P_{min} = ' + f(Pmin, 1) + '$ kN, vẫn là nén.',
      [S.fadeOut([tF, tM], { dur: 0.5 }), S.write(tMax, { delay: 0.6 }), S.indicate(circles[7])]);
    S.step('So với sức chịu tải tính toán $Q_R = ' + f(QR, 0) + '$ kN: $P_{max} \\le Q_R$, <b>đạt</b>.',
      [S.write(tQ), S.indicate(tQ)]);
  }
});
