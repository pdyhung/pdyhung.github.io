/* Hoạt hình ch15 bài 1: giải 4^x = 8 bằng cách đưa về cùng cơ số 2 và so sánh số mũ */
GeoAnim.register('ch15_giai_pt_mu', {
  bbox: [-6, 10, 10, -2], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return Math.pow(4, x); };
    var xs = Math.log(8) / Math.log(4); // 1,5
    var g = S.graph(f, -5.5, 1.67, { color: K.blue, width: 3 });
    var gl = S.tex([-1.6, 3.6], 'y = 4^x', { color: K.blue, size: 1 });
    var hl = S.segment([-6, 8], [3, 8], { color: K.orange, width: 3 });
    var hlab = S.tex([-4.6, 8.6], 'y = 8', { color: K.orange, size: 0.95 });
    var P = S.point([xs, 8], { color: K.yellow, r: 7 });
    var drop = S.segment([xs, 8], [xs, 0], { color: K.yellow, dash: 6, width: 2 });
    var xq = S.tex([xs, -1.1], 'x = \\,?', { color: K.yellow, size: 1 });
    var t = S.value(-1);
    var Q = S.point(function () { return [t.s.v, f(t.s.v)]; }, { color: K.teal, r: 6 });
    var rd = S.tex([6.6, 9.1], function () { return '4^{' + S.fmt(t.s.v, 2) + '} = ' + S.fmt(f(t.s.v), 2); }, { color: K.teal, size: 0.9 });
    var l1 = S.tex([6.6, 7.4], '4^x = 8', { color: K.white, size: 1.1 });
    var l2 = S.tex([6.6, 6.0], '(2^2)^x = 2^3', { color: K.white, size: 1.1 });
    var l3 = S.tex([6.6, 4.6], '2^{2x} = 2^3', { color: K.white, size: 1.1 });
    var l4 = S.tex([6.6, 3.2], '2x = 3', { color: K.yellow, size: 1.2 });
    var l5 = S.tex([6.6, 1.8], 'x = ' + S.fmt(xs, 1), { color: K.yellow, size: 1.3 });
    var chk = S.tex([6.6, 0.5], '4^{1{,}5} = 2^3 = ' + Math.round(Math.pow(4, xs)), { color: K.green, size: 0.95 });
    var rule = S.tex([6.6, 7.4], 'b^m = b^n \\iff m = n', { color: K.yellow, size: 1.2 });

    S.step('Muốn biết $x$ để $4^x = 8$, ta vẽ đồ thị hàm mũ $y = 4^x$ — hàm luôn <b>đồng biến</b>.',
      [S.create(g, { dur: 1.6 }), S.write(gl, { delay: 1 }), S.write(l1, { delay: 1.2 })]);
    S.step('Vẽ thêm đường ngang $y = 8$. Đồ thị cắt nó tại đúng <b>một</b> điểm; hoành độ của điểm đó là nghiệm.',
      [S.create(hl), S.write(hlab, { delay: 0.5 }), S.create(P, { delay: 1 }), S.create(drop, { delay: 1.3 }), S.write(xq, { delay: 1.6 })]);
    S.step('Tìm nghiệm bằng đại số: viết $4 = 2^2$ và $8 = 2^3$ để hai vế cùng <b>cơ số $2$</b>.',
      [S.write(l2, { dur: 1.2 })]);
    S.step('Nhân số mũ: $(2^2)^x = 2^{2x}$. Hai vế đều là lũy thừa của $2$.',
      [S.write(l3, { dur: 1.2 })]);
    S.step('Vì $y = 2^u$ đơn điệu nên hai lũy thừa cùng cơ số bằng nhau khi <b>số mũ bằng nhau</b>: $2x = 3$.',
      [S.write(l4, { dur: 1.2 }), S.indicate(l3, { delay: 0.8 })]);
    S.step('Suy ra $x = 1{,}5$. Hãy kéo một điểm chạy trên đồ thị để kiểm tra: tới $x = 1{,}5$ thì $4^x$ đúng bằng $8$.',
      [S.write(l5), S.fadeIn([Q, rd], { delay: 0.3 }), S.set(t, { v: xs, dur: 3.5, delay: 0.8, ease: 'inOut' }), S.write(chk, { delay: 4.3 })], { wait: 0.5 });
    S.step('<b>Quy tắc:</b> với $b > 0$, $b \\ne 1$ thì $b^m = b^n \\iff m = n$. Đưa về cùng cơ số rồi so sánh số mũ.',
      [S.fadeOut([l1, l2, l3, l4, l5, chk, rd]), S.write(rule, { delay: 0.8 }), S.indicate(rule, { delay: 1.8 }), S.indicate(P, { delay: 1.8 })], { wait: 1.2 });
  }
});
