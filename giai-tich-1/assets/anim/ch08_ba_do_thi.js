/* Hoạt hình ch08 bài 2: f, f′, f″ — f(x) = x³/9 − x²/3 − x, f′ = (x² − 2x − 3)/3, f″ = (2x − 2)/3 */
GeoAnim.register('ch08_ba_do_thi', {
  bbox: [-5, 4.8, 7, -4.2], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x * x / 9 - x * x / 3 - x; };
    var d = function (x) { return (x * x - 2 * x - 3) / 3; };
    var d2 = function (x) { return (2 * x - 2) / 3; };
    var lo = -3.4, hi = 5.4;
    var A = S.value(-3), V1 = S.value(-3), V2 = S.value(-3);
    var arc = function (fn, V) { return function () { var p = [], n = 70, e = V.s.v; for (var i = 0; i <= n; i++) { var x = lo + (e - lo) * i / n; p.push([x, fn(x)]); } return p; }; };
    var gf = S.graph(f, lo, hi, { color: K.blue, width: 3.5 });
    var lf = S.tex([-4.8, 4.2], 'f', { color: K.blue, size: 1, anchor: 'left' });
    var pf = S.point(function () { return [A.s.v, f(A.s.v)]; }, { color: K.blue, r: 6 });
    var tg = S.line(pf, function () { return [A.s.v + 1, f(A.s.v) + d(A.s.v)]; }, { color: K.yellow, width: 2 });
    var vl = S.segment(function () { return [A.s.v, -4]; }, function () { return [A.s.v, 4.4]; }, { color: K.muted, width: 1.5, dash: 6 });
    var tr1 = S.path(arc(d, V1), { color: K.green, width: 3.5 });
    var pd = S.point(function () { return [V1.s.v, d(V1.s.v)]; }, { color: K.green, r: 6 });
    var l1 = S.tex([-4.8, 3.4], 'f\'', { color: K.green, size: 1, anchor: 'left' });
    var tr2 = S.path(arc(d2, V2), { color: K.orange, width: 3.5 });
    var pd2 = S.point(function () { return [V2.s.v, d2(V2.s.v)]; }, { color: K.orange, r: 6 });
    var l2 = S.tex([-4.8, 2.6], 'f\'\'', { color: K.orange, size: 1, anchor: 'left' });
    var rd = S.tex([2.6, -3.5], function () { var x = A.s.v; return 'x = ' + S.fmt(x, 1) + ':\\ f\' = ' + S.fmt(d(x), 2) + ',\\ f\'\' = ' + S.fmt(d2(x), 2); }, { color: K.white, size: 0.8 });
    var mx = S.point([-1, 0], { color: K.red, r: 6 });
    var mn = S.point([3, 0], { color: K.red, r: 6 });
    var ip = S.point([1, 0], { color: K.purple, r: 6 });
    var ml = S.tex([-1, -0.7], '\\text{cực đại: } f\' = 0,\\ f\'\' < 0', { color: K.red, size: 0.7, anchor: 'right' });
    var nl = S.tex([3, -0.7], '\\text{cực tiểu: } f\' = 0,\\ f\'\' > 0', { color: K.red, size: 0.7, anchor: 'left' });
    var il = S.tex([1, 1.1], '\\text{điểm uốn: } f\'\' = 0,\\ f\' \\text{ cực tiểu}', { color: K.purple, size: 0.7 });

    S.step('Cho đồ thị hàm số $f$ (xanh dương) và một điểm chạy trên nó. Ta sẽ “đọc” $f\'$ và $f\'\'$ từ chính hình dạng của $f$.',
      [S.create(gf, { dur: 1.6 }), S.write(lf, { delay: 1 }), S.create(pf, { delay: 1.2 }), S.create(vl, { delay: 1.2 })]);
    S.step('Tại mỗi điểm, tiếp tuyến (vàng) có hệ số góc $f\'(x)$. Cho điểm chạy từ trái sang phải: tiếp tuyến dốc lên, thoải dần, nằm ngang rồi dốc xuống.',
      [S.create(tg, { dur: 0.6 }), S.set(A, { v: -1, dur: 2.8, ease: 'inOut', delay: 0.4 })]);
    S.step('Ghi lại hệ số góc đó thành một điểm xanh lá có tung độ $f\'(x)$ khi điểm chạy tiếp qua: nó vạch ra đồ thị của <b>$f\'$</b>.',
      [S.show(tr1), S.create(pd), S.fadeIn(l1), S.set(A, { v: -3, dur: 0.01 }), S.set(A, { v: 5.4, dur: 5, ease: 'linear', delay: 0.3 }), S.set(V1, { v: 5.4, dur: 5, ease: 'linear', delay: 0.3 })]);
    S.step('Ở các nơi $f\'$ cắt trục hoành ($x = -1$ và $x = 3$), tiếp tuyến của $f$ nằm ngang: đó là các điểm cực trị. $f\' > 0$ thì $f$ đồng biến, $f\' < 0$ thì $f$ nghịch biến.',
      [S.set(A, { v: -2, dur: 0.01 }), S.create([mx, mn], { delay: 0.3 }), S.fadeIn([ml, nl], { delay: 0.8 })]);
    S.step('Làm tương tự với độ dốc của $f\'$: điểm cam vạch ra đồ thị của <b>$f\'\'$</b> (đường thẳng), nó cho biết $f\'$ đang tăng hay giảm.',
      [S.show(tr2), S.create(pd2), S.fadeIn(l2), S.set(A, { v: -3, dur: 0.01 }), S.set(A, { v: 5.4, dur: 5, ease: 'linear', delay: 0.3 }), S.set(V2, { v: 5.4, dur: 5, ease: 'linear', delay: 0.3 })]);
    S.step('$f\'\'$ đổi dấu tại $x = 1$: đó là điểm uốn của $f$, nơi $f\'$ đạt cực tiểu. $f\'\' < 0$ thì $f$ lồi, $f\'\' > 0$ thì $f$ lõm.',
      [S.create(ip), S.fadeIn(il, { delay: 0.5 })]);
    S.step('Kéo điểm chạy về $x = -2$: bảng số hiện $f\' > 0$ (f đồng biến) và $f\'\' < 0$ (f lồi).',
      [S.set(A, { v: -2, dur: 2, ease: 'inOut' }), S.fadeIn(rd, { delay: 1 })]);
    S.step('Tổng kết: <b>$f\'$ cho chiều biến thiên</b>, <b>$f\'\'$ cho độ cong</b>; cực trị ở nơi $f\'$ đổi dấu, điểm uốn ở nơi $f\'\'$ đổi dấu.',
      [S.indicate([mx, mn, ip], { color: K.yellow })], { wait: 1.5 });
  }
});
