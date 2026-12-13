/* Hoạt hình ch06 bài 5: triển khai thép cột C2 - số thanh dọc, hở thông thủy, đoạn nối chồng, đai, khối lượng, hàm lượng */
GeoAnim.register('ch06_trien_khai_thep_cot', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function kgm(d) { return 0.00617 * d * d; }
    function rad(Db, d) { return (Db + d) / 2; }
    function stirL(b, h, c, d, Db, hl) { return 2 * ((b - 2 * c - d) + (h - 2 * c - d)) - 4 * (2 - Math.PI / 2) * rad(Db, d) + 2 * hl; }
    function nStir(L, a, s1, s2) { var nE = Math.floor((a - 50) / s1) + 1, iv = Math.ceil((L - 2 * a) / s2 - 1e-9); return { nE: nE, iv: iv, nM: iv - 1, n: 2 * nE + iv - 1 }; }
    var b = 220, h = 300, c = 30, ds = 8, d = 16, nb = 2, nh = 3, k = 0.0105, X0 = -6.9, Y0 = 0.3;
    var N = 2 * (nb + nh) - 4;
    var ab = (b - 2 * (c + ds) - nb * d) / (nb - 1), ah = (h - 2 * (c + ds) - nh * d) / (nh - 1);
    function P(x, y) { return [X0 + x * k, Y0 + y * k]; }
    var sec = S.polygon([P(0, 0), P(b, 0), P(b, h), P(0, h)], { color: K.white, fill: K.white, fillOpacity: 0.06, width: 3 });
    var stir = S.polygon([P(c, c), P(b - c, c), P(b - c, h - c), P(c, h - c)], { color: K.green, width: 3 });
    var xs = [c + ds + d / 2, b - c - ds - d / 2], ysn = [], i, j;
    for (j = 0; j < nh; j++) ysn.push(c + ds + d / 2 + j * (h - 2 * (c + ds) - d) / (nh - 1));
    var bars = [], corner = [];
    for (j = 0; j < nh; j++) for (i = 0; i < 2; i++) {
      var m = S.circle(P(xs[i], ysn[j]), d / 2 * k, { color: K.blue, fill: K.blue, fillOpacity: 0.85, width: 2 });
      bars.push(m); if (j === 0 || j === nh - 1) corner.push(m);
    }
    var cap = S.tex([X0 + b * k / 2, Y0 - 0.4], '\\text{Cột C2 220×300}', { size: 0.8, color: K.muted });
    var fN = S.tex([-3.6, -1.2], 'N = 2(n_b + n_h) - 4 = 2(' + nb + ' + ' + nh + ') - 4 = ' + N, { color: K.yellow, size: 0.95 });
    var arA = S.arrow([X0 + xs[0] * k, Y0 + h * k + 0.2], [X0 + xs[1] * k, Y0 + h * k + 0.2], { color: K.orange, width: 2 });
    var arA2 = S.arrow([X0 + xs[1] * k, Y0 + h * k + 0.2], [X0 + xs[0] * k, Y0 + h * k + 0.2], { color: K.orange, width: 2 });
    var tAb = S.tex([X0 + b * k / 2, Y0 + h * k + 0.65], 'a_b = ' + S.fmt(ab, 0), { color: K.orange, size: 0.8 });
    var xr = X0 + b * k + 0.35;
    var arB = S.arrow([xr, Y0 + ysn[0] * k], [xr, Y0 + ysn[1] * k], { color: K.purple, width: 2 });
    var arB2 = S.arrow([xr, Y0 + ysn[1] * k], [xr, Y0 + ysn[0] * k], { color: K.purple, width: 2 });
    var tAh = S.tex([xr + 0.85, Y0 + (ysn[0] + ysn[1]) / 2 * k], 'a_h = ' + S.fmt(ah, 0), { color: K.purple, size: 0.8 });
    var fA1 = S.tex([-3.6, -2.4], 'a_b = 220 - 76 - 2\\cdot 16 = ' + S.fmt(ab, 0), { color: K.orange, size: 0.9 });
    var fA2 = S.tex([-3.6, -3.4], 'a_h = \\dfrac{300 - 76 - 3\\cdot 16}{2} = ' + S.fmt(ah, 0), { color: K.purple, size: 0.9 });
    var fA3 = S.tex([-3.6, -4.4], '\\min(a_b, a_h) = ' + S.fmt(Math.min(ab, ah), 0) + ' \\ge 50\\ \\Rightarrow\\ \\text{đạt}', { color: K.green, size: 0.9 });
    /* mặt đứng */
    var H = 3600, Lnoi = 600, ke = 6.8 / H, yb = -4.2, ex0 = 3.6, ex1 = 5.1;
    function Y(m) { return yb + m * ke; }
    var col = S.polygon([[ex0, Y(0)], [ex1, Y(0)], [ex1, Y(H)], [ex0, Y(H)]], { color: K.white, fill: K.white, fillOpacity: 0.06, width: 3 });
    var slabB = S.segment([ex0 - 1.0, Y(0)], [ex1 + 1.0, Y(0)], { color: K.grey, width: 5 });
    var slabT = S.segment([ex0 - 1.0, Y(H)], [ex1 + 1.0, Y(H)], { color: K.grey, width: 5 });
    var colB = [S.segment([ex0 + 0.25, Y(0)], [ex0 + 0.25, Y(H + Lnoi)], { color: K.blue, width: 6 }), S.segment([ex1 - 0.25, Y(0)], [ex1 - 0.25, Y(H + Lnoi)], { color: K.blue, width: 6 })];
    var nsp = S.segment([ex0 + 0.25, Y(H)], [ex0 + 0.25, Y(H + Lnoi)], { color: K.orange, width: 6 });
    var nsp2 = S.segment([ex1 - 0.25, Y(H)], [ex1 - 0.25, Y(H + Lnoi)], { color: K.orange, width: 6 });
    var Lb = H + Lnoi, dl = S.arrow([6.1, Y(0)], [6.1, Y(Lb)], { color: K.white, width: 2 }), dl2 = S.arrow([6.1, Y(Lb)], [6.1, Y(0)], { color: K.white, width: 2 });
    var tLb = S.tex([6.95, 0.0], 'L_b = ' + Lb, { size: 0.85 });
    var tNoi = S.tex([6.95, Y(H + Lnoi / 2) + 0.05], 'L_{\\text{nối}}', { color: K.orange, size: 0.8 });
    var tH = S.tex([2.0, Y(1800)], 'H = 3600', { size: 0.75, color: K.muted });
    var st = nStir(H, 600, 100, 200), pos = [];
    for (i = 0; i < st.nE; i++) pos.push(50 + i * 100);
    var mid = []; for (j = 1; j < st.iv; j++) mid.push(600 + j * (H - 1200) / st.iv);
    var top = []; for (i = st.nE - 1; i >= 0; i--) top.push(H - (50 + i * 100));
    function hs(m) { return S.segment([ex0 + 0.1, Y(m)], [ex1 - 0.1, Y(m)], { color: K.green, width: 2.5 }); }
    var sB = pos.map(hs), sM = mid.map(hs), sT = top.map(hs);
    var zA = S.arrow([3.0, Y(0)], [3.0, Y(600)], { color: K.orange, width: 2 }), zA2 = S.arrow([3.0, Y(600)], [3.0, Y(0)], { color: K.orange, width: 2 });
    var tZ = S.tex([2.1, Y(600) - 0.35], 'a = 600', { color: K.orange, size: 0.75 });
    var fS = S.tex([-2.4, 1.0], 'n = 2\\left(\\left\\lfloor \\dfrac{600 - 50}{100} \\right\\rfloor + 1\\right) + \\left\\lceil \\dfrac{3600 - 1200}{200} \\right\\rceil - 1 = ' + st.n, { color: K.yellow, size: 0.85 });
    var Ls = stirL(b, h, c, ds, 32, 75), kgM = kgm(d) * N * Lb / 1000, kgS = kgm(ds) * Ls / 1000 * st.n, kg = kgM + kgS, V = 0.22 * 0.3 * 3.6;
    var m1 = S.tex([-2.4, 1.6], 'm_{\\text{dọc}} = 0{,}00617\\cdot 16^2\\cdot ' + N + '\\cdot 4{,}2 = ' + S.fmt(kgM, 1) + '\\ \\text{kg}', { color: K.blue, size: 0.85 });
    var m2 = S.tex([-2.4, 0.5], 'm_{\\text{đai}} = ' + st.n + '\\cdot 0{,}00617\\cdot 8^2\\cdot ' + S.fmt(Ls / 1000, 3) + ' = ' + S.fmt(kgS, 1) + '\\ \\text{kg}', { color: K.green, size: 0.85 });
    var m3 = S.tex([-2.4, -0.7], 'm = ' + S.fmt(kg, 1) + '\\ \\text{kg}\\ \\ (' + S.fmt(kg / V, 0) + '\\ \\text{kg/m}^3)', { color: K.yellow, size: 1 });
    var mu = N * Math.PI * d * d / 4 / (b * h) * 100;
    var mu1 = S.tex([-2.4, -2.1], '\\mu = \\dfrac{N\\cdot\\pi d^2/4}{b\\,h}\\cdot 100\\% = \\dfrac{' + S.fmt(N * Math.PI * d * d / 4, 0) + '}{220\\cdot 300}\\cdot 100\\% = ' + S.fmt(mu, 2) + '\\%', { color: K.purple, size: 0.85 });

    S.step('Mặt cắt cột C2 220×300: đai Ø8 (c = 30), thép dọc Ø16 đặt dọc theo hai cạnh. Trên cạnh $b$ có $n_b = 2$ thanh, trên cạnh $h$ có $n_h = 3$ thanh.',
      [S.create(sec, { dur: 1 }), S.create(stir, { delay: 0.5 }), S.write(cap, { delay: 0.8 }), S.lag(S.create(bars, { dur: 0.4 }), 0.25, 1.2)]);
    S.step('Bốn thanh góc thuộc cả hai cạnh nên bị đếm hai lần. Tổng số thanh dọc: $N = 2(n_b + n_h) - 4 = ' + N + '$.',
      [S.indicate(corner, { dur: 1 }), S.write(fN, { delay: 0.6 })], { wait: 1 });
    S.step('Kiểm tra hở thông thủy hai phương: $a_b = ' + S.fmt(ab, 0) + '$ mm, $a_h = ' + S.fmt(ah, 0) + '$ mm, đều lớn hơn 50 mm nên bê tông chảy lọt.',
      [S.create([arA, arA2, arB, arB2]), S.write([tAb, tAh], { delay: 0.5 }), S.write(fA1, { delay: 0.8 }), S.write(fA2, { delay: 1.5 }), S.write(fA3, { delay: 2.2 })], { wait: 1 });
    S.step('Sang mặt đứng: cột cao $H = 3600$ giữa hai sàn. Thanh dọc chạy suốt cột và nhô lên tầng trên một đoạn <b>nối chồng</b> $L_{\\text{nối}} = 600$ để nối thép tầng sau.',
      [S.fadeOut([sec, stir, cap, fN, fA1, fA2, fA3, arA, arA2, arB, arB2, tAb, tAh].concat(bars), { dur: 0.6 }),
       S.create([col, slabB, slabT], { delay: 0.6 }), S.write(tH, { delay: 0.9 }), S.create(colB, { delay: 1.1, dur: 1.2 }), S.create([nsp, nsp2], { delay: 2 }), S.create([dl, dl2], { delay: 2.2 }), S.write([tLb, tNoi], { delay: 2.6 })]);
    S.step('Cốt đai: dày ở hai đầu cột (vùng $a = 600$, bước 100), thưa ở giữa (bước tối đa 200). Tổng cộng $n = ' + st.n + '$ đai.',
      [S.create([zA, zA2]), S.write(tZ, { delay: 0.3 }), S.lag(S.create(sB.concat(sT), { dur: 0.25 }), 0.07, 0.4), S.lag(S.create(sM, { dur: 0.25 }), 0.1, 1.2), S.write(fS, { delay: 2.4 })], { wait: 1.2 });
    S.step('Khối lượng: thép dọc dài $L_b = 3600 + 600 = ' + Lb + '$ mm. Tổng thép cột $' + S.fmt(kg, 1) + '$ kg, khoảng $' + S.fmt(kg / V, 0) + '$ kg trên mỗi m³ bê tông.',
      [S.fadeOut(fS, { dur: 0.3 }), S.write(m1, { delay: 0.4 }), S.write(m2, { delay: 1.2 }), S.write(m3, { delay: 2 })], { wait: 1.2 });
    S.step('Hàm lượng thép dọc: $\\mu = ' + S.fmt(mu, 2) + '\\%$ của tiết diện.',
      [S.write(mu1), S.indicate(mu1, { delay: 1 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> $N = 2(n_b + n_h) - 4$ thanh dọc, dài $H + L_{\\text{nối}}$; đai dày ở hai đầu, thưa ở giữa; từ đó tính khối lượng và $\\mu$.',
      [S.indicate([m3, mu1], { dur: 1.2 })], { wait: 1.2 });
  }
});
