/* Gió tĩnh TCVN 2737:1995: Wj = W0·k(z)·c, quy lực gió về từng tầng F = Wj·B·Δz (TP.HCM, vùng IIA, địa hình C) */
GeoAnim.register('ch04_gio_tinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var W0 = 0.83, c = 1.4, sc = 0.5, gy = -4.1, XL = -1.2, XR = 1.2, i;
    var FLs = [['T2', 2.8, 13.3, 12], ['T3', 5.7, 13.3, 12], ['HB', 8.7, 9.3, 6], ['ST', 9.5, 13.3, 12], ['MBM', 12.3, 13.3, 12], ['TM', 14.4, 5.2, 4.6]];
    var prev = 0, rows = FLs.map(function (f) {
      var k = 1.844 * Math.pow(f[1] / 400, 0.28), wj = W0 * k * c, dz = f[1] - prev; prev = f[1];
      return { n: f[0], z: f[1], y: gy + f[1] * sc, k: k, wj: wj, F: wj * f[3] * dz };
    });
    var kmax = rows[5].k, Fmax = 0, sumF = 0;
    rows.forEach(function (r) { r.r = r.k / kmax; Fmax = Math.max(Fmax, r.F); sumF += r.F; });
    var vk = S.value(0);
    var body = S.polygon(rect(XL, gy, XR, gy + 14.4 * sc), { color: K.white, fill: K.white, fillOpacity: 0.08, width: 2.5 });
    var floors = [], names = [], push = [], suck = [], klab = [], fa = [], fl = [];
    var ground = S.segment([-7.5, gy], [7.5, gy], { color: K.muted, width: 2 });
    rows.forEach(function (r) {
      floors.push(S.segment([XL, r.y], [XR, r.y], { color: K.muted, width: 1.5 }));
      names.push(S.text([XR + 0.25, r.y], r.n, { color: K.muted, size: 0.55, anchor: 'left' }));
      (function (r) {
        var Lp = function () { return 1.6 * (1 + vk.s.v * (r.r - 1)); };
        push.push(S.arrow(function () { return [XL - 0.05 - Lp(), r.y]; }, [XL - 0.05, r.y], { color: K.blue, width: 2.5 }));
        suck.push(S.arrow([XR + 0.05, r.y], function () { return [XR + 0.05 + 0.75 * Lp(), r.y]; }, { color: K.purple, width: 2.5, dash: 6 }));
      })(r);
      klab.push(S.tex([-7.6, r.y], 'k=' + S.fmt(r.k, 2), { color: K.green, size: 0.6, anchor: 'left' }));
      fa.push(S.arrow([XL - 0.05 - (0.8 + 2.4 * r.F / Fmax), r.y], [XL - 0.05, r.y], { color: K.orange, width: 3 }));
      fl.push(S.tex([-7.6, r.y], S.fmt(r.F, 1) + '\\ \\mathrm{kN}', { color: K.orange, size: 0.6, anchor: 'left' }));
    });
    var wc = S.tex([4.9, 3.6], 'c = 0{,}8 + 0{,}6 = 1{,}4', { color: K.purple, size: 0.95 });
    var wc2 = S.text([4.9, 2.8], 'đón gió $+0{,}8$, hút gió $-0{,}6$', { color: K.text, size: 0.62 });
    var w0 = S.tex([4.9, 4.4], 'W_0 = 0{,}83\\ \\mathrm{kN/m^2}\\ (\\text{vùng IIA})', { color: K.blue, size: 0.78 });
    var kf = S.tex([4.9, 1.5], 'k(z)=1{,}844\\left(\\dfrac{z}{400}\\right)^{0{,}28}', { color: K.green, size: 0.78 });
    var kt = S.text([4.9, 0.6], 'địa hình C: càng cao, gió càng mạnh', { color: K.green, size: 0.62 });
    var r5 = rows[5];
    var wj1 = S.tex([4.9, -0.5], 'W_j = 0{,}83\\times' + S.fmt(r5.k, 2) + '\\times1{,}4', { color: K.yellow, size: 0.8 });
    var wj2 = S.tex([4.9, -1.4], '= ' + S.fmt(r5.wj, 2) + '\\ \\mathrm{kN/m^2}\\ (z=14{,}4\\ \\mathrm{m})', { color: K.yellow, size: 0.8 });
    var ff = S.tex([4.9, -2.5], 'F = W_j\\cdot B\\cdot\\Delta z', { color: K.orange, size: 0.95 });
    var sm = S.tex([4.9, -3.6], '\\Sigma F_x = ' + S.fmt(sumF, 1) + '\\ \\mathrm{kN}', { color: K.yellow, size: 1 });
    var wind = S.text([-4.9, 4.4], 'Gió thổi vào mặt nhà', { color: K.blue, size: 0.75 });

    S.step('Gió thổi vào mặt nhà: lực gió <b>tác dụng lên mặt đón gió</b> của cả công trình, từ mặt đất lên đến mái.',
      [S.create(ground), S.create(body), S.lag(floors.map(function (f) { return S.create(f); }), 0.06), S.lag(names.map(function (t) { return S.write(t); }), 0.06, 0.4),
        S.lag(push.map(function (a) { return S.create(a); }), 0.12, 0.8), S.write(wind, { delay: 0.8 })]);
    S.step('Mặt đón gió bị đẩy ($+0{,}8$), mặt khuất gió bị hút ($-0{,}6$). Cộng hai phần: <b>hệ số khí động $c = 1{,}4$</b>, với $W_0 = 0{,}83$ kN/m² (TP.HCM).',
      [S.fadeOut(wind), S.lag(suck.map(function (a) { return S.create(a); }), 0.1), S.write(w0, { delay: 0.3 }), S.write(wc, { delay: 0.9 }), S.write(wc2, { delay: 1.3 })]);
    S.step('Càng lên cao gió càng mạnh. Hệ số độ cao $k(z)$ tăng theo $z$: ở $z = 2{,}8$ m chỉ $' + S.fmt(rows[0].k, 2) + '$, ở đỉnh đã $' + S.fmt(r5.k, 2) + '$.',
      [S.set(vk, { v: 1 }, { dur: 2 }), S.write(kf, { delay: 0.3 }), S.write(kt, { delay: 0.8 }), S.lag(klab.map(function (t) { return S.write(t); }), 0.15, 0.8)], { wait: 0.8 });
    S.step('Áp lực gió tĩnh ở đỉnh: $W_j = W_0\\cdot k\\cdot c = ' + S.fmt(r5.wj, 2) + '$ kN/m². Mỗi tầng có $W_j$ riêng theo cao độ.',
      [S.indicate(push[5], { dur: 1 }), S.write(wj1, { delay: 0.3 }), S.write(wj2, { delay: 1 })]);
    S.step('Phần mềm cần <b>lực tập trung tại từng tầng</b>: $F = W_j\\cdot B\\cdot\\Delta z$, với $B$ là bề rộng đón gió và $\\Delta z$ chiều cao phần tầng gánh.',
      [S.fadeOut(push.concat(suck, klab), { dur: 0.5 }), S.lag(fa.map(function (a) { return S.create(a); }), 0.12, 0.6), S.lag(fl.map(function (t) { return S.write(t); }), 0.12, 0.8), S.write(ff, { delay: 0.5 })]);
    S.step('Cộng lực các tầng được tổng lực gió ngang theo phương X: <b>$\\Sigma F_x = ' + S.fmt(sumF, 1) + '$ kN</b>, chính là lực đẩy cả nhà.',
      [S.write(sm), S.indicate(fa, { dur: 1.2, delay: 0.4 })]);
    S.step('Tóm lại: <b>$W_j = W_0\\cdot k(z)\\cdot c$</b>, rồi nhân bề rộng đón gió và chiều cao tầng để ra lực gió từng tầng nhập vào mô hình.',
      [S.indicate(wc, { dur: 1.2 }), S.indicate(wj1, { dur: 1.2, delay: 0.3 }), S.indicate(ff, { dur: 1.2, delay: 0.6 })], { wait: 1.5 });
  }
});
