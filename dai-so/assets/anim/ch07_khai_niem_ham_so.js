/* Hoạt hình ch07 bài 1: hàm số là quy tắc mỗi đầu vào cho đúng một đầu ra */
GeoAnim.register('ch07_khai_niem_ham_so', {
  bbox: [-7, 10, 8, -1], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return 2 * x + 1; };
    var bg = K.bg || '#0f1117';
    var box = S.polygon([[-2, 6.2], [2, 6.2], [2, 8.6], [-2, 8.6]], { color: K.yellow, fill: '#2a2a1c', fillOpacity: 1, width: 3 });
    var flab = S.tex([0, 7.4], 'f(x) = 2x + 1', { color: K.yellow, size: 1 });
    var ain = S.arrow([-5.2, 7.4], [-2, 7.4], { color: K.orange, width: 3 });
    var aout = S.arrow([2, 7.4], [5.2, 7.4], { color: K.green, width: 3 });
    var tin = S.tex([-4.6, 8.3], 'x = 3', { color: K.orange, size: 1 });
    var tout = S.tex([4.6, 8.3], 'f(3) = ' + f(3), { color: K.green, size: 1 });
    var calc = S.tex([0, 4.6], 'f(3) = 2 \\cdot 3 + 1 = ' + f(3), { color: K.white, size: 1.1 });
    var g = S.graph(f, -1.2, 3.6, { color: K.blue, width: 3 });
    var tx = S.value(0);
    var P = S.point(function () { return [tx.s.v, f(tx.s.v)]; }, { color: K.yellow, r: 6 });
    var dv = S.segment(function () { return [tx.s.v, 0]; }, function () { return [tx.s.v, f(tx.s.v)]; }, { color: K.orange, dash: 6, width: 2 });
    var dh = S.segment(function () { return [0, f(tx.s.v)]; }, function () { return [tx.s.v, f(tx.s.v)]; }, { color: K.green, dash: 6, width: 2 });
    var val = S.tex([5.6, 3.2], function () { return 'x = ' + S.fmt(tx.s.v, 1) + '\\;\\Rightarrow\\; f(x) = ' + S.fmt(f(tx.s.v), 1); }, { color: K.white, size: 0.95 });
    var hl = S.line([0, 7], [1, 7], { color: K.yellow, dash: 8, width: 2 });
    var inv = S.tex([5.4, 5.6], '2x + 1 = 7 \\Rightarrow x = 3', { color: K.yellow, size: 1 });
    var par = S.graph(function (x) { return x * x; }, -3.1, 3.1, { color: K.purple, width: 3 });
    var hl9 = S.segment([-3, 9], [3, 9], { color: K.yellow, dash: 8, width: 2 });
    var q1 = S.point([-3, 9], { color: K.yellow, r: 6, label: '(-3;\\ 9)', labelDir: [-2.3, 0.1] });
    var q2 = S.point([3, 9], { color: K.yellow, r: 6, label: '(3;\\ 9)', labelDir: [0.7, 0.1] });
    var par9 = S.tex([5.4, 5.6], 'f(-3) = f(3) = 9', { color: K.yellow, size: 1 });
    var fx = S.tex([2.9, 5.6], '\\text{mỗi } x \\to \\text{đúng một } f(x)', { color: K.yellow, size: 0.9, anchor: 'left' });

    S.step('Hàm số giống một cái máy: nhập <b>đầu vào</b> $x = 3$, máy cho ra đúng <b>một</b> đầu ra.',
      [S.create(box), S.write(flab, { delay: 0.5 }), S.create([ain, aout], { delay: 0.8 }), S.fadeIn(tin, { delay: 1.2 }), S.fadeIn(tout, { delay: 2 })]);
    S.step('Quy tắc của máy là $f(x) = 2x + 1$. Thay $x = 3$: $f(3) = 7$.',
      [S.write(calc)]);
    S.step('Ta vẽ mọi cặp $(x;\\ f(x))$: đồ thị của hàm số là một đường thẳng.',
      [S.fadeOut([box, flab, ain, aout, tin, tout, calc]), S.create(g, { delay: 0.5, dur: 1.6 })]);
    S.step('Đi từ $x$ lên đồ thị rồi sang trục tung để đọc đầu ra. Mỗi $x$ ứng với đúng một điểm trên đồ thị.',
      [S.fadeIn([P, dv, dh, val]), S.set(tx, { v: 3, dur: 3.5, delay: 0.4, ease: 'inOut' })]);
    S.step('Ngược lại, cho đầu ra $7$: đường ngang $y = 7$ cắt đồ thị tại $x = 3$. Ta giải $f(x) = 7$.',
      [S.create(hl), S.write(inv, { delay: 0.8 }), S.indicate(P, { delay: 1 })]);
    S.step('Với $f(x) = x^2$, hai đầu vào $-3$ và $3$ cùng cho đầu ra $9$. Điều này được phép!',
      [S.fadeOut([g, P, dv, dh, val, hl, inv]), S.create(par, { delay: 0.6, dur: 1.5 }), S.create(hl9, { delay: 2 }), S.fadeIn([q1, q2], { delay: 2.4 }), S.write(par9, { delay: 2.6 })]);
    S.step('Nhưng ngược lại thì không: <b>mỗi đầu vào chỉ có đúng một đầu ra</b>. Đó là điều làm nên hàm số.',
      [S.fadeOut([par9, hl9, q1, q2]), S.write(fx, { delay: 0.6 }), S.indicate(par, { delay: 1.2 })], { wait: 1.5 });
  }
});
