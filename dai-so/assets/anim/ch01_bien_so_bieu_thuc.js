/* Hoạt hình ch01 bài 1: biến, biểu thức, phép thế — quán trà sữa rồi 3x + 2 */
GeoAnim.register('ch01_bien_so_bieu_thuc', {
  bbox: [-5, 9.5, 11, -2.5], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return 3 * x + 2; };
    // trà sữa
    var cups = [], prices = [], n, k, x0 = -4.2;
    for (n = 1; n <= 3; n++) {
      var gx = x0 + (n - 1) * 3.4;
      for (k = 0; k < n; k++) {
        var cx = gx + k * 0.9;
        cups.push(S.polygon([[cx, 5.2], [cx + 0.7, 5.2], [cx + 0.55, 4.2], [cx + 0.15, 4.2]], { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2 }));
      }
      prices.push(S.tex([gx + (n - 1) * 0.45 + 0.35, 3.4], String(25 * n), { color: K.yellow, size: 0.95 }));
    }
    var tn = S.tex([6.5, 7.2], 'T = 25n', { color: K.yellow, size: 1.5 });
    var tn2 = S.text([6.5, 6.0], '$n$ cốc → $25n$ nghìn đồng', { color: K.text });
    // các thành phần của biểu thức
    var e1 = S.tex([-2.2, 7.4], '3', { color: K.blue, size: 1.6 });
    var e2 = S.tex([-1.5, 7.4], 'x', { color: K.green, size: 1.6 });
    var e3 = S.tex([-0.4, 7.4], '+\\,2', { color: K.orange, size: 1.6 });
    var l1 = S.text([-2.2, 6.3], 'hệ số', { color: K.blue });
    var l2 = S.text([-1.0, 6.3], 'biến', { color: K.green });
    var l3 = S.text([0.7, 6.3], 'hằng số', { color: K.orange });
    var graph = S.graph(f, -1.6, 2.3, { color: K.blue, width: 3 });
    var xv = S.value(0);
    var P = S.point(function () { return [xv.s.v, f(xv.s.v)]; }, { color: K.yellow, r: 6 });
    var dx = S.segment(function () { return [xv.s.v, 0]; }, function () { return [xv.s.v, f(xv.s.v)]; }, { color: K.yellow, dash: 6, width: 2 });
    var X = S.point(function () { return [xv.s.v, 0]; }, { color: K.green, r: 5 });
    var calc = S.tex([7.3, 5.2], function () {
      var x = xv.s.v, xs = x < 0 ? '(' + S.fmt(x, 0) + ')' : S.fmt(x, 0);
      return '3\\cdot ' + xs + ' + 2 = ' + S.fmt(f(x), 0);
    }, { color: K.yellow, size: 1.2 });
    var sub = S.tex([7.3, 3.7], function () { return 'x = ' + S.fmt(xv.s.v, 0); }, { color: K.green, size: 1.1 });
    var neg1 = S.tex([7.3, 2.0], '(-2)^2 = 4', { color: K.green, size: 1.1 });
    var neg2 = S.tex([7.3, 0.9], '-(-2)^2 = -4', { color: K.red, size: 1.1 });
    var sm = S.tex([7.3, 7.4], '\\text{Thay } x \\;\\Rightarrow\\; \\text{tính}', { color: K.yellow, size: 1.0 });

    S.step('Quán trà sữa bán mỗi cốc $25$ nghìn: $1$ cốc trả $25$, $2$ cốc trả $50$, $3$ cốc trả $75$.',
      [S.lag(S.fadeIn(cups, { scale: 0.3, dur: 0.5 }), 0.15), S.lag(S.write(prices), 0.4, 1.2)]);
    S.step('Thay vì liệt kê mãi, ta dùng một chữ cái: mua <b>$n$ cốc</b> thì trả <b>$25n$</b> nghìn đồng. Chữ $n$ là <b>biến</b>.',
      [S.write(tn), S.fadeIn(tn2, { delay: 0.8 }), S.indicate(prices, { delay: 1.2 })]);
    S.step('Xét biểu thức $3x + 2$: số $3$ là <b>hệ số</b>, $x$ là <b>biến</b>, số $2$ là <b>hằng số</b>.',
      [S.fadeOut([cups, prices, tn, tn2].reduce(function (a, b) { return a.concat(b); }, []), { dur: 0.5 }), S.write([e1, e2, e3], { delay: 0.6 }), S.lag(S.fadeIn([l1, l2, l3], { shift: [0, -0.2] }), 0.3, 1.8)]);
    S.step('Mỗi giá trị của $x$ cho đúng một giá trị của biểu thức. Các cặp $(x;\\ 3x+2)$ vẽ thành một đường thẳng.',
      [S.create(graph, { dur: 1.6 }), S.fadeIn([P, dx, X], { delay: 1 }), S.fadeIn(sub, { delay: 1.2 })]);
    S.step('<b>Phép thế</b>: thay $x = 2$ vào biểu thức: $3 \\cdot 2 + 2 = 8$.',
      [S.fadeIn(calc), S.set(xv, { v: 2, dur: 2, ease: 'inOut' })]);
    S.step('Thay số âm phải đặt trong <b>ngoặc</b>: $x = -1$ cho $3 \\cdot (-1) + 2 = -1$.',
      [S.set(xv, { v: -1, dur: 2.2, ease: 'inOut' }), S.indicate(calc, { delay: 1.8 })]);
    S.step('Cẩn thận với lũy thừa: với $x = -2$ thì $x^2 = (-2)^2 = 4$ nhưng $-x^2 = -(-2)^2 = -4$.',
      [S.fadeOut([calc, sub, dx, P, X, graph], { dur: 0.5 }), S.write(neg1, { delay: 0.6 }), S.write(neg2, { delay: 1.6 })]);
    S.step('<b>Tóm lại:</b> biến là chữ thay cho số; phép thế là thay số vào biểu thức rồi tính theo thứ tự phép tính, số âm đặt trong ngoặc.',
      [S.write(sm), S.indicate([neg1, neg2])], { wait: 1.5 });
  }
});
