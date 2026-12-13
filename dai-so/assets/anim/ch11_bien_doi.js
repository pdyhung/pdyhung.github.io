/* Hoạt hình ch11 bài 3: y = x² biến thành y = a(x-h)² + k */
GeoAnim.register('ch11_bien_doi', {
  bbox: [-6, 7, 8, -6], axes: 'numbers',
  build: function (S, K) {
    function curve(f, x0, x1, ymin, ymax) { var pts = [], n = 160; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = f(x); if (y >= ymin && y <= ymax) pts.push([x, y]); } return pts; }

    var a = S.value(1), h = S.value(0), k = S.value(0);
    var base = S.path(curve(function (x) { return x * x; }, -3, 3, -6, 7), { color: K.grey, width: 2, dash: 7 });
    var bt = S.tex([-4.2, 5.8], 'y = x^2', { color: K.grey, size: 0.95 });
    var par = S.path(function () { return curve(function (x) { return a.s.v * Math.pow(x - h.s.v, 2) + k.s.v; }, -6, 8, -5.9, 6.9); }, { color: K.blue, width: 3 });
    var eq = S.tex([4.6, 5.8], function () {
      var A = a.s.v, H = h.s.v, Kk = k.s.v;
      return 'y = ' + (Math.abs(A - 1) < 0.005 ? '' : (Math.abs(A + 1) < 0.005 ? '-' : S.fmt(A, 2))) + '(x ' + (H >= 0 ? '-' : '+') + ' ' + S.fmt(Math.abs(H), 1) + ')^2 ' + (Kk >= 0 ? '+' : '-') + ' ' + S.fmt(Math.abs(Kk), 1);
    }, { color: K.blue, size: 0.95 });
    var V = S.point(function () { return [h.s.v, k.s.v]; }, { color: K.red, r: 6, label: 'I', labelDir: [0.4, -0.7] });
    var P = S.point(function () { return [h.s.v + 1, a.s.v + k.s.v]; }, { color: K.yellow, r: 6 });
    var P0 = S.point([1, 1], { color: K.grey, r: 5, label: '(1;\\,1)', labelDir: [0.3, -0.7] });
    var info = S.tex([4.6, 4.2], function () { return '(1;\\,1) \\to (' + S.fmt(h.s.v + 1, 1) + ';\\,' + S.fmt(a.s.v + k.s.v, 2) + ')'; }, { color: K.yellow, size: 0.85 });
    var tr = S.tex([4.6, 3.1], '\\text{tịnh tiến } (h;\\,k)', { color: K.red, size: 0.85 });
    var sc = S.tex([4.6, 3.1], '\\text{co giãn dọc hệ số } a', { color: K.orange, size: 0.85 });
    var fin = S.tex([4.6, 2.0], 'y = a(x - h)^2 + k', { color: K.yellow, size: 1.1 });
    S.step('Parabol cơ bản $y = x^2$ có đỉnh $O(0; 0)$. Ta sẽ dời, kéo giãn, lật nó để được mọi parabol khác.',
      [S.create(base, { dur: 1.6 }), S.write(bt, { delay: 1 }), S.create(par, { dur: 0.1, delay: 1.5 }), S.fadeIn([V, P, P0, eq, info], { delay: 1.6 })]);
    S.step('Thay $x$ bằng $x - 2$: parabol <b>tịnh tiến sang phải $2$ đơn vị</b>, đỉnh thành $(2; 0)$. Điểm $(1; 1)$ thành $(3; 1)$.',
      [S.fadeIn(tr), S.set(h, { v: 2, dur: 2.2, delay: 0.4, ease: 'inOut' })]);
    S.step('Cộng thêm $-3$ vào $y$: parabol <b>tịnh tiến xuống $3$ đơn vị</b>. Đỉnh mới $(h; k) = (2; -3)$, hình dạng không đổi.',
      [S.set(k, { v: -3, dur: 2.2, delay: 0.4, ease: 'inOut' })]);
    S.step('Nhân với $a = 2$: mọi tung độ so với đỉnh nhân đôi, parabol <b>hẹp lại</b>.',
      [S.fadeOut(tr), S.fadeIn(sc, { delay: 0.3 }), S.set(a, { v: 2, dur: 2.2, delay: 0.4, ease: 'inOut' })]);
    S.step('Với $a = 0{,}5$ ($0 < |a| < 1$) parabol <b>rộng ra</b>. Đỉnh vẫn đứng yên tại $(2; -3)$.',
      [S.set(a, { v: 0.5, dur: 2.2, delay: 0.3, ease: 'inOut' })]);
    S.step('Với $a < 0$, parabol <b>lật</b> (phản xạ qua đường ngang qua đỉnh) và mở xuống. Ở đây $a = -1$.',
      [S.set(a, { v: -1, dur: 2.6, delay: 0.3, ease: 'inOut' })]);
    S.step('Tóm lại: $y = a(x - h)^2 + k$ là parabol $y = x^2$ nhân tung độ với $a$ (lật nếu $a < 0$), rồi dời đỉnh về $(h; k)$.',
      [S.write(fin), S.indicate(V, { delay: 1 }), S.indicate(par, { delay: 1 })], { wait: 1.5 });
  }
});
