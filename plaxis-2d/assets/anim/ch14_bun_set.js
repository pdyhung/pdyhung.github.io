/* Áp lực chủ động trong bùn: ứng suất tổng, nước, hữu hiệu, rồi pa theo Undrained (A) và (B) (PK.pa trên số liệu DA3) */
GeoAnim.register('ch14_bun_set', {
  bbox: [-3, 2.2, 12.5, -8.6],
  build: function (S, K) {
    var D = window.DA3W, mud = D.layers[1], PK = window.PK, kx = 0.072, sy = 0.95, f1 = function (v) { return S.fmt(v, 1); };
    var X = function (p) { return p * kx; }, Y = function (z) { return -(z - 1) * sy; };
    function curve(g) { var a = [], i; for (i = 0; i <= 28; i++) { var z = 1 + 7 * i / 28; a.push([X(g(z)), Y(z)]); } return a; }
    var sv = function (z) { return PK.stress(D.layers, D.gwl, z, D.q); };
    var gTot = function (z) { return sv(z).sv; }, gU = function (z) { return sv(z).u; }, gE = function (z) { return sv(z).sve; };
    var gA = function (z) { var q = sv(z); return PK.pa(q.sve, mud.c, mud.phi) + q.u; }, gB = function (z) { return PK.pa(sv(z).sv, mud.su, 0); };
    var ax = S.arrow([0, 0.4], [11.6, 0.4], { color: K.grey, width: 2 }), ay = S.arrow([0, 0.4], [0, -7.6], { color: K.grey, width: 2 });
    var tx = S.text([11.6, 0.95], 'áp lực (kN/m²)', { color: K.grey, size: 0.8, anchor: 'right' }), tz = S.text([0.2, -7.9], 'độ sâu −1 … −8 m (bùn)', { color: K.grey, size: 0.8, anchor: 'left' });
    var c1 = S.polyline(curve(gTot), { color: K.red, width: 4 }), c2 = S.polyline(curve(gU), { color: K.blue, width: 4 }), c3 = S.polyline(curve(gE), { color: K.green, width: 4 });
    var cA = S.polyline(curve(gA), { color: K.teal, width: 5 }), cB = S.polyline(curve(gB), { color: K.orange, width: 5 });
    var l1 = S.tex([X(gTot(8)) - 0.2, Y(8) + 0.55], '\\sigma_v', { color: K.red, size: 1.1 }), l2 = S.tex([X(gU(8)) + 0.1, Y(8) - 0.35], 'u', { color: K.blue, size: 1.1 }), l3 = S.tex([X(gE(8)) - 0.1, Y(8) - 0.35], "\\sigma'_v", { color: K.green, size: 1.1 });
    var lA = S.tex([X(gA(8)) + 1.4, Y(8) + 0.3], 'p_a\\ (A)', { color: K.teal, size: 1 }), lB = S.tex([X(gB(8)) + 1.4, Y(8) - 0.5], 'p_a\\ (B)', { color: K.orange, size: 1 });
    var z0 = 4.5, line = S.segment([0, Y(z0)], [11.2, Y(z0)], { color: K.white, dash: 6, width: 1.5 }), pA = S.point([X(gA(z0)), Y(z0)], { color: K.teal, r: 6 }), pB = S.point([X(gB(z0)), Y(z0)], { color: K.orange, r: 6 });
    var tA = S.tex([8.1, Y(z0) + 0.7], 'p_a^{(A)} = ' + f1(gA(z0)), { color: K.teal, size: 1 }), tB = S.tex([9.9, Y(z0) - 0.8], 'p_a^{(B)} = ' + f1(gB(z0)), { color: K.orange, size: 1 });
    var eq = S.tex([9.2, -7.7], '\\text{chênh } ' + S.fmt(100 * (gA(z0) - gB(z0)) / gB(z0), 1) + '\\%', { color: K.yellow, size: 1 });
    S.step('Ta xét lớp bùn từ −1 đến −8 m dưới tải $q = ' + D.q + '$ kN/m². Hai trục: áp lực và độ sâu.', [S.create([ax, ay]), S.fadeIn([tx, tz], { delay: 0.4 })]);
    S.step('Ứng suất tổng $\\sigma_v$ tăng theo độ sâu: trọng lượng đất cộng tải mặt.', [S.create(c1), S.write(l1, { delay: 0.5 })]);
    S.step('Nước trong lỗ rỗng chịu $u$, bắt đầu từ mực nước −1 m.', [S.create(c2), S.write(l2, { delay: 0.5 })]);
    S.step('Hạt đất chịu phần còn lại: $\\sigma\'_v = \\sigma_v - u$.', [S.create(c3), S.write(l3, { delay: 0.5 })]);
    S.step('Kiểu (A): $p_a = K_a\\sigma\'_v - 2c\'\\sqrt{K_a} + u$ với $c\' = ' + mud.c + '$, $\\varphi\' = ' + mud.phi + '°$.', [S.create(cA), S.write(lA, { delay: 0.5 })]);
    S.step('Kiểu (B): $\\varphi = 0$ nên $p_a = \\sigma_v - 2s_u$ với $s_u = ' + mud.su + '$ kN/m².', [S.create(cB), S.write(lB, { delay: 0.5 })]);
    S.step('Tại độ sâu −4,5 m hai kiểu cho cùng bậc độ lớn.', [S.create(line), S.show([pA, pB]), S.write([tA, tB], { delay: 0.5 })]);
    S.step('Chênh nhau chỉ vài phần trăm: bộ số liệu $c\'$, $\\varphi\'$ và $s_u$ nhất quán với nhau.', [S.write(eq), S.indicate(eq, { delay: 0.8 })], { wait: 1 });
  }
});
