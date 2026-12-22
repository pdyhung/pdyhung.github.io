/* ch06_duc_cua.js — Cắt ngang tường: đẩy bậu, cộng khối P + Ctrl, đục xuyên. */
GeoAnim.register('ch06_duc_cua', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = S.value(0), w = S.value(0), h = S.value(0), hole = S.value(0);
    function rect(x0, x1, y0, y1, o) { return S.polygon(function () { var a = typeof y0 === 'function' ? y0() : y0, b = typeof y1 === 'function' ? y1() : y1; var c = typeof x1 === 'function' ? x1() : x1; return [[x0, a], [c, a], [c, b], [x0, b]]; }, o); }
    var base = -3.8, o = { color: K.white, fill: K.teal, fillOpacity: 0.4, width: 2 };
    var floor = S.segment([-6, base], [2, base], { color: K.grey, width: 3 });
    var sill = rect(-3, -1.8, base, function () { return base + s.s.v; }, o);
    var win = rect(-3, -1.8, function () { return base + s.s.v; }, function () { return base + s.s.v + w.s.v; }, { color: K.white, fill: K.orange, fillOpacity: 0.55, width: 2, visible: function () { return w.s.v > 0.01; } });
    var head = rect(-3, -1.8, function () { return base + s.s.v + w.s.v; }, function () { return base + s.s.v + w.s.v + h.s.v; }, { color: K.white, fill: K.teal, fillOpacity: 0.4, width: 2, visible: function () { return h.s.v > 0.01; } });
    var cut = S.polygon(function () { var a = base + s.s.v, b = a + w.s.v, x = -3 + hole.s.v; return [[-3, a], [x, a], [x, b], [-3, b]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.9, width: 2, visible: function () { return hole.s.v > 0.01; } });
    var t1 = S.text([4.5, 3.4], '1. P đẩy bậu cửa', { color: K.teal, size: 0.9 });
    var t2 = S.text([4.5, 2.2], '2. P + Ctrl: ô cửa', { color: K.orange, size: 0.9 });
    var t3 = S.text([4.5, 1], '3. P + Ctrl: dạ cửa', { color: K.teal, size: 0.9 });
    var t4 = S.text([4.5, -0.2], '4. P đục xuyên 220', { color: K.yellow, size: 0.9 });
    var ttl = S.text([-2.4, 3.9], 'cắt ngang bề dày tường', { color: K.muted, size: 0.75 });
    S.step('Nhìn cắt qua tường tại vị trí cửa sổ: mặt bằng nằm ở đáy.', [S.create(floor), S.write(ttl)]);
    S.step('P kéo phần dưới cửa lên đến bậu, bắt điểm trên mặt đứng.', [S.fadeIn(sill), S.set(s, { v: 1.9 }, { dur: 1.6 }), S.write(t1)]);
    S.step('Bấm Ctrl rồi P: mặt gốc được giữ lại, khối mới là vùng ô cửa.', [S.show(win), S.set(w, { v: 2.9 }, { dur: 1.6 }), S.write(t2)]);
    S.step('P + Ctrl lần nữa lên đỉnh tường: khối dạ cửa. Ba khối có nét chia.', [S.show(head), S.set(h, { v: 1.6 }, { dur: 1.6 }), S.write(t3)]);
    S.step('P mặt ô cửa, bắt điểm mặt tường bên kia: thủng đúng bằng bề dày.', [S.show(cut), S.set(hole, { v: 1.2 }, { dur: 2 }), S.write(t4)]);
    S.step('Lỗ cửa xong. Xóa nét thừa bằng Eraser, rồi nhấp đúp cho ô cùng độ dày.', [S.set(win, { fillOpacity: 0 }), S.set(cut, { fillOpacity: 0 })]);
  }
});
