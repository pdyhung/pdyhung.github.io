/* Hoạt hình ch17 bài 5: y = (3x+7)/(x+2) = 3 + 1/(x+2): hypebol y = 1/x tịnh tiến; rồi mô hình cùng làm việc t = ab/(a+b) */
GeoAnim.register('ch17_do_thi_mo_hinh', {
  bbox: [-6.2, 5.2, 11.8, -4.8],
  build: function (S, K) {
    var bg = K.bg || '#0f1117';
    var f = function (x) { return (3 * x + 7) / (x + 2); };
    var ax = S.segment([-5.6, 0], [5.6, 0], { color: K.grey, width: 1.5, show: true });
    var ay = S.segment([0, -4.4], [0, 4.8], { color: K.grey, width: 1.5, show: true });
    var h = S.value(0), k = S.value(0);
    function branch(sign) {
      return function () {
        var pts = [], u;
        for (var i = 0; i <= 120; i++) {
          u = 0.04 * Math.pow(1.045, i);
          var x = h.s.v + sign * u, y = k.s.v + sign / u;
          if (y > -4.4 && y < 4.8 && x > -5.6 && x < 5.6) pts.push([x, y]);
        }
        return pts;
      };
    }
    var cR = S.polyline(branch(1), { color: K.blue, width: 3 });
    var cL = S.polyline(branch(-1), { color: K.blue, width: 3 });
    var vA = S.line(function () { return [h.s.v, -1]; }, function () { return [h.s.v, 1]; }, { color: K.red, dash: 8, width: 2 });
    var hA = S.segment(function () { return [-5.6, k.s.v]; }, function () { return [5.6, k.s.v]; }, { color: K.purple, dash: 8, width: 2 });
    var T0 = S.tex([9, 3.9], function () { return 'y=\\dfrac1{x' + (h.s.v < -0.01 ? '+' + S.fmt(-h.s.v, 0) : '') + '}' + (k.s.v > 0.01 ? '+' + S.fmt(k.s.v, 0) : ''); }, { size: 1.1, color: K.blue });
    var D1 = S.tex([9, 2.4], '\\dfrac{3x+7}{x+2}=\\dfrac{3(x+2)+1}{x+2}', { size: 0.95 });
    var D2 = S.tex([9, 1.0], '=\\textcolor{' + K.purple + '}{3}+\\dfrac{1}{x+\\textcolor{' + K.red + '}{2}}', { size: 1.1 });
    var vl = S.tex([-3.6, -3.9], 'x=-2', { color: K.red, size: 0.9 });
    var hl = S.tex([4.4, 3.6], 'y=3', { color: K.purple, size: 0.9 });
    var xv = S.value(-0.6);
    var P = S.point(function () { return [xv.s.v, f(xv.s.v)]; }, { color: K.orange, r: 6 });
    var R1 = S.tex([9, -0.6], function () { var x = xv.s.v; return 'x=' + S.fmt(x, 1) + ':\\ \\dfrac{3x+7}{x+2}=' + S.fmt(f(x), 2); }, { color: K.orange, size: 0.8 });
    var R2 = S.tex([9, -1.9], function () { var x = xv.s.v; return '3+\\dfrac1{x+2}=' + S.fmt(3 + 1 / (x + 2), 2); }, { color: K.yellow, size: 0.9 });
    var yi = S.point([0, f(0)], { color: K.orange, r: 6, label: '(0;\\,' + S.fmt(f(0), 2) + ')', labelDir: [0.3, 0.45] });
    var zr = S.point([-7 / 3, 0], { color: K.green, r: 6, label: '-\\dfrac73', labelDir: [-0.3, -0.75] });
    var Z = S.tex([9, -3.1], '\\text{cắt Oy: }f(0)=\\dfrac72;\\ \\text{cắt Ox: }x=-\\dfrac73', { size: 0.75, color: K.green });
    var ln = S.polyline([[0, 0], [5.4, 5.4 / 3]], { color: K.green, width: 3 });
    var g1 = S.tex([4.7, 0.5], 'y=\\dfrac t4+\\dfrac t{12}', { color: K.green, size: 0.85 });
    var one = S.segment([-5.6, 1], [5.6, 1], { color: K.yellow, dash: 8, width: 2 });
    var o1 = S.tex([-0.5, 1], '1', { color: K.yellow, size: 0.9 });
    var cp = S.point([3, 1], { color: K.yellow, r: 7, label: 't=3', labelDir: [0.1, 0.8] });
    var dn = S.segment([3, 0], [3, 1], { color: K.yellow, dash: 6, width: 2 });
    var M1 = S.tex([9, 3.5], '\\dfrac{t}{4}+\\dfrac{t}{12}=1', { size: 1.1 });
    var M2 = S.tex([9, 2.0], 't=\\dfrac{4\\cdot12}{4+12}=' + S.fmt(4 * 12 / (4 + 12), 0) + '\\ \\text{(giờ)}', { size: 1.0, color: K.yellow });
    var fin = [S.tex([9, 2.2], 'y=\\dfrac{ax+b}{cx+d}', { size: 1.0, color: K.white }), S.tex([9, 0.6], 'x=-\\dfrac dc,\\ \\ y=\\dfrac ac', { size: 1.0, color: K.yellow })];

    S.step('Bắt đầu từ hypebol quen thuộc $y=\\dfrac1x$. Nó có hai tiệm cận là hai trục tọa độ.',
      [S.create([cR, cL], { dur: 1.6 }), S.create([vA, hA], { delay: 0.8 }), S.write(T0, { delay: 1 })]);
    S.step('Biểu thức $\\dfrac{3x+7}{x+2}$ trông khác, nhưng chia đa thức cho thấy cấu trúc: <b>hằng số $3$ cộng phần tiến về $0$</b>: $3+\\dfrac1{x+2}$.',
      [S.write(D1), S.write(D2, { delay: 1.4 })]);
    S.step('Thay $x$ bằng $x+2$: đồ thị tịnh tiến sang <b>trái 2 đơn vị</b>, tiệm cận đứng dời về $x=-2$.',
      [S.set(h, { v: -2, dur: 2, ease: 'inOut' }), S.write(vl, { delay: 1.8 })]);
    S.step('Cộng thêm $3$: đồ thị tịnh tiến <b>lên trên 3 đơn vị</b>, tiệm cận ngang dời về $y=3$.',
      [S.set(k, { v: 3, dur: 2, ease: 'inOut' }), S.write(hl, { delay: 1.8 })]);
    S.step('Kiểm tra bằng số: kéo điểm cam, hai cách viết luôn cho cùng giá trị. Gần $x=-2$ giá trị vọt lên vô hạn; ở xa, tiến sát $3$.',
      [S.fadeIn([P, R1, R2]), S.set(xv, { v: -1.7, dur: 2.2, delay: 0.5, ease: 'inOut' }), S.set(xv, { v: 5, dur: 3, delay: 3, ease: 'inOut' })], { wait: 0.8 });
    S.step('Hai điểm cắt trục: $f(0)=\\dfrac72$ trên Oy; $3x+7=0$ cho $x=-\\dfrac73$ trên Ox. Đủ để phác họa đồ thị.',
      [S.fadeOut([P, R1, R2, D1], { dur: 0.4 }), S.create([yi, zr], { delay: 0.5 }), S.write(Z, { delay: 1.2 })]);
    S.step('Mô hình hóa: vòi A đầy bể sau $4$ giờ, vòi B sau $12$ giờ. Sau $t$ giờ cùng chảy được $\\dfrac t4+\\dfrac t{12}$ bể; khi đạt $1$ là đầy.',
      [S.fadeOut([cR, cL, vA, hA, yi, zr, vl, hl, Z, T0, D2], { dur: 0.5 }), S.create(ln, { delay: 0.7, dur: 1.4 }), S.write([M1, g1], { delay: 1.2 }), S.create(one, { delay: 1.8 })]);
    S.step('Đường xanh lá cắt $y=1$ tại $t=3$: tốc độ cộng lại, thời gian gộp là $t=\\dfrac{ab}{a+b}=3$ giờ, nhanh hơn cả hai vòi riêng.',
      [S.write(o1), S.create(dn), S.create(cp, { delay: 0.5 }), S.write(M2, { delay: 0.8 }), S.indicate(cp, { delay: 1.6 })]);
    S.step('<b>Tóm lại:</b> chia đa thức để thấy “hằng số + phần tiến về 0”: tiệm cận đứng $x=-\\dfrac dc$, tiệm cận ngang $y=\\dfrac ac$.',
      [S.fadeOut([M1, M2, g1, ln, one, o1, cp, dn], { dur: 0.4 }), S.write(fin, { delay: 0.5 }), S.indicate(fin, { delay: 1.4 })], { wait: 1.5 });
  }
});
