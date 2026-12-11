/* Hoạt hình ch03 bài 5: họ nghiệm y = x² + C của y' = 2x và nghiệm riêng qua (1; 3) */
GeoAnim.register('ch03_nghiem_rieng', {
  bbox: [-5, 7.5, 5, -2.5], axes: 'numbers',
  build: function (S, K) {
    var Cs = [-2, -1, 0, 1, 2, 3, 4];
    var cols = [K.muted, K.muted, K.muted, K.muted, K.yellow, K.muted, K.muted];
    var gs = Cs.map(function (C, i) { var xm = Math.sqrt(7.2 - C); return S.graph(function (x) { return x * x + C; }, -xm, xm, { color: cols[i], width: i === 4 ? 4 : 2.5 }); });
    var eq = S.tex([-4.8, 6.8], "y' = 2x", { color: K.yellow, size: 1.1, anchor: 'left' });
    var gen = S.tex([-4.8, 5.6], 'y = x^2 + C', { color: K.blue, size: 1.1, anchor: 'left' });
    var ic = S.tex([-4.8, 4.4], 'y(1) = 3', { color: K.orange, size: 1.05, anchor: 'left' });
    var sub = S.tex([-4.8, 3.3], '3 = 1^2 + C', { color: K.orange, size: 1.0, anchor: 'left' });
    var Cv = S.tex([-4.8, 2.2], 'C = 2', { color: K.yellow, size: 1.1, anchor: 'left' });
    var res = S.tex([-4.8, 1.0], 'y = x^2 + 2', { color: K.yellow, size: 1.25, anchor: 'left' });
    var A = S.point([1, 3], { color: K.orange, r: 7, label: '(1;\\,3)', labelDir: [0.6, -0.5] });
    S.step("Giải $y' = 2x$ bằng cách lấy nguyên hàm: $y = x^2 + C$. Mỗi giá trị của $C$ cho một nghiệm.", [S.write(eq), S.write(gen, { delay: 0.8 })]);
    S.step("Họ nghiệm là một <b>họ parabol</b> tịnh tiến theo trục $y$. Có vô số nghiệm, cùng độ dốc $2x$ tại cùng một $x$.", [S.lag(gs.map(function (g) { return S.create(g, { dur: 1 }); }), 0.35)]);
    S.step("Ta cần một nghiệm duy nhất: cho <b>điều kiện đầu</b> $y(1) = 3$, tức đồ thị phải đi qua điểm $(1;\\,3)$.", [S.write(ic), S.show(A)]);
    S.step("Thay $x = 1$, $y = 3$ vào nghiệm tổng quát: $3 = 1^2 + C$.", [S.write(sub)]);
    S.step("Suy ra $C = 2$. Chỉ có một parabol trong họ đi qua điểm đó.", [S.write(Cv), S.indicate(gs[4], { delay: 0.6 })]);
    S.step("Các đường còn lại mờ đi: <b>nghiệm riêng</b> (particular solution) là $y = x^2 + 2$.", [S.set([gs[0], gs[1], gs[2], gs[3], gs[5], gs[6]], { opacity: 0.25, dur: 1 }), S.write(res, { delay: 0.6 })], { wait: 1.2 });
  }
});
