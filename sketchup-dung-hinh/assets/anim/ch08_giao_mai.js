/* ch08_giao_mai.js — Mặt bằng mái: mái trước phải ăn sâu nửa bề rộng, giao thành hai đường máng xối, xóa thừa. */
GeoAnim.register('ch08_giao_mai', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var main = S.polygon([[-6, -1.2], [6, -1.2], [6, 4.2], [-6, 4.2]], { color: K.teal, fill: K.teal, fillOpacity: 0.25, width: 3 });
    var ridge = S.segment([-6, 1.5], [6, 1.5], { color: K.white, width: 3 });
    var rl = S.text([-4.2, 2.1], 'sống mái lớn', { color: K.white, size: 0.85 });
    var d = S.value(0.4);
    var front = S.polygon(function () { return [[-2, -3.6], [2, -3.6], [2, -1.2 + d.s.v], [-2, -1.2 + d.s.v]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var fr = S.segment([0, -3.6], function () { return [0, -1.2 + d.s.v]; }, { color: K.blue, width: 4 });
    var meet = S.point([0, 0.8], { color: K.red, r: 7 });
    var mt = S.text([3.6, 0.3], 'điểm hai sống mái gặp', { color: K.red, size: 0.8 });
    var dt = S.tex([-7.6, -3], function () { return 'd = ' + S.fmt(d.s.v, 1) + '\\ m'; }, { color: K.blue, anchor: 'left' });
    var w = S.tex([0, -4.4], 'w = 4\\ m', { color: K.blue });
    var v1 = S.segment([-2, -1.2], [0, 0.8], { color: K.orange, width: 6 });
    var v2 = S.segment([2, -1.2], [0, 0.8], { color: K.orange, width: 6 });
    var cut = S.polygon([[-2, -1.2], [2, -1.2], [2, 1.2], [-2, 1.2]], { color: K.red, fill: K.red, fillOpacity: 0.35, width: 2, dash: 8 });
    var res = S.polygon([[-2, -3.6], [2, -3.6], [2, -1.2], [0, 0.8], [-2, -1.2]], { color: K.yellow, fill: K.blue, fillOpacity: 0.35, width: 4 });
    var f1 = S.tex([5.6, -3], 'd_{min} = \\dfrac{w}{2}', { color: K.yellow, size: 1.1 });
    S.step('Nhìn từ trên xuống: mái lớn phía sau và mái đầu hồi nhỏ phía trước, rộng $w = 4$ m.', [S.create(main), S.create(ridge, { delay: 0.4 }), S.write(rl, { delay: 0.8 }), S.create(front, { delay: 0.8 }), S.create(fr, { delay: 1.2 }), S.write(w, { delay: 1.4 }), S.write(dt, { delay: 1.4 })]);
    S.step('Hai mái cùng độ dốc nên sống mái trước thấp hơn: nó chạm mặt mái lớn tại điểm cách mép $w/2 = 2$ m.', [S.create(meet), S.write(mt, { delay: 0.3 })]);
    S.step('Nếu chỉ ăn sâu $d < 2$ m thì sống mái trước còn lơ lửng: <b>hở</b>, đường giao không khép tới đỉnh.', [S.set(d, { v: 1.2 }, { dur: 1.5 }), S.indicate(meet, { color: K.red })]);
    S.step('Cho mái trước ăn sâu thêm, $d \\ge 2$ m, để chắc chắn xuyên qua mái lớn.', [S.set(d, { v: 2.4 }, { dur: 1.8 }), S.write(f1, { delay: 1 })]);
    S.step('<b>Intersect Faces</b> tạo ra hai đường giao chữ V: hai máng xối.', [S.create(v1), S.create(v2, { delay: 0.3 })]);
    S.step('Phần đỏ nằm khuất bên trong mái lớn là phần thừa.', [S.fadeIn(cut), S.indicate(cut, { color: K.red, delay: 0.5 })]);
    S.step('Xóa phần thừa: mái trước gọn, hai mái gặp nhau đúng đường máng.', [S.fadeOut(cut), S.fadeOut(front), S.fadeOut(fr), S.fadeOut(dt), S.fadeOut(mt), S.create(res, { delay: 0.5 }), S.indicate(f1, { delay: 1.2 })]);
  }
});
