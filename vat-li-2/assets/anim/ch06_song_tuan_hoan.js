/* Hoạt hình ch06 bài 2: sóng tuần hoàn, A, lambda, T, f, v = lambda f, năng lượng ~ A^2 */
GeoAnim.register('ch06_song_tuan_hoan', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var y0 = 0.4, V = 340;                       /* v = 340 m/s (sóng âm trong không khí) */
    var A = S.value(1.5), L = S.value(4), ph = S.value(0);
    function Y(x) { return y0 + A.s.v * Math.sin(2 * Math.PI * (ph.s.v - x / L.s.v)); }
    function curve(f) { return function () { var a = [], n = 220; for (var i = 0; i <= n; i++) { var x = -7.2 + 14.4 * i / n; a.push([x, f(x)]); } return a; }; }
    function out(a) { return S.fadeOut(a, { dur: 0.6 }); }
    var axis = S.segment([-7.6, y0], [7.6, y0], { color: K.grey, width: 1.5 });
    var wave = S.path(curve(Y), { color: K.blue, width: 4 });
    /* biên độ và bước sóng (L = 4, A = 1,5, ph = 0: đỉnh tại x = -1 và x = 3) */
    var aArr = S.arrow([-1, y0], [-1, y0 + 1.5], { color: K.green, width: 3.5 });
    var aLab = S.tex([-1.6, y0 + 0.75], 'A', { color: K.green });
    var lArr1 = S.arrow([-1, y0 + 2.6], [3, y0 + 2.6], { color: K.orange, width: 3 });
    var lArr2 = S.arrow([3, y0 + 2.6], [-1, y0 + 2.6], { color: K.orange, width: 3 });
    var d1 = S.segment([-1, y0 + 1.6], [-1, y0 + 2.9], { color: K.orange, width: 1.5, dash: 6 });
    var d2 = S.segment([3, y0 + 1.6], [3, y0 + 2.9], { color: K.orange, width: 1.5, dash: 6 });
    var lLab = S.tex([1, y0 + 3.3], '\\lambda', { color: K.orange });
    /* điểm dao động tại chỗ và đỉnh sóng đi tới */
    var pt = S.point(function () { return [1, Y(1)]; }, { color: K.yellow, r: 8 });
    var ptTxt = S.text([5.2, -2.1], 'điểm vàng: một chu kì $T$ = một dao động toàn phần', { color: K.yellow, size: 0.85 });
    var crest = S.point(function () { return [L.s.v * (ph.s.v - 0.25), y0 + A.s.v]; }, { color: K.red, r: 8 });
    var trail = S.segment([-1, y0 - 2.2], [3, y0 - 2.2], { color: K.red, width: 3 });
    var trL = S.tex([1, y0 - 2.7], '\\lambda\\ \\text{trong đúng một chu kì } T', { color: K.red, size: 0.9 });
    var vv = S.tex([0, -4.2], 'v=\\dfrac{\\lambda}{T}=\\lambda f', { color: K.yellow, size: 1.1 });
    /* đổi tần số / biên độ */
    var dyn = S.tex([0, -3.0], function () {
      var f = 440 * 4 / L.s.v; return 'f=' + S.fmt(f, 0) + '\\ \\text{Hz}\\ \\Rightarrow\\ \\lambda=\\dfrac{v}{f}=' + S.fmt(V / f, 2) + '\\ \\text{m}'; }, { color: K.blue });
    var dynE = S.tex([0, -3.0], function () { var r = Math.pow(A.s.v / 1.5, 2); return 'A=' + S.fmt(A.s.v, 2) + '\\ \\Rightarrow\\ \\dfrac{E}{E_0}=\\Big(\\dfrac{A}{1{,}5}\\Big)^2=' + S.fmt(r, 2); }, { color: K.green });
    var eq = S.tex([0, -3.0], 'y=A\\sin\\!\\Big[2\\pi\\Big(\\dfrac{t}{T}-\\dfrac{x}{\\lambda}\\Big)\\Big]', { color: K.white, size: 1.1 });

    S.step('Chụp một «ảnh» của sóng trên dây đàn: đường cong hình sin lan dọc theo trục $x$.',
      [S.create(axis), S.create(wave, { dur: 2, delay: 0.4 })]);
    S.step('Độ lệch cực đại khỏi vị trí cân bằng là <b>biên độ</b> $A$. Khoảng cách giữa hai đỉnh liên tiếp là <b>bước sóng</b> $\\lambda$.',
      [S.create(aArr), S.write(aLab, { delay: 0.5 }), S.create([d1, d2], { delay: 1 }), S.create([lArr1, lArr2], { delay: 1.4 }), S.write(lLab, { delay: 1.8 })], { wait: 0.8 });
    S.step('Cho sóng chạy: mỗi phần tử chỉ <b>lên xuống tại chỗ</b>. Thời gian một dao động toàn phần là <b>chu kì</b> $T$, và $f = 1/T$.',
      [out([aArr, aLab, lArr1, lArr2, d1, d2, lLab]), S.create(pt, { delay: 0.5 }), S.fadeIn(ptTxt, { delay: 0.8 }), S.set(ph, { v: 2 }, { dur: 5, delay: 1.2, ease: 'linear' })], { wait: 0.5 });
    S.step('Theo dõi một <b>đỉnh sóng</b>: trong đúng một chu kì $T$ nó đi được đúng một bước sóng $\\lambda$. Vậy $v = \\lambda / T = \\lambda f$.',
      [out([pt, ptTxt]), S.set(ph, { v: 0 }, { dur: 0.5 }), S.create(crest, { delay: 0.7 }), S.set(ph, { v: 1 }, { dur: 4, delay: 1.2, ease: 'linear' }), S.create(trail, { delay: 1.2, dur: 4 }), S.write(trL, { delay: 5 }), S.write(vv, { delay: 5.3 })], { wait: 0.8 });
    S.step('Nâng tần số lên gấp đôi ($440 \\to 880$ Hz) mà $v$ không đổi: bước sóng <b>ngắn lại một nửa</b>. Nốt cao có bước sóng ngắn.',
      [out([crest, trail, trL]), S.write(dyn, { delay: 0.5 }), S.set(L, { v: 2 }, { dur: 2.5, delay: 1 }), S.set(ph, { v: 3 }, { dur: 4, delay: 0.8, ease: 'linear' })], { wait: 0.8 });
    S.step('Gảy mạnh hơn: <b>biên độ</b> tăng, âm to hơn. Năng lượng sóng tỉ lệ với $A^2$.',
      [out(dyn), S.write(dynE, { delay: 0.7 }), S.set(A, { v: 0.7 }, { dur: 1.5, delay: 1 }), S.set(A, { v: 3 }, { dur: 2.5, delay: 3.2 })], { wait: 0.8 });
    S.step('Gộp lại: điểm $x$ nhận dao động của nguồn chậm đi $x/v$, nên có <b>phương trình sóng</b>:',
      [out(dynE), S.set(A, { v: 1.5 }, { dur: 1.2 }), S.set(L, { v: 4 }, { dur: 1.2 }), S.write(eq, { delay: 0.8 }), S.indicate(eq, { delay: 2.2 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> $A$ quyết định độ to, $f$ quyết định độ cao; $\\lambda = v/f$, $v$ do môi trường quyết định.',
      [S.indicate(vv, { dur: 1.2 })], { wait: 1.5 });
  }
});
