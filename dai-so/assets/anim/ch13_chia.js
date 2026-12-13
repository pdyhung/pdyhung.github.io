/* Hoạt hình ch13 bài 2: chia tổng hợp (2x³ − 3x² + 4x − 5) : (x − 2) */
GeoAnim.register('ch13_chia', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var coef = [2, -3, 4, -5], a = 2, n = coef.length;
    var res = [coef[0]], prod = [null];
    for (var i = 1; i < n; i++) { prod.push(a * res[i - 1]); res.push(coef[i] + prod[i]); }
    var xs = [], i0;
    for (i0 = 0; i0 < n; i0++) xs.push(-2.6 + 2.6 * i0);
    var yC = 1.6, yP = 0.2, yR = -1.4;
    var top = S.tex([0, 3.6], '157 = 12 \\cdot 13 + 1', { color: K.white, size: 1.5 });
    var hline = S.segment([-4.2, -0.6], [5.6, -0.6], { color: K.muted, width: 2 });
    var vline = S.segment([-4.2, 2.4], [-4.2, -2.2], { color: K.muted, width: 2 });
    var abox = S.tex([-5.6, yC], 'a = ' + a, { color: K.orange, size: 1.2 });
    var cT = coef.map(function (c, i) { return S.tex([xs[i], yC], String(c), { color: K.blue, size: 1.3 }); });
    var pT = [], rT = [], arr = [];
    for (var j = 0; j < n; j++) {
      rT.push(S.tex([xs[j], yR], String(res[j]), { color: j === n - 1 ? K.yellow : K.green, size: 1.3 }));
      if (j > 0) {
        pT.push(S.tex([xs[j], yP], String(prod[j]), { color: K.orange, size: 1.2 }));
        arr.push(S.arrow([xs[j - 1] + 0.3, yR + 0.45], [xs[j] - 0.35, yP - 0.3], { color: K.orange, width: 2 }));
      } else { pT.push(null); arr.push(null); }
    }
    var Q = 'Q(x) = ' + res[0] + 'x^2 + ' + (res[1] === 1 ? '' : res[1]) + 'x + ' + res[2];
    var q = S.tex([0.5, -3.1], Q + ',\\qquad R = ' + res[3], { color: K.yellow, size: 1.3 });
    var P3 = coef[0] * 27 + coef[1] * 9 + coef[2] * 3 + coef[3];
    var Q3 = res[0] * 9 + res[1] * 3 + res[2];
    var chk = S.tex([0.5, -4.2], 'x=3:\\ P(3) = ' + P3 + ' = (3-2)\\cdot ' + Q3 + ' + ' + res[3], { color: K.green, size: 1.1 });
    var P = S.tex([0, 3.6], 'P(x) = 2x^3 - 3x^2 + 4x - 5,\\quad D(x) = x - 2', { color: K.white, size: 1.2 });
    var eq = S.tex([0, 3.6], 'P(x) = (x-2)\\,Q(x) + R', { color: K.yellow, size: 1.4 });

    S.step('Chia số: $157 = 12\\cdot 13 + 1$ (thương $13$, dư $1$). Đa thức cũng chia có dư: <b>số bị chia = số chia × thương + số dư</b>.',
      [S.write(top)]);
    S.step('Chia $P(x)=2x^3-3x^2+4x-5$ cho $x-2$. Viết các hệ số của $P$ thành một hàng; số chia $x-a$ cho ta $a=2$.',
      [S.fadeOut(top, { dur: 0.4 }), S.write(P, { delay: 0.5 }), S.lag(cT.map(function (c) { return S.fadeIn(c, { shift: [0, 0.3] }); }), 0.3, 0.8), S.create(abox, { delay: 1.2 }), S.create(vline, { delay: 1.2 }), S.create(hline, { delay: 1.4 })]);
    S.step('<b>Hạ</b> hệ số đầu xuống: $' + res[0] + '$.',
      [S.fadeIn(rT[0], { shift: [0, 0.8] })]);
    var stp = [];
    for (var k = 1; k < n; k++) {
      (function (k) {
        var what = k < n - 1 ? 'hệ số của thương' : '<b>số dư</b>';
        S.step('Nhân $' + res[k - 1] + '\\cdot ' + a + ' = ' + prod[k] + '$, rồi cộng với $' + coef[k] + '$ được $' + res[k] + '$ — ' + what + '.',
          [S.create(arr[k]), S.fadeIn(pT[k], { delay: 0.6, shift: [0, 0.3] }), S.fadeIn(rT[k], { delay: 1.4, shift: [0, 0.3] })]);
      })(k);
    }
    S.step('Đọc kết quả: thương $Q(x) = ' + res[0] + 'x^2 + ' + (res[1] === 1 ? '' : res[1]) + 'x + ' + res[2] + '$ (bậc thấp hơn $P$ một bậc) và số dư $R = ' + res[3] + '$.',
      [S.write(q), S.indicate(rT[3], { delay: 0.6 })]);
    S.step('Kiểm tra: $P(x) = (x-2)\\,Q(x) + R$. Thử $x=3$: hai vế cùng bằng $' + P3 + '$. (Số dư cũng chính là $P(2)=' + res[3] + '$.)',
      [S.retex(P, 'P(x) = (x-2)(2x^2 + x + 6) + 7'), S.write(chk, { delay: 0.8 })], { wait: 1.5 });
  }
});
