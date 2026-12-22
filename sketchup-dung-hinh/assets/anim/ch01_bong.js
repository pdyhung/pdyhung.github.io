/* ch01_bong.js — Mặt cắt đứng: độ dài bóng = h / tan(độ cao mặt trời). */
GeoAnim.register('ch01_bong', {
  bbox: [-8, 5.2, 8, -4.4],
  build: function (S, K) {
    var H = 3, gy = -2.5, x0 = -4, al = S.value(30);
    function L() { return H / Math.tan(al.s.v * Math.PI / 180); }
    var ground = S.segment([-7.6, gy], [7.6, gy], { color: K.muted, width: 3 });
    var wall = S.polygon([[x0 - 1.2, gy], [x0, gy], [x0, gy + H], [x0 - 1.2, gy + H]], { color: K.white, fill: K.teal, fillOpacity: 0.45, width: 2 });
    var sh = S.segment([x0, gy], function () { return [x0 + L(), gy]; }, { color: K.purple, width: 8 });
    var ray = S.segment(function () { return [x0 + L(), gy]; }, function () { var a = al.s.v * Math.PI / 180; return [x0 - 2.2 * Math.cos(a), gy + H + 2.2 * Math.sin(a)]; }, { color: K.yellow, width: 3 });
    var sun = S.point(function () { var a = al.s.v * Math.PI / 180; return [x0 - 2.6 * Math.cos(a), gy + H + 2.6 * Math.sin(a)]; }, { color: K.yellow, r: 14 });
    var ang = S.angle(function () { return [x0, gy]; }, function () { return [x0 + L(), gy]; }, [x0, gy + H], { r: 0.9, color: K.orange });
    var ht = S.tex([x0 - 1.9, gy + 1.5], 'h = 3', { color: K.teal, size: 0.9 });
    var at = S.tex([-7.5, 4.6], function () { return '\\alpha = ' + S.fmt(al.s.v, 0) + '^\\circ'; }, { color: K.orange, anchor: 'left', size: 1 });
    var lt = S.tex([0.5, -3.6], function () { return 'L = \\dfrac{h}{\\tan\\alpha} = ' + S.fmt(L(), 2) + '\\ m'; }, { color: K.purple, size: 1 });
    var note = S.text([3, 3.6], 'mỗi giờ, mỗi ngày một góc khác', { color: K.green, size: 0.85 });
    S.step('Tường cao $h = 3$ m. Mặt trời ở độ cao $\\alpha$ so với mặt đất.', [S.create(ground), S.create(wall, { delay: 0.4 }), S.write(ht, { delay: 0.8 }), S.create(sun, { delay: 1 }), S.write(at, { delay: 1 })]);
    S.step('Tia nắng sượt qua đỉnh tường, chạm đất ở đâu thì bóng kết thúc ở đó.', [S.create(ray), S.create(sh, { delay: 0.8 }), S.create(ang, { delay: 1.2 }), S.write(lt, { delay: 1.6 })]);
    S.step('Gần trưa mặt trời lên cao: bóng ngắn lại.', [S.set(al, { v: 70 }, { dur: 2.5 })]);
    S.step('Sáng sớm, chiều muộn: mặt trời thấp, bóng kéo rất dài.', [S.set(al, { v: 18 }, { dur: 2.5 })]);
    S.step('SketchUp tính góc này từ vị trí địa lý, ngày và giờ: kéo hai thanh Date và Time trong bảng Shadows.', [S.set(al, { v: 45 }, { dur: 1.5 }), S.write(note, { delay: 0.5 })]);
  }
});
