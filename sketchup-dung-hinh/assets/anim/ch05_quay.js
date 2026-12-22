/* ch05_quay.js — Rotate nhìn từ trên: tâm, cánh tay đòn, góc, copy và mảng tròn. */
GeoAnim.register('ch05_quay', {
  bbox: [-8, 5.4, 8, -5],
  build: function (S, K) {
    var a = S.value(0);
    function rot(p, d) { var t = d * Math.PI / 180; return [p[0] * Math.cos(t) - p[1] * Math.sin(t), p[0] * Math.sin(t) + p[1] * Math.cos(t)]; }
    var block = [[2.4, -0.35], [3.8, -0.35], [3.8, 0.35], [2.4, 0.35]];
    var src = S.polygon(block, { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 2 });
    var copy = S.polygon(function () { return block.map(function (p) { return rot(p, a.s.v); }); }, { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2 });
    var O = S.point([0, 0], { color: K.yellow, r: 7, label: 'O', labelDir: [-0.6, -0.5] });
    var arm = S.segment([0, 0], [2.4, 0], { color: K.white, width: 2, dash: 6 });
    var arm2 = S.segment([0, 0], function () { return rot([2.4, 0], a.s.v); }, { color: K.green, width: 2, dash: 6 });
    var arc = S.arc([0, 0], 1.2, 0, function () { return a.s.v; }, { color: K.orange, width: 3 });
    var txt = S.tex([-7.6, 4.8], function () { return '\\text{góc} = ' + S.fmt(a.s.v, 1) + '^\\circ'; }, { anchor: 'left', color: K.orange, size: 1.1 });
    S.step('Chọn khối, bấm <b>Q</b>. Cú bấm 1 đặt <b>tâm quay</b> O, giống đặt bản lề.', [S.create(src), S.create(O, { delay: 0.5 })]);
    S.step('Cú bấm 2 đặt <b>cánh tay đòn</b>: đường gốc để đo góc.', [S.create(arm)]);
    S.step('Bấm <b>Ctrl</b> để copy, rê theo đúng chiều rồi gõ số góc và Enter. Không cần rê cho đúng.', [S.show(copy), S.show(arm2), S.show(arc), S.write(txt), S.set(a, { v: 90 }, { dur: 2, delay: 0.3 })]);
    S.step('Muốn 17 khối đều nhau: bước góc là $360^\\circ/17 \\approx 21{,}18^\\circ$.', [S.set(a, { v: 360 / 17 }, { dur: 1.5 })]);
    var more = [], i;
    for (i = 2; i <= 16; i++) more.push(S.polygon(block.map(function (p) { return rot(p, 360 / 17 * i); }), { color: K.green, fill: K.green, fillOpacity: 0.3, width: 2 }));
    S.step('Gõ <b>x16</b>: thêm đủ 16 bản sao, cộng khối gốc là 17 khối, không trùng.', [S.fadeOut([arm, arm2, arc], { dur: 0.3 }), S.lag(more.map(function (m) { return S.fadeIn(m, { dur: 0.3 }); }), 0.12, 0.2)]);
    S.step('Ghi nhớ: tổng số khối $= k + 1$ khi gõ xk; bước góc $=360^\\circ / N$ với $N$ khối.', [S.write(S.tex([0, -4.4], 'N = k + 1,\\quad \\Delta = \\dfrac{360^\\circ}{N}', { color: K.yellow, size: 1.05 }))]);
  }
});
