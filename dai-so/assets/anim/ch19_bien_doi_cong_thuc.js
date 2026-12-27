/* Hoạt hình ch19 bài 5: biến đổi công thức F = 9/5 C + 32 để tìm C — hoàn tác theo thứ tự ngược */
GeoAnim.register('ch19_bien_doi_cong_thuc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var C = 37, a = C * 9 / 5, F = a + 32;
    function fmt(x) { return String(Math.round(x * 10) / 10).replace('.', '{,}'); }
    var title = S.tex([0, 4.2], 'F = \\dfrac95 C + 32', { color: K.white, size: 1.3 });
    var xs = [-6, -2, 2, 6], names = ['C', '\\times\\dfrac95', '+\\,32', 'F'];
    var cols = [K.green, K.orange, K.orange, K.yellow];
    function box(x, y, c) { return S.polygon([[x - 1.2, y + 0.6], [x + 1.2, y + 0.6], [x + 1.2, y - 0.6], [x - 1.2, y - 0.6]], { color: c, fill: c, fillOpacity: 0.15, width: 2.5 }); }
    var fw = xs.map(function (x, i) { return box(x, 2.3, cols[i]); });
    var fwl = xs.map(function (x, i) { return S.tex([x, 2.3], names[i], { color: cols[i], size: 0.95 }); });
    var fwa = [0, 1, 2].map(function (i) { return S.arrow([xs[i] + 1.3, 2.3], [xs[i + 1] - 1.3, 2.3], { color: K.grey, width: 2 }); });
    var fv = [C, a, F].map(function (v, i) { return S.tex([(xs[i] + xs[i + 1]) / 2 + (i == 2 ? 0 : 0), 3.3], fmt(v), { color: K.white, size: 0.9 }); });
    var fvC = S.tex([-6, 1.2], fmt(C), { color: K.green, size: 0.9 });
    var fvA = S.tex([0, 1.2], fmt(a), { color: K.white, size: 0.9 });
    var fvF = S.tex([6, 1.2], fmt(F), { color: K.yellow, size: 0.9 });
    var rn = ['F', '-\\,32', '\\times\\dfrac59', 'C'], rc = [K.yellow, K.red, K.red, K.green];
    var rx = [6, 2, -2, -6];
    var bw = rx.map(function (x, i) { return box(x, -0.7, rc[i]); });
    var bwl = rx.map(function (x, i) { return S.tex([x, -0.7], rn[i], { color: rc[i], size: 0.95 }); });
    var bwa = [0, 1, 2].map(function (i) { return S.arrow([rx[i] - 1.3, -0.7], [rx[i + 1] + 1.3, -0.7], { color: K.grey, width: 2 }); });
    var bv = [F, a, C].map(function (v, i) { return S.tex([rx[i] * 0.5 + rx[i + 1] * 0.5, 0.35], fmt(v), { color: K.white, size: 0.9 }); });
    var say = S.text([0, -1.9], 'Hoàn tác theo thứ tự <b>ngược lại</b>: cái làm sau thì gỡ trước.', { color: K.muted });
    var e1 = S.tex([0, -2.6], 'F = \\dfrac95 C + 32', { color: K.white, size: 1.05 });
    var e2 = S.tex([0, -3.4], 'F - 32 = \\dfrac95 C', { color: K.orange, size: 1.05 });
    var e3 = S.tex([0, -4.2], 'C = \\dfrac59\\,(F - 32)', { color: K.yellow, size: 1.2 });
    var chk = S.tex([0, -4.2], 'F = ' + fmt(F) + ':\\quad C = \\dfrac59\\,(' + fmt(F) + ' - 32) = ' + fmt(5 / 9 * (F - 32)), { color: K.yellow, size: 1.05 });

    S.step('Công thức đổi độ C sang độ F: $F = \\dfrac95 C + 32$. Nhưng nếu biết $F$ và cần tìm $C$ thì sao?',
      [S.write(title)]);
    S.step('Trước hết xem công thức làm gì với $C$: nhân với $\\dfrac95$ rồi cộng $32$. Ví dụ $C = ' + C + '$ cho $F = ' + fmt(F) + '$.',
      [S.lag(S.create(fw.concat(fwl)), 0.15), S.lag(S.create(fwa), 0.3, 1.5), S.fadeIn([fvC, fvA, fvF], { delay: 2.2 })]);
    S.step('Muốn quay ngược từ $F$ về $C$: <b>hoàn tác từng phép</b> theo thứ tự ngược lại — trừ $32$ trước, rồi nhân $\\dfrac59$.',
      [S.fadeOut([fvC, fvA, fvF], { dur: 0.4 }), S.lag(S.create(bw.concat(bwl)), 0.15, 0.3), S.lag(S.create(bwa), 0.3, 1.8), S.fadeIn(bv, { delay: 2.5 }), S.write(say, { delay: 2.6 })]);
    S.step('Làm đúng như vậy bằng đại số, quy tắc vàng: <b>làm gì ở vế này thì làm đúng như thế ở vế kia</b>.',
      [S.write(e1)]);
    S.step('Trừ $32$ ở cả hai vế: $F - 32 = \\dfrac95 C$.',
      [S.write(e2), S.indicate(e2, { delay: 1 })]);
    S.step('Nhân cả hai vế với $\\dfrac59$ (nghịch đảo của $\\dfrac95$): $C = \\dfrac59(F - 32)$.',
      [S.write(e3), S.indicate(e3, { delay: 1 })]);
    S.step('Kiểm tra: với $F = ' + fmt(F) + '$ ta được $C = ' + fmt(5 / 9 * (F - 32)) + '$, đúng giá trị ban đầu.',
      [S.fadeOut([e1, e2, say], { dur: 0.4 }), S.retex(e3, 'C = \\dfrac59\\,(F - 32)', { dur: 0.1 }), S.write(chk, { delay: 0.6, dur: 1 }), S.move(e3, [0, -3.2], { delay: 0.3 })]);
    S.step('<b>Tổng kết:</b> biến đổi công thức là giải phương trình theo biến cần tìm, hoàn tác theo thứ tự ngược và giữ cân bằng hai vế.',
      [S.indicate(e3, { dur: 1.2 }), S.indicate(chk, { delay: 0.6 })], { wait: 1.5 });
  }
});
