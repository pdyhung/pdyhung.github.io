/* Hoạt hình ch07 bài 6: Σ(−1)ⁿ⁺¹/n — tổng riêng dao động hai bên ln 2, sai số ≤ aₙ₊₁ */
GeoAnim.register('ch07_dan_dau', {
  bbox: [-1.5, 8, 12.5, -1.8],
  build: function (S, K) {
    var N = 12, n, L = Math.log(2);
    var Sn = [0]; for (n = 1; n <= N + 1; n++) Sn[n] = Sn[n - 1] + (n % 2 ? 1 : -1) / n;
    var Y = function (v) { return 9 * (v - 0.45); };
    S.arrow([0, -0.4], [12, -0.4], { color: K.grey, width: 2, show: true });
    S.tex([12.4, -0.4], 'n', { color: K.grey, size: 0.8, show: true });
    for (n = 1; n <= N; n++) S.tex([n, -1], String(n), { color: K.grey, size: 0.6, show: true });
    S.tex([-0.8, Y(1)], '1', { color: K.grey, size: 0.7, show: true });
    S.tex([-0.8, Y(0.5)], '0{,}5', { color: K.grey, size: 0.7, show: true });
    var pts = [], pl = [];
    for (n = 1; n <= N; n++) { pts.push(S.point([n, Y(Sn[n])], { color: K.blue, r: 5 })); pl.push([n, Y(Sn[n])]); }
    var path = S.polyline(pl, { color: K.blue, width: 1.5, dash: 5 });
    var lim = S.line([0, Y(L)], [1, Y(L)], { color: K.green, width: 2.5, dash: 8 });
    var ll = S.tex([11.7, Y(L) + 0.45], '\\ln 2', { color: K.green, size: 0.85 });
    var m = 5, band = S.polygon([[0.3, Y(Sn[m])], [12.2, Y(Sn[m])], [12.2, Y(Sn[m + 1])], [0.3, Y(Sn[m + 1])]], { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.3 });
    var bl = S.tex([6.5, 6.2], 'S_5 \\approx ' + S.fmt(Sn[5], 3) + ',\\quad S_6 \\approx ' + S.fmt(Sn[6], 3), { color: K.orange, size: 0.85 });
    var e1 = S.tex([6.6, 6.6], '1-\\tfrac12+\\tfrac13-\\tfrac14+\\cdots', { color: K.blue, size: 0.95 });
    var e2 = S.tex([6.6, 7.2], '|S - S_n| \\le a_{n+1}', { color: K.yellow, size: 1 });
    var e3 = S.tex([6.6, 6.4], 'a_n > 0,\\quad a_{n+1} \\le a_n,\\quad a_n \\to 0 \\ \\Rightarrow\\ \\sum (-1)^{n+1} a_n \\text{ hội tụ}', { color: K.yellow, size: 0.75 });
    var e4 = S.tex([6.6, 5.6], '\\text{Ví dụ } n=6:\\ |S - S_6| \\le \\tfrac17 \\approx ' + S.fmt(1 / 7, 3) + ';\\ \\text{thật: } ' + S.fmt(Math.abs(L - Sn[6]), 3), { color: K.green, size: 0.75 });
    S.step('Chuỗi đan dấu $1 - \\tfrac12 + \\tfrac13 - \\tfrac14 + \\cdots$: dấu cộng và trừ xen kẽ.', [S.write(e1)]);
    S.step('Vẽ các tổng riêng: $S_1 = 1$, $S_2 = 0{,}5$, $S_3 \\approx 0{,}83$, … Điểm nhảy lên, nhảy xuống xen kẽ.', [S.fadeOut(e1, { delay: 0.2 }), S.lag(pts.map(function (p) { return S.create(p, { dur: 0.35 }); }), 0.4, 0.4), S.create(path, { delay: 0.6, dur: 5 })]);
    S.step('Các bước nhảy nhỏ dần, nên $S_n$ bị "kẹp" và tiến về một số: $\\ln 2 \\approx 0{,}693$.', [S.create(lim, { dur: 1.2 }), S.fadeIn(ll, { delay: 0.8 })]);
    S.step('Số $\\ln 2$ luôn nằm giữa hai tổng riêng liên tiếp, chẳng hạn giữa $S_5$ và $S_6$.', [S.fadeIn(band), S.fadeIn(bl, { delay: 0.5 }), S.indicate(lim, { delay: 1.2 })]);
    S.step('Suy ra sai số khi dừng ở $S_n$ không vượt quá số hạng kế tiếp bị bỏ đi.', [S.fadeOut(bl), S.write(e2)]);
    S.step('Điều kiện cần kiểm tra: các $a_n$ dương, giảm dần và tiến về $0$.', [S.write(e3)]);
    S.step('Với $n = 6$: sai số tối đa là $\\tfrac17 \\approx 0{,}143$, còn sai số thật nhỏ hơn thế.', [S.write(e4), S.indicate(band, { delay: 1.5 })], { wait: 1.5 });
  }
});
