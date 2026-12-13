/* Hoạt hình ch09 bài 1: đồ thị y = a|x − h| + k — tịnh tiến, co giãn, phản xạ chữ V */
GeoAnim.register('ch09_do_thi_ham_so_gia_tri_tuyet_doi', {
  bbox: [-7, 6.5, 7, -3.5], axes: 'numbers',
  build: function (S, K) {
    function n(v) { var s = String(Math.round(v * 10) / 10); if (s === '-0') s = '0'; return s.replace('.', '{,}'); }

    var a = S.value(1), h = S.value(0), k = S.value(0);
    function f(x) { return a.s.v * Math.abs(x - h.s.v) + k.s.v; }
    var ref = S.polyline([[-6.4, 6.4], [0, 0], [6.4, 6.4]], { color: K.grey, width: 2, dash: 7 });
    var V = S.polyline(function () {
      var A = a.s.v, H = h.s.v, Kk = k.s.v, ylim = A >= 0 ? 6.3 : -3.3;
      var d = Math.max(0.01, (ylim - Kk) / A);
      var xl = Math.max(-6.9, H - d), xr = Math.min(6.9, H + d);
      return [[xl, f(xl)], [H, Kk], [xr, f(xr)]];
    }, { color: K.blue, width: 3.5 });
    var vx = S.point(function () { return [h.s.v, k.s.v]; }, { color: K.yellow, r: 6 });
    var vl = S.tex(function () { return [h.s.v, k.s.v + (a.s.v < 0 ? 0.75 : -0.75)]; },
      function () { return '(' + n(h.s.v) + ';\\,' + n(k.s.v) + ')'; }, { color: K.yellow, size: 0.85 });
    function sg(v) { return (v < 0 ? ' - ' : ' + ') + n(Math.abs(v)); }
    var form = S.tex([0, -2.7], function () {
      var A = a.s.v, as = Math.abs(A - 1) < 0.05 ? '' : (Math.abs(A + 1) < 0.05 ? '-' : n(A));
      var hs = Math.abs(h.s.v) < 0.05 ? 'x' : 'x' + (h.s.v < 0 ? ' + ' : ' - ') + n(Math.abs(h.s.v));
      var ks = Math.abs(k.s.v) < 0.05 ? '' : sg(k.s.v);
      return 'y = ' + as + '|' + hs + '|' + ks;
    }, { color: K.white, size: 1.2 });
    var dots = [];
    for (var x = -3; x <= 3; x++) dots.push(S.point([x, Math.abs(x)], { color: K.orange, r: 5 }));
    var axisLab = S.tex([5.2, 4.6], 'y = |x|', { color: K.grey, size: 0.9 });
    var slope = S.tex([4.7, 1.5], 'a > 1:\\ \\text{hẹp hơn}', { color: K.purple, size: 0.9 });
    var d0 = f(4) , pt = S.point([4, 3], { color: K.orange, r: 6 });
    var inter = [];
    var hh = 1, kk = 2;
    var xs = [hh - kk, hh + kk];
    xs.forEach(function (x0) { inter.push(S.point([x0, 0], { color: K.teal, r: 6 })); });
    var yi = S.point([0, -Math.abs(0 - hh) + kk], { color: K.teal, r: 6 });
    var il = S.tex([-1, -0.6], S.fmt(xs[0], 0), { color: K.teal, size: 0.85 });
    var ir = S.tex([3, -0.6], S.fmt(xs[1], 0), { color: K.teal, size: 0.85 });
    var iy = S.tex([0.7, 1.35], S.fmt(-Math.abs(0 - hh) + kk, 0), { color: K.teal, size: 0.85 });
    var gen = S.tex([0, 5.4], 'y = a\\,|x - h| + k', { color: K.yellow, size: 1.4 });
    var gtxt = S.tex([0, 4.3], '\\text{đỉnh }(h;k),\\ \\text{trục đối xứng }x = h', { color: K.white, size: 0.95 });

    S.step('Bắt đầu với $y = |x|$: các điểm $(-3;3),\\ (-2;2),\\ \\ldots,\\ (3;3)$ nằm trên hai tia xuất phát từ gốc $O$ — đồ thị hình chữ V.',
      [S.lag(S.fadeIn(dots, { scale: 0.2 }), 0.15), S.create(V, { dur: 1.6, delay: 1.2 }), S.write(form, { delay: 1.2 }), S.write(axisLab, { delay: 2 })]);
    S.step('Đỉnh $O(0;0)$ và đồ thị <b>đối xứng qua trục tung</b>. Ta lấy chữ V này làm gốc để so sánh (nét đứt).',
      [S.fadeOut(dots), S.create(ref, { delay: 0.3 }), S.create([vx, vl], { delay: 0.5 })]);
    S.step('Thay $x$ bằng $x - 2$: cả chữ V <b>trượt sang phải 2 đơn vị</b>. Đỉnh bây giờ là $(2;0)$, trục đối xứng $x = 2$.',
      [S.set(h, { v: 2, dur: 2, ease: 'inOut' })]);
    S.step('Cộng thêm $-1$ ngoài dấu giá trị tuyệt đối: chữ V <b>tụt xuống 1 đơn vị</b>. Đỉnh là $(h;k) = (2;-1)$.',
      [S.set(k, { v: -1, dur: 1.8, ease: 'inOut' })]);
    S.step('Nhân với $a = 2$: hai nhánh <b>dốc gấp đôi</b>, chữ V hẹp lại. Đồ thị đi qua $(4;3)$ vì $2\\cdot|4 - 2| - 1 = 3$.',
      [S.set(a, { v: 2, dur: 2, ease: 'inOut' }), S.fadeOut(axisLab), S.create(pt, { delay: 2 })]);
    S.step('Nếu $0 < a < 1$, chữ V <b>thoải ra</b>. Ví dụ $a = 0{,}5$: nhánh rộng hơn.',
      [S.fadeOut(pt, { dur: 0.3 }), S.set(a, { v: 0.5, dur: 2, ease: 'inOut' })]);
    S.step('Nếu $a < 0$, đồ thị bị <b>lật qua trục hoành</b>: chữ Λ mở xuống, đỉnh là điểm cao nhất. Xét $y = -|x - 1| + 2$.',
      [S.set(a, { v: -1, dur: 2.2, ease: 'inOut' }), S.set(h, { v: 1, dur: 2.2, ease: 'inOut' }), S.set(k, { v: 2, dur: 2.2, ease: 'inOut' })]);
    S.step('Giao với Ox: $-|x - 1| + 2 = 0$ cho $x = ' + xs[0] + '$ hoặc $x = ' + xs[1] + '$. Giao với Oy: $y = ' + (-Math.abs(0 - hh) + kk) + '$.',
      [S.lag([S.create(inter[0]), S.create(inter[1]), S.create(yi), S.write(il), S.write(ir), S.write(iy)], 0.3)]);
    S.step('Tổng kết: đồ thị $y = a|x - h| + k$ có <b>đỉnh $(h;k)$</b>; $|a|$ càng lớn càng hẹp; $a < 0$ thì mở xuống.',
      [S.fadeOut([form, ref]), S.write(gen), S.write(gtxt, { delay: 0.8 }), S.indicate(vx, { delay: 1.5 })], { wait: 1.5 });
  }
});
