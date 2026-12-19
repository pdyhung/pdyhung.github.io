/* Hoạt hình ch09 bài 1: công xôn chịu lực đầu; biểu đồ M; độ cong M/EI; đường đàn hồi y(x) */
GeoAnim.register('ch09_duong_dan_hoi', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var x0 = -6, L = 10, yb = 2.2, k = S.value(0);
    var Y = function (x) { var s = (x - x0) / L; return yb - k.s.v * (3 * s * s - s * s * s) / 2; };   // dạng PL³/3EI chuẩn hóa: y(1) = −k
    var wall = S.segment([x0, yb - 1.2], [x0, yb + 1.2], { color: K.grey, width: 6 });
    var beam = S.path(function () { var p = []; for (var i = 0; i <= 40; i++) { var x = x0 + L * i / 40; p.push([x, Y(x)]); } return p; }, { color: K.blue, width: 6 });
    var ref = S.segment([x0, yb], [x0 + L, yb], { color: K.grey, width: 1.5, dash: 6 });
    var P = S.arrow(function () { return [x0 + L, Y(x0 + L) + 1.6]; }, function () { return [x0 + L, Y(x0 + L) + 0.2]; }, { color: K.red, width: 3 });
    var lP = S.tex([x0 + L + 0.6, yb + 1.4], 'P', { color: K.red });
    var ym = -2.6;
    var axM = S.segment([x0, ym], [x0 + L, ym], { color: K.grey, width: 1.5 });
    var Md = S.polygon([[x0, ym], [x0, ym - 1.6], [x0 + L, ym]], { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 2 });
    var lM = S.tex([x0 - 0.9, ym - 0.8], 'M', { color: K.orange, size: 0.9 });
    var lMv = S.tex([x0 + 2.4, ym - 1.4], 'M = -P(L - x)', { color: K.orange, size: 0.8 });
    var f1 = S.tex([3.6, -3.8], 'EI\\,\\dfrac{d^2y}{dx^2} = M(x)', { color: K.white, size: 1 });
    var dy = S.segment(function () { return [x0 + L + 0.9, yb]; }, function () { return [x0 + L + 0.9, Y(x0 + L)]; }, { color: K.yellow, width: 2.5 });
    var ly = S.tex([x0 + L + 1.9, yb - 0.5], 'y_B', { color: K.yellow, size: 0.9 });
    S.step('Công xôn ngàm ở trái, lực $P$ ở đầu tự do.', [S.create([wall, ref, beam]), S.create(P, { delay: 0.4 }), S.write(lP, { delay: 0.6 })], { wait: 0.2 });
    S.step('Biểu đồ mômen: $M = -P(L - x)$, lớn nhất ở ngàm, bằng 0 ở đầu tự do.', [S.create(axM), S.create(Md, { delay: 0.3 }), S.write([lM, lMv], { delay: 0.8 })]);
    S.step('Mỗi đoạn dầm cong với độ cong $M/EI$: cong mạnh gần ngàm, gần như thẳng ở đầu tự do. Cộng dồn lại, dầm võng xuống.', [S.set(k, { v: 1.6 }, { dur: 2.4 })]);
    S.step('Viết độ cong bằng đạo hàm bậc hai của độ võng, ta có phương trình đường đàn hồi. Tích phân hai lần với $y = 0$, $\\theta = 0$ tại ngàm cho $y_B = -PL^3/3EI$.',
      [S.write(f1), S.create(dy, { delay: 0.8 }), S.write(ly, { delay: 1 })], { wait: 1 });
  }
});
