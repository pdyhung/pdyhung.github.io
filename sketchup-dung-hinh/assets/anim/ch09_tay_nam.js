/* ch09_tay_nam.js — Ba loại tay nắm Scale trên một hình chữ nhật. */
GeoAnim.register('ch09_tay_nam', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function R(w, h) { return [[-5, -2.5], [-5 + w, -2.5], [-5 + w, -2.5 + h], [-5, -2.5 + h]]; }
    var ghost = S.polygon(R(5, 3), { color: K.muted, width: 2, dash: 8 });
    var box = S.polygon(R(5, 3), { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var w = S.value(5), h = S.value(3);
    var live = S.polygon(function () { return R(w.s.v, h.s.v); }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 3 });
    var fix = S.point([-5, -2.5], { color: K.red, r: 9 });
    var grip = S.point(function () { return [-5 + w.s.v, -2.5 + h.s.v / 2]; }, { color: K.red, r: 9 });
    var gripG = S.point(function () { return [-5 + w.s.v, -2.5 + h.s.v]; }, { color: K.green, r: 9 });
    var info = S.tex([0, 3.9], function () { return '\\text{dài} = ' + S.fmt(w.s.v / 5, 2) + '\\times \\quad \\text{cao} = ' + S.fmt(h.s.v / 3, 2) + '\\times'; }, { color: K.white, size: 1.1 });
    var t1 = S.text([4.6, 0], 'tay nắm mặt', { color: K.red }), t2 = S.text([4.6, -1], 'tay nắm góc', { color: K.green });
    S.step('Chọn đối tượng rồi bấm <b>S</b>: hộp bao hiện các tay nắm. Mỗi hình chữ nhật đây là một mặt của khối.', [S.create(box), S.fadeIn(ghost, { delay: 0.6 })]);
    S.step('Kéo tay nắm <b>mặt</b> (đỏ): điểm đối diện đứng yên, chỉ một chiều thay đổi.', [S.hide(box), S.show(live), S.fadeIn(fix), S.fadeIn(grip), S.fadeIn(t1), S.write(info), S.set(w, { v: 8 }, { dur: 2.5, delay: 0.8 })]);
    S.step('Trả về ban đầu.', [S.set(w, { v: 5 }, { dur: 1.2 })]);
    S.step('Tay nắm <b>góc</b> (xanh): co giãn đồng dạng, hai chiều nhân cùng một hệ số.', [S.fadeOut(grip), S.fadeOut(t1), S.fadeIn(gripG), S.fadeIn(t2), S.set(w, { v: 8 }, { dur: 2.5, delay: 0.8 }), S.set(h, { v: 4.8 }, { dur: 2.5, delay: 0.8 })]);
    S.step('Tỉ số hai chiều vẫn như cũ: $8:4{,}8 = 5:3$.', [S.indicate(live)]);
    S.step('Nhập số: <b>1.6</b> là hệ số, <b>8000mm</b> là kích thước mới. Gõ 8000 trơn sẽ phóng 8000 lần.', [S.indicate(info)]);
  }
});
