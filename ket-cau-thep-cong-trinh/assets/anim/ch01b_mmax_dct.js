/* Hoạt hình bài 8 chương 1: hai bánh xe sát nhau của hai cầu trục (cách 1,2 m) lăn trên dầm cầu trục nhịp 6 m.
   Vẽ dần mômen dưới bánh trái theo vị trí → cực đại khi giữa nhịp chia đôi khoảng cách bánh – hợp lực. */
GeoAnim.register('ch01b_mmax_dct', {
  bbox: [-8.5, 5.4, 8.5, -5.4],
  build: function (S, K) {
    var L = 6, d = 1.2, k = 2, X = function (x) { return -6 + k * x; }, yb = 2.6, sc = 0.95, s = S.value(-1.4), tr = S.value(0);
    function on(a) { return a >= 0 && a <= L; }
    function Mat(x) { var M = 0; [s.s.v, s.s.v + d].forEach(function (a) { if (!on(a)) return; M += a <= x ? a * (L - x) / L : x * (L - a) / L; }); return M; }
    function Mleft(a) { var M = 0; [a, a + d].forEach(function (b) { if (!on(b)) return; M += b <= a ? b * (L - a) / L : a * (L - b) / L; }); return M; }
    var beam = S.segment([X(0), yb], [X(L), yb], { color: K.white, width: 6 });
    var supA = S.polygon([[X(0), yb - 0.1], [X(0) - 0.35, yb - 0.65], [X(0) + 0.35, yb - 0.65]], { color: K.grey, width: 2 });
    var supB = S.polygon([[X(L), yb - 0.1], [X(L) - 0.35, yb - 0.65], [X(L) + 0.35, yb - 0.65]], { color: K.grey, width: 2 });
    var tL = S.text([0, yb - 1.05], 'dầm cầu trục nhịp L = 6 m', { color: K.grey, size: 0.6 });
    var w1 = S.arrow(function () { return [X(s.s.v), yb + 1.6]; }, function () { return [X(s.s.v), yb + 0.15]; }, { color: K.red, width: 3.5 });
    var w2 = S.arrow(function () { return [X(s.s.v + d), yb + 1.6]; }, function () { return [X(s.s.v + d), yb + 0.15]; }, { color: K.red, width: 3.5 });
    var lw = S.tex(function () { return [X(s.s.v + d / 2), yb + 2.1]; }, 'P\\quad P', { color: K.red, size: 0.75 });
    var mdia = S.polygon(function () {
      var pts = [[X(0), yb]], xs = [0, L, s.s.v, s.s.v + d].filter(on).sort(function (a, b) { return a - b; });
      xs.forEach(function (x) { pts.push([X(x), yb - Mat(x) * sc]); }); pts.push([X(L), yb]); return pts;
    }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 });
    // đồ thị M dưới bánh trái theo vị trí của nó
    var y0 = -4.6, ax = S.arrow([X(0) - 0.2, y0], [X(L) + 0.6, y0], { color: K.grey, width: 1.5 }), tax = S.text([X(L) + 0.9, y0 - 0.45], 'vị trí bánh trái', { color: K.grey, size: 0.55 });
    var trace = S.path(function () { var p = [], a1 = Math.max(0.001, tr.s.v); for (var i = 0; i <= 60; i++) { var a = a1 * i / 60; p.push([X(a), y0 + Mleft(a) * sc]); } return p; }, { color: K.yellow, width: 3 });
    var tT = S.text([X(0.2), -1.5], 'M dưới bánh trái', { color: K.yellow, size: 0.6 });
    var mid = S.segment([X(3), yb + 0.4], [X(3), y0], { color: K.grey, width: 1.5 });
    var tMid = S.text([X(3) + 0.2, yb + 0.75], 'giữa nhịp', { color: K.grey, size: 0.55 });
    var Rl = S.segment(function () { return [X(s.s.v + d / 2), yb + 0.2]; }, function () { return [X(s.s.v + d / 2), yb + 1.3]; }, { color: K.purple, width: 4 });
    var tR = S.tex([X(3.3) + 0.45, yb + 0.95], 'R', { color: K.purple, size: 0.8 });
    var bra = S.path([[X(2.7), yb + 0.3], [X(2.7), yb + 0.05], [X(3.3), yb + 0.05], [X(3.3), yb + 0.3]], { color: K.yellow, width: 2 });
    var peak = S.dot([X(2.7), y0 + 2.43 * sc], { color: K.yellow, r: 7 });
    var tPk = S.tex([X(2.7) - 1.2, y0 + 2.43 * sc + 0.55], 'M_{max} = 2{,}43P', { color: K.yellow, size: 0.75 });
    var fMx = S.tex([0, -0.85], 'M_{max} = \\dfrac{R}{L}\\Big(\\dfrac{L}{2} - \\dfrac{a}{2}\\Big)^2 - \\sum_{\\text{trái}} P_i d_i', { color: K.white, size: 0.75 });
    S.step('Hai cầu trục đứng sát nhau: bánh cuối của cầu trục thứ nhất và bánh đầu của cầu trục thứ hai cách nhau 1,2 m, cùng chạy trên dầm cầu trục nhịp 6 m.',
      [S.create([beam, supA, supB]), S.write(tL, { delay: 0.4 }), S.create([w1, w2], { delay: 0.7 }), S.write(lw, { delay: 1 })]);
    S.step('Đẩy hai bánh xe sang phải. Biểu đồ mômen luôn có đỉnh dưới một bánh xe. Đồ thị vàng ghi lại mômen dưới bánh trái theo vị trí của nó.',
      [S.create(mdia), S.create([ax], { delay: 0.2 }), S.write([tax, tT], { delay: 0.4 }), S.set(s, { v: 0 }, { dur: 0.8, delay: 0.2 })], { wait: 0.2 });
    S.step('Mômen dưới bánh trái tăng, đạt cực đại rồi giảm khi bánh xe đi tiếp; đồ thị gãy khúc ở chỗ bánh phải rời khỏi dầm.',
      [S.show(trace), S.tween(function (t) { s.s.v = 6 * t; tr.s.v = 6 * t; }, { dur: 4, ease: 'linear' })], { wait: 0.3 });
    S.step('Đỉnh nằm tại 2,7 m, không phải ở giữa nhịp. Đưa bánh xe về đúng vị trí đó.',
      [S.set(s, { v: 2.7 }, { dur: 1.6 }), S.create(peak, { delay: 1.2 }), S.write(tPk, { delay: 1.4 })]);
    S.step('Hợp lực $R$ của hai bánh nằm giữa chúng, tại 3,3 m. Giữa nhịp (3 m) chia đôi khoảng cách từ bánh nguy hiểm tới hợp lực: đó là quy tắc tìm vị trí bất lợi.',
      [S.create(mid), S.write(tMid, { delay: 0.3 }), S.create(Rl, { delay: 0.6 }), S.write(tR, { delay: 0.8 }), S.create(bra, { delay: 1.1 })], { wait: 0.6 });
    S.step('Mômen tuyệt đối lớn nhất: $R/L$ nhân bình phương của $L/2 - a/2$, trừ mômen của các bánh nằm bên trái bánh nguy hiểm. Ở đây $a = 0{,}6$ m và $M_{max} = 2{,}43P$.',
      [S.fadeOut([tPk, tT]), S.write(fMx, { delay: 0.3 }), S.indicate([w1, peak], { delay: 0.9 })], { wait: 1 });
  }
});
