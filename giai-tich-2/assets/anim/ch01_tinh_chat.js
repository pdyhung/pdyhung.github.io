/* Hoạt hình ch01 bài 3: cộng đoạn, đảo cận, nhân hằng số với f(x) = x/2 + 1 trên [0; 4] */
GeoAnim.register('ch01_tinh_chat', {
  bbox: [-0.8, 7, 10, -1.2], axes: true,
  build: function (S, K) {
    var M = S.value(1), Cc = S.value(1.5);
    var f = function (x) { return M.s.v * (x / 2 + 1); };
    var I = function (a, b) { var g = function (x) { return x * x / 4 + x; }; return M.s.v * (g(b) - g(a)); };
    var reg = function (a, b) { return function () { var A = a(), Bb = b(), p = [[A, 0]], i; for (i = 0; i <= 30; i++) p.push([A + (Bb - A) * i / 30, f(A + (Bb - A) * i / 30)]); p.push([Bb, 0]); return p; }; };
    var z = function () { return 0; }, c = function () { return Cc.s.v; }, four = function () { return 4; };
    var lb = [1, 2, 3, 4].map(function (k) { return S.tex([k, -0.45], String(k), { color: K.muted, size: 0.6 }); });
    var gr = S.polyline(function () { var p = [], i; for (i = 0; i <= 40; i++) p.push([-0.3 + 4.6 * i / 40, f(-0.3 + 4.6 * i / 40)]); return p; }, { color: K.blue, width: 3 });
    var gl = S.tex([5, 6.4], function () { return M.s.v > 1.01 ? 'g(x) = 2f(x)' : 'f(x) = \\dfrac{x}{2} + 1'; }, { color: K.blue, size: 0.75, anchor: 'left' });
    var all = S.polygon(reg(z, four), { color: K.yellow, width: 0, fill: K.yellow, fillOpacity: 0.3 });
    var tall = S.tex([5, 5.3], function () { return '\\int_0^4 = ' + S.fmt(I(0, 4), 2); }, { color: K.yellow, size: 0.8, anchor: 'left' });
    var left = S.polygon(reg(z, c), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.4 });
    var right = S.polygon(reg(c, four), { color: K.purple, width: 0, fill: K.purple, fillOpacity: 0.4 });
    var cut = S.segment(function () { return [c(), 0]; }, function () { return [c(), f(c())]; }, { color: K.orange, width: 2.5 });
    var pc = S.point(function () { return [c(), 0]; }, { color: K.orange, r: 5, label: 'c', labelDir: [-0.3, 0.4] });
    var tL = S.tex([5, 4.3], function () { return '\\int_0^{c} = ' + S.fmt(I(0, c()), 2); }, { color: K.green, size: 0.8, anchor: 'left' });
    var tR = S.tex([5, 3.4], function () { return '\\int_{c}^4 = ' + S.fmt(I(c(), 4), 2); }, { color: K.purple, size: 0.8, anchor: 'left' });
    var tS = S.tex([5, 2.4], function () { return S.fmt(I(0, c()), 2) + ' + ' + S.fmt(I(c(), 4), 2) + ' = ' + S.fmt(I(0, 4), 2); }, { color: K.yellow, size: 0.8, anchor: 'left' });
    var trev = S.tex([5, 1.3], '\\int_4^0 f(x)\\,dx = -\\int_0^4 f(x)\\,dx = -8', { color: K.red, size: 0.75, anchor: 'left' });
    var tk = S.tex([5, 0.3], '\\int_0^4 2f(x)\\,dx = 2\\cdot 8 = 16', { color: K.blue, size: 0.75, anchor: 'left' });
    S.step('Xét $f(x) = \\dfrac{x}{2} + 1$ trên $[0; 4]$. Miền dưới đồ thị là hình thang, diện tích $\\dfrac{(1 + 3)\\cdot 4}{2} = 8$.',
      [S.create(gr, { dur: 1.2 }), S.fadeIn(lb), S.fadeIn(gl, { delay: 0.6 }), S.fadeIn(all, { delay: 1 }), S.write(tall, { delay: 1.3 })]);
    S.step('Chia đoạn tại điểm $c$: tích phân trên $[0; 4]$ tách thành hai phần, trên $[0; c]$ và trên $[c; 4]$.',
      [S.fadeOut(all), S.fadeIn([left, right, cut, pc]), S.write([tL, tR], { delay: 0.6 })]);
    S.step('Hai phần cộng lại luôn bằng toàn bộ: đây là <b>tính chất cộng đoạn</b>.', [S.write(tS)]);
    S.step('Di chuyển $c$: mỗi phần thay đổi nhưng tổng vẫn là $8$.',
      [S.set(Cc, { v: 3.2 }, { dur: 2.5 }), S.set(Cc, { v: 0.8 }, { delay: 2.6, dur: 2.5 })]);
    S.step('Đổi chiều đi từ $4$ về $0$ thì tích phân đổi dấu.', [S.write(trev)]);
    S.step('Nhân hàm với $2$: mọi chiều cao gấp đôi nên tích phân cũng gấp đôi.',
      [S.set(M, { v: 2 }, { dur: 2 }), S.write(tk, { delay: 2 })]);
    S.step('<b>Ghi nhớ:</b> cộng đoạn, đảo cận thì đổi dấu, hằng số đưa ra ngoài dấu tích phân.',
      [S.indicate([tS, trev, tk])], { wait: 1.5 });
  }
});
