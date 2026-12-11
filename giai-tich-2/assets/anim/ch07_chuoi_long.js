/* Hoạt hình ch07 bài 3: chuỗi lồng Σ 1/(n(n+1)) trên trục số; tiêu chuẩn số hạng thứ n */
GeoAnim.register('ch07_chuoi_long', {
  bbox: [-1.5, 5, 11.5, -4.4],
  build: function (S, K) {
    var U = 10, n, X = function (v) { return U * v; };
    var Sn = function (n) { return n / (n + 1); };
    S.arrow([-0.3, 0], [10.9, 0], { color: K.grey, width: 2, show: true });
    S.tex([0, -0.7], '0', { color: K.grey, size: 0.8, show: true });
    S.tex([X(1), -0.7], '1', { color: K.yellow, size: 0.9, show: true });
    var segs = [], marks = [], labs = [], cols = [K.blue, K.orange, K.green, K.purple, K.teal, K.pink];
    for (n = 1; n <= 6; n++) {
      segs.push(S.segment([X(1 - 1 / n), 0], [X(1 - 1 / (n + 1)), 0], { color: cols[n - 1], width: 9 }));
      marks.push(S.point([X(Sn(n)), 0], { color: K.white, r: 5 }));
    }
    var al = ['\\tfrac1{1\\cdot 2}', '\\tfrac1{2\\cdot 3}', '\\tfrac1{3\\cdot 4}'];
    for (n = 1; n <= 3; n++) labs.push(S.tex([X(1 - 1 / n) + X(1 / (n * (n + 1))) / 2, 0.6], al[n - 1], { color: cols[n - 1], size: 0.7 }));
    var sl = ['S_1=\\tfrac12', 'S_2=\\tfrac23', 'S_3=\\tfrac34'], sls = [];
    for (n = 1; n <= 3; n++) sls.push(S.tex([X(Sn(n)), -1.5 - (n === 3 ? 0.8 : 0)], sl[n - 1], { color: K.white, size: 0.7 }));
    var e1 = S.tex([5.5, 3.6], '\\dfrac{1}{n(n+1)} = \\dfrac1n - \\dfrac1{n+1}', { color: K.yellow, size: 1 });
    var e2 = S.tex([5.5, 2.5], 'S_n = \\left(1-\\tfrac12\\right)+\\left(\\tfrac12-\\tfrac13\\right)+\\cdots+\\left(\\tfrac1n-\\tfrac1{n+1}\\right)', { color: K.blue, size: 0.8 });
    var e3 = S.tex([5.5, 1.6], 'S_n = 1 - \\dfrac{1}{n+1} \\to 1', { color: K.green, size: 1 });
    var e4 = S.tex([5.5, -3.2], '\\sum \\dfrac{n}{n+1}:\\ a_n \\to 1 \\neq 0 \\Rightarrow \\text{phân kỳ}', { color: K.red, size: 0.9 });
    var e5 = S.tex([5.5, -4.0], '\\text{Ngược lại sai: } \\tfrac1n \\to 0 \\text{ nhưng } \\sum \\tfrac1n \\text{ phân kỳ}', { color: K.orange, size: 0.8 });
    S.step('Cộng các số hạng $\\tfrac1{1\\cdot2}, \\tfrac1{2\\cdot3}, \\tfrac1{3\\cdot4},\\ldots$ nối tiếp nhau trên trục số, bắt đầu từ $0$.', [S.create(segs[0]), S.fadeIn(labs[0], { delay: 0.5 }), S.create(marks[0], { delay: 0.8 }), S.fadeIn(sls[0], { delay: 1 })]);
    S.step('Mỗi đoạn mới nối vào đầu đoạn trước: $S_2 = \\tfrac23$, $S_3 = \\tfrac34$, … Các đoạn ngắn dần.', [S.lag(segs.slice(1).map(function (s) { return S.create(s, { dur: 0.6 }); }), 0.7), S.lag(marks.slice(1).map(function (m) { return S.create(m, { dur: 0.4 }); }), 0.7, 0.4), S.fadeIn([labs[1], labs[2]], { delay: 0.6 }), S.fadeIn([sls[1], sls[2]], { delay: 1.5 })]);
    S.step('Các điểm $S_n$ dồn về $1$. Vì sao? Tách $\\dfrac{1}{n(n+1)}$ thành hiệu hai phân số.', [S.write(e1)]);
    S.step('Khi cộng, các số hạng ở giữa triệt tiêu từng đôi (chuỗi "lồng" vào nhau như ống kính thiên văn).', [S.write(e2), S.indicate(e2, { delay: 2 })]);
    S.step('Chỉ còn $1$ và $-\\tfrac1{n+1}$: $S_n = 1 - \\tfrac1{n+1} \\to 1$. Chuỗi hội tụ, tổng bằng $1$.', [S.write(e3), S.indicate(e3, { delay: 1.2 })]);
    S.step('Tiêu chuẩn số hạng thứ $n$: nếu $a_n$ không tiến về $0$ thì chuỗi chắc chắn phân kỳ.', [S.write(e4)]);
    S.step('Nhưng $a_n \\to 0$ chưa đủ để kết luận hội tụ: chuỗi điều hòa là phản ví dụ.', [S.write(e5), S.indicate(e5, { delay: 1.5 })], { wait: 1.5 });
  }
});
