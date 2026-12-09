/* Hoạt hình ch08 bài 3: hộp không nắp cắt từ tấm bìa vuông cạnh 12 cm: V(x) = x(12 − 2x)², cực đại tại x = 2 */
GeoAnim.register('ch08_hop_khong_nap', {
  bbox: [-0.8, 8.6, 15.2, -1.4],
  build: function (S, K) {
    var V = function (x) { return x * (12 - 2 * x) * (12 - 2 * x); };
    var sc = 0.5, gx = 8, gy = 1, vs = 1 / 22;          // tấm bìa: tỉ lệ 0,5; đồ thị: gốc (8 ; 1)
    var X = S.value(2), Tr = S.value(0);
    var s = function () { return X.s.v * sc; };
    var sheet = S.polygon([[0, 1], [6, 1], [6, 7], [0, 7]], { color: K.white, width: 2.5, fill: K.white, fillOpacity: 0.06 });
    var base = S.polygon(function () { var q = s(); return [[q, 1 + q], [6 - q, 1 + q], [6 - q, 7 - q], [q, 7 - q]]; }, { color: K.teal, width: 2, fill: K.teal, fillOpacity: 0.4 });
    var cut = function (cx, cy) { return S.polygon(function () { var q = s(); var x0 = cx ? 6 - q : 0, y0 = cy ? 7 - q : 1; return [[x0, y0], [x0 + q, y0], [x0 + q, y0 + q], [x0, y0 + q]]; }, { color: K.red, width: 2, fill: K.red, fillOpacity: 0.5 }); };
    var cuts = [cut(0, 0), cut(1, 0), cut(0, 1), cut(1, 1)];
    var top = S.tex([3, 7.55], '12\\ \\text{cm}', { color: K.white, size: 0.8 });
    var xl = S.tex(function () { return [s() / 2, 1 + s() / 2]; }, 'x', { color: K.red, size: 0.75, visible: function () { return X.s.v > 0.9; } });
    var bl = S.tex([3, 0.3], function () { return '\\text{đáy } ' + S.fmt(12 - 2 * X.s.v, 1) + ' \\times ' + S.fmt(12 - 2 * X.s.v, 1) + ',\\ \\text{cao } ' + S.fmt(X.s.v, 1); }, { color: K.teal, size: 0.75 });
    var fm = S.tex([8.2, 8.0], 'V(x) = x\\,(12 - 2x)^2', { color: K.yellow, size: 0.9, anchor: 'left' });
    var ax = S.arrow([gx, gy], [gx + 6.8, gy], { color: K.muted, width: 2 });
    var ay = S.arrow([gx, gy], [gx, gy + 6.6], { color: K.muted, width: 2 });
    var tk = [2, 4, 6].map(function (k) { return S.tex([gx + k, 0.35], String(k), { color: K.muted, size: 0.7 }); });
    var xlab = S.tex([gx + 6.9, 0.35], 'x', { color: K.muted, size: 0.8 });
    var vlab = S.tex([gx - 0.5, 7.6], 'V', { color: K.muted, size: 0.8 });
    var curve = S.path(function () { var p = [], n = 80; for (var i = 0; i <= n; i++) { var x = Tr.s.v * i / n; p.push([gx + x, gy + V(x) * vs]); } return p; }, { color: K.blue, width: 3.5 });
    var dot = S.point(function () { return [gx + X.s.v, gy + V(X.s.v) * vs]; }, { color: K.orange, r: 6 });
    var drop = S.segment(function () { return [gx + X.s.v, gy]; }, function () { return [gx + X.s.v, gy + V(X.s.v) * vs]; }, { color: K.orange, width: 1.5, dash: 6 });
    var vv = S.tex([gx + 4.2, 6.1], function () { return 'V(' + S.fmt(X.s.v, 1) + ') = ' + S.fmt(V(X.s.v), 1); }, { color: K.orange, size: 0.8, anchor: 'left' });
    var M = S.point([gx + 2, gy + V(2) * vs], { color: K.yellow, r: 7 });
    var Ml = S.tex([gx + 2, gy + V(2) * vs + 0.65], 'x = 2,\\ V = ' + V(2), { color: K.yellow, size: 0.8 });
    var dv = S.tex([8.2, -0.6], 'V\'(x) = (12 - 2x)(12 - 6x) = 0 \\Rightarrow x = 2', { color: K.yellow, size: 0.75, anchor: 'left' });

    S.step('Một tấm bìa hình vuông cạnh $12\\ \\text{cm}$. Ta cắt bỏ bốn hình vuông nhỏ cạnh $x$ ở bốn góc rồi gấp lên thành một hộp không nắp.',
      [S.create(sheet, { dur: 1 }), S.fadeIn(top, { delay: 0.6 })]);
    S.step('Bốn góc bị cắt (đỏ) có cạnh $x$; phần còn lại (xanh ngọc) là đáy hộp, hình vuông cạnh $12 - 2x$, chiều cao hộp là $x$.',
      [S.create(cuts, { dur: 0.8 }), S.fadeIn(base, { delay: 0.5 }), S.fadeIn([xl, bl], { delay: 0.9 })]);
    S.step('Thể tích hộp: $V(x) = x\\,(12 - 2x)^2$, với $0 < x < 6$. Câu hỏi: chọn $x$ bằng bao nhiêu để $V$ lớn nhất?',
      [S.write(fm), S.create([ax, ay], { delay: 0.6 }), S.fadeIn([tk[0], tk[1], tk[2], xlab, vlab], { delay: 1 })]);
    S.step('Cho $x$ tăng từ $0$ đến $6$: hộp càng cao thì đáy càng hẹp. Điểm cam vạch ra đồ thị của $V$ — tăng lên, rồi giảm xuống.',
      [S.create(dot), S.show(drop), S.fadeIn(vv), S.set(X, { v: 0.2, dur: 0.01 }), S.set(X, { v: 5.8, dur: 6, ease: 'linear', delay: 0.3 }), S.set(Tr, { v: 5.8, dur: 6, ease: 'linear', delay: 0.3 }), S.show(curve)]);
    S.step('Đồ thị có một đỉnh. Tại đỉnh tiếp tuyến nằm ngang, tức $V\'(x) = 0$. Ta đưa $x$ về vị trí đỉnh.',
      [S.set(X, { v: 2, dur: 2.2, ease: 'inOut' })]);
    S.step('Tính: $V\'(x) = (12 - 2x)(12 - 6x) = 0$ cho $x = 6$ (hộp suy biến) hoặc $x = 2$. Vì $V\'$ đổi dấu từ $+$ sang $-$ tại $x = 2$, đó là cực đại.',
      [S.write(dv), S.create(M, { delay: 0.8 }), S.fadeIn(Ml, { delay: 1 })]);
    S.step('Kết luận: cắt $x = 2\\ \\text{cm}$ thì hộp đáy $8 \\times 8$, cao $2$, thể tích lớn nhất là $V = ' + V(2) + '\\ \\text{cm}^3$.',
      [S.indicate([M, Ml, bl], { color: K.yellow })], { wait: 1.5 });
  }
});
