/* Hoạt hình ch14 bài 2: số cọc sơ bộ nc = k·N/Qa, bố trí 4 cọc cách 3D, phản lực cọc P = (N+W)/n ± M·x/Σx² ≤ Qa */
GeoAnim.register('ch14_so_bo_coc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var N = 700, Qa = 420, W = 1.1 * 25 * 1.25 * 1.25 * 0.8, base = (N + W) / 4, sx2 = 4 * 0.375 * 0.375;
    var tM = S.value(0);
    function dP() { return tM.s.v * 0.375 / sx2; }
    function Pr(sgn) { return base + sgn * dP(); }
    function stat(v) { return v < 0 ? K.orange : (v > Qa ? K.red : K.green); }
    // ---- 1. số cọc sơ bộ ----
    var sk = 0.0075, bx = -7.7;
    var load = S.polygon(rect(bx, 2.0, bx + 1.4 * N * sk, 2.6), { color: K.red, fill: K.red, fillOpacity: 0.4, width: 2 });
    var loadT = S.tex([bx + 1.4 * N * sk + 0.1, 2.3], '1{,}4\\cdot 700=980\\ \\text{kN}', { color: K.red, size: 0.85, anchor: 'left' });
    var blk = [0, 1, 2].map(function (i) {
      var w = (i < 2 ? Qa : 980 - 840) * sk;
      return S.polygon(rect(bx + i * Qa * sk, 0.8, bx + i * Qa * sk + w, 1.4), { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2 });
    });
    var blkF = S.polygon(rect(bx + 2 * Qa * sk, 0.8, bx + 3 * Qa * sk, 1.4), { color: K.blue, width: 2, dash: 6, fillOpacity: 0 });
    var blkT = S.tex([1.95, 1.1], 'Q_a=420\\ \\text{kN mỗi cọc}', { color: K.blue, size: 0.85, anchor: 'left' });
    var ncT = S.tex([-2.3, -1.0], 'n_c=\\dfrac{kN}{Q_a}=\\dfrac{1{,}4\\cdot700}{420}\\approx ' + S.fmt(1.4 * 700 / 420, 2) + '\\ \\Rightarrow\\ 4\\ \\text{cọc}', { color: K.yellow, size: 1.3 });
    // ---- 2. mặt bằng đài 4 cọc (1 m = 4 đơn vị) ----
    var C = [-3.6, -0.9], u = 4;
    var cap = S.polygon(rect(C[0] - 2.5, C[1] - 2.5, C[0] + 2.5, C[1] + 2.5), { color: K.grey, fill: K.grey, fillOpacity: 0.12, width: 2.5 });
    var col = S.polygon(rect(C[0] - 0.4, C[1] - 0.4, C[0] + 0.4, C[1] + 0.4), { color: K.white, fill: K.white, fillOpacity: 0.3, width: 2.5 });
    var pp = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(function (s) { return [C[0] + 1.5 * s[0], C[1] + 1.5 * s[1], s[0]]; });
    var cols3 = [K.green, K.red, K.orange];
    function tri(mk, getV) {
      return cols3.map(function (c) { return mk({ color: c, fill: c, fillOpacity: 0.4, width: 3, visible: function () { return stat(getV()) === c; } }); });
    }
    var piles = pp.map(function (p) { return tri(function (o) { return S.circle([p[0], p[1]], 0.5, o); }, function () { return Pr(p[2]); }); });
    var pnum = pp.map(function (p) {
      return S.tex([p[0], p[1]], function () { return S.fmt(Pr(p[2]), 0); }, { color: K.white, size: 0.8 });
    });
    var yd = C[1] - 3.1;
    var dim1 = [S.segment([C[0] - 1.5, yd], [C[0] + 1.5, yd], { color: K.white, width: 2 }), S.segment([C[0] - 1.5, yd - 0.15], [C[0] - 1.5, yd + 0.15], { color: K.white, width: 2 }), S.segment([C[0] + 1.5, yd - 0.15], [C[0] + 1.5, yd + 0.15], { color: K.white, width: 2 })];
    var dimT = S.tex([C[0], yd - 0.5], '0{,}75\\ \\text{m}=3D\\ (D=250)', { size: 0.8 });
    var capT = S.tex([C[0], C[1] + 2.95], 'đài\\ 1{,}25\\times1{,}25\\ \\text{m}', { color: K.muted, size: 0.8 });
    var axis = S.segment([C[0], C[1] - 2.7], [C[0], C[1] + 2.7], { color: K.muted, width: 1.5, dash: 6 });
    // ---- bảng phản lực ----
    var by = -1.0, ks = 0.0075, cx1 = 4.1, cx2 = 6.1;
    var barL = tri(function (o) { return S.polygon(function () { return rect(cx1 - 0.5, by, cx1 + 0.5, by + Pr(-1) * ks); }, o); }, function () { return Pr(-1); });
    var barR = tri(function (o) { return S.polygon(function () { return rect(cx2 - 0.5, by, cx2 + 0.5, by + Pr(1) * ks); }, o); }, function () { return Pr(1); });
    var base0 = S.segment([3.2, by], [7.2, by], { color: K.white, width: 2 });
    var qline = S.segment([3.2, by + Qa * ks], [7.2, by + Qa * ks], { color: K.white, width: 2, dash: 7 });
    var qT = S.tex([3.2, by + Qa * ks + 0.35], 'Q_a=420', { size: 0.8, anchor: 'left' });
    var vL = S.tex([cx1, -3.1], function () { return S.fmt(Pr(-1), 0); }, { color: function () { return stat(Pr(-1)); }, size: 0.95 });
    var vR = S.tex([cx2, -3.1], function () { return S.fmt(Pr(1), 0); }, { color: function () { return stat(Pr(1)); }, size: 0.95 });
    var unit = S.text([5.1, -3.85], 'phản lực cọc P (kN)', { color: K.muted, size: 0.7 });
    var mT = S.tex([5.1, -4.5], function () { return 'M=' + S.fmt(tM.s.v, 0) + '\\ \\text{kN}\\cdot\\text{m}'; }, { color: K.yellow, size: 0.95 });
    var fP = S.tex([4.7, 4.3], 'P_i=\\dfrac{N+W}{n}\\pm\\dfrac{M\\,x_i}{\\sum x_i^2}', { color: K.white, size: 0.95 });
    var rowT = S.tex([5.1, 3.45], 'W=' + S.fmt(W, 1) + ';\\ (N+W)/4=' + S.fmt(base, 1) + '\\ \\text{kN}', { color: K.muted, size: 0.7 });

    S.step('Cột chịu $N=700$ kN, mỗi cọc chịu $Q_a=420$ kN. Nhân hệ số $k=1{,}4$: cần chịu 980 kN, tức hơn hai cọc nên phải dùng 3, rồi chọn <b>4 cọc</b> cho dễ bố trí.',
      [S.create(load, { dur: 1.2 }), S.write(loadT, { delay: 1 }), S.lag(blk.map(function (b) { return S.create(b); }), 0.5, 1.3), S.create(blkF, { delay: 1.8 }), S.write(blkT, { delay: 2.4 }), S.write(ncT, { delay: 2.8 })], { wait: 2.5 });
    S.step('Xem mặt bằng đài 4 cọc: tim cọc cách nhau <b>3D = 0,75 m</b> (khỏi xét thêm hiệu ứng nhóm), đài vuông 1,25 m, cột ở đúng tâm nhóm cọc.',
      [S.fadeOut([load, loadT, blk, blkF, blkT, ncT]), S.create(cap, { delay: 0.5 }), S.create(axis, { delay: 0.8 }), S.lag(piles.map(function (p) { return S.create(p); }), 0.25, 1), S.create(col, { delay: 1.8 }), S.create([dim1, dimT, capT], { delay: 2.2 })], { wait: 1 });
    S.step('Cột đúng tâm, không có moment: đài cứng chia đều, mỗi cọc nhận $P=(N+W)/4=' + S.fmt(base, 1) + '$ kN, nhỏ hơn $Q_a=420$ kN: đạt.',
      [S.write(fP), S.create(rowT, { delay: 0.5 }), S.create([base0, qline], { delay: 0.5 }), S.create([barL, barR], { delay: 0.8 }), S.write(qT, { delay: 1 }), S.write([pnum, vL, vR], { delay: 1.2 }), S.write(mT, { delay: 1.3 })], { wait: 1 });
    S.step('Thêm moment $M$ (cột lệch tâm, gió…): cọc bên phải bị ép thêm, bên trái bị giảm. $\\Delta P=\\dfrac{M\\cdot0{,}375}{0{,}5625}$. Với $M=150$ kN·m, $\\Delta P=100$ kN: vẫn đạt.',
      [S.set(tM, { v: 150 }, { dur: 2.5 }), S.indicate(mT, { delay: 0.3 })], { wait: 2.5 });
    S.step('Tăng $M$ lên 525 kN·m: cọc phải vượt $Q_a$ (đỏ), cọc trái âm nghĩa là bị <b>kéo</b> (cam). Cọc ép không chịu kéo tốt: không chấp nhận được, phải khử moment.',
      [S.set(tM, { v: 525 }, { dur: 3.5 })], { wait: 1.5 });
    S.step('Điều kiện đạt: $P_{max}\\le Q_a$ và $P_{min}\\ge0$. Giảm moment (dầm móng, bài sau), phản lực trở lại vùng an toàn. Khi có gió, $Q_a$ được tăng 20%.',
      [S.set(tM, { v: 150 }, { dur: 2.5 }), S.indicate(fP, { delay: 2.8 }), S.indicate(qT, { delay: 2.8 })], { wait: 2.5 });
  }
});
