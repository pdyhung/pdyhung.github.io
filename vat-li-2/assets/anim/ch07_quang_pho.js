/* Hoạt hình ch07 bài 3: quang phổ vạch hidro (dãy Balmer), phát xạ và hấp thụ */
GeoAnim.register('ch07_quang_pho', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var HC = 1240;
    function En(n) { return -13.6 / (n * n); }
    function ly(n) { return 4.7 + En(n) * 1.4; }
    function lam(n) { return HC / (En(n) - En(2)); }
    function rgb(l) {
      var r = 0, g = 0, b = 0, f;
      if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; }
      else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else { r = 1; }
      f = l < 420 ? 0.75 + 0.25 * (l - 380) / 40 : l > 700 ? 0.5 + 0.5 * (780 - l) / 80 : 1;
      if (l < 470) { var w = 0.45 * (470 - l) / 90; r = r + (1 - r) * w; g = g + (1 - g) * w; b = b + (1 - b) * w; }
      return 'rgb(' + Math.round(255 * r * f) + ',' + Math.round(255 * g * f) + ',' + Math.round(255 * b * f) + ')';
    }
    function X(l) { return -7 + 14 * (l - 380) / 400; }
    var DARK = 'rgb(18,20,28)';
    var n, lv = [], ln = [];
    for (n = 2; n <= 6; n++) lv.push(S.segment([-6.5, ly(n)], [-3.0, ly(n)], { color: K.white, width: 2.5 }));
    for (n = 2; n <= 4; n++) ln.push(S.tex([-6.75, ly(n)], 'n=' + n, { color: K.white, size: 0.65, anchor: 'right' }));
    var l0 = S.segment([-6.5, 4.7], [-3.0, 4.7], { color: K.muted, width: 2, dash: 6 });
    var el = S.point([-6.0, ly(3)], { color: K.blue, r: 7 });
    var arrs = [], rows = [];
    for (n = 3; n <= 6; n++) {
      var x = -6 + (n - 3) * 0.8, col = rgb(lam(n));
      arrs.push(S.arrow([x, ly(n)], [x, ly(2)], { color: col, width: 3 }));
      rows.push(S.tex([-1.0, 3.9 - (n - 3) * 0.85], n + '\\to 2:\\ ' + S.fmt(En(n) - En(2), 2) + '\\ \\text{eV} \\Rightarrow ' + S.fmt(lam(n), 0) + '\\ \\text{nm}', { color: col, size: 0.8, anchor: 'left' }));
    }
    // dải phổ
    var yE0 = -1.7, yE1 = -2.5, yA0 = -3.2, yA1 = -4.0;
    var boxE = S.polygon([[-7, yE0], [7, yE0], [7, yE1], [-7, yE1]], { color: K.grey, fill: DARK, fillOpacity: 1, width: 1.5 });
    var emis = [3, 4, 5, 6].map(function (k) { return S.segment([X(lam(k)), yE0], [X(lam(k)), yE1], { color: rgb(lam(k)), width: 4 }); });
    var cont = [], i;
    for (i = 0; i < 56; i++) { var l0_ = 380 + i * 400 / 56, x0 = X(l0_), x1 = X(l0_ + 400 / 56) + 0.02; cont.push(S.polygon([[x0, yA0], [x1, yA0], [x1, yA1], [x0, yA1]], { color: rgb(l0_ + 3), fill: rgb(l0_ + 3), fillOpacity: 0.95, width: 0 })); }
    var absd = [3, 4, 5, 6].map(function (k) { return S.segment([X(lam(k)), yA0], [X(lam(k)), yA1], { color: DARK, width: 4 }); });
    var tE = S.text([-7, -1.3], 'Quang phổ vạch phát xạ của hidro', { color: K.white, anchor: 'left', size: 0.9 });
    var tC = S.text([-7, -2.85], 'Ánh sáng trắng: quang phổ liên tục', { color: K.white, anchor: 'left', size: 0.9 });
    var tA = S.text([-7, -2.85], 'Quang phổ vạch hấp thụ: vạch tối đúng chỗ vạch sáng', { color: K.white, anchor: 'left', size: 0.9 });
    var ticks = [400, 500, 600, 700].map(function (l) { return S.tex([X(l), -4.5], l + '\\ \\text{nm}', { color: K.muted, size: 0.6 }); });
    var fin = S.tex([-1.0, 0.45], '\\lambda = \\dfrac{1240}{\\Delta E},\\qquad N = \\dfrac{n(n-1)}{2}', { color: K.yellow, size: 0.95, anchor: 'left' });

    S.step('Electron trong nguyên tử hidro nhảy từ mức $n = 3$ xuống $n = 2$ thì phát một photon: $\\Delta E = E_3 - E_2 = ' + S.fmt(En(3) - En(2), 2) + '$ eV, tức $\\lambda = 1240/\\Delta E \\approx ' + S.fmt(lam(3), 0) + '$ nm (đỏ).',
      [S.lag(S.create(lv), 0.2), S.create(l0, { delay: 0.8 }), S.write(ln, { delay: 0.8 }), S.fadeIn(el, { delay: 1.2 }), S.create(arrs[0], { delay: 1.8 }), S.move(el, [-6.0, ly(2)], { delay: 2, dur: 1 }), S.write(rows[0], { delay: 2.6 })]);
    S.step('Từ các mức cao hơn xuống $n = 2$, ta được thêm các photon khác: mức càng cao, $\\Delta E$ càng lớn, bước sóng càng ngắn — màu chuyển từ đỏ sang lam, chàm, tím.',
      [S.fadeOut(el, { dur: 0.3 }), S.lag(S.create(arrs.slice(1)), 0.5, 0.3), S.lag(S.write(rows.slice(1)), 0.5, 0.5)]);
    S.step('Khí hidro phát sáng cho ánh sáng gồm đúng những bước sóng đó: <b>quang phổ vạch phát xạ</b> — vài vạch sáng trên nền tối.',
      [S.write(tE), S.create(boxE, { delay: 0.3 }), S.lag(S.create(emis), 0.35, 0.8), S.lag(S.write(ticks), 0.2, 1.5)]);
    S.step('Ngược lại, ánh sáng trắng của dây tóc nóng sáng cho <b>quang phổ liên tục</b>: dải màu liền từ đỏ đến tím.',
      [S.write(tC), S.lag(S.fadeIn(cont, { dur: 0.3 }), 0.03, 0.2)]);
    S.step('Cho ánh sáng trắng đi qua khí hidro lạnh: nguyên tử chỉ hấp thụ đúng các photon có $\\Delta E$ như trên, tạo <b>vạch tối</b> trùng vị trí các vạch phát xạ.',
      [S.fadeOut(tC, { dur: 0.3 }), S.write(tA, { delay: 0.4 }), S.lag(S.create(absd), 0.35, 0.8)]);
    S.step('Mỗi nguyên tố có hệ mức năng lượng riêng nên có hệ vạch riêng — như "vân tay". Từ $n$ mức có tối đa $N = n(n-1)/2$ vạch. Nhờ vậy biết thành phần ngôi sao từ ánh sáng của nó.',
      [S.write(fin), S.indicate(fin, { delay: 1.2 })], { wait: 1.5 });
  }
});
