/* Hoạt hình ch12 bài 8: phân tích bằng hiệu hai bình phương và bình phương đúng, nhìn qua đồ thị */
GeoAnim.register('ch12_hdt_phan_tich', {
  bbox: [-10, 7.5, 10, -7.5], axes: true,
  build: function (S, K) {
  function R(x0, y0, x1, y1, c, fo) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: c, fill: c, fillOpacity: fo || 0.4, width: 2 }); }
  function cl(c, s) { return '\\color{' + K[c] + '}{' + s + '}'; }

    var A2 = 2, bq = 4, cq = 4;                      // x^2 - 4, x^2 - 4x + 4
    var f1 = function (x) { return x * x - A2 * A2; };
    var f2 = function (x) { return x * x - 4 * x + 4; };
    var f3 = function (x) { return x * x + 4; };
    var g1 = S.graph(f1, -3.1, 3.1, { color: K.blue, width: 3.5 });
    var g2 = S.graph(f2, -0.3, 4.3, { color: K.green, width: 3.5 });
    var g3 = S.graph(f3, -1.8, 1.8, { color: K.red, width: 3.5 });
    var rp = S.point([A2, 0], { color: K.yellow, r: 6, label: '2', labelDir: [0.3, -0.5] });
    var rm = S.point([-A2, 0], { color: K.yellow, r: 6, label: '-2', labelDir: [-0.4, -0.5] });
    var rd = S.point([2, 0], { color: K.yellow, r: 7, label: '2', labelDir: [0.3, -0.5] });
    var X0 = 6.6;
    var e1 = S.tex([X0, 5.5], 'x^2 - 4', { size: 1.3, color: K.blue });
    var e2 = S.tex([X0, 4], 'x^2 - 4 = x^2 - 2^2', { size: 1.05 });
    var e3 = S.tex([X0, 2.5], '= (x - 2)(x + 2)', { size: 1.25, color: K.yellow });
    var e4 = S.tex([X0, 1], '\\text{Hai nghiệm } x = \\pm ' + A2, { size: 1, color: K.yellow });
    var s1 = S.tex([X0, 5.5], 'x^2 - 4x + 4', { size: 1.3, color: K.green });
    var sa = Math.sqrt(1), sc = Math.sqrt(cq);
    var s2 = S.tex([X0, 4], '1 = 1^2,\\; 4 = 2^2,\\; 2 \\cdot 1 \\cdot 2 = ' + (2 * sa * sc) + ' = |b|', { size: 0.85 });
    var s3 = S.tex([X0, 2.5], '= (x - 2)^2', { size: 1.25, color: K.yellow });
    var s4 = S.tex([X0, 1], '\\text{Một nghiệm kép } x = 2', { size: 1, color: K.yellow });
    var r1 = S.tex([X0, 5.5], 'x^2 + 4', { size: 1.3, color: K.red });
    var r2 = S.tex([X0, 4], '\\text{Tổng hai bình phương}', { size: 1 });
    var r3 = S.tex([X0, 2.5], '\\text{luôn } > 0:\\ \\text{không có nghiệm}', { size: 1, color: K.red });
    var r4 = S.tex([X0, 1], '\\Rightarrow \\text{không phân tích được}', { size: 1, color: K.red });
    var z1 = S.tex([X0, 5.5], 'A^2 - B^2 = (A - B)(A + B)', { size: 0.95, color: K.blue });
    var z2 = S.tex([X0, 4.2], 'A^2 \\pm 2AB + B^2 = (A \\pm B)^2', { size: 0.95, color: K.green });
    var z3 = S.tex([X0, 2.9], 'A^2 + B^2 \\text{ không phân tích được}', { size: 0.95, color: K.red });
    S.step('Hãy nhìn đa thức $x^2 - 4$ qua đồ thị của nó: một parabol cắt trục hoành ở đâu?',
      [S.create(g1, { dur: 1.8 }), S.write(e1, { delay: 0.8 })]);
    S.step('Nhận dạng: hai hạng tử, <b>dấu trừ</b> ở giữa, và cả hai đều là bình phương: $x^2$ và $2^2$.',
      [S.write(e2)]);
    S.step('Áp dụng $A^2 - B^2 = (A - B)(A + B)$ với $A = x$, $B = 2$.',
      [S.write(e3)]);
    S.step('Đồ thị cắt trục tại $x = 2$ và $x = -2$ — đúng là nghiệm của hai nhân tử $x - 2$ và $x + 2$.',
      [S.create([rp, rm]), S.write(e4, { delay: 0.8 })]);
    S.step('Bình phương đúng: $x^2 - 4x + 4$. Kiểm tra $a$, $c$ chính phương và $|b| = 2\\sqrt{ac}$.',
      [S.fadeOut([g1, rp, rm, e1, e2, e3, e4], { dur: 0.6 }), S.create(g2, { delay: 0.7, dur: 1.5 }), S.write(s1, { delay: 0.8 }), S.write(s2, { delay: 1.8 })]);
    S.step('Vì vậy $x^2 - 4x + 4 = (x - 2)^2$: đồ thị chỉ <b>chạm</b> trục tại một điểm $x = 2$ (nghiệm kép).',
      [S.write(s3), S.create(rd, { delay: 0.6 }), S.write(s4, { delay: 1.2 })]);
    S.step('Còn tổng hai bình phương $x^2 + 4$ thì sao? Đồ thị nằm hẳn phía trên trục: không có nghiệm.',
      [S.fadeOut([g2, rd, s1, s2, s3, s4], { dur: 0.6 }), S.create(g3, { delay: 0.7, dur: 1.5 }), S.write(r1, { delay: 0.8 }), S.write(r2, { delay: 1.5 }), S.write(r3, { delay: 2.2 }), S.write(r4, { delay: 3 })]);
    S.step('<b>Tóm lại:</b> hiệu hai bình phương và bình phương đúng phân tích được; tổng hai bình phương thì không.',
      [S.fadeOut([g3, r1, r2, r3, r4], { dur: 0.5 }), S.write(z1, { delay: 0.6 }), S.write(z2, { delay: 1.3 }), S.write(z3, { delay: 2 }), S.indicate([z1, z2], { delay: 3 })], { wait: 1.5 });
  }
});
