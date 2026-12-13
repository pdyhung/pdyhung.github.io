/* Hoạt hình ch15 bài 3: tuyến tính (cộng) và hàm mũ (nhân): A = 100 + 8n, B = 100·1,05^n; rồi 2^x so với x^2 */
GeoAnim.register('ch15_tuyen_tinh_mu', {
  bbox: [-6, 36, 46, -3], axes: true,
  build: function (S, K) {
    var U = 20; // 1 đơn vị trục đứng = 20 nghìn đồng
    var A = function (n) { return (100 + 8 * n) / U; };
    var B = function (n) { return 100 * Math.pow(1.05, n) / U; };
    var nstar = 0; for (var n = 1; n < 200; n++) if (B(n) > A(n)) { nstar = n; break; }
    var ylabs = [100, 200, 300, 400, 500, 600, 700].map(function (v) { return S.tex([-2.6, v / U], String(v), { color: K.muted, size: 1.26 }); });
    var xlabs = [10, 20, 30, 40].map(function (k) { return S.tex([k, -1.8], String(k), { color: K.muted, size: 1.35 }); });
    var xt = S.tex([44.5, -1.8], '\\text{tuần}', { color: K.muted, size: 1.35 });
    var p0 = S.point([0, A(0)], { color: K.yellow, r: 6 });
    var t0 = S.tex([6.5, 8.6], '100', { color: K.yellow, size: 1.53 });
    var gA = S.graph(A, 0, 40, { color: K.orange, width: 3 });
    var gB = S.graph(B, 0, 40, { color: K.blue, width: 3 });
    var la = S.tex([9, 3.0], 'A:\\ \\text{cộng } 8 \\text{ mỗi tuần}', { color: K.orange, size: 1.62, anchor: 'left' });
    var lb = S.tex([12, 31], 'B:\\ \\text{nhân } 1{,}05 \\text{ mỗi tuần}', { color: K.blue, size: 1.62 });
    var tr = S.value(0);
    var QA = S.point(function () { return [tr.s.v, A(tr.s.v)]; }, { color: K.orange, r: 6 });
    var QB = S.point(function () { return [tr.s.v, B(tr.s.v)]; }, { color: K.blue, r: 6 });
    var vl = S.segment(function () { return [tr.s.v, 0]; }, function () { return [tr.s.v, Math.max(A(tr.s.v), B(tr.s.v))]; }, { color: K.grey, dash: 5, width: 1.5 });
    var rdA = S.tex([30, 14], function () { return 'A = ' + S.fmt(A(tr.s.v) * U, 0); }, { color: K.orange, size: 1.71 });
    var rdB = S.tex([30, 10], function () { return 'B = ' + S.fmt(B(tr.s.v) * U, 0); }, { color: K.blue, size: 1.71 });
    var Pc = S.point([nstar, B(nstar)], { color: K.yellow, r: 7 });
    var cross = S.tex([nstar - 1, B(nstar) + 4.5], 'B > A\\ \\text{từ tuần } ' + nstar, { color: K.yellow, size: 1.62 });
    // 2^x so với x^2
    var rowsX = [1, 2, 3, 4, 5, 6, 7, 8], tabs = [];
    tabs.push(S.tex([-1, 26], 'x', { color: K.white, size: 1.62 }));
    tabs.push(S.tex([-1, 20], '2^x', { color: K.blue, size: 1.71 }));
    tabs.push(S.tex([-1, 14], 'x^2', { color: K.green, size: 1.71 }));
    rowsX.forEach(function (x, i) {
      var cx = 4.5 + i * 5.2, p2 = Math.pow(2, x), sq = x * x;
      tabs.push(S.tex([cx, 26], String(x), { color: K.white, size: 1.62 }));
      tabs.push(S.tex([cx, 20], String(p2), { color: p2 > sq ? K.yellow : K.blue, size: 1.71 }));
      tabs.push(S.tex([cx, 14], String(sq), { color: K.green, size: 1.71 }));
    });
    var note = S.text([20, 6], '$2^x > x^2$ với mọi $x \\geq 5$', { color: K.yellow, size: 1.8 });
    var all = [gA, gB, QA, QB, vl, rdA, rdB, Pc, cross, la, lb, p0, t0].concat(ylabs, xlabs, [xt]);

    S.step('Hai cửa hàng thuê xe cùng khởi đầu ở mức $100$ nghìn đồng. A cộng thêm $8$ nghìn mỗi tuần; B tăng $5\\%$ mỗi tuần.',
      [S.fadeIn(ylabs.concat(xlabs, [xt])), S.create(p0, { delay: 0.4 }), S.write(t0, { delay: 0.6 })]);
    S.step('A: mỗi tuần <b>cộng</b> một lượng cố định — các bước nhảy đều nhau, đồ thị là <b>đường thẳng</b>.',
      [S.create(gA, { dur: 2 }), S.write(la, { delay: 1.2 })]);
    S.step('B: mỗi tuần <b>nhân</b> $1{,}05$ — bước nhảy tăng dần, đồ thị cong lên.',
      [S.create(gB, { dur: 2 }), S.write(lb, { delay: 1.2 })]);
    S.step('Cho thời gian chạy: ban đầu B vẫn thấp hơn A (cộng $8$ lớn hơn tăng $5\\%$ của $100$ là $5$)…',
      [S.fadeIn([QA, QB, vl, rdA, rdB]), S.set(tr, { v: 12, dur: 3, delay: 0.5, ease: 'inOut' })]);
    S.step('…nhưng tới tuần ' + nstar + ' thì B vượt A, và từ đó cứ xa dần: nhân luôn thắng cộng.',
      [S.set(tr, { v: nstar, dur: 2, ease: 'inOut' }), S.create(Pc, { delay: 1.8 }), S.write(cross, { delay: 2 }), S.set(tr, { v: 40, dur: 3.5, delay: 3.2, ease: 'inOut' })], { wait: 0.5 });
    S.step('Nhận dạng từ bảng số: hiệu hai số liên tiếp không đổi → tuyến tính; <b>tỉ số</b> hai số liên tiếp không đổi → hàm mũ.',
      [S.indicate(gA, { color: K.orange }), S.indicate(gB, { delay: 0.8, color: K.blue })], { wait: 1 });
    S.step('Hàm mũ còn vượt cả hàm bậc hai: bảng $2^x$ và $x^2$ — bằng nhau tại $x = 2$ và $x = 4$, rồi $2^x$ luôn lớn hơn từ $x = 5$.',
      [S.fadeOut(all, { dur: 0.6 }), S.lag(tabs.map(function (t) { return S.fadeIn(t); }), 0.06, 0.8), S.write(note, { delay: 3 })], { wait: 1.5 });
  }
});
