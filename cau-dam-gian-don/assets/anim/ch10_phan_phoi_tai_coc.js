/* Hoạt hình ch10 b4: phân phối tải lên các cọc trong bệ cứng P_i = N/n + Mx y/Σy² + My x/Σx² */
GeoAnim.register('ch10_phan_phoi_tai_coc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var N = 15900, Mx = 2400, My = 4500, s = 3, nx = 4, ny = 2;
    var xs = [-1.5 * s, -0.5 * s, 0.5 * s, 1.5 * s], ysm = [-0.5 * s, 0.5 * s];
    var n = nx * ny, Sx2 = 0, Sy2 = 0, i, j;
    xs.forEach(function (x) { Sx2 += ny * x * x; }); ysm.forEach(function (y) { Sy2 += nx * y * y; });
    function Pi(x, y, a, b) { return N / n + a * Mx * y / Sy2 + b * My * x / Sx2; }
    var k = 0.85, cx = -3, cy = 0.2;
    function X(x) { return cx + k * x; } function Y(y) { return cy + k * y; }
    var hw = 5.1 * k, hh = 2.6 * k;
    var cap = S.polygon([[cx - hw, cy - hh], [cx + hw, cy - hh], [cx + hw, cy + hh], [cx - hw, cy + hh]], { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2.5 });
    var col = S.polygon([[cx - 1.1 * k, cy - 0.6 * k], [cx + 1.1 * k, cy - 0.6 * k], [cx + 1.1 * k, cy + 0.6 * k], [cx - 1.1 * k, cy + 0.6 * k]], { color: K.red, fill: K.red, fillOpacity: 0.2, width: 2 });
    var axX = S.arrow([cx, cy - hh - 0.35], [cx + hw - 0.5, cy - hh - 0.35], { color: K.muted, width: 1.5 });
    var tX = S.tex([cx + hw - 0.1, cy - hh - 0.35], 'x', { color: K.muted });
    var piles = [], vals = [], vv = [];
    var tA = S.value(0), tB = S.value(0);
    for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) {
      (function (x, y) {
        var p = S.circle([X(x), Y(y)], 0.4, { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 2.5 });
        piles.push(p);
        vals.push([x, y]);
      })(xs[i], ysm[j]);
    }
    // nhãn số cập nhật theo tA, tB
    var labels = vals.map(function (v) {
      return S.tex([X(v[0]), Y(v[1]) - 0.75], function () { return S.fmt(Pi(v[0], v[1], tA.s.v, tB.s.v), 0); }, { color: K.white, size: 0.72 });
    });
    var rightX = 2.1;
    var f0 = S.tex([rightX, 3.6], 'P_i=\\dfrac{N}{n}+\\dfrac{M_x\\,y_i}{\\sum y^2}+\\dfrac{M_y\\,x_i}{\\sum x^2}', { color: K.yellow, anchor: 'left', size: 0.85 });
    var tN = S.tex([rightX, 2.2], 'N/n=' + S.fmt(N / n, 1) + '\\ \\text{kN}', { color: K.red, anchor: 'left', size: 0.95 });
    var tMy = S.tex([rightX, 1.2], '\\dfrac{M_y x_i}{\\sum x^2}=' + S.fmt(My / Sx2, 0) + '\\,x_i', { color: K.orange, anchor: 'left', size: 0.9 });
    var tMx = S.tex([rightX, 0.0], '\\dfrac{M_x y_i}{\\sum y^2}=' + S.fmt(Mx / Sy2, 1) + '\\,y_i', { color: K.green, anchor: 'left', size: 0.9 });
    var Pmax = Pi(xs[3], ysm[1], 1, 1), Pmin = Pi(xs[0], ysm[0], 1, 1);
    var tMax = S.tex([rightX, -1.4], 'P_{max}=' + S.fmt(Pmax, 0) + '\\ \\text{kN}', { color: K.yellow, anchor: 'left', size: 1.05 });
    var tMin = S.tex([rightX, -2.4], 'P_{min}=' + S.fmt(Pmin, 0) + '\\ \\text{kN}\\ (>0)', { color: K.teal, anchor: 'left', size: 1.05 });
    var hi = S.circle([X(xs[3]), Y(ysm[1])], 0.52, { color: K.yellow, width: 4 });
    var NL = S.tex([cx, cy + hh + 0.55], 'N,\\ M_x,\\ M_y', { color: K.red, size: 0.9 });
    S.step('Bệ trụ có 8 cọc ($4\\times2$, $s=3$ m), nhìn từ trên xuống. Thân trụ truyền xuống bệ lực đứng $N=15\\,900$ kN và hai mô men $M_x=2400$, $M_y=4500$ kN·m.', [S.create(cap), S.create(col, { delay: 0.4 }), S.lag(piles.map(function (p) { return S.create(p); }), 0.1, 0.8), S.fadeIn(NL, { delay: 1.2 })]);
    S.step('Giả thiết bệ cứng, các cọc giống nhau. Nếu chỉ có $N$, mỗi cọc nhận như nhau: $N/n=' + S.fmt(N / n, 1) + '$ kN.', [S.write(f0), S.write(tN, { delay: 0.6 }), S.fadeIn(labels, { delay: 0.8 }), S.fadeIn(axX), S.fadeIn(tX)]);
    S.step('Thêm mô men $M_y$ (gió ngang, hoạt tải lệch): cọc càng xa tim theo phương $x$ càng chịu thêm nhiều, cọc phía bên kia bớt đi, đổi dấu theo $x_i$.', [S.write(tMy), S.set(tB, { v: 1, dur: 2 })], { wait: 1.5 });
    S.step('Thêm mô men $M_x$ (hãm xe, lệch dọc cầu): hàng cọc $y>0$ nhận thêm, hàng $y<0$ bớt đi.', [S.write(tMx), S.set(tA, { v: 1, dur: 2 })], { wait: 1.5 });
    S.step('Cọc góc phía chịu mô men là cọc nguy hiểm nhất: $P_{max}=' + S.fmt(Pmax, 0) + '$ kN. Cọc đối diện còn ' + S.fmt(Pmin, 0) + ' kN, vẫn nén nên không bị nhổ.', [S.create(hi), S.write(tMax, { delay: 0.5 }), S.write(tMin, { delay: 1 })]);
    S.step('Đem $P_{max}$ so với sức kháng tính toán $Q_R$ của cọc (bài 2, 3) để kiểm tra, và $P_{min}$ để biết có phải tính cọc chịu nhổ không.', [S.indicate(tMax), S.indicate(hi, { delay: 0.5 })]);
  }
});
