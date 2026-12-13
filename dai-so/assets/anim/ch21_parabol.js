/* Hoạt hình ch21 bài 5: parabol là tập điểm cách đều tiêu điểm F và đường chuẩn d; x^2 = 4py */
GeoAnim.register('ch21_parabol', {
  bbox: [-8, 7.6, 8, -3.8],
  build: function (S, K) {
  var rad = Math.PI / 180;
  function nf(v) { return Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : S.fmt(v, 1); }
  function sh(v, n) { if (Math.abs(v) < 0.05) return n; return '(' + n + (v > 0 ? ' - ' : ' + ') + nf(Math.abs(v)) + ')'; }

    var tp = S.value(1), tx = S.value(3);
    function yy(x) { return x * x / (4 * tp.s.v); }
    var curve = S.path(function () { var m = Math.min(5.5, Math.sqrt(4 * tp.s.v * 7.3)), r = [], i; for (i = 0; i <= 120; i++) { var x = -m + 2 * m * i / 120; r.push([x, yy(x)]); } return r; }, { color: K.teal, width: 3.5 });
    var F = S.point(function () { return [0, tp.s.v]; }, { color: K.red, r: 6, label: 'F', labelDir: [0.45, 0.25] });
    var dl = S.segment(function () { return [-7.6, -tp.s.v]; }, function () { return [7.6, -tp.s.v]; }, { color: K.green, width: 3 });
    var dlab = S.tex(function () { return [6.9, -tp.s.v - 0.5]; }, 'd', { color: K.green, size: 0.95 });
    var V = S.point([0, 0], { color: K.white, r: 4, label: 'O', labelDir: [0.4, -0.5] });
    var M = S.point(function () { return [tx.s.v, yy(tx.s.v)]; }, { color: K.yellow, label: 'M', labelDir: [0.45, 0.2] });
    var D = S.point(function () { return [tx.s.v, -tp.s.v]; }, { color: K.green, r: 4 });
    var sF = S.segment(M, F, { color: K.orange, width: 3 }), sD = S.segment(M, D, { color: K.green, width: 3 });
    var dF = S.tex([-4.2, -2.8], function () { return 'MF = ' + S.fmt(Math.hypot(tx.s.v, yy(tx.s.v) - tp.s.v), 2); }, { color: K.orange, size: 0.95 });
    var dD = S.tex([3.4, -2.8], function () { return 'd(M,\\,d) = ' + S.fmt(yy(tx.s.v) + tp.s.v, 2); }, { color: K.green, size: 0.95 });
    var der = S.tex([0, -3.45], 'x^2 + (y-1)^2 = (y+1)^2 \\;\\Rightarrow\\; x^2 = 4y', { color: K.yellow, size: 0.95 });
    var gen = S.tex([0, -3.45], function () { return 'x^2 = 4p\\,y = ' + nf(4 * tp.s.v) + 'y \\quad (p = ' + nf(tp.s.v) + ')'; }, { color: K.yellow, size: 0.95 });

    S.step('Cho điểm $F(0;\\,1)$ gọi là <b>tiêu điểm</b> và đường thẳng $d: y = -1$ gọi là <b>đường chuẩn</b>. Đỉnh $O$ nằm chính giữa chúng.',
      [S.create(F), S.create(dl, { delay: 0.4, dur: 1.2 }), S.fadeIn(dlab, { delay: 1.2 }), S.create(V, { delay: 1.4 })]);
    S.step('Lấy điểm $M$ cách đều: khoảng cách tới $F$ bằng khoảng cách tới đường chuẩn $d$ (đoạn vuông góc $MD$).',
      [S.create([M, D]), S.create([sF, sD], { delay: 0.5 }), S.write([dF, dD], { delay: 0.9 })]);
    S.step('Cho $M$ di chuyển giữ nguyên tính chất cách đều: các vị trí của $M$ vạch nên một đường cong — <b>parabol</b>.',
      [S.create(curve, { dur: 1.6 }), S.set(tx, { v: -4 }, { dur: 2.2, delay: 1.6 }), S.set(tx, { v: 4.5 }, { dur: 3, delay: 3.9 }), S.set(tx, { v: 2 }, { dur: 1.5, delay: 7 })], { wait: 0.5 });
    S.step('Viết $MF = d(M,\\,d)$ theo tọa độ rồi bình phương: ta được phương trình $x^2 = 4y$.',
      [S.fadeOut([dF, dD], { dur: 0.4 }), S.write(der, { delay: 0.5 })]);
    S.step('Đổi $p$ là khoảng cách từ đỉnh tới tiêu điểm: tiêu điểm đi lên, đường chuẩn đi xuống, parabol “xòe” rộng hơn. Phương trình là $x^2 = 4py$.',
      [S.fadeOut(der, { dur: 0.4 }), S.write(gen, { delay: 0.5 }), S.set(tp, { v: 2 }, { dur: 3, delay: 0.6 })]);
    S.step('Tóm lại: parabol là tập hợp các điểm <b>cách đều tiêu điểm $F$ và đường chuẩn $d$</b>; đỉnh nằm giữa $F$ và $d$.',
      [S.fadeIn([dF, dD], { dur: 0.4 }), S.indicate(sF), S.indicate(sD, { delay: 0.3 }), S.indicate(gen, { delay: 0.8 })], { wait: 1.5 });
  }
});
