/* Hoạt hình ch02 bài 1: tổ hợp c₁a + c₂b, và bài toán tìm hệ số để tới một điểm. */
GeoAnim.register('ch02_to_hop', {
  bbox: [-5, 7, 11, -3.5], axes: true, grid: true,
  build: function (S, K) {
    var O = [0, 0], a = [2, 1], b = [-1, 2];
    var c1 = S.value(1), c2 = S.value(1);
    var p = function () { return [c1.s.v * a[0], c1.s.v * a[1]]; };
    var q = function () { return [c1.s.v * a[0] + c2.s.v * b[0], c1.s.v * a[1] + c2.s.v * b[1]]; };
    var va = S.arrow(O, a, { color: K.blue, width: 4 }), vb = S.arrow(O, b, { color: K.orange, width: 4 });
    var la = S.tex([2.4, 0.6], '\\vec a', { color: K.blue }), lb = S.tex([-1.4, 2.1], '\\vec b', { color: K.orange });
    var ca = S.arrow(O, p, { color: K.blue, width: 6 }), cb = S.arrow(p, q, { color: K.orange, width: 6 }), r = S.arrow(O, q, { color: K.green, width: 4 });
    var f = S.tex([7.6, 5.6], function () { return '{\\color{#6aa8ff}' + S.fmt(c1.s.v, 1) + '\\,\\vec a} + {\\color{#ff9b4a}(' + S.fmt(c2.s.v, 1) + ')\\,\\vec b}'; }, { size: 1 });
    var g = S.tex([7.6, 3.6], function () { return '= ' + LA.texV(q(), 1); }, { color: K.green, size: 1 });
    var dots = [];
    for (var i = -2; i <= 3; i++) for (var j = -2; j <= 3; j++) {
      var x = i * a[0] + j * b[0], y = i * a[1] + j * b[1];
      if (x > -5 && x < 5.5 && y > -3.4 && y < 6.8) dots.push(S.point([x, y], { color: K.teal, r: 4 }));
    }
    var T = [3, 4], tg = S.point(T, { color: K.purple, r: 8, label: '\\vec x', labelDir: [0.45, 0.35] });
    var sys = S.tex([7.6, 1.4], '\\begin{cases} 2c_1 - c_2 = 3 \\\\ c_1 + 2c_2 = 4 \\end{cases}', { size: 0.95 });
    var sol = S.tex([7.6, -0.6], 'c_1 = 2,\\quad c_2 = 1', { color: K.yellow, size: 1.05 });
    var fin = S.tex([7.6, -2.3], '\\vec x = 2\\vec a + \\vec b', { color: K.yellow, size: 1.2 });

    S.step('Ta có hai vectơ $\\vec a$ và $\\vec b$. Chỉ được làm hai việc: <b>co giãn</b> từng vectơ, rồi <b>cộng</b> chúng lại.', [S.create(va), S.create(vb, { delay: 0.6 }), S.write([la, lb], { delay: 1 })]);
    S.step('Đi theo $c_1\\vec a$, rồi nối tiếp $c_2\\vec b$. Điểm tới là <b>tổ hợp tuyến tính</b> $c_1\\vec a + c_2\\vec b$.', [S.fadeOut([va, vb, la, lb]), S.create(ca, { delay: 0.6 }), S.create(cb, { delay: 1.4 }), S.create(r, { delay: 2.2 }), S.write([f, g], { delay: 2.2 })]);
    S.step('Đổi hai hệ số thì điểm tới đổi theo. Hệ số âm nghĩa là đi <b>ngược</b> vectơ.', [S.set(c1, { v: 2 }, { dur: 1.4 }), S.set(c2, { v: -1 }, { delay: 1.8, dur: 1.6 }), S.set(c1, { v: -1 }, { delay: 3.8, dur: 1.4 }), S.set(c2, { v: 1.5 }, { delay: 5.4, dur: 1.4 })]);
    S.step('Cho $c_1, c_2$ là các số nguyên, ta được cả một <b>lưới điểm</b>. Cho hệ số thực tùy ý thì lưới được lấp kín.', [S.lag(dots.map(function (d) { return S.fadeIn(d); }), 0.05)]);
    S.step('Bài toán ngược: cần tới đúng đích $\\vec x = (3;\\ 4)$ thì chọn $c_1, c_2$ bằng bao nhiêu?', [S.create(tg), S.indicate(tg, { delay: 0.8 })]);
    S.step('Viết đẳng thức theo từng thành phần, ta được một hệ hai phương trình hai ẩn.', [S.write(sys)]);
    S.step('Giải hệ: $c_1 = 2$, $c_2 = 1$. Hai mũi tên đưa ta tới đúng đích.', [S.write(sol), S.set(c1, { v: 2 }, { delay: 0.6, dur: 1.4 }), S.set(c2, { v: 1 }, { delay: 2.2, dur: 1.2 })]);
    S.step('Vậy $\\vec x$ là một tổ hợp tuyến tính của $\\vec a$ và $\\vec b$.', [S.write(fin), S.indicate(fin, { delay: 1.2 })], { wait: 1 });
  }
});
