/* Hoạt hình ch07 bài 2: mẫu Bohr — quỹ đạo dừng, E_n = -13,6/n², chuyển mức phát/hấp thụ photon */
GeoAnim.register('ch07_mau_bohr', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var TAU = 2 * Math.PI, HC = 1240, R1 = 0.26, c = [-3.6, 0];
    function En(n) { return -13.6 / (n * n); }
    function ly(n) { return -4 + (En(n) + 13.6) / 13.6 * 8; }
    var ang = S.value(0), rad = S.value(2.8);
    var ring0 = S.circle(c, function () { return rad.s.v; }, { color: K.muted, width: 1.5, dash: 6 });
    var nuc = S.point(c, { color: K.red, r: 8 });
    var el = S.point(function () { return [c[0] + rad.s.v * Math.cos(ang.s.v), c[1] + rad.s.v * Math.sin(ang.s.v)]; }, { color: K.blue, r: 6 });
    var fall = S.text([-7.7, 4.4], 'electron rơi vào hạt nhân!', { color: K.red, anchor: 'left' });
    var rings = [], nl = [], n;
    for (n = 1; n <= 4; n++) {
      rings.push(S.circle(c, n * n * R1, { color: K.teal, width: 2 }));
      nl.push(S.tex([c[0], n * n * R1 + 0.3], 'n=' + n, { color: K.teal, size: 0.6 }));
    }
    var fr = S.tex([-7.8, -4.0], 'r_n = n^2 r_1', { color: K.teal, size: 0.9, anchor: 'left' });
    var fr1 = S.tex([-7.8, -4.6], 'r_1 = 0{,}0529\\ \\text{nm}', { color: K.muted, size: 0.75, anchor: 'left' });
    // giản đồ mức
    var lv = [], lt = [];
    for (n = 1; n <= 5; n++) lv.push(S.segment([2.4, ly(n)], [4.6, ly(n)], { color: K.white, width: 2.5 }));
    var l0 = S.segment([2.4, 4], [4.6, 4], { color: K.muted, width: 2, dash: 6 });
    var l0t = S.tex([2.4, 4.38], 'E = 0\\ (n \\to \\infty)', { color: K.muted, size: 0.6, anchor: 'left' });
    for (n = 1; n <= 4; n++) lt.push(S.tex([4.75, ly(n)], 'n=' + n + ':\\ ' + S.fmt(En(n), 2) + '\\ \\text{eV}', { color: K.white, size: 0.62, anchor: 'left' }));
    var wv = function (col, x0, x1, ph0) {
      var pts = [], i; for (i = 0; i <= 60; i++) { var x = x0 + (x1 - x0) * i / 60; pts.push([x, 0.0 + 0.3 * Math.sin(TAU * (x - x0) / 0.5 + ph0)]); }
      return S.path(pts, { color: col, width: 3 });
    };
    var E32 = En(3) - En(2), l32 = HC / E32;
    var E42 = En(4) - En(2), l42 = HC / E42;
    var phR = wv(K.red, 0.9, 2.7, 0), phB = wv(K.blue, 0.9, 2.7, 0);
    var arr32 = S.arrow([3.5, ly(3)], [3.5, ly(2)], { color: K.red, width: 3 });
    var arr24 = S.arrow([3.5, ly(2)], [3.5, ly(4)], { color: K.blue, width: 3 });
    var t32a = S.tex([3.2, -0.9], '\\Delta E = E_3 - E_2 = ' + S.fmt(E32, 2) + '\\ \\text{eV}', { color: K.red, size: 0.8, anchor: 'left' });
    var t32b = S.tex([3.2, -2.0], '\\lambda = \\dfrac{1240}{' + S.fmt(E32, 2) + '} \\approx ' + S.fmt(l32, 0) + '\\ \\text{nm}', { color: K.red, size: 0.8, anchor: 'left' });
    var t42a = S.tex([3.2, -0.9], '\\Delta E = E_4 - E_2 = ' + S.fmt(E42, 2) + '\\ \\text{eV}', { color: K.blue, size: 0.8, anchor: 'left' });
    var t42b = S.tex([3.2, -2.0], '\\lambda \\approx ' + S.fmt(l42, 0) + '\\ \\text{nm (hấp thụ)}', { color: K.blue, size: 0.8, anchor: 'left' });
    var arrI = S.arrow([3.5, ly(1)], [3.5, 4], { color: K.yellow, width: 3 });
    var tI = S.tex([3.2, -1.2], 'E_{ion} = 13{,}6\\ \\text{eV}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var fin1 = S.tex([3.2, -1.5], 'E_n = -\\dfrac{13{,}6}{n^2}\\ \\text{eV}', { color: K.yellow, size: 1.0, anchor: 'left' });
    var fin2 = S.tex([3.2, -3.0], 'hf = E_{cao} - E_{th\\hat{a}p}', { color: K.white, size: 0.95, anchor: 'left' });
    var turns = 0;
    function spin(dur, k) { turns += k; return S.set(ang, { v: turns * TAU, dur: dur, ease: 'linear' }); }

    S.step('Mẫu Rutherford: electron quay quanh hạt nhân. Theo vật lí cổ điển, electron có gia tốc phải <b>bức xạ liên tục</b>, mất dần năng lượng và rơi vào hạt nhân.',
      [S.fadeIn(nuc), S.create(ring0, { delay: 0.2 }), S.fadeIn(el, { delay: 0.4 }), spin(2, 1.5),
       S.tween(function () {}, { dur: 0.01 })]);
    turns += 0; 
    S.step('Kết quả: electron xoắn ốc rơi vào hạt nhân chỉ sau khoảng $10^{-11}$ s. Nhưng nguyên tử thật thì bền — lí thuyết cổ điển không đúng ở đây!',
      [S.set(ang, { v: (turns + 3.5) * TAU, dur: 3, ease: 'linear' }), S.set(rad, { v: 0.25, dur: 3 }), S.write(fall, { delay: 2.2 })]);
    turns += 3.5;
    S.step('Bohr: electron chỉ chuyển động trên vài <b>quỹ đạo dừng</b> và không bức xạ. Bán kính quỹ đạo thứ $n$ là $r_n = n^2 r_1$.',
      [S.fadeOut([fall, ring0], { dur: 0.4 }), S.set(rad, { v: 9 * R1, dur: 1.2, delay: 0.3 }), S.lag(S.create(rings), 0.35, 0.5), S.lag(S.write(nl), 0.35, 0.7),
       S.write(fr, { delay: 2 }), S.write(fr1, { delay: 2.5 }), spin(3, 1)]);
    turns += 1;
    S.step('Mỗi quỹ đạo ứng với một mức năng lượng $E_n = -13{,}6/n^2$ eV. Các mức càng cao càng sát nhau, tiến dần tới $E = 0$ (electron tự do).',
      [S.lag(S.create(lv), 0.3), S.create(l0, { delay: 1.5 }), S.write(l0t, { delay: 1.5 }), S.lag(S.write(lt), 0.3, 0.4), spin(3, 1)]);
    turns += 1;
    S.step('Electron nhảy từ $n = 3$ xuống $n = 2$ thì phát một photon mang đúng năng lượng chênh lệch: $hf = E_3 - E_2 = ' + S.fmt(E32, 2) + '$ eV, ứng với $\\lambda \\approx ' + S.fmt(l32, 0) + '$ nm (vạch đỏ).',
      [S.set(rad, { v: 4 * R1, dur: 1.5 }), spin(3, 1), S.create(arr32, { delay: 0.3 }), S.create(phR, { delay: 1.2 }), S.write(t32a, { delay: 1 }), S.write(t32b, { delay: 1.8 })]);
    turns += 1;
    S.step('Ngược lại, nguyên tử hấp thụ photon <b>đúng</b> $' + S.fmt(E42, 2) + '$ eV thì electron nhảy lên $n = 4$. Photon có năng lượng khác thì không được hấp thụ.',
      [S.fadeOut([phR, arr32, t32a, t32b], { dur: 0.4 }), S.create(phB, { delay: 0.5 }), S.create(arr24, { delay: 0.6 }), S.write(t42a, { delay: 0.8 }), S.write(t42b, { delay: 1.4 }),
       S.set(rad, { v: 16 * R1, dur: 1.5, delay: 1.5 }), spin(3.5, 1)]);
    turns += 1;
    S.step('Mức thấp nhất $n = 1$ là <b>trạng thái cơ bản</b>. Muốn bứt electron khỏi nguyên tử cần $13{,}6$ eV: đó là năng lượng ion hóa.',
      [S.fadeOut([phB, arr24, t42a, t42b], { dur: 0.4 }), S.set(rad, { v: R1, dur: 1.5, delay: 0.3 }), S.create(arrI, { delay: 0.8 }), S.write(tI, { delay: 1.2 }), spin(3, 1)]);
    turns += 1;
    S.step('<b>Tiên đề Bohr:</b> năng lượng nguyên tử bị lượng tử hóa, $E_n = -13{,}6/n^2$ eV; chuyển mức phát hoặc hấp thụ photon $hf = |E_{cao} - E_{thấp}|$.',
      [S.fadeOut([arrI, tI], { dur: 0.4 }), S.write(fin1, { delay: 0.5 }), S.write(fin2, { delay: 1.2 }), S.indicate(fin1, { delay: 2 })], { wait: 1.5 });
  }
});
