/* Hoạt hình ch05 bài 3: từ dầm đơn giản đến vòm ba khớp parabol — lực đẩy ngang H triệt tiêu mômen khi tải phân bố đều */
GeoAnim.register('ch05_luc_day_vom', {
  bbox: [-8.5, 5, 8.5, -4.6],
  build: function (S, K) {
    var hw = 6, yb = -0.9, f = 3, top = 4.1, m0 = 2.6, n = 48, i;
    function ya(x) { return yb + f * (1 - (x / hw) * (x / hw)); }          // trục vòm parabol
    function m(x) { return m0 * (1 - (x / hw) * (x / hw)); }                // dạng biểu đồ M0 (đã chuẩn hoá)
    var flat = [], arch = [], dia = [], diaArch = [];
    for (i = 0; i <= n; i++) {
      var x = -hw + 2 * hw * i / n;
      flat.push([x, yb]); arch.push([x, ya(x)]);
    }
    // biểu đồ M0 dưới dầm (thớ căng phía dưới): đi dọc trục dầm rồi quay về theo đường cong
    for (i = 0; i <= n; i++) dia.push(flat[i].slice());
    for (i = n; i >= 0; i--) { var xx = -hw + 2 * hw * i / n; dia.push([xx, yb - m(xx)]); }
    // đích biến hình: dải không bề dày nằm trên trục vòm (đi rồi về)
    for (i = 0; i <= n; i++) diaArch.push(arch[i].slice());
    for (i = n; i >= 0; i--) diaArch.push(arch[i].slice());
    var beam = S.polyline(flat, { color: K.white, width: 5 });
    var sA = S.polygon([[-hw, yb], [-hw - 0.4, yb - 0.6], [-hw + 0.4, yb - 0.6]], { color: K.white, width: 2 });
    var sB = S.polygon([[hw, yb], [hw - 0.4, yb - 0.6], [hw + 0.4, yb - 0.6]], { color: K.white, width: 2 });
    var rB = S.segment([hw - 0.55, yb - 0.75], [hw + 0.55, yb - 0.75], { color: K.white, width: 2 });
    var arrows = [];
    for (i = 0; i <= 12; i++) { var xa = -hw + i; arrows.push(S.arrow([xa, yb + 1.3], [xa, yb + 0.15], { color: K.red, width: 2 })); }
    var lw = S.tex([0, yb + 1.75], 'w', { color: K.red, size: 0.9 });
    var M0 = S.polygon(dia, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 2.5 });
    var lM0 = S.tex([3.9, yb - 2.6], 'M_0 = \\dfrac{w x (L - x)}{2}', { color: K.orange, size: 0.85 });
    var lmax = S.tex([0, yb - m0 - 0.5], '\\dfrac{wL^2}{8}', { color: K.orange, size: 0.8 });
    var crown = S.point([0, yb + f], { color: K.yellow, r: 6 });
    var lC = S.tex([0.75, yb + f + 0.45], 'C', { color: K.yellow, size: 0.85 });
    var fd = S.segment([0, yb], [0, yb + f], { color: K.purple, width: 2, dash: 5 });
    var lf = S.tex([0.45, yb + 1.3], 'f', { color: K.purple, size: 0.9 });
    var HA = S.arrow([-hw - 2.2, yb + 0.2], [-hw - 0.15, yb + 0.2], { color: K.green, width: 3 });
    var HB = S.arrow([hw + 2.2, yb + 0.2], [hw + 0.15, yb + 0.2], { color: K.green, width: 3 });
    var lHA = S.tex([-hw - 1.3, yb + 0.75], 'H', { color: K.green, size: 0.9 });
    var lHB = S.tex([hw + 1.3, yb + 0.75], 'H', { color: K.green, size: 0.9 });
    var fH = S.tex([4.6, 3.9], 'H = \\dfrac{M_{0,C}}{f} = \\dfrac{wL^2}{8f}', { color: K.green, size: 0.85 });
    var fM = S.tex([-4.4, 3.9], 'M(x) = M_0(x) - H\\,y(x)', { color: K.white, size: 0.85 });
    var fY = S.tex([-4.4, 2.9], 'H\\,y = \\dfrac{wL^2}{8f}\\cdot\\dfrac{4f\\,x(L-x)}{L^2} = M_0', { color: K.teal, size: 0.75 });
    var comp = [];
    [-4.5, -2.2, 2.2, 4.5].forEach(function (x) {
      var s = -2 * f * x / (hw * hw), t = Math.hypot(1, s), ux = 1 / t, uy = s / t, p = [x, ya(x)];
      comp.push(S.arrow([p[0] - ux * 1.1, p[1] - uy * 1.1 + 0.35], [p[0] - ux * 0.25, p[1] - uy * 0.25 + 0.35], { color: K.blue, width: 2.5 }));
      comp.push(S.arrow([p[0] + ux * 1.1, p[1] + uy * 1.1 + 0.35], [p[0] + ux * 0.25, p[1] + uy * 0.25 + 0.35], { color: K.blue, width: 2.5 }));
    });
    S.step('Dầm đơn giản nhịp $L$ chịu tải đều $w$. Biểu đồ mômen $M_0$ là một parabol, lớn nhất ở giữa nhịp bằng $wL^2/8$: dầm phải chịu uốn rất lớn.',
      [S.create([beam, sA, sB, rB]), S.lag(arrows.map(function (a) { return S.create(a, { dur: 0.4 }); }), 0.05, 0.4), S.write(lw, { delay: 0.9 }), S.create(M0, { delay: 1.3, dur: 1.4 }), S.write([lM0, lmax], { delay: 2.2 })]);
    S.step('Uốn dầm thành vòm parabol có mũi tên $f$, đặt một khớp ở đỉnh $C$ và đổi gối di động thành gối cố định. Ta được <b>vòm ba khớp</b>.',
      [S.transform(beam, arch, { dur: 2 }), S.fadeOut(rB, { dur: 0.6 }),
        arrows.map(function (a, k) { var xa = -hw + k; return S.transform(a, [[xa, top], [xa, ya(xa) + 0.12]], { dur: 2 }); }),
        S.move(lw, [0, top + 0.4], { dur: 2 }), S.fadeIn(crown, { delay: 1.8 }), S.write(lC, { delay: 2 }), S.create(fd, { delay: 2.2 }), S.write(lf, { delay: 2.3 })]);
    S.step('Hai gối cố định không cho chân vòm xòe ra, nên xuất hiện <b>lực đẩy ngang</b> $H$ hướng vào trong. Lấy mômen nửa vòm quanh khớp $C$: $H f = M_{0,C}$.',
      [S.create([HA, HB]), S.write([lHA, lHB], { delay: 0.4 }), S.write(fH, { delay: 0.8 })]);
    S.step('Mômen trong vòm bằng mômen dầm trừ đi phần do lực đẩy: $M = M_0 - H y$. Với trục parabol, $H y$ có đúng hình dạng của $M_0$.',
      [S.write(fM), S.write(fY, { delay: 1 })], { wait: 0.5 });
    S.step('Hai số hạng triệt tiêu: $M = 0$ tại mọi mặt cắt. Biểu đồ mômen co về trục vòm.',
      [S.transform(M0, diaArch, { dur: 2.2 }), S.fadeOut([lM0, lmax], { dur: 1 })], { wait: 0.6 });
    S.step('Vòm parabol dưới tải đều chỉ chịu <b>nén</b>: trục vòm trùng với đường áp lực. Đó là trục hợp lý của vòm, giống hình dây cáp lật ngược.',
      [S.lag(comp.map(function (a) { return S.create(a, { dur: 0.5 }); }), 0.12)], { wait: 1 });
  }
});
