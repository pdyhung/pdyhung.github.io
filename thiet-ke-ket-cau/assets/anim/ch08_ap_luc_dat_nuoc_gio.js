/* Hoạt hình ch08 bài 2: áp lực đất, nước, tải mặt và gió lên tường */
GeoAnim.register('ch08_ap_luc_dat_nuoc_gio', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var i;
    function vc(x, d) { return x.toFixed(d).replace('.', ','); }
    var gam = 18, gn = 10, h = 2.5, qs0 = 20;
    var pS = gam * h, pW = gn * h;                          // 45 ; 25 kN/m
    var K0 = 1 - Math.sin(30 * Math.PI / 180), Ka = Math.pow(Math.tan(30 * Math.PI / 180), 2);
    var MgS = gam * h * h * h / 15, MgQ = MgS + qs0 * h * h / 8;      // hầm: tam giác + tải đều
    var McW = gn * h * h * h / 6, McS = gam * h * h * h / 6;           // công xôn: nước, đất
    var kz = 1.844 * Math.pow(9.9 / 400, 0.28), Wk = 0.083 * kz * 1.4 * 10, ratio = pS / Wk;
    var sy = 1.4, top = 1.3, base = top - h * sy, TH = h * sy, kx = 2.0 / 45;
    // ---- tường bên trái: áp lực đất ----
    var cx = -5.2;
    var wall = S.polygon(rect(cx - 0.15, base, cx + 0.15, top), { color: K.white, fill: K.grey, fillOpacity: 0.5, width: 2.5 });
    var foot = S.polygon(rect(cx - 0.9, base - 0.4, cx + 0.9, base), { color: K.grey, fill: K.grey, fillOpacity: 0.35, width: 2 });
    var ground = S.polyline([[cx + 0.15, top], [cx + 3.6, top]], { color: K.muted, width: 2, dash: 8 });
    var gLab = S.text([cx + 3.2, top - 0.4], 'mặt đất', { color: K.muted, size: 0.7 });
    var Kt = S.value(1), Qt = S.value(0), Gt = S.value(0);   // hệ số K, tải mặt q, tiến độ vẽ
    function pz(xi) { return Qt.s.v + Kt.s.v * gam * h * xi; }
    var tri = S.polygon(function () {
      var a = Gt.s.v;
      return [[cx + 0.15, top], [cx + 0.15 + kx * Qt.s.v * a, top], [cx + 0.15 + kx * pz(1) * a, base], [cx + 0.15, base]];
    }, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 2.5 });
    var arrs = [];
    for (i = 1; i <= 5; i++) (function (xi) {
      var yy = top - xi * TH;
      arrs.push(S.arrow(function () { return [cx + 0.15 + kx * pz(xi) * Gt.s.v, yy]; }, [cx + 0.2, yy], { color: K.orange, width: 2.5 }));
    })(i / 5);
    var tA = S.text([cx + 0.6, 4.1], 'Tường hầm cao 2,5 m', { color: K.text, size: 0.85 });
    var eq1 = S.tex([cx + 0.8, 3.0], 'p(z) = K\\gamma z', { color: K.orange, size: 0.95 });
    var eqBase = S.tex([cx + 1.2, base - 1.3], function () { return 'p_{\\text{chân}} = ' + S.fmt(pz(1), 1) + '\\ \\mathrm{kN/m}'; }, { color: K.orange, size: 0.9 });
    var kLab = S.tex([cx + 0.8, 2.1], function () { return 'K = ' + S.fmt(Kt.s.v, 2); }, { color: K.yellow, size: 0.9 });
    // tải mặt đất
    var qArrs = [];
    for (i = 0; i < 4; i++) qArrs.push(S.arrow([cx + 0.5 + i * 0.7, top + 1.2], [cx + 0.5 + i * 0.7, top + 0.1], { color: K.purple, width: 2.5 }));
    var qLab = S.tex([cx + 4.0, top + 0.7], 'q = 20\\ \\mathrm{kN/m^2}', { color: K.purple, size: 0.85 });
    // ---- nước so với đất ----
    var wtri = S.polygon([[cx + 0.15, top], [cx + 0.15, base], [cx + 0.15 + kx * pW, base]], { color: K.blue, fill: K.blue, fillOpacity: 0.15, width: 2.5, dash: 8 });
    var wLab = S.tex([cx + 3.9, base + 0.25], 'p = \\gamma_n h = 10\\times2{,}5 = 25', { color: K.blue, size: 0.8, anchor: 'left' });
    // ---- hồ bơi: hai trường hợp ----
    var px = 0.4;
    var pwall = S.polygon(rect(px - 0.15, base, px + 0.15, top), { color: K.white, fill: K.grey, fillOpacity: 0.5, width: 2.5 });
    var pfoot = S.polygon(rect(px - 2.5, base - 0.4, px + 0.9, base), { color: K.grey, fill: K.grey, fillOpacity: 0.35, width: 2 });
    var pT = S.text([px, 4.1], 'Tường hồ bơi', { color: K.text, size: 0.85 });
    var water = S.polygon(rect(px - 2.3, base, px - 0.15, top - 0.25), { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 2 });
    var wTri2 = S.polygon([[px - 0.15, top], [px - 0.15, base], [px - 0.15 - kx * pW, base]], { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 2.5 });
    var wArr = [], sArr = [];
    for (i = 1; i <= 5; i++) { var xi = i / 5, yy = top - xi * TH;
      wArr.push(S.arrow([px - 0.15 - kx * pW * xi, yy], [px - 0.2, yy], { color: K.blue, width: 2.5 }));
      sArr.push(S.arrow([px + 0.15 + kx * pS * xi, yy], [px + 0.2, yy], { color: K.orange, width: 2.5 })); }
    var sTri2 = S.polygon([[px + 0.15, top], [px + 0.15, base], [px + 0.15 + kx * pS, base]], { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 2.5 });
    var c1 = S.tex([px, base - 1.3], '\\text{Hồ đầy: } M = \\dfrac{\\gamma_n h^3}{6} = ' + S.fmt(McW, 2), { color: K.blue, size: 0.8 });
    var c2 = S.tex([px, base - 1.3], '\\text{Hồ rỗng: } M = \\dfrac{\\gamma h^3}{6} = ' + S.fmt(McS, 2), { color: K.orange, size: 0.8 });
    var noSum = S.text([px, 3.35], 'ngược chiều: không cộng chung', { color: K.yellow, size: 0.75 });
    // ---- gió: cột so sánh ----
    var bb = -3.2, bs = 0.065, bw = 0.9;
    var axisL = S.polyline([[-4.2, bb], [4.2, bb]], { color: K.muted, width: 2 });
    var bSoil = S.polygon(rect(-3.2, bb, -3.2 + bw, bb + pS * bs), { color: K.orange, fill: K.orange, fillOpacity: 0.5, width: 2.5 });
    var bWat = S.polygon(rect(-0.5, bb, -0.5 + bw, bb + pW * bs), { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2.5 });
    var bWind = S.polygon(rect(2.3, bb, 2.3 + bw, bb + Wk * bs), { color: K.green, fill: K.green, fillOpacity: 0.7, width: 3 });
    var lSoil = S.tex([-2.75, bb + pS * bs + 0.5], 'đất: ' + S.fmt(pS, 0), { color: K.orange, size: 0.85 });
    var lWat = S.tex([-0.05, bb + pW * bs + 0.5], 'nước: ' + S.fmt(pW, 0), { color: K.blue, size: 0.85 });
    var lWind = S.tex([2.75, bb + 0.8], 'gió: ' + S.fmt(Wk, 2), { color: K.green, size: 0.85 });
    var wEq = S.tex([0, 3.9], 'W = W_0\\,k(z)\\,c = 0{,}83\\times' + S.fmt(kz, 3) + '\\times1{,}4 = ' + S.fmt(Wk, 2) + '\\ \\mathrm{kN/m^2}', { color: K.green, size: 0.9 });
    var wEq2 = S.tex([0, 3.0], 'k = 1{,}844\\,(9{,}9/400)^{0{,}28},\\quad c = 0{,}8 + 0{,}6', { color: K.text, size: 0.8 });
    var rEq = S.tex([4.4, 0.0], '\\dfrac{45}{' + S.fmt(Wk, 2) + '} \\approx ' + S.fmt(ratio, 0) + '\\ \\text{lần}', { color: K.yellow, size: 1.0 });
    var uLab = S.text([4.4, -3.9], 'kN/m (hoặc kN/m² trên dải 1 m)', { color: K.muted, size: 0.65 });

    S.step('Đất sau lưng tường đẩy ngang, càng sâu càng mạnh: $p = K\\gamma z$. Với $K = 1$, $\\gamma = 18$ kN/m³, ở chân tường $p = 18\\times2{,}5 = 45$ kN/m trên dải 1 m (tức 4,5 T/m).',
      [S.create([wall, foot], { dur: 0.8 }), S.create(ground, { delay: 0.5 }), S.write(gLab, { delay: 0.6 }), S.write(tA, { delay: 0.6 }), S.create([tri, arrs[0], arrs[1], arrs[2], arrs[3], arrs[4]], { dur: 0.1, delay: 1 }),
        S.set(Gt, { v: 1 }, { delay: 1, dur: 1.8 }), S.write(eq1, { delay: 1.5 }), S.write(eqBase, { delay: 2.4 })]);
    S.step('Nước thì không có hệ số $K$: $p = \\gamma_n h = 10\\times2{,}5 = 25$ kN/m, vì $\\gamma_n = 10$ nhỏ hơn $\\gamma$ của đất. Tam giác xanh nằm gọn trong tam giác đất.',
      [S.create(wtri, { dur: 1.4 }), S.write(wLab, { delay: 1 })]);
    S.step('Hệ số $K$ ảnh hưởng nhiều: đất đứng yên $K_0 = 1 - \\sin30^\\circ = ' + S.fmt(K0, 2) + '$ chỉ còn 22,5; Rankine chủ động $K_a = \\tan^2 30^\\circ = ' + S.fmt(Ka, 3) + '$ còn 15 kN/m.',
      [S.fadeOut([wtri, wLab], { dur: 0.5 }), S.write(kLab, { delay: 0.5 }), S.set(Kt, { v: K0 }, { delay: 0.8, dur: 1.4 }), S.set(Kt, { v: Ka }, { delay: 3.2, dur: 1.4 }), S.set(Kt, { v: 1 }, { delay: 6, dur: 1.2 })], { wait: 0.8 });
    S.step('Khóa chọn $K = 1$ cho an toàn. Nếu mặt đất có xe cộ, thêm tải $q = 20$ kN/m²: áp lực thành hình thang và moment chân hầm tăng từ ' + vc(MgS, 2) + ' lên ' + vc(MgQ, 2) + ' kN·m/m.',
      [S.fadeOut(kLab, { dur: 0.4 }), S.lag(S.create(qArrs), 0.1), S.write(qLab, { delay: 0.5 }), S.set(Qt, { v: qs0 }, { delay: 0.8, dur: 1.4 })]);
    S.step('Tường hồ bơi có hai trường hợp. Hồ đầy: nước đẩy tường <b>ra ngoài</b>, công xôn có $M = \\gamma_n h^3/6 = ' + S.fmt(McW, 2) + '$ kN·m/m.',
      [S.fadeOut([wall, foot, ground, gLab, tri, arrs, eq1, eqBase, qArrs, qLab, tA], { dur: 0.6 }),
        S.create([pwall, pfoot], { delay: 0.7 }), S.write(pT, { delay: 0.8 }), S.create(water, { delay: 1 }), S.create([wTri2], { delay: 1.4 }), S.lag(S.create(wArr), 0.1, 1.6), S.write(c1, { delay: 2.2 })]);
    S.step('Hồ rỗng: đất bên ngoài đẩy tường <b>vào trong</b> với $M = \\gamma h^3/6 = ' + S.fmt(McS, 2) + '$ kN·m/m. Hai trường hợp ngược chiều nên xét riêng, không cộng chung.',
      [S.fadeOut([water, wTri2, wArr, c1], { dur: 0.6 }), S.create(sTri2, { delay: 0.7 }), S.lag(S.create(sArr), 0.1, 0.9), S.write(c2, { delay: 1.6 }), S.write(noSum, { delay: 2.2 })]);
    S.step('Còn gió? Theo TCVN 2737:1995, tại $z = 9{,}9$ m, vùng IIA, địa hình C: $W = ' + S.fmt(Wk, 2) + '$ kN/m². Đặt cạnh đất 45 và nước 25 thì gió gần như không thấy.',
      [S.fadeOut([pwall, pfoot, pT, sTri2, sArr, c2, noSum], { dur: 0.7 }), S.create(axisL, { delay: 0.8 }), S.create(bSoil, { delay: 1 }), S.create(bWat, { delay: 1.3 }), S.create(bWind, { delay: 1.6 }),
        S.write(lSoil, { delay: 1.8 }), S.write(lWat, { delay: 2.1 }), S.write(lWind, { delay: 2.4 }), S.write(wEq, { delay: 2.6 }), S.write(wEq2, { delay: 3.2 }), S.write(uLab, { delay: 2.4 })]);
    S.step('Đất lớn gấp khoảng <b>' + vc(ratio, 0) + ' lần</b> gió, nên tường hầm và hồ bơi chỉ cần nhập áp lực đất hoặc nước.',
      [S.write(rEq), S.indicate(bSoil, { delay: 0.6, dur: 1 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> đất $p = K\\gamma h$ (nhớ đổi T sang kN: nhân 10), nước $\\gamma_n h$ không có $K$, hồ bơi chia hai trường hợp, gió quá nhỏ so với đất.',
      [S.indicate([lSoil, lWat, lWind], { dur: 1.2 })], { wait: 1.5 });
  }
});
