/* Hoạt hình ch09 bài 2: |A| = c — đường ngang y = c cắt chữ V: hai nghiệm, một nghiệm, vô nghiệm */
GeoAnim.register('ch09_phuong_trinh_chua_gia_tri_tuyet', {
  bbox: [-8, 10, 10, -4], axes: 'numbers',
  build: function (S, K) {
    function n(v) { var s = String(Math.round(v * 10) / 10); if (s === '-0') s = '0'; return s.replace('.', '{,}'); }

    var a = S.value(1), h = S.value(2), k = S.value(0), c = S.value(3);
    function f(x) { return a.s.v * Math.abs(x - h.s.v) + k.s.v; }
    function dd() { return (c.s.v - k.s.v) / a.s.v; }
    var V = S.polyline(function () {
      var A = a.s.v, H = h.s.v, Kk = k.s.v, d = Math.min(9, (9.6 - Kk) / A);
      var xl = Math.max(-7.9, H - d), xr = Math.min(9.9, H + d);
      return [[xl, f(xl)], [H, Kk], [xr, f(xr)]];
    }, { color: K.blue, width: 3.5 });
    var line = S.line(function () { return [0, c.s.v]; }, function () { return [1, c.s.v]; }, { color: K.yellow, width: 2.5 });
    var cl = S.tex(function () { return [8.6, c.s.v + 0.7]; }, function () { return 'y = ' + n(c.s.v); }, { color: K.yellow, size: 0.9 });
    var P1 = S.point(function () { return [h.s.v + dd(), c.s.v]; }, { color: K.red, r: 7, visible: function () { return dd() > -1e-6; } });
    var P2 = S.point(function () { return [h.s.v - dd(), c.s.v]; }, { color: K.red, r: 7, visible: function () { return dd() > 0.01; } });
    var D1 = S.segment(function () { return [h.s.v + dd(), c.s.v]; }, function () { return [h.s.v + dd(), 0]; }, { color: K.red, dash: 6, width: 2, visible: function () { return dd() > -1e-6; } });
    var D2 = S.segment(function () { return [h.s.v - dd(), c.s.v]; }, function () { return [h.s.v - dd(), 0]; }, { color: K.red, dash: 6, width: 2, visible: function () { return dd() > 0.01; } });
    // trực giác trên trục số
    var C0 = S.point([2, 0], { color: K.blue, r: 7 });
    var R = S.point([5, 0], { color: K.red, r: 7 }), L = S.point([-1, 0], { color: K.red, r: 7 });
    var sR = S.segment([2, 0], [5, 0], { color: K.green, width: 4 }), sL = S.segment([2, 0], [-1, 0], { color: K.green, width: 4 });
    var tR = S.tex([3.5, 0.8], '3', { color: K.green }), tL = S.tex([0.5, 0.8], '3', { color: K.green });
    var eq = S.tex([-5.2, -2.4], function () {
      var d = dd();
      var left = (Math.abs(a.s.v - 1) < 0.01 ? '' : n(a.s.v)) + '|x ' + (h.s.v < 0 ? '+ ' : '- ') + n(Math.abs(h.s.v)) + '|' + (k.s.v < 0 ? ' - ' + n(-k.s.v) : (k.s.v > 0 ? ' + ' + n(k.s.v) : ''));
      return left + ' = ' + n(c.s.v);
    }, { color: K.white, size: 1.1 });
    var sol = S.tex([-5.2, -3.3], 'x = 5\\ \\text{hoặc}\\ x = -1', { color: K.red, size: 1 });
    var sol1 = S.tex([-5.2, -3.3], 'x = 2', { color: K.red, size: 1 });
    var none = S.tex([5.5, 5.2], '\\text{Không cắt: vô nghiệm}', { color: K.orange, size: 1 });
    var sol2 = S.tex([-5.2, -3.3], 'x = 4\\ \\text{hoặc}\\ x = -6', { color: K.red, size: 1 });
    var iso = S.tex([-4.5, 7.6], '2|x+1| - 3 = 7\\ \\Leftrightarrow\\ |x+1| = 5', { color: K.white, size: 1 });
    var sum = S.tex([1.2, 8.8], 'c > 0:\\ 2\\ \\text{nghiệm}\\quad c = 0:\\ 1\\ \\text{nghiệm}\\quad c < 0:\\ \\text{vô nghiệm}', { color: K.yellow, size: 0.85 });

    S.step('Trên trục số, những điểm cách $2$ đúng $3$ đơn vị là $5$ và $-1$. Đó chính là nghiệm của $|x - 2| = 3$.',
      [S.create([C0, sR, sL]), S.write([tR, tL], { delay: 0.8 }), S.fadeIn([R, L], { delay: 1.2 }), S.write(eq, { delay: 1 })]);
    S.step('Vẽ đồ thị $y = |x - 2|$ — chữ V có đỉnh $(2;0)$ — rồi đường ngang $y = 3$.',
      [S.fadeOut([sR, sL, tR, tL, R, L, C0]), S.create(V, { dur: 1.6, delay: 0.4 }), S.create(line, { delay: 1.8 }), S.write(cl, { delay: 1.8 })]);
    S.step('Đường ngang cắt chữ V tại <b>hai điểm</b>. Hoành độ giao điểm là nghiệm: $x = 5$ và $x = -1$.',
      [S.create([P1, P2]), S.create([D1, D2], { delay: 0.5 }), S.write(sol, { delay: 1 })]);
    S.step('Hạ đường ngang xuống $c = 0$: hai giao điểm dồn vào <b>đỉnh</b>. Chỉ còn một nghiệm $x = 2$.',
      [S.fadeOut(sol, { dur: 0.3 }), S.set(c, { v: 0, dur: 3, ease: 'inOut' }), S.write(sol1, { delay: 3.2 })]);
    S.step('Hạ thấp hơn nữa, $c = -2 < 0$: đường ngang nằm dưới chữ V, <b>không cắt</b> — vì $|x - 2| \\ge 0$ nên vô nghiệm.',
      [S.fadeOut(sol1, { dur: 0.3 }), S.set(c, { v: -2, dur: 2, ease: 'inOut' }), S.write(none, { delay: 2.2 })]);
    S.step('Với $2|x+1| - 3 = 7$, ta <b>cô lập</b> giá trị tuyệt đối trước: $|x+1| = 5$. Đồ thị chữ V mới dời sang trái 1 và hẹp hơn.',
      [S.fadeOut(none, { dur: 0.3 }), S.write(iso, { delay: 0.3 }), S.set(a, { v: 2, dur: 2.4, delay: 0.3, ease: 'inOut' }), S.set(h, { v: -1, dur: 2.4, delay: 0.3, ease: 'inOut' }), S.set(k, { v: -3, dur: 2.4, delay: 0.3, ease: 'inOut' }), S.set(c, { v: 7, dur: 2.4, delay: 0.3, ease: 'inOut' })]);
    S.step('Đường $y = 7$ cắt chữ V tại $x = ' + (-1 + 5) + '$ và $x = ' + (-1 - 5) + '$ (vì $x + 1 = \\pm 5$). Thử lại: $2\\cdot|' + (4 + 1) + '| - 3 = 7$.',
      [S.write(sol2), S.indicate([P1, P2])]);
    S.step('Tổng kết cho $|A| = c$: $c$ dương có hai nghiệm, $c = 0$ có một nghiệm, $c$ âm vô nghiệm.',
      [S.fadeOut(iso), S.write(sum, { delay: 0.3 }), S.indicate(sum, { delay: 1.5 })], { wait: 1.5 });
  }
});
