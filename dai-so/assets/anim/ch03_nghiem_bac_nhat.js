/* Hoạt hình ch03 bài 1: nghiệm của 15x + 10y = 100 nằm trên một đường thẳng; giao điểm với trục; hệ số góc */
GeoAnim.register('ch03_nghiem_bac_nhat', {
  bbox: [-4, 10.5, 14, -2.5], axes: 'numbers',
  build: function (S, K) {
  var fm = function (x) { return String(Math.round(x * 100) / 100).replace('.', '{,}'); };
    var a = 15, b = 10, c = 100;
    var yOf = function (x) { return (c - a * x) / b; };
    var line = S.line([0, yOf(0)], [c / a, 0], { color: K.blue, width: 3 });
    var eq = S.tex([10.6, 9.2], '15x + 10y = 100', { color: K.blue, size: 1.15 });
    function sol(x, label, dir) { return S.point([x, yOf(x)], { color: K.green, r: 6, label: label, labelDir: dir || [0.9, 0.5] }); }
    var P1 = sol(4, '(4;4)'), P2 = sol(2, '(2;7)'), P3 = sol(0, '(0;10)'), P4 = sol(6, '(6;1)');
    var ch1 = S.tex([10.6, 7.6], '15\\cdot4 + 10\\cdot4 = ' + (a * 4 + b * yOf(4)) + '\\ \\checkmark', { color: K.green, size: 0.9 });
    var ch2 = S.tex([10.6, 6.6], '15\\cdot2 + 10\\cdot7 = ' + (a * 2 + b * yOf(2)) + '\\ \\checkmark', { color: K.green, size: 0.9 });
    var Q = S.point([3, 3], { color: K.red, r: 6, label: '(3;3)', labelDir: [-1, -0.6] });
    var ch3 = S.tex([10.6, 5.4], '15\\cdot3 + 10\\cdot3 = ' + (a * 3 + b * 3) + ' \\ne 100', { color: K.red, size: 0.9 });
    var Ix = S.point([c / a, 0], { color: K.teal, r: 6, label: '\\left(\\tfrac{20}{3};0\\right)', labelDir: [0.2, 0.9] });
    var Iy = S.point([0, yOf(0)], { color: K.purple, r: 6, label: '', labelDir: [0.3, 0.3] });
    var ix = S.tex([10.6, 3.8], 'y = 0 \\Rightarrow x = \\dfrac{100}{15} = \\dfrac{20}{3}', { color: K.teal, size: 0.9 });
    var iy = S.tex([10.6, 2.6], 'x = 0 \\Rightarrow y = ' + yOf(0), { color: K.purple, size: 0.9 });
    var s = S.value(3);
    var A = S.point([2, yOf(2)], { color: K.yellow, r: 6 });
    var M = S.point(function () { return [s.s.v, yOf(s.s.v)]; }, { color: K.yellow, r: 6 });
    var cr = S.point(function () { return [s.s.v, yOf(2)]; }, { r: 0.1, color: K.white });
    var dx = S.segment([2, yOf(2)], cr, { color: K.orange, width: 3 });
    var dy = S.segment(cr, M, { color: K.pink, width: 3 });
    var sl = S.tex([10.6, 1.2], function () {
      var DX = s.s.v - 2, DY = yOf(s.s.v) - yOf(2);
      return 'm = \\dfrac{\\Delta y}{\\Delta x} = \\dfrac{' + fm(DY) + '}{' + fm(DX) + '} = ' + fm(DY / DX);
    }, { color: K.yellow, size: 0.95 });
    var res = S.tex([10.6, -0.4], 'm = -\\dfrac{3}{2}', { color: K.yellow, size: 1.1 });

    S.step('Mua $x$ vở giá 15 nghìn và $y$ bút giá 10 nghìn, tiêu hết 100 nghìn đồng: $15x + 10y = 100$.', [S.write(eq)]);
    S.step('Mua 4 vở và 4 bút: $60 + 40 = 100$. Mua 2 vở và 7 bút: $30 + 70 = 100$. Mỗi cặp $(x;y)$ như vậy là một <b>nghiệm</b>.',
      [S.fadeIn(P1, { dur: 0.6 }), S.write(ch1, { delay: 0.4 }), S.fadeIn(P2, { delay: 1.8 }), S.write(ch2, { delay: 2.2 })]);
    S.step('Thêm các nghiệm $(0;10)$, $(6;1)$ … Tất cả đều nằm trên <b>một đường thẳng</b>: tập nghiệm là đường thẳng.',
      [S.fadeIn([P3, P4], { dur: 0.6 }), S.create(line, { dur: 1.8, delay: 0.5 })]);
    S.step('Cặp $(3;3)$ cho $45 + 30 = 75 \\ne 100$: không phải nghiệm, và điểm của nó <b>nằm ngoài</b> đường thẳng.',
      [S.fadeIn(Q), S.write(ch3, { delay: 0.5 })]);
    S.step('Giao điểm với trục: cho $y = 0$ được $x = \\tfrac{20}{3}$ (trục hoành); cho $x = 0$ được $y = 10$ (trục tung).',
      [S.fadeOut([ch1, ch2, ch3, Q], { dur: 0.5 }), S.fadeIn([Ix, Iy], { delay: 0.5 }), S.write(ix, { delay: 0.6 }), S.write(iy, { delay: 1.5 })]);
    S.step('Hệ số góc: lấy hai điểm trên đường thẳng, <b>độ tăng đứng</b> $\\Delta y$ chia <b>độ chạy ngang</b> $\\Delta x$. Kéo điểm vàng đi xa hơn, tỉ số vẫn không đổi!',
      [S.fadeOut([ix, iy, Ix, Iy], { dur: 0.5 }), S.fadeIn([A, M, dx, dy, sl], { delay: 0.5 }), S.set(s, { v: 6, dur: 2.5, delay: 1.2, ease: 'inOut' }), S.set(s, { v: 4, dur: 1.5, delay: 4, ease: 'inOut' })], { wait: 1 });
    S.step('Đường thẳng đi xuống từ trái sang phải nên hệ số góc <b>âm</b>: $m = -\\dfrac{3}{2}$. Nghiệm vô số, nằm trên đường thẳng; trục và độ dốc cho ta hình dạng của nó.',
      [S.write(res), S.indicate(line, { dur: 1.2 }), S.indicate(eq, { delay: 0.5 })], { wait: 1.5 });
  }
});
