/* ch07_mat.js — Monochrome để lộ mặt trái; Reverse Faces từng mặt. */
GeoAnim.register('ch07_mat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = { A: [-4.5, -2], B: [-1, -3.4], C: [3, -1.6], D: [-0.5, -0.2], E: [-4.5, 0.8], F: [-1, -0.6], G: [3, 1.2], H: [-0.5, 2.6] };
    var pl = function (s) { return s.split('').map(function (k) { return P[k]; }); };
    var left = S.polygon(pl('ABFE'), { color: K.text, fill: K.orange, fillOpacity: 0.75, width: 2 });
    var right = S.polygon(pl('BCGF'), { color: K.text, fill: K.orange, fillOpacity: 0.55, width: 2 });
    var top = S.polygon(pl('EFGH'), { color: K.text, fill: K.orange, fillOpacity: 0.9, width: 2 });
    var back = [['AD'], ['DC'], ['DH']].map(function (e) { return S.segment(P[e[0][0]], P[e[0][1]], { color: K.white, width: 2.5, dash: 8 }); });
    var nm = S.text([5.4, 2.6], 'Shaded With Textures', { color: K.orange, size: 0.85 }), nm2 = S.text([5.4, 2.6], 'Monochrome', { color: K.teal, size: 0.85 });
    var q = S.text([0.3, -4.3], 'Mặt bên phải đang lật trái, bạn có thấy không?', { color: K.yellow, size: 0.85 });
    var fix = S.text([0.3, -4.3], 'Chuột phải ▸ Reverse Faces đúng mặt đó', { color: K.green, size: 0.85 });
    S.step('Ở chế độ có vật liệu (<b>Alt+V</b>), mặt trái và mặt phải cùng màu vật liệu.', [S.create([left, right, top]), S.write(nm), S.write(q, { delay: 0.8 })]);
    S.step('Chuyển <b>Monochrome</b> (Alt+C): vật liệu biến mất, mặt trái lộ ra màu xanh xám.', [S.fadeOut(nm, { dur: 0.4 }), S.write(nm2, { delay: 0.4 }), S.set([left, top], { fill: K.white, fillOpacity: 0.85 }), S.set(right, { fill: K.teal, fillOpacity: 0.55 })]);
    S.step('Chỉ lật đúng mặt sai bằng <b>Reverse Faces</b>.', [S.fadeOut(q, { dur: 0.4 }), S.write(fix, { delay: 0.4 }), S.indicate(right), S.set(right, { fill: K.white, fillOpacity: 0.65 }, { delay: 1.4 })]);
    S.step('Nếu chọn tất cả rồi Reverse Faces, mọi mặt đúng sẽ thành sai.', [S.set([left, top, right], { fill: K.teal, fillOpacity: 0.55 }), S.fadeOut(fix)]);
    S.step('Hoàn tác (Ctrl+Z): mọi mặt nhìn thấy đều là mặt phải.', [S.set([left, top, right], { fill: K.white, fillOpacity: 0.8 })]);
    S.step('<b>Back Edges</b> (K hoặc Alt+B) thêm cạnh khuất nét đứt, nhẹ hơn X-ray.', [S.set([left, top, right], { fillOpacity: 0.3 }), S.create(back, { delay: 0.6 })]);
  }
});
