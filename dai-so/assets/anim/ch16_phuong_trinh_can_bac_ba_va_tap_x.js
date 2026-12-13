/* Hoạt hình ch16 bài 3: căn bậc ba xác định với mọi x và không có nghiệm ngoại lai; căn bậc hai có tập xác định */
GeoAnim.register('ch16_phuong_trinh_can_bac_ba_va_tap_x', {
  bbox: [-4.5, 5, 11, -4], axes: 'numbers',
  build: function (S, K) {
    var cb = function (x) { return Math.cbrt(x - 1); };
    var tb = S.value(-1);
    var gc = S.graph(cb, -4.5, 11, { color: K.blue, width: 3 });
    var hl = S.line(function () { return [0, tb.s.v]; }, function () { return [1, tb.s.v]; }, { color: K.orange, width: 2.5 });
    var Pc = S.point(function () { var b = tb.s.v; return [b * b * b + 1, b]; }, { color: K.yellow, r: 6 });
    var Dc = S.segment(function () { var b = tb.s.v; return [b * b * b + 1, b]; }, function () { var b = tb.s.v; return [b * b * b + 1, 0]; }, { color: K.yellow, dash: 6, width: 2 });
    var tf = S.tex([-4.2, 4.2], '\\sqrt[3]{x-1} = b', { color: K.white, size: 1.05, anchor: 'left' });
    var tx = S.tex([-4.2, 3.2], function () { return 'b = ' + S.fmt(tb.s.v, 1) + ' \\Rightarrow x = b^3 + 1 = ' + S.fmt(tb.s.v * tb.s.v * tb.s.v + 1, 2); }, { color: K.yellow, size: 0.85, anchor: 'left' });
    var domC = S.segment([-4.5, 0], [11, 0], { color: K.green, width: 7 });
    var tdC = S.tex([-4.2, 2.3], '\\text{Tập xác định: } \\mathbb{R}', { color: K.green, size: 0.9, anchor: 'left' });
    var cube = S.tex([-4.2, 1.4], 'x - 1 = 2^3 \\Rightarrow x = 9', { color: K.white, size: 0.9, anchor: 'left' });
    var P9 = S.point([9, 2], { color: K.yellow, r: 6, label: '(9;\\,2)', labelDir: [0.9, 0.5] });
    var sq = function (x) { return Math.sqrt(x - 3); };
    var gs = S.graph(sq, 3, 11, { color: K.teal, width: 3 });
    var bad = S.polygon([[-4.5, 4.4], [3, 4.4], [3, -3.6], [-4.5, -3.6]], { color: K.red, fill: K.red, fillOpacity: 0.12, width: 0 });
    var domS = S.segment([3, 0], [11, 0], { color: K.green, width: 7 });
    var Pst = S.point([3, 0], { color: K.teal, r: 6 });
    var ts = S.tex([-4.2, 4.2], '\\sqrt{x-3} = b', { color: K.teal, size: 1.05, anchor: 'left' });
    var tds = S.tex([-4.2, 3.2], '\\text{Cần } x - 3 \\ge 0 \\Rightarrow x \\ge 3', { color: K.green, size: 0.9, anchor: 'left' });
    var Ps = S.point(function () { var b = tb.s.v; return [b * b + 3, b]; }, { color: K.yellow, r: 6, visible: function () { return tb.s.v >= 0; } });
    var tno = S.tex([-4.2, 2.1], '\\sqrt{x-3} = b < 0 \\Rightarrow \\text{vô nghiệm}', { color: K.red, size: 0.9, anchor: 'left' });
    var asy = S.line([3, 0], [3, 1], { color: K.purple, dash: 8, width: 2 });
    var hole = S.circle([3, 0], 0.13, { color: K.purple, fill: '#0f1117', fillOpacity: 1, width: 3 });
    var tinv = S.tex([-4.2, 1.1], '\\dfrac{1}{\\sqrt{x-3}}:\\ x > 3', { color: K.purple, size: 0.95, anchor: 'left' });
    var fin1 = S.tex([-4.2, 4.2], '\\sqrt[3]{A} = B \\iff A = B^3', { color: K.blue, size: 1, anchor: 'left' });
    var fin2 = S.tex([-4.2, 3.2], '\\sqrt{f(x)}:\\ f(x) \\ge 0', { color: K.teal, size: 1, anchor: 'left' });

    S.step('Căn bậc ba: vẽ $y = \\sqrt[3]{x-1}$. Đồ thị trải dài khắp trục hoành, vì số thực nào cũng có căn bậc ba.',
      [S.create(gc, { dur: 1.6 }), S.write(tf, { delay: 0.8 }), S.create(domC, { delay: 1.4, dur: 1 }), S.write(tdC, { delay: 1.6 })]);
    S.step('Kéo đường ngang $y = b$: nó luôn cắt đồ thị <b>đúng một điểm</b>, kể cả khi $b$ âm. Vậy $\\sqrt[3]{x-1} = b$ không bao giờ vô nghiệm.',
      [S.fadeIn([hl, Pc, Dc, tx]), S.set(tb, { v: 2, dur: 3.2, delay: 0.3, ease: 'inOut' })]);
    S.step('Lập phương hai vế là phép biến đổi <b>đảo ngược được</b>: $b = 2$ cho $x - 1 = 2^3$, nên $x = 9$. Không cần thử lại, không có nghiệm ngoại lai.',
      [S.write(cube), S.indicate(Pc, { delay: 0.5 }), S.create(P9, { delay: 0.6 })]);
    S.step('Căn bậc hai thì khác. Với $y = \\sqrt{x-3}$, cần $x - 3 \\ge 0$: vùng đỏ bên trái $x = 3$ không có điểm nào của đồ thị.',
      [S.fadeOut([gc, tf, tx, tdC, cube, Pc, Dc, P9, domC, hl], { dur: 0.5 }),
       S.create(gs, { delay: 0.6, dur: 1.4 }), S.fadeIn(bad, { delay: 0.8 }), S.create(Pst, { delay: 0.8 }),
       S.write(ts, { delay: 0.8 }), S.write(tds, { delay: 1.2 }), S.create(domS, { delay: 1.6, dur: 1 })]);
    S.step('Trả đường ngang về $b = 2$ rồi kéo xuống: khi $b \\ge 0$ có một nghiệm $x = b^2 + 3$; khi $b < 0$ đường ngang không chạm đồ thị — <b>vô nghiệm</b>.',
      [S.set(tb, { v: 2, dur: 0.8 }), S.fadeIn([hl, Ps]), S.set(tb, { v: -1.5, dur: 3, delay: 1, ease: 'inOut' }), S.write(tno, { delay: 3.2 })]);
    S.step('Khi căn nằm ở mẫu, $\\dfrac{1}{\\sqrt{x-3}}$ cần $x - 3 > 0$: điểm $x = 3$ cũng bị loại (mẫu bằng $0$).',
      [S.fadeOut([hl, Ps, tno, tds], { dur: 0.4 }), S.create(asy), S.create(hole, { delay: 0.3 }), S.write(tinv, { delay: 0.6 })]);
    S.step('Tổng kết: căn bậc ba $\\sqrt[3]{A} = B \\iff A = B^3$, xác định với mọi $x$. Căn bậc chẵn đòi $f(x) \\ge 0$ và phải thử lại nghiệm.',
      [S.fadeOut([tinv, asy, hole, ts], { dur: 0.4 }), S.write(fin1, { delay: 0.4 }), S.write(fin2, { delay: 1.2 }), S.indicate(domS, { delay: 1.6 })], { wait: 1.5 });
  }
});
