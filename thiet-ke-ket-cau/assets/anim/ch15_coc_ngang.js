/* Hoạt hình ch15 bài 2: cọc chịu lực ngang — dầm trên nền đàn hồi có hệ số nền m·z */
GeoAnim.register('ch15_coc_ngang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = 1, L = 20, m = 7000, Eb = 30890, H0 = 57, lim = 15;
    var I = Math.PI * Math.pow(D, 4) / 64, EI = Eb * 1000 * I, btt = 0.9 * (D + 1);
    var al = Math.pow(m * btt / EI, 0.2), aL = al * L;
    var dHH = 2.441 / (al * al * al * EI), Y0 = H0 * dHH * 1000, Hmax = lim / 1000 / dHH;
    // lời giải sai phân hữu hạn dầm trên nền đàn hồi
    function solve() {
      var n = 100, h = L / n, N = n + 5, i, c, q, k, p, r = 0, A = [];
      var idx = function (j) { return j + 2; };
      for (i = 0; i < N; i++) A.push(new Float64Array(N + 1));
      for (i = 0; i <= n; i++) {
        var z = i * h, kk = m * z * btt, cc = EI / Math.pow(h, 4);
        A[r][idx(i - 2)] += cc; A[r][idx(i - 1)] += -4 * cc; A[r][idx(i)] += 6 * cc + kk; A[r][idx(i + 1)] += -4 * cc; A[r][idx(i + 2)] += cc; r++;
      }
      A[r][idx(-1)] = EI / (h * h); A[r][idx(0)] = -2 * EI / (h * h); A[r][idx(1)] = EI / (h * h); A[r][N] = 0; r++;
      A[r][idx(-2)] = -EI / (2 * h * h * h); A[r][idx(-1)] = EI / (h * h * h); A[r][idx(1)] = -EI / (h * h * h); A[r][idx(2)] = EI / (2 * h * h * h); A[r][N] = H0; r++;
      A[r][idx(n - 1)] = 1; A[r][idx(n)] = -2; A[r][idx(n + 1)] = 1; r++;
      A[r][idx(n - 2)] = -0.5; A[r][idx(n - 1)] = 1; A[r][idx(n + 1)] = -1; A[r][idx(n + 2)] = 0.5; r++;
      for (c = 0; c < N; c++) {
        p = c;
        for (q = c + 1; q < N; q++) if (Math.abs(A[q][c]) > Math.abs(A[p][c])) p = q;
        var t = A[c]; A[c] = A[p]; A[p] = t;
        for (q = c + 1; q < N; q++) { var f = A[q][c] / A[c][c]; if (f) for (k = c; k <= N; k++) A[q][k] -= f * A[c][k]; }
      }
      var y = new Float64Array(N);
      for (c = N - 1; c >= 0; c--) { var s = A[c][N]; for (k = c + 1; k < N; k++) s -= A[c][k] * y[k]; y[c] = s / A[c][c]; }
      var Y = [], M = [], Mmax = 0, zM = 0;
      for (i = 0; i <= n; i++) {
        var mm = -EI * (y[idx(i - 1)] - 2 * y[idx(i)] + y[idx(i + 1)]) / (h * h);
        Y.push(y[idx(i)]); M.push(mm);
        if (Math.abs(mm) > Math.abs(Mmax)) { Mmax = mm; zM = i * h; }
      }
      return { Y: Y, M: M, Mmax: Mmax, zM: zM, h: h };
    }
    var fd = solve();
    var cx = -5, zs = 0.4, yg = 3.4, ys = function (z) { return yg - zs * z; };
    var ex = 0.9 / fd.Y[0];
    var amp = S.value(0), mamp = S.value(0);
    var soil = S.polygon([[-7.6, yg], [-2.3, yg], [-2.3, ys(L) - 0.3], [-7.6, ys(L) - 0.3]], { color: K.muted, fill: K.muted, fillOpacity: 0.18, width: 1.5 });
    var gl = S.segment([-7.6, yg], [-2.3, yg], { color: K.muted, width: 3 });
    var pile = S.polyline(function () {
      var pts = [];
      for (var i = 0; i <= 100; i += 2) pts.push([cx + fd.Y[i] * ex * amp.s.v, ys(i * fd.h)]);
      return pts;
    }, { color: K.white, width: 7 });
    var hA = S.arrow([cx - 2.0, yg + 0.55], [cx - 0.25, yg + 0.55], { color: K.red, width: 4 });
    var hL = S.tex([cx - 1.9, yg + 1.0], 'H_0', { color: K.red });
    var nA = S.arrow([cx - 0.0, yg + 1.75], [cx, yg + 0.75], { color: K.orange, width: 4 });
    var nL = S.tex([cx + 0.45, yg + 1.45], 'N_0', { color: K.orange });
    var tri = S.polygon([[cx + 0.3, yg], [cx + 0.3, ys(L)], [cx + 2.3, ys(L)]], { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 2 });
    var kL = S.tex([cx + 1.9, ys(L) + 1.2], 'k = m\\,z', { color: K.teal, size: 0.9 });
    var y0L = S.tex(function () { return [cx - 1.0, yg - 0.7]; }, 'Y_0', { color: K.yellow, size: 0.95 });
    var mx = -1.5, ms = 1.9 / Math.abs(fd.Mmax);
    var mPoly = S.polygon(function () {
      var pts = [[mx, ys(0)]], i;
      for (i = 0; i <= 100; i += 2) pts.push([mx + fd.M[i] * ms * mamp.s.v, ys(i * fd.h)]);
      pts.push([mx, ys(L)]);
      return pts;
    }, { color: K.pink, fill: K.pink, fillOpacity: 0.3, width: 2.5 });
    var mAxis = S.segment([mx, ys(0)], [mx, ys(L)], { color: K.grey, width: 1.5 });
    var mL = S.tex([mx + 1.0, yg + 0.55], 'M(z)', { color: K.pink, size: 0.95 });
    var mPt = S.point([mx + fd.Mmax * ms, ys(fd.zM)], { color: K.yellow, r: 6 });
    var mTx = S.tex([mx + fd.Mmax * ms + 0.1, ys(fd.zM) - 0.75], 'M_{max}\\ (z \\approx ' + S.fmt(fd.zM, 1) + '\\ \\text{m})', { color: K.yellow, size: 0.75, anchor: 'left' });
    var t1 = S.tex([4.6, 3.9], 'b_{tt} = 0{,}9(D+1) = ' + S.fmt(btt, 1) + '\\ \\text{m}', { color: K.teal, size: 0.9 });
    var t2 = S.tex([4.6, 2.9], '\\alpha = \\sqrt[5]{\\dfrac{m\\,b_{tt}}{EI}} = ' + S.fmt(al, 3) + '\\ \\text{m}^{-1}', { color: K.purple, size: 0.9 });
    var t3 = S.tex([4.6, 1.8], '\\alpha L = ' + S.fmt(aL, 2) + ' \\ge 4\\ \\Rightarrow\\ \\text{cọc dài}', { color: K.purple, size: 0.9 });
    var t4 = S.tex([4.6, 0.6], '\\delta_{HH} = \\dfrac{2{,}441}{\\alpha^3 EI} = ' + S.fmt(dHH * 1e5, 2) + '\\cdot10^{-5}\\ \\text{m/kN}', { color: K.blue, size: 0.85 });
    var t5 = S.tex([4.6, -0.7], 'Y_0 = H_0\\,\\delta_{HH} = ' + H0 + '\\cdot\\delta_{HH} = ' + S.fmt(Y0, 2) + '\\ \\text{mm}', { color: K.yellow, size: 0.9 });
    var gx = 1.9, gw = 4.6, gy = -2.3, gs = gw / 20;
    var gBack = S.polygon([[gx, gy - 0.25], [gx + gw, gy - 0.25], [gx + gw, gy + 0.25], [gx, gy + 0.25]], { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.12 });
    var gBar = S.polygon([[gx, gy - 0.25], [gx + Y0 * gs, gy - 0.25], [gx + Y0 * gs, gy + 0.25], [gx, gy + 0.25]], { color: K.green, width: 1, fill: K.green, fillOpacity: 0.6 });
    var gLim = S.segment([gx + lim * gs, gy - 0.6], [gx + lim * gs, gy + 0.6], { color: K.red, width: 4 });
    var gTx = S.tex([gx + lim * gs, gy + 1.0], '[Y] = 15\\ \\text{mm}', { color: K.red, size: 0.85 });
    var t6 = S.tex([4.6, -3.7], 'H_{max} = \\dfrac{0{,}015}{\\delta_{HH}} \\approx ' + S.fmt(Hmax, 0) + '\\ \\text{kN}', { color: K.green, size: 0.9 });

    S.step('Đầu cọc chịu <b>lực dọc $N_0$, lực ngang $H_0$</b> (và moment $M_0$). Cọc $D = 1$ m, $L = 20$ m trong nền đất; lực ngang $H_0 = ' + H0 + '$ kN.',
      [S.create(soil), S.create(gl), S.create(pile, { dur: 1.2 }), S.create(hA, { delay: 0.8 }), S.write(hL, { delay: 1 }), S.create(nA, { delay: 1.2 }), S.write(nL, { delay: 1.4 })]);
    S.step('Đất giữ cọc như dãy lò xo: độ cứng nền $k = m\\,z$ <b>tăng tuyến tính theo độ sâu</b>, nên cọc coi như dầm trên nền đàn hồi. Khóa chọn $m = 7000$ kN/m⁴.',
      [S.create(tri, { dur: 1.5 }), S.write(kL, { delay: 1 })]);
    S.step('Bề rộng quy ước $b_{tt} = 0{,}9(D+1) = ' + S.fmt(btt, 1) + '$ m và độ cứng $EI = ' + S.fmt(EI / 1e6, 3) + '\\cdot10^6$ kN·m² cho hệ số biến dạng $\\alpha$.',
      [S.write(t1), S.write(t2, { delay: 1 })]);
    S.step('$\\alpha L = ' + S.fmt(aL, 2) + ' \\ge 4$: đây là <b>cọc dài</b>, dùng được các hệ số tra bảng cho cọc dài.',
      [S.write(t3), S.indicate(t3, { delay: 0.8 })]);
    S.step('Dưới lực $H_0$ cọc <b>cong về phía lực</b> và đất bị ép lại. Hình đã phóng đại; chuyển vị thật ở đầu cọc là $Y_0$ chỉ cỡ vài mm.',
      [S.fadeOut([tri, kL]), S.set(amp, { v: 1, dur: 2.5, ease: 'inOut' }), S.write(y0L, { delay: 1.5 })]);
    S.step('Chuyển vị đầu cọc: $\\delta_{HH} = 2{,}441/(\\alpha^3 EI)$, rồi $Y_0 = H_0\\delta_{HH} = ' + S.fmt(Y0, 2) + '$ mm (thêm $M_0\\delta_{HM}$ nếu có moment).',
      [S.write(t4), S.write(t5, { delay: 1.2 })]);
    S.step('Moment uốn trong cọc: lớn nhất ở sâu khoảng $' + S.fmt(fd.zM, 1) + '$ m dưới đầu cọc, rồi tắt dần về 0. Đó là chỗ cần bố trí thép dọc.',
      [S.create(mAxis), S.write(mL), S.fadeIn(mPoly), S.set(mamp, { v: 1, dur: 2.5, ease: 'inOut', delay: 0.3 }), S.fadeIn([mPt, mTx], { delay: 2.4 })]);
    S.step('Giới hạn chuyển vị thường lấy <b>15 mm</b>. $Y_0 = ' + S.fmt(Y0, 2) + '$ mm nhỏ hơn nhiều: cọc chịu được lực ngang tới $H_{max} \\approx ' + S.fmt(Hmax, 0) + '$ kN.',
      [S.create(gBack), S.create(gBar, { delay: 0.3 }), S.create(gLim, { delay: 0.8 }), S.write(gTx, { delay: 1 }), S.write(t6, { delay: 1.5 })], { wait: 1.5 });
  }
});
