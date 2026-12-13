/* Hoạt hình ch06 bài 4: sóng điện từ, c = λf, thang phổ, năng lượng photon */
GeoAnim.register('ch06_song_dien_tu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var c = 3.00e8, h = 6.63e-34, qe = 1.60e-19;
    function sci(x, d) { var e = Math.floor(Math.log10(Math.abs(x))); return S.fmt(x / Math.pow(10, e), d) + '\\cdot 10^{' + e + '}'; }
    var ph = S.value(0);
    var Y0 = 1.3, X0 = -6.4, X1 = 6.4, lam = 4.0, kk = 2 * Math.PI / lam, dB = [-0.55, -0.42];
    function Ev(x) { return 1.5 * Math.sin(kk * (x - X0) - ph.s.v); }
    function Bv(x) { return 1.1 * Math.sin(kk * (x - X0) - ph.s.v); }
    var xs = [], i;
    for (i = 0; i <= 120; i++) xs.push(X0 + (X1 - X0) * i / 120);
    var axis = S.arrow([X0 - 0.6, Y0], [X1 + 1.0, Y0], { color: K.muted, width: 2 });
    var cLab = S.tex([7.1, Y0 + 0.5], '\\vec c', { color: K.white });
    var Ecur = S.path(function () { return xs.map(function (x) { return [x, Y0 + Ev(x)]; }); }, { color: K.blue, width: 3.5 });
    var Bcur = S.path(function () { return xs.map(function (x) { return [x + dB[0] * Bv(x), Y0 + dB[1] * Bv(x)]; }); }, { color: K.orange, width: 3.5 });
    var Ear = [], Bar = [];
    for (i = 0; i < 17; i++) {
      (function (x) {
        Ear.push(S.arrow([x, Y0], function () { return [x, Y0 + Ev(x)]; }, { color: K.blue, width: 1.8 }));
        Bar.push(S.arrow([x, Y0], function () { return [x + dB[0] * Bv(x), Y0 + dB[1] * Bv(x)]; }, { color: K.orange, width: 1.8 }));
      })(X0 + 0.8 * i);
    }
    var Elab = S.tex([-7.2, 3.3], '\\vec E', { color: K.blue, size: 1.1 });
    var Blab = S.tex([-7.2, 2.3], '\\vec B', { color: K.orange, size: 1.1 });
    var lamSeg = S.segment([X0 + lam / 4, Y0 + 2.1], [X0 + 5 * lam / 4, Y0 + 2.1], { color: K.yellow, width: 3 });
    var lamLab = S.tex([X0 + 3 * lam / 4, Y0 + 2.6], '\\lambda', { color: K.yellow, size: 1.1 });
    var form = S.tex([0, -2.8], 'c = \\lambda f = 3{,}00\\cdot 10^{8}\\ \\text{m/s}', { color: K.yellow, size: 1.2 });
    var form2 = S.tex([0, -3.9], 'v = \\dfrac{c}{n},\\quad f \\text{ không đổi}', { color: K.white, size: 0.95 });
    // thang phổ
    var names = ['vô tuyến', 'vi sóng', 'hồng ngoại', 'nhìn thấy', 'tử ngoại', 'tia X', 'tia gamma'];
    var lams = ['> 10 cm', '1 mm – 10 cm', '700 nm – 1 mm', '400 – 700 nm', '10 – 400 nm', '10 pm – 10 nm', '< 10 pm'];
    var cols = [K.grey, K.teal, K.red, K.green, K.purple, K.blue, K.pink];
    var bw = 15 / 7, bars = [], bt = [], bl = [];
    for (i = 0; i < 7; i++) {
      var x0 = -7.5 + bw * i;
      bars.push(S.polygon([[x0 + 0.05, 1.2], [x0 + bw - 0.05, 1.2], [x0 + bw - 0.05, 0.3], [x0 + 0.05, 0.3]], { color: cols[i], fill: cols[i], fillOpacity: 0.45, width: 2 }));
      bt.push(S.text([x0 + bw / 2, -0.15], names[i], { color: cols[i], size: 0.75 }));
      bl.push(S.text([x0 + bw / 2, 1.65], lams[i], { color: K.muted, size: 0.6 }));
    }
    var dirA = S.arrow([-7.5, -1.2], [7.5, -1.2], { color: K.yellow, width: 2.5 });
    var dirT = S.text([0, -1.75], 'tần số $f$ và năng lượng photon tăng, bước sóng $\\lambda$ giảm', { color: K.yellow, size: 0.85 });
    var fG = c / 550e-9, EG = h * fG / qe, fX = c / 0.1e-9, EX = h * fX / qe / 1e3;
    var pg = S.tex([-3.7, -3.0], function () { return '550\\ \\text{nm}:\\ f = ' + sci(fG, 2) + '\\ \\text{Hz}'; }, { color: K.green, size: 0.9 });
    var pg2 = S.tex([-3.7, -3.9], 'E_{ph} = hf = ' + S.fmt(EG, 2) + '\\ \\text{eV}', { color: K.green, size: 0.95 });
    var px = S.tex([3.7, -3.0], '0{,}10\\ \\text{nm}:\\ f = ' + sci(fX, 2) + '\\ \\text{Hz}', { color: K.blue, size: 0.9 });
    var px2 = S.tex([3.7, -3.9], 'E_{ph} = ' + S.fmt(EX, 1) + '\\ \\text{keV}', { color: K.blue, size: 0.95 });
    var wave = [axis, cLab, Ecur, Bcur, Elab, Blab, lamSeg, lamLab].concat(Ear, Bar);

    S.step('Sóng điện từ có thể chạy trong chân không với tốc độ $c = 3{,}00\\cdot 10^{8}$ m/s. Ta vẽ nó đang chạy sang phải.',
      [S.create(axis), S.write(cLab, { delay: 0.6 })]);
    S.step('Thứ "dao động" là <b>điện trường</b> $\\vec E$: ở mỗi điểm nó đổi chiều, độ lớn nhịp nhàng, theo phương thẳng đứng.',
      [S.create(Ecur, { dur: 1.6 }), S.lag(Ear.map(function (a) { return S.create(a, { dur: 0.4 }); }), 0.05, 0.5), S.write(Elab, { delay: 0.5 })]);
    S.step('Cùng lúc đó <b>từ trường</b> $\\vec B$ cũng dao động, theo phương <b>vuông góc</b> với $\\vec E$ và với phương truyền (vẽ phối cảnh, hướng ra phía người xem).',
      [S.create(Bcur, { dur: 1.6 }), S.lag(Bar.map(function (a) { return S.create(a, { dur: 0.4 }); }), 0.05, 0.5), S.write(Blab, { delay: 0.5 })]);
    S.step('Cho sóng chạy: $\\vec E$ và $\\vec B$ luôn <b>cùng pha</b>, cùng cực đại, cùng bằng $0$ một lúc. Hai trường tự "nuôi" nhau nên không cần môi trường.',
      [S.set(ph, { v: 4 * Math.PI }, { dur: 5, ease: 'linear' })], { wait: 0.3 });
    S.step('Khoảng giữa hai đỉnh liên tiếp là <b>bước sóng</b> $\\lambda$; mỗi giây có $f$ đỉnh đi qua. Vậy $c = \\lambda f$.',
      [S.create(lamSeg), S.write(lamLab, { delay: 0.5 }), S.write(form, { delay: 1.2 })]);
    S.step('Mọi sóng điện từ đều có cùng $c$ và chỉ khác $\\lambda$ (hay $f$). Xếp theo bước sóng giảm dần ta được <b>thang phổ điện từ</b>.',
      [S.fadeOut(wave.concat([form]), { dur: 0.6 }), S.lag(bars.map(function (b) { return S.create(b, { dur: 0.6 }); }), 0.2, 0.7),
       S.lag(bt.map(function (b) { return S.write(b); }), 0.2, 1.0), S.lag(bl.map(function (b) { return S.fadeIn(b); }), 0.2, 1.2), S.create(dirA, { delay: 2.6 }), S.write(dirT, { delay: 3 })]);
    S.step('Ánh sáng nhìn thấy chỉ là một dải rất hẹp, $400$ – $700$ nm. Màu do <b>tần số</b> quyết định.',
      [S.indicate(bars[3], { dur: 1.2 }), S.indicate(bt[3], { delay: 0.2 })]);
    S.step('Mỗi photon mang năng lượng $E = hf = hc/\\lambda$. Tia X ($0{,}10$ nm) có photon mạnh gấp ' + S.fmt(550 / 0.1, 0) + ' lần photon ánh sáng lục ($550$ nm): đủ sức ion hóa, nên nguy hiểm.',
      [S.write(pg), S.write(pg2, { delay: 0.5 }), S.write(px, { delay: 1.5 }), S.write(px2, { delay: 2 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> $\\vec E \\perp \\vec B \\perp$ phương truyền, cùng pha; $c = \\lambda f$ trong chân không; $v = c/n$ trong môi trường (tần số giữ nguyên); $E_{ph} = hf$.',
      [S.indicate(dirA, { dur: 1.2 }), S.indicate(px2, { delay: 0.5 }), S.indicate(pg2, { delay: 0.8 })], { wait: 1.5 });
  }
});
