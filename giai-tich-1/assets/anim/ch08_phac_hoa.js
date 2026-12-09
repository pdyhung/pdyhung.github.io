/* Hoạt hình ch08 bài 1: phác họa đồ thị f(x) = x³/3 − 2x² + 3x = x(x − 3)²/3 */
GeoAnim.register('ch08_phac_hoa', {
  bbox: [-2, 3.6, 6.4, -2.6], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x * x / 3 - 2 * x * x + 3 * x; };
    var d = function (x) { return x * x - 4 * x + 3; };
    var x0 = -0.5, x1 = 4.4;
    var fm = S.fmt(f(1), 2), fi = S.fmt(f(2), 2);
    var title = S.tex([-1.9, 3.2], 'f(x) = \\dfrac{x^3}{3} - 2x^2 + 3x', { color: K.blue, size: 0.95, anchor: 'left' });
    var Z1 = S.point([0, 0], { color: K.teal, r: 6 });
    var Z2 = S.point([3, 0], { color: K.teal, r: 6 });
    var e1 = S.tex([0.9, -1.35], 'f(x) = \\dfrac{x(x-3)^2}{3} = 0 \\Rightarrow x = 0,\\ x = 3', { color: K.teal, size: 0.85, anchor: 'left' });
    var v1 = S.segment([1, -0.35], [1, f(1)], { color: K.muted, width: 1.5, dash: 6 });
    var v2 = S.segment([3, -0.35], [3, 0], { color: K.muted, width: 1.5, dash: 6 });
    var s1 = S.tex([0.0, -0.85], 'f\' > 0\\ \\nearrow', { color: K.green, size: 0.8 });
    var s2 = S.tex([2.0, -0.85], 'f\' < 0\\ \\searrow', { color: K.red, size: 0.8 });
    var s3 = S.tex([4.0, -0.85], 'f\' > 0\\ \\nearrow', { color: K.green, size: 0.8 });
    var e2 = S.tex([0.9, -1.9], 'f\'(x) = x^2 - 4x + 3 = (x-1)(x-3)', { color: K.orange, size: 0.85, anchor: 'left' });
    var M1 = S.point([1, f(1)], { color: K.green, r: 6, label: '\\text{cực đại}', labelDir: [0.6, 0.55] });
    var M2 = S.point([3, 0], { color: K.red, r: 7 });
    var m2l = S.tex([3.75, -0.4], '\\text{cực tiểu}', { color: K.red, size: 0.8 });
    var e3 = S.tex([0.9, -2.4], 'f\'\'(x) = 2x - 4 = 0 \\Rightarrow x = 2', { color: K.purple, size: 0.85, anchor: 'left' });
    var I = S.point([2, f(2)], { color: K.purple, r: 7, label: '\\text{điểm uốn}', labelDir: [1.1, 0.55] });
    var vi = S.segment([2, -0.35], [2, f(2)], { color: K.purple, width: 1.5, dash: 6 });
    var cl = S.tex([0.45, 2.3], 'f\'\' < 0:\\ \\text{lồi}', { color: K.purple, size: 0.8 });
    var cr = S.tex([5.1, 0.6], 'f\'\' > 0:\\ \\text{lõm}', { color: K.purple, size: 0.8 });
    var g = S.graph(f, x0, x1, { color: K.yellow, width: 4 });

    S.step('Phác họa đồ thị $f(x) = \\dfrac{x^3}{3} - 2x^2 + 3x$: ta không cần vẽ hàng trăm điểm, chỉ cần tìm vài “mốc” quan trọng rồi nối chúng lại.',
      [S.write(title)]);
    S.step('Mốc 1: giao điểm với trục. $f(x) = \\dfrac{x(x-3)^2}{3} = 0$ khi $x = 0$ hoặc $x = 3$.',
      [S.create([Z1, Z2], { dur: 0.6 }), S.write(e1, { delay: 0.6 })]);
    S.step('Mốc 2: dấu của $f\'$. Vì $f\'(x) = (x-1)(x-3)$ nên $f\' > 0$ trên $(-\\infty;\\,1)$ và $(3;\\,+\\infty)$, $f\' < 0$ trên $(1;\\,3)$.',
      [S.create([v1, v2], { dur: 0.8 }), S.write(e2, { delay: 0.4 }), S.fadeIn([s1, s2, s3], { delay: 1.2, shift: [0, 0.2] })]);
    S.step('Từ đó: $f\'$ đổi dấu từ $+$ sang $-$ tại $x = 1$ nên $(1;\\ ' + fm + ')$ là điểm cực đại; đổi từ $-$ sang $+$ tại $x = 3$ nên $(3;\\ 0)$ là điểm cực tiểu.',
      [S.create(M1), S.create(M2, { delay: 0.5 }), S.fadeIn(m2l, { delay: 0.9 })]);
    S.step('Mốc 3: $f\'\'(x) = 2x - 4$ đổi dấu tại $x = 2$, nên $(2;\\ ' + fi + ')$ là điểm uốn.',
      [S.write(e3), S.create([vi, I], { delay: 0.8 })]);
    S.step('Dấu của $f\'\'$ cho biết độ cong: $x < 2$ thì $f\'\' < 0$, đồ thị lồi (hướng xuống); $x > 2$ thì $f\'\' > 0$, đồ thị lõm (hướng lên).',
      [S.fadeIn([cl, cr])]);
    S.step('Cuối cùng nối các mốc bằng một đường cong trơn: đi lên tới cực đại, đi xuống tới cực tiểu, rồi lại đi lên; uốn cong theo dấu của $f\'\'$.',
      [S.create(g, { dur: 3 })]);
    S.step('Quy trình: <b>giao điểm</b> → <b>dấu của $f\'$</b> (cực trị) → <b>dấu của $f\'\'$</b> (điểm uốn) → nối thành đường cong.',
      [S.indicate([M1, M2, I], { color: K.yellow })], { wait: 1.5 });
  }
});
