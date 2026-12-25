/* Hoạt hình ch03 bài 5: kéo thì gầy, nén thì mập; ν là tỉ số hai biến dạng. */
GeoAnim.register('ch03_poisson', {
  bbox: [-8, 5.2, 8, -5.2],
  build: function (S, K) {
    var e = S.value(0), nu = S.value(0.3), C = [-2.4, 0.2], W = 5.2, H = 3;
    var w = function () { return W * (1 + e.s.v); }, h = function () { return H * (1 - nu.s.v * e.s.v); };
    var rect = function (ww, hh) { return [[C[0] - ww / 2, C[1] - hh / 2], [C[0] + ww / 2, C[1] - hh / 2], [C[0] + ww / 2, C[1] + hh / 2], [C[0] - ww / 2, C[1] + hh / 2]]; };
    var goc = S.polygon(rect(W, H), { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.05, dash: 8 });
    var vat = S.polygon(function () { return rect(w(), h()); }, { color: K.blue, fill: K.blue, fillOpacity: 0.22 });
    var mui = function (d) { return S.arrow(function () { var x = C[0] + d * w() / 2; return [x + (e.s.v < 0 ? d * 1.2 : 0), C[1]]; }, function () { var x = C[0] + d * w() / 2; return [x + (e.s.v < 0 ? 0 : d * 1.2), C[1]]; }, { color: K.blue, width: 6, visible: function () { return Math.abs(e.s.v) > 0.01; } }); };
    var f1 = mui(1), f2 = mui(-1);
    var so = S.tex([-2.4, -3], function () { return '\\varepsilon_{dọc} = ' + S.fmt(e.s.v * 100, 0) + '\\%,\\quad \\varepsilon_{ng} = ' + S.fmt(-nu.s.v * e.s.v * 100, 1) + '\\%'; }, { color: K.yellow });
    var tnu = S.tex([5, 2.6], function () { return '\\nu = ' + S.fmt(nu.s.v, 2); }, { color: K.orange, size: 1.3 });
    var ct = S.tex([5, 0.8], '\\nu = -\\dfrac{\\varepsilon_{ng}}{\\varepsilon_{dọc}}', { color: K.white });
    var cv = S.tex([5, -1.4], '\\dfrac{\\Delta V}{V} \\approx (1-2\\nu)\\,\\varepsilon', { color: K.green });
    var v = S.tex([-2.4, 4], function () { return '\\Delta V / V \\approx ' + S.fmt((1 - 2 * nu.s.v) * e.s.v * 100, 1) + '\\%'; }, { color: K.green });
    var note = S.text([0, -4.5], 'Biến dạng được phóng đại nhiều lần', { color: K.grey, size: 0.75 });
    S.step('Một thanh cao su chưa chịu lực.', [S.create(goc), S.create(vat), S.write(note, { delay: 0.6 })]);
    S.step('Kéo dọc: thanh <b>dài ra</b> nhưng đồng thời <b>thu hẹp</b> theo phương ngang.', [S.show([f1, f2]), S.set(e, { v: 0.3 }, { dur: 2.5 }), S.write(so, { delay: 0.8 })]);
    S.step('Nén dọc thì ngược lại: ngắn đi và phình ra.', [S.set(e, { v: -0.22 }, { dur: 3 })]);
    S.step('Tỉ số giữa biến dạng ngang và dọc (đổi dấu) là <b>hệ số Poisson</b> $\\nu$.', [S.set(e, { v: 0.25 }, { dur: 1.8 }), S.write([tnu, ct], { delay: 0.8 })]);
    S.step('$\\nu = 0$ (gần như bần): kéo dài mà bề ngang không đổi.', [S.set(nu, { v: 0 }, { dur: 2.5 })]);
    S.step('$\\nu = 0{,}5$ (gần như cao su): thu ngang nhiều nhất, thể tích gần như không đổi.', [S.set(nu, { v: 0.5 }, { dur: 2.5 }), S.write(v, { delay: 1 })]);
    S.step('Thể tích đổi một lượng tỉ lệ với $1 - 2\\nu$.', [S.set(nu, { v: 0.3 }, { dur: 2 }), S.write(cv, { delay: 0.6 })]);
    S.step('Thép $\\nu \\approx 0{,}3$, bê tông khoảng $0{,}2$: nằm giữa hai cực đó.', [S.indicate(tnu), S.indicate(ct, { delay: 0.7 })], { wait: 1.5 });
  }
});
