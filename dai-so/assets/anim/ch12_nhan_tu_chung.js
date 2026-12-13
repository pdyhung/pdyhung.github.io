/* Hoạt hình ch12 bài 5: đặt nhân tử chung — phân phối ngược */
GeoAnim.register('ch12_nhan_tu_chung', {
  bbox: [-2, 7.5, 14, -3.5],
  build: function (S, K) {
  function R(x0, y0, x1, y1, c, fo) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: c, fill: c, fillOpacity: fo || 0.4, width: 2 }); }
  function cl(c, s) { return '\\color{' + K[c] + '}{' + s + '}'; }

    function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
    // hình chữ nhật 6x^2 + 9x = 3x(2x + 3)
    var X = 1.4, u = 0.5, H = 3 * X, W1 = 2 * X, W2 = 3 * u;
    var r1 = R(0, 0, W1, H, K.blue, 0.4), r2 = R(W1, 0, W1 + W2, H, K.green, 0.4);
    var out = S.polygon([[0, 0], [W1 + W2, 0], [W1 + W2, H], [0, H]], { color: K.white, width: 3 });
    var a1 = S.tex([W1 / 2, H / 2], '6x^2', { size: 1.1 }), a2 = S.tex([W1 + W2 / 2, H / 2], '9x', { size: 1 });
    var lh = S.tex([-0.9, H / 2], '3x', { color: K.yellow });
    var lw1 = S.tex([W1 / 2, -0.6], '6x^2 : 3x = ' + 2 + 'x', { color: K.blue, size: 0.85 }), lw2 = S.tex([W1 + W2 / 2 + 0.3, -1.4], '9x : 3x = 3', { color: K.green, size: 0.85 });
    var e1 = S.tex([10, 5.5], '6x^2 + 9x = 3x(2x + 3)', { size: 1.2, color: K.yellow });
    // ví dụ tổng quát
    var co = [6, -9, 15], pw = [3, 2, 1];
    var g = gcd(gcd(co[0], co[1]), co[2]);
    var mn = Math.min.apply(null, pw);
    function mono(c, k, first) { var ab = Math.abs(c); var s = (c < 0 ? (first ? '-' : ' - ') : (first ? '' : ' + ')); return s + (ab === 1 && k > 0 ? '' : ab) + (k === 0 ? '' : (k === 1 ? 'x' : 'x^{' + k + '}')); }
    var poly = co.map(function (c, i) { return mono(c, pw[i], i === 0); }).join('');
    var tp = S.tex([6, 6.4], poly, { size: 1.4 });
    var tg = S.tex([6, 5], '\\gcd(' + co.map(Math.abs).join(', ') + ') = ' + g, { color: K.blue, size: 1.05 });
    var tm = S.tex([6, 3.8], 'x^{' + pw.join('},\\,x^{') + '} \\;\\Rightarrow\\; \\text{số mũ nhỏ nhất } ' + mn, { color: K.green, size: 1.05 });
    var cf = g + 'x';
    var tc = S.tex([6, 2.5], '\\text{Nhân tử chung: } ' + cl('yellow', cf), { size: 1.2 });
    var q = co.map(function (c, i) { var qc = c / g, qk = pw[i] - mn; return mono(qc, qk, true); });
    var rows = co.map(function (c, i) { return S.tex([6, 1.3 - i * 0.8], mono(c, pw[i], true) + ' = ' + cl('yellow', cf) + ' \\cdot (' + q[i] + ')', { size: 0.95 }); });
    var fin = S.tex([6, -1.5], poly + ' = ' + cl('yellow', cf) + '\\,(' + q.map(function (s2, i) { return i === 0 ? s2 : (s2[0] === '-' ? ' - ' + s2.slice(1) : ' + ' + s2); }).join('') + ')', { size: 1.25 });
    var fc = S.tex([6, -2.6], '\\text{Nhân lại để kiểm tra: } ' + cf + '\\cdot 2x^2 = ' + (g * 2) + 'x^3 \\;\\checkmark', { size: 0.9, color: K.green });
    S.step('Hình chữ nhật chia hai phần có diện tích $6x^2$ và $9x$; chiều cao chung là $3x$.',
      [S.create(out, { dur: 1.2 }), S.fadeIn([r1, r2], { delay: 0.8 }), S.write(a1, { delay: 1.2 }), S.write(a2, { delay: 1.4 }), S.write(lh, { delay: 1.6 })]);
    S.step('Chiều dài mỗi phần = diện tích : chiều cao: $6x^2 : 3x = 2x$ và $9x : 3x = 3$.',
      [S.write(lw1), S.write(lw2, { delay: 0.8 })]);
    S.step('Diện tích cả hình: $6x^2 + 9x = 3x(2x + 3)$. Đặt nhân tử chung là <b>phân phối ngược</b>.',
      [S.write(e1), S.indicate(lh, { delay: 0.8 })]);
    S.step('Ta làm cho đa thức dài hơn: $' + poly + '$. Tìm nhân tử chung lớn nhất.',
      [S.fadeOut([out, r1, r2, a1, a2, lh, lw1, lw2, e1], { dur: 0.6 }), S.write(tp, { delay: 0.7 })]);
    S.step('Phần hệ số: ước chung lớn nhất của ' + co.map(Math.abs).join(', ') + ' là $' + g + '$.',
      [S.write(tg)]);
    S.step('Phần biến: lấy $x$ với <b>số mũ nhỏ nhất</b> là $' + mn + '$. Nhân tử chung lớn nhất là $' + cf + '$.',
      [S.write(tm), S.write(tc, { delay: 1.2 })]);
    S.step('Chia từng hạng tử cho $' + cf + '$ để được phần còn lại trong ngoặc.',
      [S.lag(rows.map(function (m) { return S.write(m); }), 0.7)]);
    S.step('Gộp lại: đặt $' + cf + '$ ra ngoài, nhân lại để kiểm tra.',
      [S.write(fin), S.write(fc, { delay: 1.2 })]);
    S.step('<b>Tóm lại:</b> $AB + AC = A(B + C)$ — tìm ƯCLN, chia từng hạng tử, rồi nhân lại để kiểm tra.',
      [S.indicate(fin, { dur: 1.2 })], { wait: 1.5 });
  }
});
