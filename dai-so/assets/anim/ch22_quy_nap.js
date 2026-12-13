/* Hoạt hình ch22 bài 7: suy luận quy nạp (dự đoán quy luật, có thể sai) và suy diễn (chắc chắn) */
GeoAnim.register('ch22_quy_nap', {
  bbox: [0, 10, 16, 0],
  build: function (S, K) {
    var seq = [2, 5, 10, 17, 26], i;
    function nxt(n) { return n * n + 1; }
    seq.forEach(function (v, k) { if (v !== nxt(k + 1)) throw new Error('seq'); });
    var diffs = [3, 5, 7, 9], next = seq[4] + 11;
    if (next !== nxt(6)) throw new Error('next');
    function isPrime(m) { if (m < 2) return false; for (var d = 2; d * d <= m; d++) if (m % d === 0) return false; return true; }
    for (i = 0; i < 40; i++) if (!isPrime(i * i + i + 41)) throw new Error('prime');
    if (isPrime(40 * 40 + 40 + 41)) throw new Error('p40');
    var big = 40 * 40 + 40 + 41;

    var xs = function (k) { return 2.0 + 2.3 * k; };
    var terms = seq.map(function (v, k) { return S.tex([xs(k), 8.0], String(v), { color: K.blue, size: 1.2 }); });
    var qm = S.tex([xs(5), 8.0], '?', { color: K.red, size: 1.3 });
    var dtex = diffs.map(function (v, k) { return S.tex([(xs(k) + xs(k + 1)) / 2, 6.6], '+' + v, { color: K.green, size: 1 }); });
    var darr = diffs.map(function (v, k) { return S.arrow([xs(k) + 0.4, 7.3], [xs(k + 1) - 0.4, 7.3], { color: K.green, width: 2 }); });
    var d2 = S.tex([8, 5.2], '\\text{hiệu tăng đều } 2: \\;3,5,7,9 \\to 11', { color: K.orange, size: 1.0 });
    var d5 = S.tex([(xs(4) + xs(5)) / 2, 6.6], '+11', { color: K.red, size: 1 });
    var ans = S.tex([xs(5), 8.0], String(next), { color: K.yellow, size: 1.3 });
    var tag = S.tex([8, 3.3], '\\text{Quy nạp: dự đoán } a_6 = ' + next + ' \\; (= 6^2 + 1)', { color: K.yellow, size: 1.0 });

    var prem = [
      S.text([8, 8.2], 'Tiền đề 1: Mọi số chẵn đều chia hết cho 2.', { color: K.blue, size: 1 }),
      S.text([8, 7.0], 'Tiền đề 2: Số 124 là số chẵn.', { color: K.green, size: 1 }),
      S.text([8, 5.4], 'Kết luận: 124 chia hết cho 2.', { color: K.yellow, size: 1.1 })];
    var bar = S.segment([3.5, 6.2], [12.5, 6.2], { color: K.white, width: 2 });
    var sure = S.text([8, 3.8], 'Suy diễn: tổng quát → cụ thể, kết luận <b>chắc chắn</b>.', { color: K.white, size: 0.95 });

    var dots = [];
    for (i = 0; i <= 40; i++) {
      var row = i < 21 ? 0 : 1, col = i < 21 ? i : i - 21;
      dots.push(S.point([1.0 + 0.7 * col, 6.6 - 1.1 * row], { color: i < 40 ? K.green : K.red, r: i < 40 ? 5 : 8 }));
    }
    var pf = S.tex([8, 9.0], 'n^2 + n + 41', { color: K.white, size: 1.3 });
    var pfNote = S.text([8, 8.0], 'n = 0, 1, 2, … , 39: lần nào cũng ra <b>số nguyên tố</b>', { color: K.green, size: 0.95 });
    var pfBad = S.tex([8, 4.2], '40^2 + 40 + 41 = ' + big + ' = 41^2', { color: K.red, size: 1.2 });
    var pfBad2 = S.text([8, 3.2], 'Một <b>phản ví dụ</b> đủ để bác bỏ quy luật!', { color: K.red, size: 0.95 });

    S.step('Thử đoán số hạng kế tiếp của dãy $2, 5, 10, 17, 26, \\dots$',
      [S.lag(S.fadeIn(terms, { shift: [0, 0.4] }), 0.3), S.fadeIn(qm, { delay: 1.8 })]);
    S.step('Nhìn hiệu hai số liền nhau: $+3, +5, +7, +9$ — mỗi lần tăng thêm $2$.',
      [S.lag(S.create(darr), 0.3), S.lag(S.fadeIn(dtex), 0.3), S.write(d2, { delay: 1.8 })]);
    S.step('Hiệu kế tiếp có lẽ là $+11$, nên số hạng sau là $26 + 11 = ' + next + '$. Đúng với công thức $n^2 + 1$.',
      [S.fadeIn(d5), S.retex(qm, String(next), { delay: 0.8 }), S.write(tag, { delay: 1.5 })]);
    S.step('Đó là <b>suy luận quy nạp</b>: từ vài trường hợp riêng đoán quy luật chung. Còn <b>suy diễn</b> đi theo chiều ngược lại.',
      [S.fadeOut([terms, qm, dtex, darr, d2, d5, tag], { dur: 0.7 }), S.fadeIn(prem[0], { delay: 0.9 }), S.fadeIn(prem[1], { delay: 1.6 })]);
    S.step('Từ hai tiền đề đúng, ta suy ra kết luận một cách <b>chắc chắn</b>.',
      [S.create(bar), S.fadeIn(prem[2], { delay: 0.5 }), S.fadeIn(sure, { delay: 1.2 })]);
    S.step('Nhưng quy nạp chỉ là dự đoán. Biểu thức $n^2 + n + 41$ cho số nguyên tố với mọi $n = 0, \\dots, 39$ (các chấm xanh).',
      [S.fadeOut([prem, bar, sure], { dur: 0.7 }), S.write(pf, { delay: 0.8 }), S.fadeIn(pfNote, { delay: 1 }), S.lag(S.create(dots.slice(0, 40), { dur: 0.3 }), 0.06, 1.2)]);
    S.step('Thế mà $n = 40$ cho $' + big + ' = 41^2$, <b>không</b> là số nguyên tố. Quy luật đã sai!',
      [S.create(dots[40], { dur: 0.8 }), S.write(pfBad, { delay: 0.7 }), S.fadeIn(pfBad2, { delay: 1.8 })]);
    S.step('<b>Tóm lại:</b> suy diễn cho kết luận chắc chắn; quy nạp chỉ cho dự đoán, cần chứng minh (bài sau) hoặc có thể bị phản ví dụ bác bỏ.',
      [S.indicate(dots[40], { dur: 1.2 }), S.indicate(pfBad, { delay: 0.5 })], { wait: 1.5 });
  }
});
