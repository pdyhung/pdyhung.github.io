/* Hoạt hình ch07 bài 4: tìm tập xác định — rà các giá trị bị cấm của căn và mẫu */
GeoAnim.register('ch07_tim_tap_xac_dinh', {
  bbox: [-7, 5, 9, -4], axes: 'numbers',
  build: function (S, K) {
    var bg = K.bg || '#0f1117';
    var f = function (x) { return Math.sqrt(x - 3); };
    var tx = S.value(6);
    var ok = function () { return tx.s.v >= 3; };
    var ftex = S.tex([-6.5, 4.1], 'f(x) = \\sqrt{x - 3}', { color: K.blue, size: 1.1, anchor: 'left' });
    var g = S.graph(f, 3, 9, { color: K.blue, width: 3 });
    var X = S.point(function () { return [tx.s.v, 0]; }, { color: function () { return ok() ? K.green : K.red; }, r: 6 });
    var P = S.point(function () { return [tx.s.v, f(Math.max(3, tx.s.v))]; }, { color: K.yellow, r: 6, visible: ok });
    var dv = S.segment(function () { return [tx.s.v, 0]; }, function () { return [tx.s.v, ok() ? f(tx.s.v) : 0]; }, { color: K.orange, dash: 6, width: 2, visible: ok });
    var v1 = S.tex([-6.5, 3.0], function () { return 'x = ' + S.fmt(tx.s.v, 1) + '\\Rightarrow f(x) = ' + S.fmt(f(Math.max(3, tx.s.v)), 2); }, { color: K.white, size: 0.95, anchor: 'left', visible: ok });
    var v2 = S.tex([-6.5, 3.0], function () { return 'x = ' + S.fmt(tx.s.v, 1) + '\\Rightarrow \\sqrt{' + S.fmt(tx.s.v - 3, 1) + '}\\ \\text{không là số thực}'; }, { color: K.red, size: 0.95, anchor: 'left', visible: function () { return !ok(); } });
    var bad = S.segment([-7, 0], [3, 0], { color: K.red, width: 7 });
    var good = S.segment([3, 0], [9, 0], { color: K.green, width: 7 });
    var d3 = S.point([3, 0], { color: K.green, r: 7 });
    var c1 = S.tex([-6.5, 1.8], 'x - 3 \\ge 0 \\iff x \\ge 3', { color: K.yellow, size: 1, anchor: 'left' });
    var D1 = S.tex([-6.5, -1.6], 'D = [3;\\ +\\infty)', { color: K.green, size: 1.15, anchor: 'left' });

    var h = function (x) { return 1 / (x - 2); };
    var t2 = S.value(5);
    var htex = S.tex([-6.5, 4.1], 'f(x) = \\dfrac{1}{x - 2}', { color: K.blue, size: 1.1, anchor: 'left' });
    var hl = S.graph(h, -6.5, 1.75, { color: K.blue, width: 3 });
    var hr = S.graph(h, 2.25, 9, { color: K.blue, width: 3 });
    var asy = S.segment([2, -4], [2, 5], { color: K.red, dash: 8, width: 2 });
    var near = function () { return Math.abs(t2.s.v - 2) > 0.26; };
    var P2 = S.point(function () { return [t2.s.v, Math.abs(t2.s.v - 2) > 0.01 ? h(t2.s.v) : 0]; }, { color: K.yellow, r: 6, visible: near });
    var X2 = S.point(function () { return [t2.s.v, 0]; }, { color: K.orange, r: 6 });
    var w1 = S.tex([-6.5, 3.0], function () { return 'x = ' + S.fmt(t2.s.v, 2) + '\\Rightarrow f(x) = \\dfrac{1}{' + S.fmt(t2.s.v - 2, 2) + '}'; }, { color: K.white, size: 0.95, anchor: 'left', visible: function () { return Math.abs(t2.s.v - 2) > 0.02; } });
    var w2 = S.tex([-6.5, 3.0], 'x = 2 \\Rightarrow \\dfrac{1}{0}\\ \\text{không chia được}', { color: K.red, size: 0.95, anchor: 'left', visible: function () { return Math.abs(t2.s.v - 2) <= 0.02; } });
    var c2 = S.tex([-6.5, 1.8], 'x - 2 \\ne 0 \\iff x \\ne 2', { color: K.yellow, size: 1, anchor: 'left' });
    var D2 = S.tex([-6.5, -1.6], 'D = \\mathbb{R} \\setminus \\{2\\}', { color: K.green, size: 1.15, anchor: 'left' });
    var gL = S.segment([-7, 0], [2, 0], { color: K.green, width: 7 });
    var gR = S.segment([2, 0], [9, 0], { color: K.green, width: 7 });
    var hole2 = S.circle([2, 0], 0.13, { color: K.red, fill: bg, fillOpacity: 1, width: 3 });

    var k = function (x) { return Math.sqrt(x + 4) / (x - 1); };
    var pl = [], pr = [];
    for (var i = 0; i <= 120; i++) { var xx = -4 + 4.47 * i / 120; pl.push([xx, k(xx)]); }
    for (var j = 0; j <= 160; j++) { var x2 = 1.62 + 7.38 * j / 160; pr.push([x2, k(x2)]); }
    var kl = S.path(pl, { color: K.blue, width: 3 });
    var kr = S.path(pr, { color: K.blue, width: 3 });
    var ktex = S.tex([-6.5, 4.1], 'f(x) = \\dfrac{\\sqrt{x + 4}}{x - 1}', { color: K.blue, size: 1.1, anchor: 'left' });
    var asy1 = S.segment([1, -4], [1, 5], { color: K.red, dash: 8, width: 2 });
    var kc1 = S.tex([-6.5, 2.7], '\\text{căn: } x + 4 \\ge 0 \\iff x \\ge -4', { color: K.orange, size: 0.95, anchor: 'left' });
    var kc2 = S.tex([-6.5, 1.7], '\\text{mẫu: } x - 1 \\ne 0 \\iff x \\ne 1', { color: K.red, size: 0.95, anchor: 'left' });
    var kseg1 = S.segment([-4, 0], [1, 0], { color: K.green, width: 7 });
    var kseg2 = S.segment([1, 0], [9, 0], { color: K.green, width: 7 });
    var k4 = S.point([-4, 0], { color: K.green, r: 7 });
    var hole1 = S.circle([1, 0], 0.13, { color: K.red, fill: bg, fillOpacity: 1, width: 3 });
    var D3 = S.tex([-6.5, -1.6], 'D = [-4;\\ +\\infty) \\setminus \\{1\\}', { color: K.green, size: 1.1, anchor: 'left' });
    var sum = S.tex([-6.5, 2.4], '\\text{căn} \\Rightarrow A \\ge 0;\\quad \\text{mẫu} \\Rightarrow B \\ne 0', { color: K.yellow, size: 1.05, anchor: 'left' });

    S.step('Hàm $f(x) = \\sqrt{x - 3}$. Không phải đầu vào nào cũng dùng được. Ta thử kéo $x$ trên trục hoành.',
      [S.write(ftex), S.create(g, { delay: 0.5, dur: 1.5 })]);
    S.step('Khi $x \\ge 3$, máy cho kết quả. Khi $x$ trượt xuống dưới $3$, ta phải khai căn một số âm: không ra số thực.',
      [S.fadeIn([X, P, dv, v1, v2]), S.set(tx, { v: 1.5, dur: 4.5, delay: 0.4, ease: 'inOut' })]);
    S.step('Điều kiện để căn có nghĩa là biểu thức trong căn không âm: $x - 3 \\ge 0$. Tập xác định là phần trục màu xanh.',
      [S.fadeOut([X, P, dv, v1, v2]), S.create(bad), S.create(good, { delay: 0.3 }), S.fadeIn(d3, { delay: 0.8 }), S.write(c1, { delay: 1 }), S.write(D1, { delay: 1.6 })]);
    S.step('Đổi sang hàm phân thức $f(x) = \\dfrac{1}{x - 2}$. Cho $x$ tiến tới $2$: mẫu số tiến tới $0$ và giá trị phình ra vô hạn.',
      [S.fadeOut([ftex, g, bad, good, d3, c1, D1]), S.write(htex, { delay: 0.4 }), S.create([hl, hr], { delay: 0.6, dur: 1.4 }), S.create(asy, { delay: 1.8 })]);
    S.step('Tại đúng $x = 2$ ta có phép chia cho $0$, không thực hiện được. Đường đứt nét đỏ báo giá trị bị cấm.',
      [S.fadeIn([P2, X2, w1, w2]), S.set(t2, { v: 2, dur: 4.5, delay: 0.3, ease: 'inOut' })]);
    S.step('Mẫu số phải khác $0$: $x \\ne 2$. Tập xác định là cả trục số trừ một điểm (chấm rỗng đỏ).',
      [S.fadeOut([P2, X2, w1, w2]), S.create([gL, gR]), S.fadeIn(hole2, { delay: 0.6 }), S.write(c2, { delay: 0.8 }), S.write(D2, { delay: 1.4 })]);
    S.step('Khi có cả căn lẫn mẫu, như $\\dfrac{\\sqrt{x + 4}}{x - 1}$, ta phải đồng thời thỏa <b>hai</b> điều kiện.',
      [S.fadeOut([htex, hl, hr, asy, gL, gR, hole2, c2, D2]), S.write(ktex, { delay: 0.4 }), S.create([kl, kr], { delay: 0.6, dur: 1.5 }), S.create(asy1, { delay: 1.5 }), S.write(kc1, { delay: 1.8 }), S.write(kc2, { delay: 2.6 })]);
    S.step('Giao hai điều kiện: $x \\ge -4$ và $x \\ne 1$. Vậy $D = [-4;\\ +\\infty) \\setminus \\{1\\}$.',
      [S.create([kseg1, kseg2]), S.fadeIn([k4, hole1], { delay: 0.5 }), S.write(D3, { delay: 0.8 })]);
    S.step('Tóm lại: dưới căn bậc hai thì biểu thức $\\ge 0$, ở mẫu thì $\\ne 0$ (căn nằm dưới mẫu thì $> 0$). Trong thực tế còn xét thêm ngữ cảnh của bài toán.',
      [S.fadeOut([ktex, kc1, kc2]), S.write(sum, { delay: 0.4 }), S.indicate(D3, { delay: 1 })], { wait: 1.5 });
  }
});
