/* Hoạt hình ch07 bài 4: bức xạ vật đen — phổ Planck, định luật Wien, Stefan–Boltzmann, thảm họa tử ngoại */
GeoAnim.register('ch07_vat_den', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var C2 = 1.4388e7, X0 = -6.5, Y0 = -3.5, SX = 0.0042;
    function pl(l, T) { return 1 / (Math.pow(l, 5) * (Math.exp(C2 / (l * T)) - 1)); }
    function lmax(T) { return 2.898e6 / T; }
    var NORM = pl(lmax(6000), 6000);
    function X(l) { return X0 + SX * l; }
    function Y(r) { return Y0 + 7 * r; }
    function curve(T) { return function (l) { return pl(l, T) / NORM; }; }
    function gpts(T, a, b) { var p = [], l; for (l = a; l <= b; l += 25) p.push([X(l), Y(curve(T)(l))]); return p; }
    function area(T) { var s = 0, l; for (l = 25; l <= 40000; l += 25) s += pl(l, T); return s; }
    // vật nung nóng
    var Tv = S.value(1000);
    function hot() {
      var T = Tv.s.v, st = [[1000, 190, 30, 0], [2000, 255, 110, 10], [3500, 255, 190, 80], [5500, 255, 245, 225], [8000, 190, 215, 255]], i = 0;
      while (i < st.length - 2 && T > st[i + 1][0]) i++;
      var a = st[i], b = st[i + 1], u = Math.max(0, Math.min(1, (T - a[0]) / (b[0] - a[0])));
      return 'rgb(' + Math.round(a[1] + (b[1] - a[1]) * u) + ',' + Math.round(a[2] + (b[2] - a[2]) * u) + ',' + Math.round(a[3] + (b[3] - a[3]) * u) + ')';
    }
    var blob = S.circle([0, 0.3], 2.2, { color: hot, fill: hot, fillOpacity: 0.85, width: 3 });
    S.always(function () { blob.s.fill = hot(); blob.s.color = hot(); });
    var tT = S.tex([0, -2.7], function () { return 'T \\approx ' + Math.round(Tv.s.v / 100) * 100 + '\\ \\text{K}'; }, { color: K.white, size: 1.1 });
    // trục và đường cong
    var axX = S.arrow([X0, Y0], [6.6, Y0], { color: K.muted, width: 2 });
    var axY = S.arrow([X0, Y0], [X0, 4.5], { color: K.muted, width: 2 });
    var lx = S.tex([7.1, Y0 + 0.4], '\\lambda\\ (\\text{nm})', { color: K.muted, size: 0.7 });
    var ly = S.text([X0 + 0.15, 4.5], 'cường độ bức xạ', { color: K.muted, anchor: 'left', size: 0.9 });
    var tk = [1000, 2000, 3000].map(function (l) { return S.tex([X(l), Y0 - 0.4], '' + l, { color: K.muted, size: 0.6 }); });
    var c4 = S.path(gpts(4000, 100, 3000), { color: K.red, width: 3.5 });
    var c5 = S.path(gpts(5000, 100, 3000), { color: K.orange, width: 3.5 });
    var c6 = S.path(gpts(6000, 100, 3000), { color: K.blue, width: 3.5 });
    var lab4 = S.tex([X(2300), Y(curve(4000)(2300)) + 0.45], '4000\\ \\text{K}', { color: K.red, size: 0.7 });
    var lab5 = S.tex([X(2000), Y(curve(5000)(2000)) + 0.45], '5000\\ \\text{K}', { color: K.orange, size: 0.7 });
    var lab6 = S.tex([X(1700), Y(curve(6000)(1700)) + 0.5], '6000\\ \\text{K}', { color: K.blue, size: 0.7 });
    var Ts = [4000, 5000, 6000], cols = [K.red, K.orange, K.blue];
    var pk = Ts.map(function (T, i) { return S.point([X(lmax(T)), Y(curve(T)(lmax(T)))], { color: cols[i], r: 6 }); });
    var pkl = Ts.map(function (T, i) { return S.tex([X(lmax(T)) + 0.3, Y(curve(T)(lmax(T))) + 0.3], S.fmt(lmax(T), 0) + '\\ \\text{nm}', { color: cols[i], size: 0.62, anchor: 'left' }); });
    var pkd = Ts.map(function (T, i) { return S.segment([X(lmax(T)), Y(curve(T)(lmax(T)))], [X(lmax(T)), Y0], { color: cols[i], width: 1.5, dash: 5 }); });
    var wien = S.tex([2.0, 3.7], '\\lambda_{max}\\,T = 2{,}898\\cdot 10^{-3}\\ \\text{m·K}'.replace('m·K', 'm}\\cdot\\text{K'), { color: K.yellow, size: 0.95, anchor: 'left' });
    var wien2 = S.text([2.0, 2.85], 'T tăng: đỉnh dịch sang sóng ngắn', { color: K.muted, size: 0.85, anchor: 'left' });
    var r64 = area(6000) / area(4000);
    function fillPts(T) { var p = gpts(T, 100, 3000); return [[X(100), Y0]].concat(p, [[X(3000), Y0]]); }
    var ar4 = S.polygon(fillPts(4000), { color: K.red, fill: K.red, fillOpacity: 0.3, width: 0 });
    var ar6 = S.polygon(fillPts(6000), { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 0 });
    var stef = S.tex([2.0, 1.75], 'P = \\sigma A T^4', { color: K.yellow, size: 1.0, anchor: 'left' });
    var stef2 = S.tex([2.0, 0.75], '\\left(\\dfrac{6000}{4000}\\right)^4 = ' + S.fmt(Math.pow(1.5, 4), 2), { color: K.white, size: 0.85, anchor: 'left' });
    var stef3 = S.text([2.0, -0.3], 'diện tích dưới đường cong gấp ' + S.fmt(r64, 1) .replace('{,}', ',') + ' lần', { color: K.muted, size: 0.8, anchor: 'left' });
    // Rayleigh–Jeans
    var rj = [], l;
    for (l = 150; l <= 3000; l += 25) { var yy = Y(curve(6000)(l) * (Math.exp(C2 / (l * 6000)) - 1) / (C2 / (l * 6000))); if (yy <= 4.4) rj.push([X(l), yy]); }
    var rjc = S.path(rj, { color: K.pink, width: 3, dash: 8 });
    var rjt = S.text([0.8, 3.6], 'lí thuyết cổ điển: → ∞', { color: K.pink, size: 0.85, anchor: 'left' });
    var rjt2 = S.text([0.8, 2.8], '(thảm họa tử ngoại)', { color: K.pink, size: 0.85, anchor: 'left' });
    var plt = S.tex([0.8, 1.9], 'E = nhf', { color: K.yellow, size: 1.0, anchor: 'left' });
    var plt2 = S.text([0.8, 1.15], 'Planck: năng lượng theo từng phần', { color: K.blue, size: 0.85, anchor: 'left' });

    var stefF = S.tex([2.0, 2.6], 'P = \\sigma A T^4', { color: K.yellow, size: 0.95, anchor: 'left' });
    var pltF = S.tex([2.0, 1.5], 'E = nhf', { color: K.yellow, size: 0.95, anchor: 'left' });
    S.step('Vật bị nung nóng thì phát sáng, và <b>màu</b> của nó đổi theo nhiệt độ: đỏ sẫm, cam, vàng rồi trắng xanh khi càng nóng.',
      [S.fadeIn(blob), S.write(tT, { delay: 0.3 }), S.set(Tv, { v: 7000, dur: 4.5, delay: 0.5, ease: 'linear' })]);
    S.step('Vật đen tuyệt đối hấp thụ mọi ánh sáng, và phát bức xạ chỉ phụ thuộc nhiệt độ. Đồ thị cường độ theo bước sóng ở $4000$ K có một đỉnh.',
      [S.fadeOut([blob, tT], { dur: 0.5 }), S.create([axX, axY], { delay: 0.5 }), S.write([lx, ly], { delay: 0.8 }), S.write(tk, { delay: 1 }), S.create(c4, { delay: 1.3, dur: 2 }), S.write(lab4, { delay: 2.5 })]);
    S.step('Nung nóng hơn ($5000$ K, $6000$ K): đường cong cao hơn nhiều và đỉnh dịch về phía bước sóng ngắn.',
      [S.create(c5, { dur: 1.8 }), S.write(lab5, { delay: 1.2 }), S.create(c6, { delay: 1.5, dur: 1.8 }), S.write(lab6, { delay: 2.8 })]);
    S.step('Đỉnh nằm ở $\\lambda_{max} = ' + S.fmt(lmax(4000), 0) + '$; $' + S.fmt(lmax(5000), 0) + '$; $' + S.fmt(lmax(6000), 0) + '$ nm. Tích $\\lambda_{max}T$ luôn bằng một hằng số: <b>định luật Wien</b>.',
      [S.lag(S.fadeIn(pk, { scale: 0.3 }), 0.3), S.lag(S.create(pkd), 0.3, 0.3), S.lag(S.write(pkl), 0.3, 0.6), S.write(wien, { delay: 1.8 }), S.write(wien2, { delay: 2.4 })]);
    S.step('Diện tích dưới đường cong là tổng công suất bức xạ. Tăng $T$ gấp $1{,}5$ lần thì diện tích tăng $1{,}5^4 \\approx ' + S.fmt(r64, 1) + '$ lần: <b>định luật Stefan–Boltzmann</b> $P = \\sigma A T^4$.',
      [S.fadeIn([ar4, ar6], { dur: 1 }), S.write(stef, { delay: 0.8 }), S.write(stef2, { delay: 1.5 }), S.write(stef3, { delay: 2 })]);
    S.step('Vật lí cổ điển (đường nét đứt) dự đoán cường độ tăng vô hạn ở sóng ngắn — vô lí. Planck giả thiết năng lượng trao đổi theo từng phần $E = nhf$ thì khớp thực nghiệm.',
      [S.fadeOut([c4, c5, lab4, lab5, lab6, ar4, ar6, pk[0], pk[1], pkl[0], pkl[1], pkd[0], pkd[1], wien, wien2, stef, stef2, stef3], { dur: 0.5 }),
       S.create(rjc, { delay: 0.6, dur: 2 }), S.write([rjt, rjt2], { delay: 1.5 }), S.write(plt, { delay: 2.4 }), S.write(plt2, { delay: 2.8 })]);
    S.step('<b>Tóm lại:</b> $\\lambda_{max}T = 2{,}898\\cdot 10^{-3}$ m·K cho biết đỉnh phổ, $P = \\sigma A T^4$ cho biết công suất, và $E = nhf$ là khởi đầu của vật lí lượng tử.',
      [S.fadeOut([rjc, rjt, rjt2, plt, plt2], { dur: 0.4 }), S.write(wien, { delay: 0.5 }), S.write(stefF, { delay: 1.1 }), S.write(pltF, { delay: 1.7 }), S.indicate(wien, { delay: 2.5 })], { wait: 1.5 });
  }
});
