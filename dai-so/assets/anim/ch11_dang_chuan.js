/* Hoạt hình ch11 bài 1: đỉnh parabol y = ax² + bx + c qua tính đối xứng */
GeoAnim.register('ch11_dang_chuan', {
  bbox: [-6.5, 11.5, 10.5, -1.5], axes: 'numbers',
  build: function (S, K) {
    function curve(f, x0, x1, ymin, ymax) { var pts = [], n = 160; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = f(x); if (y >= ymin && y <= ymax) pts.push([x, y]); } return pts; }

    var a = -1, b = 4, c = 5;
    var f = function (x) { return a * x * x + b * x + c; };
    var x0 = -b / (2 * a), y0 = f(x0);
    var D = b * b - 4 * a * c, r1 = (-b + Math.sqrt(D)) / (2 * a), r2 = (-b - Math.sqrt(D)) / (2 * a);
    var lo = Math.min(r1, r2), hi = Math.max(r1, r2);
    var par = S.path(curve(f, -3.2, 7.2, -1.4, 11.2), { color: K.blue, width: 3 });
    var ft = S.tex([7.3, 10.3], 'y = -x^2 + 4x + 5', { color: K.blue, size: 1 });
    var P0 = S.point([0, f(0)], { color: K.green, r: 6, label: '(0;\\,' + f(0) + ')', labelDir: [-1.5, 0.5] });
    var P4 = S.point([2 * x0, f(0)], { color: K.green, r: 6, label: '(' + (2 * x0) + ';\\,' + f(0) + ')', labelDir: [0.4, 0.5] });
    var hz = S.segment([0, f(0)], [2 * x0, f(0)], { color: K.green, dash: 6, width: 2 });
    var mid = S.tex([x0, f(0) - 0.9], 'x_0 = \\dfrac{0 + 4}{2} = 2', { color: K.yellow, size: 0.85 });
    var axis = S.line([x0, 0], [x0, 1], { color: K.yellow, dash: 8, width: 2 });
    var fx = S.tex([7.3, 8.6], 'x_0 = -\\dfrac{b}{2a} = ' + x0, { color: K.yellow, size: 1 });
    var t = S.value(0.2);
    var M = S.point(function () { return [t.s.v, f(t.s.v)]; }, { color: K.orange, r: 6 });
    var hm = S.segment(function () { return [t.s.v, 0]; }, function () { return [t.s.v, f(t.s.v)]; }, { color: K.orange, dash: 5, width: 2 });
    var hv = S.tex([7.3, 7.2], function () { return 'y = ' + S.fmt(f(t.s.v), 2); }, { color: K.orange, size: 0.95 });
    var V = S.point([x0, y0], { color: K.red, r: 7, label: 'I(' + x0 + ';\\,' + y0 + ')', labelDir: [0.5, 0.4] });
    var yt = S.tex([7.3, 5.8], 'y_0 = f(' + x0 + ') = ' + y0, { color: K.red, size: 1 });
    var X1 = S.point([lo, 0], { color: K.teal, r: 6, label: '(' + lo + ';\\,0)', labelDir: [-0.4, -0.8] });
    var X2 = S.point([hi, 0], { color: K.teal, r: 6, label: '(' + hi + ';\\,0)', labelDir: [-0.4, -0.8] });
    var dt = S.tex([7.3, 4.2], '\\Delta = ' + D + ',\\; x = ' + lo + ',\\; ' + hi, { color: K.teal, size: 0.9 });
    var fin = S.tex([7.3, 2.6], 'I\\left(-\\dfrac{b}{2a};\\, f\\left(-\\dfrac{b}{2a}\\right)\\right)', { color: K.yellow, size: 0.95 });

    S.step('Hàm bậc hai dạng chuẩn $y = ax^2 + bx + c$ có đồ thị là một <b>parabol</b>. Ví dụ $y = -x^2 + 4x + 5$: $a < 0$ nên parabol mở xuống.',
      [S.write(ft), S.create(par, { dur: 2, delay: 0.5 })]);
    S.step('Giao với trục $Oy$ là $(0; 5)$. Có một điểm khác cũng cao $5$ nằm đối xứng với nó: $(4; 5)$.',
      [S.create([P0, P4]), S.create(hz, { delay: 0.6 })]);
    S.step('Trục đối xứng đi qua <b>trung điểm</b> của hai điểm đối xứng, tức là $x_0 = 2$.',
      [S.write(mid), S.create(axis, { delay: 1 })]);
    S.step('Công thức tắt: $x_0 = -\\dfrac{b}{2a} = -\\dfrac{4}{2 \\cdot (-1)} = 2$.',
      [S.fadeOut([P0, P4, hz, mid]), S.write(fx, { delay: 0.4 })]);
    S.step('Cho một điểm chạy dọc parabol: nó lên cao nhất đúng khi $x$ đi qua $x_0 = 2$.',
      [S.fadeIn([M, hm, hv]), S.set(t, { v: x0, dur: 3, delay: 0.4, ease: 'inOut' })]);
    S.step('Thay $x_0$ vào hàm số: $y_0 = ' + y0 + '$. Đỉnh $I(2; 9)$ là điểm <b>cao nhất</b> vì $a < 0$.',
      [S.fadeOut([M, hm, hv]), S.create(V, { delay: 0.3 }), S.write(yt, { delay: 0.6 })]);
    S.step('Giao với trục $Ox$: giải $-x^2 + 4x + 5 = 0$ ra $x = ' + lo + '$ và $x = ' + hi + '$. Hai điểm này cách đều trục đối xứng.',
      [S.write(dt), S.create([X1, X2], { delay: 0.5 })]);
    S.step('Tóm lại: đỉnh có hoành độ $-\\dfrac{b}{2a}$, tung độ tính bằng cách thay lại; cùng trục đối xứng và các giao điểm ta vẽ được parabol.',
      [S.write(fin), S.indicate(V, { delay: 1 }), S.indicate(axis, { delay: 1 })], { wait: 1.5 });
  }
});
