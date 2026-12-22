/* ch09_resize.js — Tape Measure resize 2172 -> 2700. */
GeoAnim.register('ch09_resize', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var k = S.value(1), base = -3.5, U = 0.0024;
    function H() { return 2172 * k.s.v * U; }
    var g = S.segment([-7.5, base], [7.5, base], { color: K.muted, width: 2 });
    var house = S.polygon(function () { var w = 4 * k.s.v; return [[-4, base], [-4 + w, base], [-4 + w, base + H()], [-4, base + H()]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var dim = S.segment([-4.7, base], function () { return [-4.7, base + H()]; }, { color: K.yellow, width: 4 });
    var lab = S.tex([-6, -0.6], function () { return S.fmt(2172 * k.s.v, 0); }, { color: K.yellow, size: 1.2 });
    var target = S.segment([-6, base + 2700 * U], [3, base + 2700 * U], { color: K.green, width: 2, dash: 8 });
    var tl = S.tex([3.2, base + 2700 * U], '2700', { color: K.green, anchor: 'left' });
    var f1 = S.tex([0, 4.3], 'k = \\dfrac{2700}{2172} \\approx 1{,}2431', { color: K.white, size: 1.1 });
    var f2 = S.tex([0, 4.3], '2172 \\times 1{,}24 = 2693 \\neq 2700', { color: K.red, size: 1.1 });
    S.step('Khối tìm ý cao $2172$ mm, bạn muốn đúng $2700$ mm.', [S.create(g), S.create(house), S.create(dim), S.write(lab), S.create(target, { delay: 0.6 }), S.write(tl, { delay: 0.8 })]);
    S.step('Tính hệ số rồi Scale? Hệ số là số lẻ dài vô hạn.', [S.write(f1)]);
    S.step('Làm tròn $1{,}24$ thì hụt mất $7$ mm.', [S.fadeOut(f1), S.write(f2), S.set(k, { v: 1.24 }, { dur: 2, delay: 0.5 })]);
    S.step('Hoàn tác, lấy Tape Measure: bấm hai đầu đoạn đo, gõ <b>2700</b>, Enter, chọn <b>Yes</b>.', [S.fadeOut(f2), S.set(k, { v: 1 }, { dur: 1 }), S.indicate(dim, { delay: 1 })]);
    S.step('Mô hình phóng đúng $2700$ mm; cả bề ngang cũng nhân cùng hệ số.', [S.set(k, { v: 2700 / 2172 }, { dur: 2.5 })]);
    S.step('Lưu ý: đang mở sửa trong group/component thì chỉ đối tượng đó đổi cỡ.', [S.indicate(house)]);
  }
});
