/* Hoạt hình ch04 bài 3: cấp số nhân — phân đôi liên tiếp, công bội q = 2, u_n = u_1 q^(n-1) */
GeoAnim.register('ch04_cap_so_nhan', {
  bbox: [-10, 6.4, 10, -5.6],
  build: function (S, K) {
    var R = 5, q = 2, u1 = 1, r, i;
    function X(r, i) { var c = Math.pow(q, r); return -7.5 + (i + 0.5) * 15 / c; }
    function Y(r) { return 5.2 - 1.6 * r; }
    var rows = [], links = [], labs = [], mul = [];
    for (r = 0; r < R; r++) {
      var dots = [], c = Math.pow(q, r);
      for (i = 0; i < c; i++) dots.push(S.point([X(r, i), Y(r)], { color: K.green, r: r < 4 ? 6 : 4.5 }));
      rows.push(dots);
      labs.push(S.tex([-9, Y(r)], 'u_' + (r + 1) + ' = ' + c, { color: K.green, size: 0.85 }));
      if (r > 0) {
        var ls = [];
        for (i = 0; i < c; i++) ls.push(S.segment([X(r - 1, Math.floor(i / 2)), Y(r - 1)], [X(r, i), Y(r)], { color: K.muted, width: 1.5 }));
        links.push(ls);
        mul.push(S.tex([9, (Y(r) + Y(r - 1)) / 2], '\\times ' + q, { color: K.yellow, size: 0.85 }));
      }
    }
    var A = S.tex([-4.5, -3.0], 'q = \\dfrac{u_n}{u_{n-1}} = ' + q, { color: K.yellow, size: 1 });
    var B = S.tex([4.5, -3.0], 'u_n = q \\cdot u_{n-1}', { color: K.white, size: 1.1 });
    var Cc = S.tex([-4.5, -4.6], 'u_n = u_1 \\cdot q^{\\,n-1}', { color: K.yellow, size: 1.2 });
    var Dd = S.tex([4.5, -4.6], 'u_5 = ' + u1 + ' \\cdot ' + q + '^4 = ' + u1 * Math.pow(q, 4), { color: K.white, size: 1 });

    S.step('Một tế bào phân chia. Lượt đầu có $1$ tế bào: $u_1 = 1$.',
      [S.create(rows[0][0]), S.write(labs[0], { delay: 0.4 })]);
    S.step('Sau mỗi lượt, &lt;b&gt;mỗi&lt;/b&gt; tế bào lại tách thành $2$ tế bào: số tế bào &lt;b&gt;nhân đôi&lt;/b&gt;.',
      [S.create(links[0]), S.create(rows[1], { delay: 0.5 }), S.write(labs[1], { delay: 0.9 }), S.write(mul[0], { delay: 0.9 })]);
    S.step('Cứ thế tiếp tục: $4$, rồi $8$, rồi $16$ tế bào. Dãy bùng nổ rất nhanh.',
      [S.lag([S.create(links[1]), S.create(rows[2]), S.write(labs[2]), S.write(mul[1]),
        S.create(links[2]), S.create(rows[3]), S.write(labs[3]), S.write(mul[2]),
        S.create(links[3]), S.create(rows[4]), S.write(labs[4]), S.write(mul[3])], 0.6)], { wait: 0.5 });
    S.step('Số hạng sau luôn gấp số hạng trước một số lần &lt;b&gt;không đổi&lt;/b&gt;: đó là &lt;b&gt;công bội&lt;/b&gt; $q = ' + q + '$. Dãy này là &lt;b&gt;cấp số nhân&lt;/b&gt;.',
      [S.write(A), S.indicate(mul, { delay: 0.8 })]);
    S.step('Mỗi số hạng bằng số hạng trước nhân $q$: &lt;b&gt;công thức truy hồi&lt;/b&gt; $u_n = q\\,u_{n-1}$.',
      [S.write(B)]);
    S.step('Từ $u_1$ nhân với $q$ đúng $n-1$ lần: $u_n = u_1 q^{n-1}$. Chẳng hạn $u_5 = 1 \\cdot 2^4 = 16$, khớp với hàng cuối.',
      [S.write(Cc), S.write(Dd, { delay: 1 }), S.indicate(rows[4], { delay: 1.8 })]);
    S.step('Tóm lại: $q &gt; 1$ dãy tăng nhanh dần; $0 &lt; q &lt; 1$ dãy giảm về $0$; $q &lt; 0$ dấu đổi luân phiên.',
      [S.indicate(Cc, { dur: 1.2 })], { wait: 1.5 });
  }
});
