/* Hoạt hình ch12 bài 4: nhân đa thức bằng bảng ô, đếm số tích và kiểm tra bằng số */
GeoAnim.register('ch12_nhan_da_thuc', {
  bbox: [-1, 6.5, 13, -4.5],
  build: function (S, K) {
  function R(x0, y0, x1, y1, c, fo) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: c, fill: c, fillOpacity: fo || 0.4, width: 2 }); }
  function cl(c, s) { return '\\color{' + K[c] + '}{' + s + '}'; }

    // (x + 2)(x^2 - 3x + 4): hệ số theo bậc tăng dần
    var P = [2, 1], Q = [4, -3, 1], i, j;
    var prod = [0, 0, 0, 0];
    for (i = 0; i < P.length; i++) for (j = 0; j < Q.length; j++) prod[i + j] += P[i] * Q[j];
    function mono(c, k) { var ab = Math.abs(c); var co = (ab === 1 && k > 0) ? '' : String(ab); return co + (k === 0 ? '' : (k === 1 ? 'x' : 'x^{' + k + '}')); }
    function sg(c, k, first) { return (c < 0 ? (first ? '-' : ' - ') : (first ? '' : ' + ')) + mono(c, k); }
    var colOf = function (k) { return [K.yellow, K.green, K.orange, K.blue][k]; };
    var rowCoef = [P[1], P[0]], rowPow = [1, 0];
    var colCoef = [Q[2], Q[1], Q[0]], colPow = [2, 1, 0];
    var cx = [3.5, 6.5, 9.5], cy = [3, 1];
    var cells = [], ctex = [], r, c;
    for (r = 0; r < 2; r++) for (c = 0; c < 3; c++) {
      var k = rowPow[r] + colPow[c], co = rowCoef[r] * colCoef[c];
      cells.push(R(cx[c] - 1.5, cy[r] - 1, cx[c] + 1.5, cy[r] + 1, colOf(k), 0.3));
      ctex.push(S.tex([cx[c], cy[r]], sg(co, k, true), { color: colOf(k), size: 1.1 }));
    }
    var frame = S.polygon([[2, 0], [11, 0], [11, 4], [2, 4]], { color: K.white, width: 2 });
    var v1 = S.segment([5, 0], [5, 4], { color: K.white, width: 1.5 }), v2 = S.segment([8, 0], [8, 4], { color: K.white, width: 1.5 });
    var h1 = S.segment([2, 2], [11, 2], { color: K.white, width: 1.5 });
    var hd = colCoef.map(function (cc, ci) { return S.tex([cx[ci], 4.7], sg(cc, colPow[ci], true), { color: K.white, size: 1.1 }); });
    var hl = rowCoef.map(function (rc, ri) { return S.tex([0.8, cy[ri]], sg(rc, rowPow[ri], true), { color: K.white, size: 1.1 }); });
    var top = S.tex([6.5, 6], '(x + 2)(x^2 - 3x + 4)', { size: 1.25 });
    var sum = prod.map(function (cc, k) { return k; }).reverse().map(function (k, idx) { return sg(prod[k], k, idx === 0); }).join('');
    var raw = S.tex([6.5, -1.3], 'x^3 - 3x^2 + 4x + 2x^2 - 6x + 8', { size: 1.1 });
    var fin = S.tex([6.5, -2.6], '= ' + sum, { size: 1.35, color: K.yellow });
    var xv = 2;
    var lhs = (xv + 2) * (xv * xv - 3 * xv + 4), rhs = prod[3] * Math.pow(xv, 3) + prod[2] * xv * xv + prod[1] * xv + prod[0];
    var chk = S.tex([6.5, -3.9], 'x = ' + xv + ':\\; (' + (xv + 2) + ')(' + (xv * xv - 3 * xv + 4) + ') = ' + lhs + ',\\quad ' + rhs + ' \\;\\checkmark', { size: 0.95, color: K.green });
    var cnt = S.tex([6.5, -1.3], '2 \\times 3 = 6 \\text{ tích}', { size: 1.1, color: K.white });
    S.step('Nhân hai đa thức: nhị thức $x + 2$ (2 hạng tử) với tam thức $x^2 - 3x + 4$ (3 hạng tử).',
      [S.write(top)]);
    S.step('Vẽ <b>bảng ô</b>: hai hàng cho hạng tử của $x + 2$, ba cột cho hạng tử của tam thức.',
      [S.create(frame), S.create([v1, v2, h1], { delay: 0.5 }), S.lag(hd.concat(hl).map(function (m) { return S.write(m); }), 0.2, 1)]);
    S.step('Hàng trên: nhân $x$ với từng hạng tử — mỗi ô một tích.',
      [S.lag([0, 1, 2].map(function (c2) { return S.fadeIn(cells[c2]); }), 0.3), S.lag([0, 1, 2].map(function (c2) { return S.write(ctex[c2]); }), 0.3, 0.3)]);
    S.step('Hàng dưới: nhân $2$ với từng hạng tử. Tổng cộng $2 \\times 3 = 6$ tích, không bỏ sót ô nào.',
      [S.lag([3, 4, 5].map(function (c2) { return S.fadeIn(cells[c2]); }), 0.3), S.lag([3, 4, 5].map(function (c2) { return S.write(ctex[c2]); }), 0.3, 0.3), S.write(cnt, { delay: 1.4 })]);
    S.step('Tô cùng màu các ô <b>đồng dạng</b>: hai ô $x^2$ (cam) và hai ô $x$ (xanh lá).',
      [S.fadeOut(cnt, { dur: 0.4 }), S.indicate([cells[1], cells[3], ctex[1], ctex[3]], { color: K.orange }), S.indicate([cells[2], cells[4], ctex[2], ctex[4]], { color: K.green, delay: 1 })]);
    S.step('Cộng các ô: $-3x^2 + 2x^2 = -x^2$ và $4x - 6x = -2x$.',
      [S.write(raw), S.write(fin, { delay: 1.2 })]);
    S.step('Kiểm tra bằng số: thay $x = ' + xv + '$ vào hai vế đều được $' + lhs + '$.',
      [S.write(chk)]);
    S.step('<b>Tóm lại:</b> nhân mỗi hạng tử với mỗi hạng tử ($m \\cdot n$ tích), rồi gộp các hạng tử đồng dạng.',
      [S.indicate(fin, { dur: 1.2 })], { wait: 1.5 });
  }
});
