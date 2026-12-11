/* Hoạt hình ch01 bài 2: hàm tích lũy F(x) = ∫_0^x (2 − t) dt, F' = f và định lý cơ bản */
GeoAnim.register('ch01_ham_tich_luy', {
  bbox: [-1, 3.3, 7.2, -2.8], axes: true,
  build: function (S, K) {
    var f = function (t) { return 2 - t; };
    var Fp = function (x) { return 2 * x - x * x / 2; };
    var X = S.value(0);
    var xv = function () { return X.s.v; };
    var lb = [1, 2, 3, 4].map(function (k) { return S.tex([k, -0.35], String(k), { color: K.muted, size: 0.6 }); });
    var gr = S.graph(f, -0.3, 4.6, { color: K.blue, width: 3 });
    var gl = S.tex([4.6, -2.3], 'f(t) = 2 - t', { color: K.blue, size: 0.75, anchor: 'left' });
    var pos = S.polygon(function () { var e = Math.min(xv(), 2), p = [[0, 0]], i; for (i = 0; i <= 30; i++) p.push([e * i / 30, f(e * i / 30)]); p.push([e, 0]); return p; }, { color: K.green, width: 0, fill: K.green, fillOpacity: 0.35 });
    var neg = S.polygon(function () { var e = Math.max(xv(), 2), p = [[2, 0]], i; for (i = 0; i <= 30; i++) p.push([2 + (e - 2) * i / 30, f(2 + (e - 2) * i / 30)]); p.push([e, 0]); return p; }, { color: K.red, width: 0, fill: K.red, fillOpacity: 0.35 });
    var curve = S.polyline(function () { var p = [], i, e = Math.max(xv(), 0.001); for (i = 0; i <= 60; i++) p.push([e * i / 60, Fp(e * i / 60)]); return p; }, { color: K.purple, width: 3.5 });
    var px = S.point(function () { return [xv(), 0]; }, { color: K.orange, r: 5, label: 'x', labelDir: [0.1, -0.45] });
    var pF = S.point(function () { return [xv(), Fp(xv())]; }, { color: K.purple, r: 5 });
    var vs = S.segment(function () { return [xv(), 0]; }, function () { return [xv(), Fp(xv())]; }, { color: K.purple, width: 1.5, dash: 6 });
    var tF = S.tex([4.6, 2.7], function () { return 'F(x) = ' + S.fmt(Fp(xv()), 2); }, { color: K.purple, size: 0.8, anchor: 'left' });
    var tdef = S.tex([4.6, 1.9], 'F(x) = \\int_0^x f(t)\\,dt', { color: K.text, size: 0.75, anchor: 'left' });
    var tthm = S.tex([4.6, 1.0], "F'(x) = f(x)", { color: K.yellow, size: 0.9, anchor: 'left' });
    var tftc = S.tex([4.6, 0.1], '\\int_a^b f = G(b) - G(a)', { color: K.yellow, size: 0.75, anchor: 'left' });
    S.step('Cho $f(t) = 2 - t$. Với mỗi $x$, đặt $F(x)$ là diện tích có dấu dưới $f$ từ $0$ đến $x$: đó là <b>hàm tích lũy</b>.',
      [S.create(gr, { dur: 1.2 }), S.fadeIn(lb), S.fadeIn(gl, { delay: 0.6 }), S.write(tdef, { delay: 1 }), S.fadeIn([px, pF, vs, curve, pos, neg, tF], { delay: 1.4 })]);
    S.step('Kéo $x$ từ $0$ tới $2$: $f > 0$ nên diện tích (xanh lá) cứ tăng, đồ thị $F$ (tím) đi lên.',
      [S.set(X, { v: 2 }, { dur: 3.5, ease: 'linear' })]);
    S.step('Tại $x = 2$ thì $f = 0$: $F$ ngừng tăng và đạt giá trị lớn nhất $F(2) = 2$.',
      [S.indicate(pF)]);
    S.step('Qua $x = 2$, $f < 0$: phần diện tích đỏ được tính là âm, nên $F$ giảm dần.',
      [S.set(X, { v: 4 }, { dur: 3.5, ease: 'linear' })]);
    S.step('Đến $x = 4$, phần dương và phần âm bù nhau: $F(4) = 0$.', [S.indicate(tF)]);
    S.step('Tốc độ tăng của $F$ tại $x$ đúng bằng chiều cao $f(x)$. Đây là <b>định lý cơ bản của giải tích</b> (phần 1).',
      [S.write(tthm), S.set(X, { v: 1 }, { delay: 0.6, dur: 2 })]);
    S.step('Hệ quả (phần 2): nếu $G$ là một nguyên hàm bất kỳ của $f$ thì tích phân từ $a$ đến $b$ bằng $G(b) - G(a)$.',
      [S.write(tftc), S.indicate(tftc, { delay: 1.6 })], { wait: 1.5 });
  }
});
