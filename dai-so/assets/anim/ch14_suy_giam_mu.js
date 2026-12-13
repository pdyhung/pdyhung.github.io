/* Hoạt hình ch14 bài 6: suy giảm mũ (thuốc giảm một nửa, xe mất giá 20%) và viết hàm mũ từ hai điểm */
GeoAnim.register('ch14_suy_giam_mu', {
  bbox: [-1.5, 5.2, 8.5, -0.9], axes: true,
  build: function (S, K) {
    // đồ thị vẽ theo đơn vị 100 (400 mg hiển thị là 4)
    var YT = 5.0;
    function curve(fn, x0, x1, n) { var a = []; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = fn(x); if (y <= YT) a.push([x, y]); } return a; }
    var bars = [], bl = [], i;
    for (i = 0; i < 4; i++) {
      var h = 4 * Math.pow(0.5, i);
      bars.push(S.polygon([[i - 0.3, 0], [i + 0.3, 0], [i + 0.3, h], [i - 0.3, h]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 }));
      bl.push(S.tex([i, h + 0.3], String(400 * Math.pow(0.5, i)), { color: K.white, size: 0.9 }));
    }
    var ht = S.tex([4.0, 4.4], '\\times\\tfrac12\\text{ mỗi ngày}', { color: K.blue, size: 0.95, anchor: 'left' });
    var Hf = function (x) { return 4 * Math.pow(0.5, x); };
    var hg = S.path(curve(Hf, 0, 7.5, 120), { color: K.blue, width: 3 });
    var asy = S.segment([-1.5, 0], [8.5, 0], { color: K.yellow, dash: 8, width: 2 });
    var asl = S.tex([6.8, 0.4], 'y=0', { color: K.yellow, size: 0.9 });
    var hf = S.tex([5.0, 3.5], 'y=400\\cdot 0{,}5^{t}', { color: K.blue, size: 1.05, anchor: 'left' });
    var Cf = function (x) { return 4 * Math.pow(0.8, x); };
    var cg = S.path(curve(Cf, 0, 7.5, 120), { color: K.orange, width: 3 });
    var cp = S.point([3, Cf(3)], { color: K.orange, r: 7 });
    var cf = S.tex([3.4, 4.2], 'V=400\\cdot 0{,}8^{t}', { color: K.orange, size: 1.05, anchor: 'left' });
    var cv = S.tex([3.4, 3.4], 'V(3)=400\\cdot 0{,}8^{3}=' + S.fmt(400 * Math.pow(0.8, 3), 1), { color: K.orange, size: 0.85, anchor: 'left' });
    var pa = S.point([0, 0.25], { color: K.green, r: 7, label: 'A', labelDir: [-0.4, 0.3] });
    var pb = S.point([3, 2.0], { color: K.green, r: 7, label: 'B', labelDir: [0.3, -0.4] });
    var bq = Math.cbrt(2.0 / 0.25);
    var bv = S.value(1);
    var Gf = S.path(function () { return curve(function (x) { return 0.25 * Math.pow(bv.s.v, x); }, 0, 7.5, 120); }, { color: K.green, width: 3.5 });
    var gt = S.tex([4.8, 4.5], function () { return 'y=25\\cdot ' + S.fmt(bv.s.v, 2) + '^{x}'; }, { color: K.green, size: 1.05, anchor: 'left' });
    var gb = S.tex([4.8, 3.6], '25b^{3}=200', { color: K.green, size: 1.0, anchor: 'left' });
    var gr = S.tex([4.8, 2.8], 'b^{3}=8\\;\\Rightarrow\\; b=' + Math.round(bq), { color: K.yellow, size: 1.05, anchor: 'left' });
    var s1 = S.tex([3.5, 4.5], '0<b<1:\\ \\text{suy giảm},\\quad b=1-\\tfrac{r}{100}', { color: K.yellow, size: 1.05 });
    var s2 = S.tex([3.5, 3.6], 'b>1:\\ \\text{tăng trưởng}', { color: K.green, size: 1.05 });
    var s3 = S.tex([3.5, 2.7], '2^{t+3}=8\\cdot 2^{t}', { color: K.blue, size: 1.05 });

    S.step('Viên thuốc $400$ mg, mỗi ngày cơ thể chỉ còn một nửa: $400$, $200$, $100$, $50$ mg.',
      [S.lag(S.create(bars, { dur: 0.6 }), 0.5), S.lag(S.fadeIn(bl, { shift: [0, 0.2] }), 0.5, 0.6), S.write(ht, { delay: 2.4 })]);
    S.step('Nối các đỉnh: đường cong <b>đi xuống</b>, nhanh lúc đầu rồi thoải dần về trục $Ox$ mà không bao giờ chạm.',
      [S.create(hg, { dur: 1.8 }), S.create(asy, { delay: 1.0 }), S.write(asl, { delay: 1.4 }), S.write(hf, { delay: 1.8 })]);
    S.step('Mất giá $20\\%$ mỗi năm nghĩa là còn $80\\%$: $b=1-0{,}2=0{,}8$. Xe $400$ triệu sau $3$ năm còn bao nhiêu?',
      [S.fadeOut([ht, hf].concat(bars, bl), { dur: 0.5 }), S.set(hg, { opacity: 0.3, dur: 0.5 }), S.create(cg, { delay: 0.5, dur: 1.4 }), S.write(cf, { delay: 1.2 }), S.create(cp, { delay: 2.0 }), S.write(cv, { delay: 2.3 })]);
    S.step('Viết hàm từ hai điểm: đồ thị qua $A(0;25)$ và $B(3;200)$. Thử tăng $b$ cho đến khi đường cong chạm $B$.',
      [S.fadeOut([cg, cp, cf, cv, hg, asy, asl], { dur: 0.5 }), S.fadeIn([pa, pb, Gf, gt], { delay: 0.6 }), S.write(gb, { delay: 1.0 }), S.set(bv, { v: bq, dur: 2.6, delay: 1.2, ease: 'inOut' })]);
    S.step('Từ $A$ có $a=25$; từ $B$ có $25b^{3}=200$, nên $b^{3}=8$ và $b=2$. Vậy $y=25\\cdot 2^{x}$.',
      [S.write(gr), S.indicate(gt, { delay: 0.8 }), S.indicate(pb, { delay: 1.0 })]);
    S.step('Tổng kết: $y=a\\cdot b^{x}$ suy giảm khi $0<b<1$; giảm $r\\%$ thì $b=1-\\tfrac{r}{100}$; $2^{t+3}=8\\cdot 2^{t}$.',
      [S.fadeOut([pa, pb, Gf, gt, gb, gr], { dur: 0.5 }), S.write(s1, { delay: 0.6 }), S.write(s2, { delay: 1.6 }), S.write(s3, { delay: 2.6 }), S.indicate(s1, { delay: 3.6 })], { wait: 1.2 });
  }
});
