/* Hoạt hình ch06 bài 4: dầm liên tục hai nhịp, hạ gối giữa để san đều mômen.
   m = M_B/(qL²) đi từ −0,125 tới −0,0858 (tối ưu), thử hạ quá (−0,06) rồi trở lại.
   Nhịp: M(s)/(qL²) = (0,5 + m)s − s²/2; mômen nhịp lớn nhất (0,5 + m)²/2. */
GeoAnim.register('ch06_ha_goi', {
  bbox: [-8, 4.6, 8, -4.4],
  build: function (S, K) {
    var Lv = 7, yb = 2.6, y0 = -0.6, sc = 14, dmax = 0.9;
    var mB = S.value(-0.125), tq = S.value(0);
    function lower() { return dmax * (mB.s.v + 0.125) / (0.125 - 0.0858); }
    function Ms(s) { return (0.5 + mB.s.v) * s - s * s / 2; }
    function Mx(x) { var s = Math.abs(x) / Lv; return Ms(1 - s); }    // x ∈ [−7; 7], gối giữa tại x = 0
    function beamPts() {   // dầm võng theo gối giữa (minh họa)
      var p = []; for (var i = 0; i <= 60; i++) { var x = -Lv + 2 * Lv * i / 60, s = 1 - Math.abs(x) / Lv; p.push([x, yb - lower() * s * s * (3 - 2 * s)]); }
      return p;
    }
    var beam = S.path(beamPts, { color: K.white, width: 4 });
    var sA = S.polygon([[-Lv, yb], [-Lv - 0.35, yb - 0.6], [-Lv + 0.35, yb - 0.6]], { color: K.grey, width: 2 });
    var sC = S.polygon([[Lv, yb], [Lv - 0.35, yb - 0.6], [Lv + 0.35, yb - 0.6]], { color: K.grey, width: 2 });
    var sB = S.polygon(function () { var y = yb - lower(); return [[0, y], [-0.35, y - 0.6], [0.35, y - 0.6]]; }, { color: K.blue, width: 2.5 });
    var sB0 = S.segment([-0.6, yb - 0.62], [0.6, yb - 0.62], { color: K.grey, width: 1.5, dash: 5 });
    var dArr = S.arrow([0.9, yb - 0.2], function () { return [0.9, yb - 0.2 - lower()]; }, { color: K.blue, width: 2.5 });
    var lD = S.tex([1.7, yb - 0.7], '\\Delta', { color: K.blue, size: 0.9 });
    var wl = [];
    for (var i = 0; i <= 14; i++) (function (x) { wl.push(S.arrow([x, yb + 1.0], [x, yb + 0.15], { color: K.red, width: 1.8 })); })(-Lv + i);
    var lq = S.tex([-3.5, yb + 1.45], 'q', { color: K.red, size: 0.9 });
    var base = S.segment([-Lv, y0], [Lv, y0], { color: K.grey, width: 1.5 });
    var diag = S.polygon(function () {
      var p = [[-Lv, y0]]; for (var i = 0; i <= 80; i++) { var x = -Lv + 2 * Lv * i / 80; p.push([x, y0 - Mx(x) * sc]); }
      p.push([Lv, y0]); return p;
    }, { color: K.blue, width: 2.5, fill: K.blue, fillOpacity: 0.25 });
    var lB = S.tex(function () { return [1.9, y0 - Mx(0) * sc + 0.3]; }, function () { return 'M_B = ' + S.fmt(mB.s.v, 4) + '\\,qL^2'; }, { color: K.yellow, size: 0.75 });
    var lS = S.tex(function () { var m = mB.s.v, s0 = 0.5 + m; return [-Lv * (1 - s0) - 0.2, y0 - Ms(s0) * sc - 0.45]; }, function () { var m = mB.s.v; return 'M_{nh} = ' + S.fmt((0.5 + m) * (0.5 + m) / 2, 4) + '\\,qL^2'; }, { color: K.green, size: 0.75 });
    var eq1 = S.tex([0, -3.4], 'M_B = -\\frac{qL^2}{8} + \\frac{3EI\\Delta}{L^2}', { color: K.white, size: 0.9 });
    var eq2 = S.tex([0, -3.4], '\\Delta_{opt} = 0{,}01307\\,\\frac{qL^4}{EI}: \\quad |M_B| = M_{nh} = 0{,}0858\\,qL^2', { color: K.green, size: 0.85 });
    var tag = S.text([-4.6, y0 + 0.5], 'biểu đồ M (vẽ về phía thớ căng)', { color: K.muted, size: 0.65 });
    S.step('Dầm liên tục hai nhịp bằng nhau chịu tải đều $q$. Mômen âm tại gối giữa bằng $qL^2/8$, lớn gần gấp đôi mômen dương trong nhịp. Tiết diện phải chọn theo giá trị lớn đó.',
      [S.create([beam, sA, sC, sB]), S.lag(S.create(wl, { dur: 0.4 }), 0.04, 0.4), S.write(lq, { delay: 0.8 }), S.create(base, { delay: 1 }), S.create(diag, { delay: 1.2, dur: 1.4 }), S.write([lB, lS, tag], { delay: 2.2 })]);
    S.step('Lắp dầm khi gối giữa còn cao hơn cao độ thiết kế, rồi hạ gối xuống một đoạn $\\Delta$. Gối giữa đỡ ít tải hơn, mômen âm giảm, mômen nhịp tăng: biểu đồ dời xuống.',
      [S.show(sB0), S.create(dArr, { delay: 0.2 }), S.write(lD, { delay: 0.4 }), S.write(eq1, { delay: 0.6 }), S.set(mB, { v: -0.0858 }, { dur: 3.2, delay: 1.2 })]);
    S.step('Hạ quá tay thì mômen nhịp lại vượt mômen gối. Phải dừng đúng lúc hai giá trị bằng nhau.',
      [S.set(mB, { v: -0.06 }, { dur: 1.8 }), S.set(mB, { v: -0.0858 }, { dur: 1.8, delay: 2.2 })]);
    S.step('Ở độ hạ tối ưu, cả hai bằng $0{,}0858\\,qL^2$: mômen tính toán giảm khoảng 31% mà không cần dây căng, chỉ cần kích và căn đệm ở gối.',
      [S.fadeOut(eq1, { dur: 0.5 }), S.write(eq2, { delay: 0.4 }), S.indicate(eq2, { delay: 1.8 })], { wait: 1.5 });
  }
});
