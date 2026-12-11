/* Hoạt hình ch01 bài 4: họ nguyên hàm x^2 + C, tiếp tuyến song song, điều kiện đầu, quy tắc lũy thừa ngược */
GeoAnim.register('ch01_nguyen_ham', {
  bbox: [-4.5, 6, 7.5, -1.5], axes: true,
  build: function (S, K) {
    var C = S.value(0);
    var cv = function () { return C.s.v; };
    var lb = [-2, -1, 1, 2].map(function (k) { return S.tex([k, -0.4], String(k), { color: K.muted, size: 0.6 }); });
    var main = S.polyline(function () { var p = [], i, x; for (i = 0; i <= 60; i++) { x = -2.4 + 4.8 * i / 60; p.push([x, x * x + cv()]); } return p; }, { color: K.blue, width: 3 });
    var ghosts = [-1, 1, 2, 3].map(function (k) { return S.graph(function (x) { return x * x + k; }, -2.4, 2.4, { color: K.grey, width: 1.5, dash: 6 }); });
    var tq = S.tex([3, 5.3], "F'(x) = 2x \\ \\Rightarrow\\ F(x) = ?", { color: K.text, size: 0.8, anchor: 'left' });
    var tC = S.tex([3, 4.3], function () { return 'F(x) = x^2 ' + (cv() < -0.005 ? '- ' + S.fmt(-cv(), 1) : '+ ' + S.fmt(cv(), 1)); }, { color: K.blue, size: 0.8, anchor: 'left' });
    var tans = [0, -1, 1, 2, 3].map(function (k) { return S.segment([0.3, 1 + k - 1.4], [1.7, 1 + k + 1.4], { color: K.green, width: 2 }); });
    var tk = S.tex([3, 3.3], '\\text{tại } x = 1:\\ \\text{hệ số góc } 2', { color: K.green, size: 0.75, anchor: 'left' });
    var P = S.point([1, 3], { color: K.orange, r: 6, label: 'P', labelDir: [0.3, -0.3] });
    var tP = S.tex([3, 2.3], 'F(1) = 3 \\Rightarrow C = 2', { color: K.orange, size: 0.8, anchor: 'left' });
    var rule = S.tex([3, 1.0], '\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C', { color: K.yellow, size: 0.85, anchor: 'left' });
    var rule2 = S.tex([3, -0.4], '(n \\ne -1)', { color: K.yellow, size: 0.7, anchor: 'left' });
    S.step('Hàm nào có đạo hàm bằng $2x$? Ta biết $(x^2)\' = 2x$, vậy $x^2$ là một <b>nguyên hàm</b> của $2x$.',
      [S.fadeIn(lb), S.write(tq), S.create(main, { delay: 0.6, dur: 1.2 }), S.write(tC, { delay: 1.4 })]);
    S.step('Nhưng $x^2 + 5$, $x^2 - 1$… cũng có đạo hàm $2x$, vì đạo hàm của hằng số bằng $0$. Kéo $C$ là tịnh tiến đồ thị lên xuống.',
      [S.set(C, { v: 3 }, { dur: 1.5 }), S.set(C, { v: -1 }, { delay: 1.6, dur: 1.8 }), S.set(C, { v: 0 }, { delay: 3.5, dur: 1 })]);
    S.step('Cả <b>họ nguyên hàm</b> $x^2 + C$ là những bản sao song song của nhau.', [S.create(ghosts, { dur: 1 })]);
    S.step('Tại cùng hoành độ $x = 1$, mọi đường đều có tiếp tuyến song song, hệ số góc $2$.',
      [S.lag(tans.map(function (s) { return S.create(s, { dur: 0.5 }); }), 0.2), S.write(tk, { delay: 1 })]);
    S.step('Muốn chọn đúng một đường, cần thêm một điều kiện, chẳng hạn đồ thị đi qua $(1; 3)$. Khi đó $1 + C = 3$, nên $C = 2$.',
      [S.fadeOut(tans), S.fadeIn(P), S.set(C, { v: 2 }, { delay: 0.6, dur: 1.5 }), S.write(tP, { delay: 1.8 })]);
    S.step('Tổng quát: đảo ngược quy tắc đạo hàm lũy thừa, tăng số mũ thêm $1$ rồi chia cho số mũ mới.',
      [S.fadeOut(ghosts), S.write(rule), S.fadeIn(rule2, { delay: 1 })]);
    S.step('<b>Ghi nhớ:</b> nguyên hàm luôn kèm hằng số $C$; điều kiện ban đầu xác định $C$.', [S.indicate([rule, tC])], { wait: 1.5 });
  }
});
