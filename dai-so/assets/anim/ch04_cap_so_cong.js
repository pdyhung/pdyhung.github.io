/* Hoạt hình ch04 bài 1: cấp số cộng — cầu thang đều, công sai d, u_n = u_1 + (n-1)d */
GeoAnim.register('ch04_cap_so_cong', {
  bbox: [-1.5, 11, 14, -1.5],
  build: function (S, K) {
    var u1 = 2, d = 1.5, N = 6, n;
    function u(k) { return u1 + (k - 1) * d; }
    function vn(x) { return String(x).replace('.', '{,}'); }
    var base = S.segment([-0.5, 0], [7, 0], { color: K.grey, width: 2 });
    var bars = [], labs = [], idx = [], gaps = [];
    for (n = 1; n <= N; n++) {
      bars.push(S.polygon([[n - 0.25, 0], [n + 0.25, 0], [n + 0.25, u(n)], [n - 0.25, u(n)]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2 }));
      labs.push(S.tex([n, u(n) + 0.55], vn(u(n)), { color: K.blue, size: 0.8 }));
      idx.push(S.tex([n, -0.65], 'u_' + n, { size: 0.8 }));
    }
    for (n = 1; n < N; n++) gaps.push(S.polyline([[n + 0.25, u(n)], [n + 0.5, u(n)], [n + 0.5, u(n + 1)]], { color: K.yellow, width: 3 }));
    var td = S.tex([10.7, 9.3], 'd = u_2 - u_1 = u_3 - u_2 = \\dots = ' + vn(d), { color: K.yellow, size: 0.85 });
    var tr = S.tex([10.7, 7.8], 'u_n = u_{n-1} + d', { color: K.white, size: 1.1 });
    var t5 = S.tex([10.7, 6.3], 'u_5 = u_1 + 4d = ' + u1 + ' + 4 \\cdot ' + vn(d) + ' = ' + vn(u(5)), { color: K.yellow, size: 0.85 });
    var tg = S.tex([10.7, 4.6], 'u_n = u_1 + (n-1)\\,d', { color: K.yellow, size: 1.2 });
    var v = S.value(1);
    var P = S.point(function () { var m = Math.round(v.s.v); return [m, u(m)]; }, { color: K.yellow, r: 7 });
    var ln = S.line([1, u(1)], [2, u(2)], { color: K.yellow, dash: 6, width: 1.5 });
    var ro = S.tex([10.7, 3.1], function () { var m = Math.round(v.s.v); return 'n = ' + m + ':\\; u_n = ' + vn(u(m)); }, { color: K.white, size: 0.9 });
    var t20 = S.tex([10.7, 1.5], 'u_{20} = ' + u1 + ' + 19 \\cdot ' + vn(d) + ' = ' + vn(u(20)), { color: K.yellow, size: 0.95 });

    S.step('Một chiếc &lt;b&gt;cầu thang&lt;/b&gt;: mỗi bậc cao hơn bậc trước. Các số hạng $u_1, u_2, \\dots$ là chiều cao các bậc, bậc đầu cao $' + u1 + '$.',
      [S.create(base), S.lag(S.create(bars), 0.3), S.lag(S.fadeIn(labs), 0.3, 0.8), S.lag(S.fadeIn(idx), 0.3, 0.8)]);
    S.step('Hãy nhìn phần cao thêm giữa hai bậc liền nhau: ở đâu cũng &lt;b&gt;bằng nhau&lt;/b&gt;.',
      [S.lag(S.create(gaps, { dur: 0.7 }), 0.4)]);
    S.step('Phần cao thêm không đổi ấy là &lt;b&gt;công sai&lt;/b&gt; $d = ' + vn(d) + '$. Dãy như thế gọi là &lt;b&gt;cấp số cộng&lt;/b&gt;.',
      [S.write(td), S.indicate(gaps, { delay: 0.8 })]);
    S.step('Mỗi bậc bằng bậc trước cộng $d$. Đó là &lt;b&gt;công thức truy hồi&lt;/b&gt;: đi từng bước một.',
      [S.write(tr)]);
    S.step('Muốn lên bậc 5 từ bậc 1, ta bước đúng $4$ lần, mỗi lần cộng $d$: $u_5 = u_1 + 4d = ' + vn(u(5)) + '$.',
      [S.indicate(gaps.slice(0, 4), { dur: 1.2 }), S.indicate(bars[4], { delay: 0.8 }), S.write(t5, { delay: 0.4 })]);
    S.step('Tổng quát, đến bậc $n$ phải bước $n-1$ lần: &lt;b&gt;công thức tổng quát&lt;/b&gt; $u_n = u_1 + (n-1)d$. Các đỉnh bậc nằm trên một đường thẳng.',
      [S.write(tg), S.create(ln, { delay: 0.8 }), S.fadeIn([P, ro], { delay: 0.8 }), S.set(v, { v: N, dur: 3.5, delay: 1.5, ease: 'linear' })]);
    S.step('Không cần đi hết 20 bậc: $u_{20} = u_1 + 19d = ' + vn(u(20)) + '$. Nếu $d &lt; 0$, cầu thang đi xuống.',
      [S.write(t20), S.indicate(tg, { delay: 0.8 })], { wait: 1.5 });
  }
});
