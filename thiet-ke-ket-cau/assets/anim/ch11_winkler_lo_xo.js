/* Hệ số nền và mô hình Winkler: đất thay bằng hàng lò xo, p = Ks·s, ước lượng Ks = R_tc/s, nội lực ít nhạy với Ks */
GeoAnim.register('ch11_winkler_lo_xo', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    // --- dầm móng trên nền Winkler: phần tử dầm hữu hạn, L = 10 m, b = 1 m, h = 0,6 m, E = 30000 MPa ---
    var L = 10, nEl = 40, hh = L / nEl, EI = 3e7 * 1 * Math.pow(0.6, 3) / 12;
    var cache = { k: -1, r: null };
    function solve(Ks) {
      if (cache.k === Ks) return cache.r;
      var N = 2 * (nEl + 1), A = [], f = [], i, j, p, e;
      for (i = 0; i < N; i++) { A.push(new Array(N).fill(0)); f.push(0); }
      for (e = 0; e < nEl; e++) {
        var c = EI / Math.pow(hh, 3), d = [2 * e, 2 * e + 1, 2 * e + 2, 2 * e + 3];
        var k = [[12, 6 * hh, -12, 6 * hh], [6 * hh, 4 * hh * hh, -6 * hh, 2 * hh * hh], [-12, -6 * hh, 12, -6 * hh], [6 * hh, 2 * hh * hh, -6 * hh, 4 * hh * hh]];
        for (var a = 0; a < 4; a++) for (var q = 0; q < 4; q++) A[d[a]][d[q]] += c * k[a][q];
      }
      for (i = 0; i <= nEl; i++) A[2 * i][2 * i] += Ks * hh * ((i === 0 || i === nEl) ? 0.5 : 1);
      f[2 * Math.round(2.5 / hh)] = 600; f[2 * Math.round(7.5 / hh)] = 600;
      for (p = 0; p < N; p++) {
        var m = p;
        for (i = p + 1; i < N; i++) if (Math.abs(A[i][p]) > Math.abs(A[m][p])) m = i;
        var t = A[p]; A[p] = A[m]; A[m] = t; var tf = f[p]; f[p] = f[m]; f[m] = tf;
        for (i = p + 1; i < N; i++) { var r = A[i][p] / A[p][p]; if (r) { for (j = p; j < N; j++) A[i][j] -= r * A[p][j]; f[i] -= r * f[p]; } }
      }
      var x = new Array(N);
      for (i = N - 1; i >= 0; i--) { var s = f[i]; for (j = i + 1; j < N; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i]; }
      var w = [], M = [], wmax = 0, Mmax = 0;
      for (i = 0; i <= nEl; i++) w.push(x[2 * i]);
      for (i = 0; i <= nEl; i++) M.push(i === 0 || i === nEl ? 0 : -EI * (w[i - 1] - 2 * w[i] + w[i + 1]) / (hh * hh));
      w.forEach(function (v) { if (v > wmax) wmax = v; });
      M.forEach(function (v) { if (Math.abs(v) > Mmax) Mmax = Math.abs(v); });
      cache = { k: Ks, r: { w: w, M: M, wmax: wmax, Mmax: Mmax } };
      return cache.r;
    }
    var Ks0 = 15000, lk = S.value(Math.log(Ks0) / Math.LN10), lf = S.value(0);
    function sol() { return solve(Math.pow(10, lk.s.v)); }
    // --- hình học ---
    var X0 = -5, gy = -1.2, bTop = 0.8, bBot = 0.3, amp = 0.7;
    function dv(i) { var s = sol(); return lf.s.v * amp * s.w[i] / s.wmax; }
    var soil = S.polygon([[-6.5, gy], [6.5, gy], [6.5, -1.7], [-6.5, -1.7]], { color: K.orange, fill: K.orange, fillOpacity: 0.15, width: 1.5 });
    var beam = S.polygon(function () {
      var p = [], q = [], i;
      for (i = 0; i <= nEl; i++) { p.push([X0 + i * hh, bBot - dv(i)]); q.push([X0 + i * hh, bTop - dv(i)]); }
      return p.concat(q.reverse());
    }, { color: K.white, fill: K.white, fillOpacity: 0.12, width: 2.5 });
    var springs = [];
    function mkSpring(i) {
      return S.polyline(function () {
        var xx = X0 + i * hh, y1 = bBot - dv(i), pts = [[xx, y1]], m = 8, j;
        for (j = 1; j <= m; j++) pts.push([xx + (j % 2 ? 0.13 : -0.13), y1 + (gy - y1) * j / (m + 1)]);
        pts.push([xx, gy]);
        return pts;
      }, { color: K.teal, width: 2 });
    }
    for (var si = 1; si <= 19; si++) springs.push(mkSpring(si * 2));
    var mid = springs[9];
    var arr = [2.5, 7.5].map(function (x) {
      var i = Math.round(x / hh);
      return S.arrow([X0 + x, 2.5], function () { return [X0 + x, bTop - dv(i) + 0.04]; }, { color: K.blue, width: 3.5 });
    });
    var pl = [S.tex([X0 + 2.5, 2.95], 'P = 600\\ \\mathrm{kN}', { color: K.blue, size: 0.75 }), S.tex([X0 + 7.5, 2.95], 'P = 600\\ \\mathrm{kN}', { color: K.blue, size: 0.75 })];
    // --- biểu đồ mô men (dưới đất) ---
    var my = -3.5, ks = 1 / 280;
    var mBase = S.segment([X0, my], [X0 + L, my], { color: K.muted, width: 1.5 });
    var mCurve = S.polygon(function () {
      var p = [[X0, my]], i, s = sol();
      for (i = 0; i <= nEl; i++) p.push([X0 + i * hh, my - s.M[i] * ks]);
      p.push([X0 + L, my]);
      return p;
    }, { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 2.5 });
    var mLab = S.tex([X0 - 0.2, my - 0.15], 'M', { color: K.purple, size: 0.95, anchor: 'right' });
    // --- chữ trên đầu ---
    var t1 = S.tex([0, 4.4], 'p = K_s\\,s', { color: K.yellow, size: 1.3 });
    var t1b = S.text([0, 3.55], 'áp lực tại mỗi điểm tỉ lệ độ lún tại điểm đó', { color: K.text, size: 0.72 });
    var ty1 = S.tex([-7.6, 4.5], '\\text{lò xo điểm}\\ (\\mathrm{kN/m}):\\ \\text{đầu cọc}', { color: K.pink, size: 0.8, anchor: 'left' });
    var ty2 = S.tex([-7.6, 3.75], '\\text{lò xo đường}\\ (\\mathrm{kN/m^2}):\\ \\text{móng băng}', { color: K.orange, size: 0.8, anchor: 'left' });
    var ty3 = S.tex([-7.6, 3.0], '\\text{lò xo diện tích}\\ (\\mathrm{kN/m^3}):\\ \\text{móng đơn, bè}', { color: K.teal, size: 0.8, anchor: 'left' });
    var te1 = S.tex([0, 4.3], 'K_s = \\dfrac{R_{tc}}{s} = \\dfrac{150}{0{,}01} = 15000\\ \\mathrm{kN/m^3}', { color: K.yellow, size: 1 });
    var te2 = S.text([0, 3.35], 'nhà phố 2 – 3 tầng chưa có địa chất: $R_{tc} \\approx 150$ kPa, lấy $s = 1$ cm', { color: K.text, size: 0.68 });
    var tr = S.tex([0, 4.2], function () {
      var s = sol();
      return 'K_s = ' + S.fmt(Math.pow(10, lk.s.v), 0) + '\\quad s_{max} = ' + S.fmt(s.wmax * 1000, 1) + '\\ \\mathrm{mm}\\quad |M|_{max} = ' + S.fmt(s.Mmax, 0) + '\\ \\mathrm{kN\\cdot m}';
    }, { color: K.yellow, size: 0.85 });
    var tr2 = S.text([0, 3.4], 'hình võng vẽ phóng đại, chuẩn hóa theo độ lún lớn nhất', { color: K.muted, size: 0.6 });
    // số liệu cho phụ đề
    var s1 = solve(1000), s5 = solve(5000), s15 = solve(15000);
    var pM = Math.round((s1.Mmax - s5.Mmax) / s1.Mmax * 100), pW = s1.wmax / s5.wmax;

    S.step('Dầm móng đặt trên đất chịu hai cột. Mô hình <b>Winkler</b> thay đất bằng một hàng <b>lò xo</b> độc lập: chỗ nào lún nhiều, lò xo nén nhiều.',
      [S.create(soil), S.create(beam, { delay: 0.3 }), S.lag(springs.map(function (s) { return S.create(s); }), 0.06, 0.6), S.lag(arr.map(function (a) { return S.create(a); }), 0.2, 1.8), S.write(pl, { delay: 2 }), S.set(lf, { v: 1 }, { dur: 2, delay: 2.2 })], { wait: 1 });
    S.step('Mỗi lò xo tuân theo một quy luật: <b>áp lực</b> $p$ tỉ lệ với <b>độ lún</b> $s$ tại điểm đó, $p = K_s\\,s$. Hệ số tỉ lệ $K_s$ là <b>hệ số nền</b>.',
      [S.fadeOut(pl, { dur: 0.4 }), S.indicate(mid, { color: K.yellow, dur: 1.5 }), S.write(t1, { delay: 0.5 }), S.fadeIn(t1b, { delay: 1 })], { wait: 1 });
    S.step('Đơn vị cho biết loại lò xo: <b>điểm</b> (kN/m) cho đầu cọc, <b>đường</b> (kN/m²) cho móng băng, <b>diện tích</b> (kN/m³) cho móng đơn và bè.',
      [S.fadeOut([t1, t1b], { dur: 0.5 }), S.write(ty1, { delay: 0.6 }), S.write(ty2, { delay: 1.5 }), S.write(ty3, { delay: 2.4 })], { wait: 1 });
    S.step('Ước lượng sơ bộ: $K_s = R_{tc}/s$. Lấy $R_{tc} = 150$ kPa và độ lún giả định trong miền đàn hồi $s = 1$ cm thì $K_s = 15000$ kN/m³.',
      [S.fadeOut([ty1, ty2, ty3], { dur: 0.5 }), S.write(te1, { delay: 0.6 }), S.fadeIn(te2, { delay: 1.4 })], { wait: 1 });
    S.step('Giải dầm trên các lò xo ấy: dầm lún nhiều nhất ở dưới cột, $s_{max} \\approx ' + S.fmt(s15.wmax * 1000, 1) + '$ mm; biểu đồ mô men $M$ (tím) có $|M|_{max} \\approx ' + S.fmt(s15.Mmax, 0) + '$ kN·m.',
      [S.fadeOut([te1, te2], { dur: 0.5 }), S.create(mBase, { delay: 0.6 }), S.create(mCurve, { delay: 0.8, dur: 1.5 }), S.write(mLab, { delay: 1 }), S.write(tr, { delay: 1.2 }), S.fadeIn(tr2, { delay: 1.6 })], { wait: 1 });
    S.step('Thử <b>đổi $K_s$ gấp 5 lần</b> (1000 → 5000): độ lún giảm ' + S.fmt(pW, 1).replace('{,}', ',') + ' lần, nhưng mô men chỉ đổi khoảng ' + pM + '%. Nội lực <b>ít nhạy</b> với $K_s$.',
      [S.set(lk, { v: 3 }, { dur: 2.2 }), S.set(lk, { v: Math.log(5000) / Math.LN10 }, { dur: 2.2, delay: 2.6 })], { wait: 1.5 });
    S.step('Tóm lại: $p = K_s\\,s$; ước lượng $K_s = R_{tc}/s$. Sai khác vài chục phần trăm của $K_s$ chỉ làm nội lực lệch vài phần trăm — miễn cùng bậc độ lớn.',
      [S.indicate(tr, { dur: 1.2 }), S.indicate(mCurve, { color: K.yellow, dur: 1.2, delay: 0.3 })], { wait: 3 });
  }
});
