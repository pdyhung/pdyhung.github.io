/* ch01_dim.js — Lệnh Dimension (bấm 2 điểm, kéo ra, đặt), đổi kiểu phải Update; Leader Text và Screen Text. */
GeoAnim.register('ch01_dim', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var dx = S.value(0);
    function sh(p) { return function () { return [p[0] + dx.s.v, p[1]]; }; }
    var wall = S.polygon(function () { return [[-4 + dx.s.v, -2], [3 + dx.s.v, -2], [3 + dx.s.v, 1], [-4 + dx.s.v, 1]]; }, { color: K.white, fill: K.teal, fillOpacity: 0.3, width: 2 });
    var p1 = S.point(sh([-4, -2]), { color: K.yellow, r: 6, label: '1', labelDir: [-0.4, -0.5] });
    var p2 = S.point(sh([3, -2]), { color: K.yellow, r: 6, label: '2', labelDir: [0.4, -0.5] });
    var off = S.value(0);
    var e1 = S.segment(sh([-4, -2]), function () { return [-4 + dx.s.v, -2 - off.s.v]; }, { color: K.muted, width: 2 });
    var e2 = S.segment(sh([3, -2]), function () { return [3 + dx.s.v, -2 - off.s.v]; }, { color: K.muted, width: 2 });
    var dl = S.segment(function () { return [-4 + dx.s.v, -2 - off.s.v]; }, function () { return [3 + dx.s.v, -2 - off.s.v]; }, { color: K.white, width: 2 });
    var num = S.tex(function () { return [-0.5 + dx.s.v, -2 - off.s.v - 0.45]; }, '7000', { color: K.white, size: 1 });
    var roof = S.polygon(function () { return [[-4.6 + dx.s.v, 1], [3.6 + dx.s.v, 1], [-0.5 + dx.s.v, 3]]; }, { color: K.white, fill: K.blue, fillOpacity: 0.75, width: 2 });
    var bad = S.text(function () { return [-0.5 + dx.s.v, 1.7]; }, '3000', { color: K.grey, size: 0.9 });
    var why = S.text([0, 4.2], 'chữ tối đè lên mái tối: khó đọc', { color: K.yellow, size: 0.85 });
    var up = S.text([4.4, 3.8], 'Update selected dimensions', { color: K.yellow, size: 0.8 });
    var lp = S.segment(sh([1.5, 2]), [4.2, 1.2], { color: K.orange, width: 2 });
    var lt = S.text([5.6, 0.9], 'Mái tôn xanh (Leader)', { color: K.orange, size: 0.8 });
    var st = S.text([-4.8, 4.2], 'MẶT ĐỨNG TRỤC A (Screen)', { color: K.green, size: 0.85 });
    S.step('Gọi lệnh Dimension (Tools ▸ Dimensions), bấm điểm 1 rồi điểm 2.', [S.create(wall), S.create(roof), S.create(p1, { delay: 1 }), S.create(p2, { delay: 1.8 })]);
    S.step('Kéo chuột ra ngoài và bấm lần thứ ba để đặt. Số đo do SketchUp tính, đơn vị theo Model Info.', [S.fadeIn([e1, e2, dl, num]), S.set(off, { v: 1.2 }, { dur: 1.6 })]);
    S.step('Chữ màu tối đè lên mái tối, in đen trắng sẽ mất chữ. Đổi màu trong Model Info ▸ Dimensions…', [S.write(bad), S.write(why, { delay: 0.5 })]);
    S.step('…nhưng dim đã vẽ chưa đổi. Chọn chúng rồi bấm Update selected dimensions.', [S.fadeOut([bad, why], { dur: 0.3 }), S.write(up, { delay: 0.3 }), S.set(num, { color: K.yellow }, { delay: 1.2 }), S.set(dl, { color: K.yellow }, { delay: 1.2 })]);
    S.step('Leader Text bám vào đối tượng bằng đường dẫn; Screen Text nằm cố định trên màn hình.', [S.fadeOut(up, { dur: 0.3 }), S.create(lp), S.write(lt, { delay: 0.5 }), S.write(st, { delay: 1 })]);
    S.step('Đổi góc nhìn: Leader Text đi theo mái, Screen Text đứng yên.', [S.set(dx, { v: -1.8 }, { dur: 2 })]);
  }
});
