/* ch02_chu_nhat.js — Rectangle hai cú bấm, gõ số sau, rồi Line khép kín tạo mặt. */
GeoAnim.register('ch02_chu_nhat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {

    var w = S.value(3), h = S.value(2.2), x0 = -6, y0 = -2.5;
    function c() { return [x0 + w.s.v * 1.6, y0 + h.s.v * 1.6 * 0.75]; }
    var face = S.polygon(function () { var p = c(); return [[x0, y0], [p[0], y0], p, [x0, p[1]]]; }, { color: K.white, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var p0 = S.point([x0, y0], { color: K.green, r: 7 });
    var p1 = S.point(c, { color: K.yellow, r: 7 });
    var t0 = S.text([x0, y0 - 0.55], 'bấm 1', { color: K.green, size: 0.8 });
    var t1 = S.text(function () { var p = c(); return [p[0] + 0.2, p[1] + 0.45]; }, 'bấm 2', { color: K.yellow, size: 0.8 });
    var vcb = S.polygon([[1.2, -3.5], [7.6, -3.5], [7.6, -4.6], [1.2, -4.6]], { color: K.white, fill: K.grey, fillOpacity: 0.3, width: 2 });
    var lab = S.text([1.45, -4.05], 'Dimensions', { size: 0.8, anchor: 'left', color: K.muted });
    var val = S.text([5.8, -4.05], '', { size: 0.95, color: K.yellow });
    var v1 = S.text([5.8, -4.05], '600;800', { size: 0.95, color: K.yellow });
    var v2 = S.text([5.8, -4.05], '900;700', { size: 0.95, color: K.yellow });
    var note = S.text([-7.4, 4.2], 'Vẽ trước, nhập số sau', { color: K.orange, size: 1, anchor: 'left' });
    var ln = [[[1, 0.3], [5.4, 0.3]], [[5.4, 0.3], [6.6, 2.6]], [[6.6, 2.6], [2.2, 2.6]], [[2.2, 2.6], [1, 0.3]]];
    var segs = ln.map(function (s, i) { return S.segment(s[0], s[1], { color: [K.red, K.green, K.red, K.green][i], width: 4 }); });
    var lf = S.polygon([[1, 0.3], [5.4, 0.3], [6.6, 2.6], [2.2, 2.6]], { color: K.teal, fill: K.teal, fillOpacity: 0.4, width: 0 });
    var lt = S.text([3.8, 3.2], 'Line: khép kín thì có mặt', { color: K.teal, size: 0.85 });
    S.step('Lệnh <b>Rectangle</b> (R): bấm điểm góc thứ nhất, không cần giữ chuột.', [S.create(p0), S.fadeIn(t0)]);
    S.step('Kéo chuột rồi bấm điểm góc đối diện. Hình đã được tạo với kích thước bất kỳ.', [S.fadeIn(face), S.create(p1, { delay: 0.6 }), S.fadeIn(t1, { delay: 0.8 }), S.set(w, { v: 4 }, { dur: 1.4 }), S.set(h, { v: 2.6 }, { dur: 1.4 })]);
    S.step('Bây giờ mới gõ <b>600;800</b> rồi Enter. Ô Dimensions nhận số, hình đổi theo.', [S.create(vcb), S.fadeIn(lab, { delay: 0.3 }), S.fadeIn(v1, { delay: 0.6 }), S.set(w, { v: 2.25 }, { dur: 1.2, delay: 1 }), S.set(h, { v: 3 }, { dur: 1.2, delay: 1 })]);
    S.step('Chưa chuyển sang việc khác thì gõ lại được: <b>900;700</b> + Enter, hình sửa ngay.', [S.fadeOut(v1, { dur: 0.3 }), S.fadeIn(v2, { delay: 0.3 }), S.set(w, { v: 3.375 }, { dur: 1.2, delay: 0.6 }), S.set(h, { v: 2.625 }, { dur: 1.2, delay: 0.6 }), S.fadeIn(note)]);
    S.step('Lệnh <b>Line</b> (L): bấm từng đỉnh, gõ chiều dài cho từng đoạn. Ba đoạn đầu chưa thành mặt.', [S.lag([S.create(segs[0]), S.create(segs[1]), S.create(segs[2])], 0.7)]);
    S.step('Đoạn cuối quay về đúng điểm đầu (bắt Endpoint): đường khép kín, đồng phẳng → SketchUp sinh mặt.', [S.create(segs[3]), S.fadeIn(lf, { delay: 0.9 }), S.fadeIn(lt, { delay: 1.1 })]);
    S.step('Hai hình, một quy tắc: <b>cạnh khép kín cùng mặt phẳng tạo ra mặt</b>.', [S.indicate(face), S.indicate(lf, { delay: 0.4 })]);
  }
});
