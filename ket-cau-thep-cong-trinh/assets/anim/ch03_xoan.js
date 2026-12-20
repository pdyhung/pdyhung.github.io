/* Hoạt hình chương 3: tâm cứng, tâm khối lượng và xoắn của sàn cứng. Mặt bằng 24 × 18 m, hệ trục A cứng gấp ba trục B, C. */
GeoAnim.register('ch03_xoan', {
  bbox: [-8.6, 4.7, 8.6, -4.7],
  build: function (S, K) {
    var s = 0.3, ox = -3.6, oy = -2.9;                      // 1 m = 0,3 đơn vị cảnh
    function P(x, y) { return [ox + x * s, oy + y * s]; }
    var xr = 7.2, yr = 9, xm = 12, tr = S.value(0), ro = S.value(0), D = 1.0;   // tịnh tiến (đơn vị cảnh) và góc xoay (rad, phóng đại)
    function mv(x, y) {                                       // điểm (x, y) của sàn sau khi dịch theo y một đoạn tr, xoay ro quanh tâm cứng
      var q = P(x, y), c = P(xr, yr), a = ro.s.v, dx = q[0] - c[0], dy = q[1] - c[1];
      return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a) + tr.s.v];
    }
    var plan = S.polygon(function () { return [mv(0, 0), mv(24, 0), mv(24, 18), mv(0, 18)]; }, { color: K.blue, width: 2.5, fill: K.blue, fillOpacity: 0.12 });
    var ghost = S.polygon([P(0, 0), P(24, 0), P(24, 18), P(0, 18)], { color: K.grey, width: 1.5, dash: 6 });
    var axA = S.path(function () { return [mv(0, 0), mv(0, 18)]; }, { color: K.purple, width: 9 });
    var axB = S.path(function () { return [mv(12, 0), mv(12, 18)]; }, { color: K.purple, width: 4 });
    var axC = S.path(function () { return [mv(24, 0), mv(24, 18)]; }, { color: K.purple, width: 4 });
    var ax1 = S.path(function () { return [mv(0, 0), mv(24, 0)]; }, { color: K.purple, width: 5 });
    var ax2 = S.path(function () { return [mv(0, 18), mv(24, 18)]; }, { color: K.purple, width: 5 });
    var lA = S.text([P(0, 0)[0], oy - 0.55], 'A: cứng', { color: K.purple, size: 0.75 }), lB = S.text([P(12, 0)[0], oy - 0.55], 'B', { color: K.purple, size: 0.75 }), lC = S.text([P(24, 0)[0], oy - 0.55], 'C', { color: K.purple, size: 0.75 });
    var cm = S.dot(function () { return mv(xm, yr); }, { color: K.orange, r: 8 });
    var cmL = S.text(function () { var q = mv(xm, yr); return [q[0] + 0.55, q[1] - 0.45]; }, 'M', { color: K.orange, size: 0.85 });
    var crx = S.value(xr);
    var cr = S.dot(function () { return mv(crx.s.v, yr); }, { color: K.yellow, r: 8 });
    var crL = S.text(function () { var q = mv(crx.s.v, yr); return [q[0] - 0.55, q[1] - 0.45]; }, 'R', { color: K.yellow, size: 0.85 });
    var vR = S.arrow(function () { var q = mv(xr, yr); return [q[0], q[1] - 2.2]; }, function () { return mv(xr, yr); }, { color: K.red, width: 3.5 });
    var vM = S.arrow(function () { var q = mv(xm, yr); return [q[0], q[1] - 2.2]; }, function () { return mv(xm, yr); }, { color: K.red, width: 3.5 });
    var eDim = S.segment(P(xr, yr - 3), P(xm, yr - 3), { color: K.white, width: 2 });
    var eL = S.tex([(P(xr, 0)[0] + P(xm, 0)[0]) / 2, P(0, yr - 3)[1] - 0.4], 'e', { color: K.white, size: 0.85 });
    var mt = S.arc(function () { return mv(xr, yr); }, 1.1, -50, 220, { color: K.red, width: 3, arrow: true });
    var mtL = S.tex([P(xr, yr)[0] - 1.7, P(xr, yr)[1] + 1.2], 'M_t = V e', { color: K.red, size: 0.85 });
    var fC = S.arrow([P(24, 9)[0] + 1.6, P(24, 9)[1] - 1.6], [P(24, 9)[0] + 1.6, P(24, 9)[1] + 1.0], { color: K.green, width: 4 });
    var fA = S.arrow([P(0, 9)[0] - 1.2, P(0, 9)[1] - 0.7], [P(0, 9)[0] - 1.2, P(0, 9)[1] + 0.3], { color: K.green, width: 2.5 });
    var tC = S.text([P(24, 9)[0] + 2.4, P(24, 9)[1] + 1.6], 'trục C: tăng lực', { color: K.green, size: 0.7 });
    var tA = S.text([P(0, 9)[0] - 1.9, P(0, 9)[1] + 1.0], 'trục A: giảm', { color: K.green, size: 0.7 });
    S.step('Mặt bằng nhà 24 nhân 18 mét, sàn cứng tuyệt đối trong mặt phẳng. Ba hệ chịu lực theo phương dọc: trục A ở mép trái có giằng, cứng gấp ba trục B và C.',
      [S.create([ghost, plan], { dur: 1 }), S.create([axA, axB, axC, ax1, ax2], { delay: 0.5 }), S.write([lA, lB, lC], { delay: 1 })]);
    S.step('Tâm cứng R là trọng tâm của độ cứng các hệ. Vì trục A rất cứng, R lệch hẳn sang trái, cách mép A 7,2 mét. Nếu lực ngang đi qua R, sàn chỉ tịnh tiến, các hệ nhận lực theo đúng tỉ lệ độ cứng.',
      [S.fadeIn([cr, crL]), S.create(vR, { delay: 0.6 }), S.set(tr, { v: D }, { dur: 1.6, delay: 1 })], { wait: 0.3 });
    S.step('Nhưng lực quán tính khi động đất đặt tại tâm khối lượng M, ở giữa nhà. Lực đặt lệch tâm cứng một đoạn e bằng 4,8 mét.',
      [S.set(tr, { v: 0 }, { dur: 0.8 }), S.fadeOut(vR), S.fadeIn([cm, cmL], { delay: 0.5 }), S.create(vM, { delay: 0.8 }), S.create(eDim, { delay: 1.3 }), S.write(eL, { delay: 1.5 })]);
    S.step('Dời lực V về tâm cứng thì phải thêm một mômen xoắn $M_t = V e$. Lực V làm sàn tịnh tiến, còn mômen xoắn làm sàn xoay quanh R.',
      [S.create(mt), S.write(mtL, { delay: 0.5 }), S.set(tr, { v: D }, { dur: 1.4, delay: 1 }), S.set(ro, { v: 0.09 }, { dur: 1.6, delay: 1.6 })], { wait: 0.4 });
    S.step('Mép xa tâm cứng dịch nhiều nhất. Trục C ở mép phải nhận thêm lực, trục A nhận bớt, và hai trục phương ngang cũng phải gánh một cặp lực chống xoắn.',
      [S.create([fC, fA]), S.write([tC, tA], { delay: 0.5 }), S.indicate(axC, { delay: 1 })], { wait: 0.6 });
    S.step('Cách chữa: bố trí các hệ cứng đối xứng, hoặc đặt chúng ở chu vi nhà để cánh tay đòn chống xoắn lớn. Khi đó tâm cứng gần tâm khối lượng và sàn gần như chỉ tịnh tiến.',
      [S.set(ro, { v: 0 }, { dur: 1.5 }), S.set(axC, { width: 9 }, { dur: 1.5 }), S.set(crx, { v: xm }, { dur: 1.5 }), S.fadeOut([mt, mtL, eDim, eL, fC, fA, tC, tA], { dur: 0.8 })], { wait: 1 });
  }
});
