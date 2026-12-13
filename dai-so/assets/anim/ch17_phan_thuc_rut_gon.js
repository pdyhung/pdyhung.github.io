/* Hoạt hình ch17 bài 1: rút gọn (x² − 9)/(x² + x − 6) = (x − 3)/(x − 2), lỗ hổng tại x = −3 */
GeoAnim.register('ch17_phan_thuc_rut_gon', {
  bbox: [-6.2, 5.2, 11.8, -4.8],
  build: function (S, K) {
    var bg = K.bg || '#0f1117';
    var f0 = function (x) { return (x * x - 9) / (x * x + x - 6); };
    var f1 = function (x) { return (x - 3) / (x - 2); };
    var ax = S.segment([-5.6, 0], [5.6, 0], { color: K.grey, width: 1.5, show: true });
    var ay = S.segment([0, -3.8], [0, 4.8], { color: K.grey, width: 1.5, show: true });
    var T1 = S.tex([9, 3.9], '\\dfrac{x^2-9}{x^2+x-6}', { size: 1.1, color: K.white });
    var T2 = S.tex([9, 2.2], '=\\dfrac{(x-3)\\textcolor{' + K.yellow + '}{(x+3)}}{\\textcolor{' + K.yellow + '}{(x+3)}(x-2)}', { size: 1.0 });
    var T3 = S.tex([9, 0.4], '=\\dfrac{x-3}{x-2}', { size: 1.1, color: K.blue });
    var T4 = S.tex([9, -1.3], 'x\\ne-3,\\ \\ x\\ne 2', { size: 0.95, color: K.red });
    var gL = S.graph(f1, -5.6, 1.7, { color: K.blue, width: 3 });
    var gR = S.graph(f1, 2.3, 5.6, { color: K.blue, width: 3 });
    var va = S.line([2, -1], [2, 1], { color: K.red, dash: 8, width: 2 });
    var hole = S.circle([-3, f1(-3)], 0.13, { color: K.blue, fill: bg, fillOpacity: 1, width: 2.5 });
    var hl = S.tex([-3, f1(-3) + 0.85], '\\text{lỗ hổng}', { color: K.yellow, size: 0.8 });
    var xv = S.value(-5);
    var P = S.point(function () { return [xv.s.v, f1(xv.s.v)]; }, { color: K.orange, r: 6 });
    var drop = S.segment(function () { return [xv.s.v, 0]; }, function () { return [xv.s.v, f1(xv.s.v)]; }, { color: K.orange, dash: 6, width: 2 });
    var R1 = S.tex([9, -2.6], function () {
      var x = xv.s.v, a = Math.abs(x + 3) < 1e-6 ? '\\dfrac{0}{0}\\text{ (không xác định)}' : S.fmt(f0(x), 3);
      return 'x=' + S.fmt(x, 2) + ':\\ \\ \\dfrac{x^2-9}{x^2+x-6}=' + a; }, { color: K.orange, size: 0.75 });
    var R2 = S.tex([9, -3.7], function () { var x = xv.s.v; return '\\dfrac{x-3}{x-2}=' + S.fmt(f1(x), 3); }, { color: K.blue, size: 0.8 });
    var W1 = S.tex([9, 3.9], '\\dfrac{x+3}{3}\\overset{?}{=}x', { size: 1.0, color: K.red });
    var W2 = S.tex([9, 2.3], function () { return 'x=3:\\ \\dfrac{6}{3}=' + S.fmt((3 + 3) / 3, 0) + '\\ne 3'; }, { size: 0.95, color: K.red });
    var fin = [S.tex([9, -1.3], '\\dfrac{x^2-9}{x^2+x-6}=\\dfrac{x-3}{x-2}', { size: 0.8, color: K.yellow }), S.tex([9, -2.6], '(x\\ne-3,\\ x\\ne2)', { size: 0.9, color: K.yellow })];

    S.step('Đây là một <b>phân thức đại số</b>: tử và mẫu đều là đa thức. Mẫu bằng $0$ khi $x=-3$ hoặc $x=2$, nên hai giá trị này bị loại (<b>điều kiện xác định</b>).',
      [S.write(T1), S.write(T4, { delay: 1.2 })]);
    S.step('Để rút gọn, ta <b>phân tích tử và mẫu thành nhân tử</b>: $x^2-9=(x-3)(x+3)$ và $x^2+x-6=(x+3)(x-2)$. Nhân tử chung là $x+3$.',
      [S.write(T2, { dur: 1.6 })]);
    S.step('Triệt tiêu nhân tử chung $x+3$ ta được phân thức gọn hơn: $\\dfrac{x-3}{x-2}$.',
      [S.write(T3), S.indicate(T2, { delay: 0.5 })]);
    S.step('Đồ thị của $\\dfrac{x-3}{x-2}$ có hai nhánh, tiệm cận đứng $x=2$. Kéo điểm cam: tại mỗi $x$ hai phân thức cho <b>cùng một giá trị</b>.',
      [S.create(gL, { dur: 1.4 }), S.create(gR, { dur: 1.4 }), S.create(va, { delay: 0.8 }), S.fadeIn([P, drop, R1, R2], { delay: 1.2 }),
       S.set(xv, { v: 1, dur: 3, delay: 1.4, ease: 'inOut' })]);
    S.step('Nhưng ở $x=-3$ phân thức gốc cho $\\dfrac{0}{0}$: vô nghĩa. Đồ thị vì thế <b>thiếu đúng một điểm</b> — một lỗ hổng tại $(-3;\\,1{,}2)$.',
      [S.set(xv, { v: -3, dur: 2.5, ease: 'inOut' }), S.create(hole, { delay: 2.2 }), S.write(hl, { delay: 2.4 })], { wait: 1 });
    S.step('Lưu ý: chỉ được gạch <b>nhân tử</b>, không gạch số hạng. Chẳng hạn $\\dfrac{x+3}{3}$ không bằng $x$.',
      [S.fadeOut([T1, T2, T3, T4, R1, R2], { dur: 0.5 }), S.write(W1, { delay: 0.6 }), S.write(W2, { delay: 1.8 })]);
    S.step('<b>Tóm lại:</b> phân tích thành nhân tử, triệt tiêu nhân tử chung; kết quả chỉ bằng phân thức gốc khi $x$ thỏa điều kiện xác định.',
      [S.fadeOut([W1, W2, P, drop], { dur: 0.4 }), S.write(fin, { delay: 0.5 }), S.indicate(hole, { delay: 1 })], { wait: 1.5 });
  }
});
