/* Hoạt hình ch06 bài 1: tải đơn vị chạy trên dầm đơn giản, ghi lại M_C ở mỗi vị trí → vẽ dần ĐAH M_C */
GeoAnim.register('ch06_tai_chay', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var L = 10, a = 4, k = 1.2, X0 = -6, yb = 2, y0 = -3.2, sc = 1.0;
    function X(x) { return X0 + k * x; }
    function MC(x) { return x <= a ? x * (L - a) / L : a * (L - x) / L; }
    var u = S.value(2), tr = S.value(2);
    var beam = S.polygon([[X(0), yb - 0.12], [X(L), yb - 0.12], [X(L), yb + 0.12], [X(0), yb + 0.12]], { color: K.white, fill: K.blue, fillOpacity: 0.25, width: 2 });
    var sA = S.polygon([[X(0), yb - 0.12], [X(0) - 0.4, yb - 0.8], [X(0) + 0.4, yb - 0.8]], { color: K.white, width: 2 });
    var sB = S.polygon([[X(L), yb - 0.12], [X(L) - 0.4, yb - 0.8], [X(L) + 0.4, yb - 0.8]], { color: K.white, width: 2 });
    var gB = S.segment([X(L) - 0.55, yb - 0.95], [X(L) + 0.55, yb - 0.95], { color: K.white, width: 2 });
    var lA = S.tex([X(0) - 0.6, yb + 0.5], 'A', { color: K.white, size: 0.9 });
    var lB = S.tex([X(L) + 0.6, yb + 0.5], 'B', { color: K.white, size: 0.9 });
    var cut = S.segment([X(a), yb + 0.7], [X(a), y0 - 0.4], { color: K.purple, width: 2, dash: 6 });
    var lC = S.tex([X(a) + 0.35, yb + 0.75], 'C', { color: K.purple, size: 0.9 });
    var P = S.arrow(function () { return [X(u.s.v), yb + 1.9]; }, function () { return [X(u.s.v), yb + 0.2]; }, { color: K.red, width: 3 });
    var lP = S.tex(function () { return [X(u.s.v) + 0.75, yb + 1.6]; }, 'P = 1', { color: K.red, size: 0.85 });
    var axis = S.segment([X(0), y0], [X(L), y0], { color: K.grey, width: 2 });
    var lax = S.tex([X(0) - 1.2, y0 + 0.9], '\\text{ĐAH } M_C', { color: K.yellow, size: 0.85 });
    var trace = S.path(function () {
      var pts = [], x1 = tr.s.v;
      for (var i = 0; i <= 60; i++) { var x = x1 * i / 60; pts.push([X(x), y0 + sc * MC(x)]); }
      return pts;
    }, { color: K.yellow, width: 3 });
    var dot = S.point(function () { return [X(u.s.v), y0 + sc * MC(u.s.v)]; }, { color: K.yellow, r: 6 });
    var drop = S.segment(function () { return [X(u.s.v), yb - 0.15]; }, function () { return [X(u.s.v), y0 + sc * MC(u.s.v)]; }, { color: K.red, width: 1.5, dash: 4 });
    var val = S.tex([4.6, -0.6], function () { return 'M_C = ' + S.fmt(MC(u.s.v), 2) + '\\ \\text{m}'; }, { color: K.white, size: 0.9 });
    var peak = S.tex([X(a), y0 + sc * MC(a) + 0.55], '\\dfrac{ab}{L} = 2{,}4', { color: K.yellow, size: 0.85 });
    var f1 = S.tex([X(1.6), y0 + 1.5], 'x\\,\\dfrac{b}{L}', { color: K.teal, size: 0.8 });
    var f2 = S.tex([X(8), y0 + 1.6], 'a\\,\\dfrac{L-x}{L}', { color: K.teal, size: 0.8 });
    var lab = S.tex([X(L) + 1.1, y0 - 0.6], '\\text{(tung độ: m)}', { color: K.grey, size: 0.65 });
    S.step('Dầm đơn giản nhịp $L = 10$ m, mặt cắt $C$ cách gối $A$ một đoạn $a = 4$ m. Câu hỏi: mômen $M_C$ thay đổi thế nào khi một lực đơn vị $P = 1$ chạy trên dầm?',
      [S.create([beam, sA, sB, gB]), S.write([lA, lB], { delay: 0.3 }), S.create(cut, { delay: 0.6 }), S.write(lC, { delay: 0.8 })]);
    S.step('Đặt tải ở $x = 2$ m. Phản lực $R_B = x/L = 0{,}2$; xét phần bên phải $C$: $M_C = R_B \\cdot 6 = 1{,}2$ m. Ghi số này thành một điểm, ngay dưới vị trí của tải.',
      [S.create(P), S.write(lP, { delay: 0.3 }), S.create(axis, { delay: 0.5 }), S.write(lax, { delay: 0.6 }), S.create(drop, { delay: 0.9 }), S.fadeIn(dot, { delay: 1.1 }), S.write(val, { delay: 1.2 }), S.create(trace, { delay: 1.1 })]);
    S.step('Cho tải chạy dần sang phải. Mỗi vị trí cho một giá trị $M_C$; nối các điểm lại ta được <b>đường ảnh hưởng</b> của $M_C$.',
      [S.set(u, { v: 0 }, { dur: 1.2 }), S.tween(function (t) { u.s.v = L * t; tr.s.v = Math.max(2, L * t); }, { dur: 6, delay: 1.3, ease: 'linear' })], { wait: 0.5 });
    S.step('Khi tải ở bên trái $C$, $M_C = R_B b = x\\,b/L$; khi tải ở bên phải, $M_C = R_A a = a(L - x)/L$. Hai đoạn thẳng gặp nhau dưới mặt cắt, đỉnh bằng $ab/L$.',
      [S.write([f1, f2]), S.write(peak, { delay: 0.6 }), S.fadeIn(lab, { delay: 0.8 })]);
    S.step('Đặt tải ngay tại $C$ cho $M_C$ lớn nhất. Đừng nhầm với biểu đồ mômen: tung độ ĐAH là $M_C$ khi tải đơn vị đứng tại điểm đó.',
      [S.set(u, { v: a }, { dur: 2 }), S.indicate(peak, { delay: 2 })], { wait: 1 });
  }
});
