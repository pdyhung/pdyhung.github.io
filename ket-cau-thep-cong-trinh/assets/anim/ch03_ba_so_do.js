/* Hoạt hình chương 3: ba sơ đồ chịu tải ngang của nhà nhiều tầng — khung (biến dạng cắt), hệ giằng (biến dạng uốn),
   khung – giằng (hai dạng kìm nhau), và hệ dầm cứng (outrigger) giảm chuyển vị của lõi. */
GeoAnim.register('ch03_ba_so_do', {
  bbox: [-8.6, 4.7, 8.6, -4.7],
  build: function (S, K) {
    var ns = 6, y0 = -3.2, Ht = 6.6, hw = 1.25, X = [-5.6, 0, 5.6], A = 1.1;
    var kF = S.value(0), kB = S.value(0), kC = S.value(0);
    // dạng chuyển vị chuẩn hóa (bằng 1 ở đỉnh)
    function uShear(x) { return 1 - (1 - x) * (1 - x); }                 // khung: lệch tầng lớn ở dưới
    function uFlex(x) { return (x * x * x * x - 4 * x * x * x + 6 * x * x) / 3; }   // công xôn tải đều: lệch tầng lớn ở trên
    function uDual(x) { return 0.42 * (0.55 * uFlex(x) + 0.45 * uShear(x)); }       // khung – giằng: nhỏ hơn và gần như thẳng
    var shapes = [uShear, uFlex, uDual], ks = [kF, kB, kC];
    function U(b, x) { return A * ks[b].s.v * shapes[b](x); }
    function edge(b, side) { return function () { var p = []; for (var i = 0; i <= 30; i++) { var x = i / 30; p.push([X[b] + side * hw + U(b, x), y0 + x * Ht]); } return p; }; }
    function floor(b, k) { return function () { var x = k / ns, u = U(b, x); return [[X[b] - hw + u, y0 + x * Ht], [X[b] + hw + u, y0 + x * Ht]]; }; }
    var objs = [], floors = [], braces = [];
    for (var b = 0; b < 3; b++) {
      objs.push(S.path(edge(b, -1), { color: K.white, width: 3.5 }), S.path(edge(b, 1), { color: K.white, width: 3.5 }));
      if (b !== 1) objs.push(S.path(edge(b, 0), { color: K.white, width: 2.2 }));
      for (var k = 1; k <= ns; k++) floors.push(S.path(floor(b, k), { color: K.white, width: 2.2 }));
    }
    // giằng chữ X ở hai hệ có giằng
    [1, 2].forEach(function (b) {
      for (var k = 1; k <= ns; k++) (function (k) {
        var a = function (sx, kk) { var x = kk / ns; return [X[b] + sx * hw + U(b, x), y0 + x * Ht]; };
        var lo = b === 2 ? 0 : -1, hi = 1;
        braces.push(S.path(function () { return [a(lo, k - 1), a(hi, k)]; }, { color: K.purple, width: 2 }));
        braces.push(S.path(function () { return [a(hi, k - 1), a(lo, k)]; }, { color: K.purple, width: 2 }));
      })(k);
    });
    var ground = S.segment([-8, y0], [8, y0], { color: K.grey, width: 2 });
    var winds = [];
    for (b = 0; b < 3; b++) for (k = 1; k <= 3; k++) winds.push(S.arrow([X[b] - hw - 1.25, y0 + k * Ht / 3.4], [X[b] - hw - 0.2, y0 + k * Ht / 3.4], { color: K.red, width: 2.5 }));
    var lab = [S.text([X[0], -4.05], 'khung cứng', { color: K.orange, size: 0.85 }), S.text([X[1], -4.05], 'hệ giằng', { color: K.purple, size: 0.85 }), S.text([X[2], -4.05], 'khung – giằng', { color: K.green, size: 0.85 })];
    var t1 = S.text([X[0], 4.1], 'dạng cắt', { color: K.orange, size: 0.8 }), t2 = S.text([X[1], 4.1], 'dạng uốn', { color: K.purple, size: 0.8 }), t3 = S.text([X[2], 4.1], 'kìm nhau, Δ nhỏ', { color: K.green, size: 0.8 });
    // mũi tên chỉ lệch tầng lớn
    var mark1 = S.circle([X[0] - hw + 0.25, y0 + 0.08 * Ht], 0.55, { color: K.yellow, width: 2.5 });
    var mark2 = S.circle([X[1] + hw + 0.5, y0 + 0.9 * Ht], 0.55, { color: K.yellow, width: 2.5 });
    // tương tác: lực khung và giằng đẩy nhau
    var iA = S.arrow([X[2] + hw + 1.6, y0 + 0.92 * Ht], [X[2] + hw + 0.7, y0 + 0.92 * Ht], { color: K.orange, width: 2.5 });
    var iB = S.arrow([X[2] + hw + 0.7, y0 + 0.15 * Ht], [X[2] + hw + 1.6, y0 + 0.15 * Ht], { color: K.purple, width: 2.5 });
    S.step('Ba nhà sáu tầng cùng chịu gió. Bên trái là khung cứng: dầm nối cứng với cột. Ở giữa là hệ giằng: dầm nối khớp, thanh giằng chéo chịu tải ngang. Bên phải là khung – giằng: cả hai cùng làm việc.',
      [S.create([ground]), S.create(objs.concat(floors), { delay: 0.3 }), S.create(braces, { delay: 0.9 }), S.create(winds, { delay: 1.3 }), S.write(lab, { delay: 1.5 })]);
    S.step('Khung cứng lệch kiểu trượt cắt: mỗi tầng xô ngang như một hình bình hành. Lực cắt tầng lớn nhất ở chân nhà, nên lệch tầng cũng lớn nhất ở các tầng dưới.',
      [S.set(kF, { v: 1 }, { dur: 2 }), S.write(t1, { delay: 0.6 }), S.create(mark1, { delay: 1.4 })], { wait: 0.4 });
    S.step('Hệ giằng cứng như một dàn đứng, cả khối nhà uốn như một công xôn: cột phía đón gió bị kéo dài, cột phía khuất gió bị nén ngắn. Các tầng trên vừa bị đẩy vừa bị nghiêng theo phần dưới, nên lệch tầng lớn nhất ở phía trên.',
      [S.fadeOut(mark1), S.set(kB, { v: 1 }, { dur: 2 }), S.write(t2, { delay: 0.6 }), S.create(mark2, { delay: 1.4 })], { wait: 0.4 });
    S.step('Ghép hai hệ bằng sàn cứng thì chúng buộc phải có cùng chuyển vị ở mỗi sàn. Ở dưới, giằng cứng hơn và đỡ cho khung; ở trên, khung lại kéo giằng về. Chuyển vị đỉnh nhỏ hơn hẳn từng hệ riêng lẻ.',
      [S.fadeOut(mark2), S.set(kC, { v: 1 }, { dur: 2 }), S.write(t3, { delay: 0.6 }), S.create([iA, iB], { delay: 1.2 })], { wait: 0.6 });
    S.step('Đó là lý do nhà cao dùng hệ khung – giằng hoặc lõi giằng kết hợp khung, và với nhà rất cao thì dùng hệ ống, ống trong ống, hay dầm cứng nối lõi với cột biên để cả mặt bằng cùng chống lật.',
      [S.indicate(braces), S.indicate(lab[2], { delay: 0.5 })], { wait: 1 });
  }
});
