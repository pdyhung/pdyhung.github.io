/* ch06_dung_mat_dung.js — Xoay mặt đứng 90° rồi dời khớp cửa sổ với mặt bằng (trục đo vẽ bằng 2D). */
GeoAnim.register('ch06_dung_mat_dung', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var up = S.value(0), dx = S.value(2.6);
    function P(x, y, z) { return [-5 + x + 0.45 * y, -2.4 + 0.5 * y + 0.9 * z]; }
    var W = [1.2, 3.2, 5.6, 8.2];
    function E(x, h) { return function () { var t = up.s.v * Math.PI / 180; return P(x + dx.s.v, -h * Math.cos(t), h * Math.sin(t)); }; }
    function quad(x0, h0, x1, h1, o) { var f = [E(x0, h0), E(x1, h0), E(x1, h1), E(x0, h1)]; return S.polygon(function () { return f.map(function (g) { return g(); }); }, o); }
    var plan = S.polygon([P(0, 0, 0), P(10, 0, 0), P(10, 4, 0), P(0, 4, 0)], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 2 });
    var pw = W.map(function (w) { return S.segment(P(w - 0.5, 0, 0), P(w + 0.5, 0, 0), { color: K.teal, width: 7 }); });
    var elev = quad(0, 0, 10, 3.2, { color: K.blue, fill: K.blue, fillOpacity: 0.12, width: 2 });
    var ew = W.map(function (w) { return quad(w - 0.5, 0.9, w + 0.5, 2.3, { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 2 }); });
    var l1 = S.text([4.5, 2.6], 'mặt bằng', { color: K.white, size: 0.85 });
    var l2 = S.text([-4.5, 4.3], 'mặt đứng (group)', { color: K.blue, size: 0.85 });
    var guide = W.map(function (w) { return S.segment(P(w, 0, 0), function () { return P(w, 0, 2.3 * 0.9); }, { color: K.yellow, width: 2, dash: 6 }); });
    var ok = S.text([3, -4.2], '4 cửa trên mặt đứng khớp 4 cửa mặt bằng', { color: K.yellow, size: 0.9 });
    S.step('Mặt đứng sau khi import nằm phẳng trên đất, còn lệch ngang.', [S.create(plan), S.create(pw, { delay: 0.5 }), S.create(elev, { delay: 0.8 }), S.create(ew, { delay: 1.2 }), S.write(l1, { delay: 1 }), S.write(l2, { delay: 1.4 })]);
    S.step('Rotate (Q) quanh chân mặt đứng 90° cho nó đứng lên.', [S.set(up, { v: 90 }, { dur: 2.2 })]);
    S.step('Đếm cửa sổ để nhận đúng trục: căn theo cửa, đừng tin góc nhà.', [S.indicate(pw), S.indicate(ew)]);
    S.step('Move, khóa trục đỏ, bắt điểm một mép cửa sổ rồi thả vào mép cửa trên mặt bằng.', [S.set(dx, { v: 0 }, { dur: 2.2 })]);
    S.step('Đường gióng cho thấy bốn cặp trùng nhau.', [S.create(guide), S.write(ok, { delay: 0.8 })]);
    S.step('Mặt đứng nằm ngoài nhà bao nhiêu cũng được, chỉ cần đúng hướng, đúng cốt.', [S.fadeOut(guide), S.indicate(elev)]);
  }
});
