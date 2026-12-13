/* Hoạt hình ch16 bài 4: y = a·căn(x − h) + k — tịnh tiến, giãn, lật; rồi căn bậc ba */
GeoAnim.register('ch16_do_thi_ham_so_can_thuc', {
  bbox: [-4, 6.2, 10, -5], axes: 'numbers',
  build: function (S, K) {
    var ta = S.value(1), th = S.value(0), tk = S.value(0);
    function curve(fn, x0w) {
      return function () {
        var a = ta.s.v, h = th.s.v, k = tk.s.v, pts = [], n = 400, i, x;
        var lo = x0w ? -4 : h, hi = 10;
        for (i = 0; i <= n; i++) { x = lo + (hi - lo) * i / n; pts.push([x, a * fn(x - h) + k]); }
        return pts;
      };
    }
    var par = S.graph(Math.sqrt, 0, 10, { color: K.grey, width: 2, dash: 7 });
    var cur = S.path(curve(Math.sqrt, false), { color: K.orange, width: 3.5 });
    var parC = S.graph(Math.cbrt, -4, 10, { color: K.grey, width: 2, dash: 7 });
    var curC = S.path(curve(Math.cbrt, true), { color: K.orange, width: 3.5 });
    var pts = [[0, 0], [1, 1], [4, 2], [9, 3]].map(function (p) { return S.point(p, { color: K.blue, r: 5 }); });
    var start = S.point(function () { return [th.s.v, tk.s.v]; }, { color: K.red, r: 6 });
    var form = S.tex([-3.8, 5.2], function () {
      var a = ta.s.v, h = th.s.v, k = tk.s.v;
      return 'y = ' + S.fmt(a, 1) + '\\sqrt{x - ' + S.fmt(h, 1) + '} + (' + S.fmt(k, 1) + ')';
    }, { color: K.orange, size: 0.95, anchor: 'left' });
    var formC = S.tex([-3.8, 5.2], function () {
      var a = ta.s.v, h = th.s.v, k = tk.s.v;
      return 'y = ' + S.fmt(a, 1) + '\\sqrt[3]{x - ' + S.fmt(h, 1) + '} + (' + S.fmt(k, 1) + ')';
    }, { color: K.orange, size: 0.95, anchor: 'left' });
    var tp = S.tex([-3.8, 4.1], '\\text{Gốc: } y = \\sqrt{x}', { color: K.grey, size: 0.9, anchor: 'left' });
    var tdom = S.tex([-3.8, 3.1], function () { return '\\text{Điểm bắt đầu } (' + S.fmt(th.s.v, 0) + ';\\,' + S.fmt(tk.s.v, 0) + ')'; }, { color: K.red, size: 0.85, anchor: 'left' });
    var tcen = S.tex([-3.8, 3.1], function () { return '\\text{Tâm đối xứng } (' + S.fmt(th.s.v, 0) + ';\\,' + S.fmt(tk.s.v, 0) + ')'; }, { color: K.red, size: 0.85, anchor: 'left' });
    var tpC = S.tex([-3.8, 4.1], '\\text{Gốc: } y = \\sqrt[3]{x}', { color: K.grey, size: 0.9, anchor: 'left' });
    var sum1 = S.tex([2.4, -3.3], 'h: \\text{sang phải}\\quad k: \\text{lên}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var sum2 = S.tex([2.4, -4.2], 'a: \\text{giãn dọc; } a<0: \\text{lật qua } Ox', { color: K.yellow, size: 0.85, anchor: 'left' });

    S.step('Hàm gốc $y = \\sqrt{x}$ đi qua $(0;0)$, $(1;1)$, $(4;2)$, $(9;3)$: nửa parabola nằm ngang, đi lên nhưng càng lúc càng thoải.',
      [S.create(par, { dur: 1.6 }), S.lag(S.create(pts), 0.3, 0.4), S.write(tp, { delay: 1.2 })]);
    S.step('Dựng $y = a\\sqrt{x-h} + k$. Điểm đỏ là điểm bắt đầu $(h; k)$. Hiện $a = 1$, $h = 0$, $k = 0$: trùng đồ thị gốc.',
      [S.create(cur, { dur: 0.8 }), S.create(start, { delay: 0.4 }), S.write(form, { delay: 0.6 }), S.write(tdom, { delay: 1 })]);
    S.step('Tăng $h$ từ $0$ lên $2$: cả đồ thị <b>tịnh tiến sang phải</b> $2$ đơn vị, tập xác định thành $x \\ge 2$.',
      [S.fadeOut(pts, { dur: 0.3 }), S.set(th, { v: 2, dur: 2.2, delay: 0.3, ease: 'inOut' })]);
    S.step('Giảm $k$ từ $0$ xuống $-1$: đồ thị <b>tịnh tiến xuống</b> $1$ đơn vị, tập giá trị thành $y \\ge -1$.',
      [S.set(tk, { v: -1, dur: 2, ease: 'inOut' })]);
    S.step('Tăng $a$ từ $1$ lên $2$: đồ thị <b>giãn dọc</b> gấp đôi, điểm bắt đầu giữ nguyên, các điểm khác lên cao hơn.',
      [S.set(ta, { v: 2, dur: 2, ease: 'inOut' })]);
    S.step('Cho $a$ đổi dấu thành $-1$: đồ thị <b>lật qua</b> đường ngang $y = k$ và đi xuống, tập giá trị thành $y \\le -1$.',
      [S.set(ta, { v: -1, dur: 2.5, ease: 'inOut' })]);
    S.step('Căn bậc ba $y = a\\sqrt[3]{x-h} + k$ cũng tịnh tiến, giãn, lật như vậy, nhưng có hình chữ S, xác định với mọi $x$; $(h; k)$ là <b>tâm đối xứng</b>.',
      [S.fadeOut([cur, par, tp, form, tdom], { dur: 0.5 }), S.create(parC, { delay: 0.5, dur: 1.2 }), S.create(curC, { delay: 0.6, dur: 1.4 }),
       S.write(formC, { delay: 0.8 }), S.write(tpC, { delay: 0.8 }), S.write(tcen, { delay: 1.2 }), S.set(ta, { v: 2, dur: 1.5, delay: 2, ease: 'inOut' })]);
    S.step('Tóm lại: $h$ dịch ngang, $k$ dịch dọc, $|a|$ giãn dọc, $a < 0$ lật qua trục ngang. Đọc ngay điểm bắt đầu (hay tâm) $(h; k)$ từ công thức.',
      [S.write(sum1), S.write(sum2, { delay: 0.8 }), S.indicate(start, { delay: 1.2 })], { wait: 1.5 });
  }
});
