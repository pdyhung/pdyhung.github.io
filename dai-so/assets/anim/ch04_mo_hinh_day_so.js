/* Hoạt hình ch04 bài 4: mô hình hóa — gửi tiết kiệm lãi đơn (cấp số cộng) và lãi kép (cấp số nhân) */
GeoAnim.register('ch04_mo_hinh_day_so', {
  bbox: [-2.5, 10.8, 17.5, -1.8],
  build: function (S, K) {
    var n, M = 10;
    function X(k) { return 1.3 * k; }
    function Y(v) { return (v - 95) / 9; }
    function simple(k) { return 100 + 6 * k; }
    function comp(k) { return 100 * Math.pow(1.06, k); }
    function vn(x, dd) { return (Math.round(x * Math.pow(10, dd)) / Math.pow(10, dd)).toString().replace('.', '{,}'); }
    var axes = [S.segment([0, 0], [14, 0], { color: K.grey, width: 2 }), S.segment([0, 0], [0, 10.4], { color: K.grey, width: 2 })];
    var ticks = [], v;
    for (n = 0; n <= M; n += 2) ticks.push(S.tex([X(n), -0.7], String(n), { size: 0.8 }));
    for (v = 100; v <= 180; v += 20) ticks.push(S.tex([-0.9, Y(v)], String(v), { size: 0.8 }));
    ticks.push(S.text([14.3, -0.7], 'năm', { anchor: 'left' }));
    ticks.push(S.text([-2.3, 10.4], 'triệu đồng', { anchor: 'left' }));
    var pa = [], pb = [], da = [], db = [];
    for (n = 0; n <= M; n++) { pa.push([X(n), Y(simple(n))]); pb.push([X(n), Y(comp(n))]); }
    var lineA = S.polyline(pa, { color: K.blue, width: 3 }), lineB = S.polyline(pb, { color: K.green, width: 3 });
    for (n = 0; n <= M; n++) { da.push(S.point(pa[n], { color: K.blue, r: 4.5 })); db.push(S.point(pb[n], { color: K.green, r: 4.5 })); }
    var p0 = S.point([0, Y(100)], { color: K.yellow, r: 6 });
    var l0 = S.tex([-1.0, Y(100) - 0.9], '100', { color: K.yellow, size: 0.8 });
    var fA = S.tex([0.5, 9.9], 'u_n = u_{n-1} + 6 \\;\\Rightarrow\\; u_n = 100 + 6n', { color: K.blue, size: 0.85, anchor: 'left' });
    var fB = S.tex([0.5, 8.7], 'u_n = 1{,}06\\,u_{n-1} \\;\\Rightarrow\\; u_n = 100 \\cdot 1{,}06^{\\,n}', { color: K.green, size: 0.85, anchor: 'left' });
    var w = S.value(0);
    function rn() { return Math.round(w.s.v); }
    var Pa = S.point(function () { return [X(rn()), Y(simple(rn()))]; }, { color: K.blue, r: 8 });
    var Pb = S.point(function () { return [X(rn()), Y(comp(rn()))]; }, { color: K.green, r: 8 });
    var vl = S.segment(function () { return [X(rn()), 0]; }, function () { return [X(rn()), Y(Math.max(simple(rn()), comp(rn())))]; }, { color: K.muted, dash: 6, width: 1.5 });
    var rA = S.tex([12.5, 2.4], function () { return 'n = ' + rn() + ':\\; ' + vn(simple(rn()), 2); }, { color: K.blue, size: 0.9 });
    var rB = S.tex([12.5, 1.2], function () { return 'n = ' + rn() + ':\\; ' + vn(comp(rn()), 2); }, { color: K.green, size: 0.9 });
    var gA = S.tex([15.6, Y(simple(M))], vn(simple(M), 2), { color: K.blue, size: 0.85 });
    var gB = S.tex([15.6, Y(comp(M))], vn(comp(M), 2), { color: K.green, size: 0.85 });
    var gap = S.segment([X(M) + 0.4, Y(simple(M))], [X(M) + 0.4, Y(comp(M))], { color: K.yellow, width: 3 });
    var gt = S.tex([16.2, (Y(simple(M)) + Y(comp(M))) / 2 - 0.0], '', { color: K.yellow, size: 0.8 });

    S.step('Gửi tiết kiệm $100$ triệu đồng, lãi $6\\%$ một năm. Số tiền sau $n$ năm là một &lt;b&gt;dãy số&lt;/b&gt; $u_0 = 100, u_1, u_2, \\dots$',
      [S.create(axes), S.fadeIn(ticks, { delay: 0.5 }), S.create(p0, { delay: 1 }), S.write(l0, { delay: 1 })]);
    S.step('&lt;b&gt;Lãi đơn:&lt;/b&gt; mỗi năm chỉ nhận thêm $6\\%$ của số gốc, tức thêm $6$ triệu. Các điểm nằm trên một &lt;b&gt;đường thẳng&lt;/b&gt;.',
      [S.create(lineA, { dur: 2 }), S.lag(S.create(da), 0.15, 0.2)]);
    S.step('Tăng một lượng cố định mỗi năm là &lt;b&gt;cấp số cộng&lt;/b&gt; ($d = 6$).',
      [S.write(fA)]);
    S.step('&lt;b&gt;Lãi kép:&lt;/b&gt; lãi nhập vào gốc, nên mỗi năm số tiền được &lt;b&gt;nhân&lt;/b&gt; với $1{,}06$. Đường cong cong lên.',
      [S.create(lineB, { dur: 2 }), S.lag(S.create(db), 0.15, 0.2)]);
    S.step('Tăng theo tỉ lệ cố định là &lt;b&gt;cấp số nhân&lt;/b&gt; ($q = 1{,}06$): $u_n = 100 \\cdot 1{,}06^{\\,n}$.',
      [S.write(fB)]);
    S.step('Cho thời gian chạy từ năm $0$ đến năm $10$ và theo dõi hai số tiền.',
      [S.fadeIn([Pa, Pb, vl, rA, rB]), S.set(w, { v: M, dur: 5, delay: 0.5, ease: 'linear' })]);
    S.step('Sau $10$ năm: lãi đơn được $' + vn(simple(M), 2) + '$ triệu, lãi kép được $' + vn(comp(M), 2) + '$ triệu — hơn $' + vn(comp(M) - simple(M), 2) + '$ triệu.',
      [S.fadeOut([rA, rB, vl, Pa, Pb]), S.write([gA, gB]), S.create(gap, { delay: 0.5 }), S.indicate(gap, { delay: 1 })]);
    S.step('&lt;b&gt;Tóm lại:&lt;/b&gt; tăng đều theo lượng cố định → cấp số cộng; tăng theo tỉ lệ cố định → cấp số nhân. Nhận ra mô hình rồi viết đúng công thức.',
      [S.indicate([fA, fB], { dur: 1.2 })], { wait: 1.5 });
  }
});
