/* Tường dịch chuyển: K từ K0 → Ka (ra xa đất) hoặc → Kp (ép vào đất). φ′ = 30° */
GeoAnim.register('ch02_ap_luc_chu_dong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var w = S.value(0), ka = 1 / 3, k0 = 0.5, kp = 3, top = 3, bot = -4;
    function Kf() { var y = w.s.v; return y >= 0 ? ka + (k0 - ka) * Math.exp(-3 * y / 0.4) : kp - (kp - k0) * Math.exp(-3 * -y / 1.2); }
    var soil = S.polygon(function () { var x = w.s.v - 0.15; return [[-8, top], [x, top], [x, bot], [-8, bot]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.15, width: 2 });
    var wall = S.polygon(function () { var x = w.s.v; return [[x - 0.15, top + 0.4], [x + 0.15, top + 0.4], [x + 0.15, bot], [x - 0.15, bot]]; }, { color: K.grey, fill: K.grey, fillOpacity: 0.7, width: 2 });
    var tri = S.polygon(function () { var x = w.s.v - 0.15, p = Kf() * 1.5; return [[x, top], [x, bot], [x - p, bot]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 3 });
    var arr = [1, 2, 3].map(function (i) { var yy = top - 7 * i / 4; return S.arrow(function () { var x = w.s.v - 0.15, p = Kf() * 1.5 * (top - yy) / 7; return [x - Math.max(p, 0.2), yy]; }, function () { return [w.s.v - 0.15, yy]; }, { color: K.yellow, width: 3 }); });
    var tk = S.tex([-6, 4.2], function () { return 'K = ' + S.fmt(Kf(), 2); }, { color: K.yellow, size: 1.3 });
    var mv = S.arrow([2.4, 4.2], [4.8, 4.2], { color: K.green, width: 4 }), mi = S.arrow([4.8, 4.2], [2.4, 4.2], { color: K.blue, width: 4 });
    var ta = S.tex([1.6, 1.6], "K_a = \\tan^2(45^\\circ - \\varphi'/2) = 0{,}33", { color: K.green, size: 0.95, anchor: 'left' }), tp = S.tex([5.8, -3.6], "K_p = 3{,}0", { color: K.blue, size: 1.1 });
    var n1 = S.text([4.1, 2.2], 'ra xa đất: cần chuyển vị nhỏ', { color: K.green }), n2 = S.text([4.1, -2.2], 'ép vào đất: cần chuyển vị lớn hơn nhiều', { color: K.blue });
    S.step('Đất ở phía trái, tường ở giữa. Tường đứng yên: đất đẩy với áp lực nghỉ $K_0 = 0{,}5$.', [S.create(soil), S.create(wall), S.create(tri, { delay: 0.5 }), S.lag(arr.map(function (a) { return S.create(a); }), 0.15, 0.8), S.write(tk, { delay: 1 })]);
    S.step('Cho tường dịch ra xa đất. Đất nới ra, áp lực giảm dần.', [S.create(mv), S.set(w, { v: 0.8 }, { dur: 3 })]);
    S.step('Áp lực dừng ở giá trị nhỏ nhất: áp lực chủ động $K_a$. Chỉ cần chuyển vị rất nhỏ.', [S.write(ta), S.indicate(tk)]);
    S.step('Bây giờ đẩy tường ngược lại, ép vào đất.', [S.fadeOut(mv), S.fadeOut(ta), S.create(mi), S.set(w, { v: -1.2 }, { dur: 4 })]);
    S.step('Áp lực tăng vọt tới giá trị lớn nhất: áp lực bị động $K_p$, gấp gần chín lần $K_a$.', [S.write(tp), S.indicate(tk)]);
    S.step('Đất chủ động huy động sớm, đất bị động cần tường dịch xa hơn rất nhiều.', [S.fadeIn(n1), S.fadeIn(n2, { delay: 0.6 })], { wait: 1.5 });
  }
});
