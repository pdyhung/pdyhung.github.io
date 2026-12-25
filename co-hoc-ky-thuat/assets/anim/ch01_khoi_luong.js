/* Hoạt hình ch01 bài 1: một kiện hàng 100 kg treo ở Trái Đất và Mặt Trăng. Độ giãn lò xo và mũi tên W cùng tỉ lệ với trọng lượng. */
GeoAnim.register('ch01_khoi_luong', {
  bbox: [-8, 5.2, 8, -5],
  build: function (S, K) {
    var m = 100, g = [9.81, 1.62], X = [-4, 4], W = g.map(function (q) { return m * q; }), ks = 1.8 / W[0], top = 3.8, a = 1.35, ten = ['\\text{Trái Đất}', '\\text{Mặt Trăng}'];
    var noi = X.map(function (x, i) {
      var t = S.value(0), y = function () { return top - 1.2 - ks * t.s.v; }, o = {};                 // t: trọng lượng đang hiện (N); y: đáy lò xo
      o.t = t; o.tran = CO.anim(S, [[[x - 1.5, top], [x + 1.5, top]]].concat([0, 1, 2, 3, 4].map(function (j) { return [[x - 1.3 + 0.6 * j, top], [x - 1.05 + 0.6 * j, top + 0.28]]; })), { color: K.grey });
      o.ten = S.tex([x, 4.6], ten[i], { color: K.white, size: 0.95 });
      o.lx = S.path(function () { return CO.shape.spring([x, top], [x, y()], 0.27, 7)[0]; }, { color: K.grey, width: 2.5 });
      o.hop = S.polygon(function () { return [[x - a / 2, y()], [x + a / 2, y()], [x + a / 2, y() - a], [x - a / 2, y() - a]]; }, { color: K.white, fill: K.white, fillOpacity: 0.15 });
      o.kg = S.tex(function () { return [x, y() - a / 2]; }, m + '\\text{ kg}', { color: K.white, size: 0.75 });
      o.W = S.arrow(function () { return [x, y() - a]; }, function () { return [x, y() - a - ks * t.s.v - 0.01]; }, { color: K.blue, width: 6 });
      o.so = S.tex(function () { return [x + 1.15, y() - a - 0.55 * ks * t.s.v - 0.1]; }, function () { return S.fmt(t.s.v, 0) + '\\text{ N}'; }, { color: K.blue, size: 0.9 });
      o.ct = S.tex([x, -3.3], 'W = ' + m + ' \\cdot ' + S.fmt(g[i], 2) + ' = ' + S.fmt(W[i], 0) + '\\text{ N}', { color: K.blue, size: 0.85 });
      return o;
    }), D = noi[0], T = noi[1];
    var fin = S.tex([0, -4.35], 'W = mg', { color: K.yellow, size: 1.3 });
    S.step('Một kiện hàng $100$ kg. Khối lượng cho biết nó chứa bao nhiêu vật chất.', [S.create(D.tran), S.write(D.ten), S.create(D.lx, { delay: 0.4 }), S.create(D.hop, { delay: 0.8 }), S.write(D.kg, { delay: 1.2 })]);
    S.step('Treo vào lực kế trên Trái Đất. Trái Đất hút kiện hàng xuống, lò xo giãn ra.', [S.show([D.W, D.so]), S.set(D.t, { v: W[0] }, { dur: 1.8 })]);
    S.step('Lực hút ấy là <b>trọng lượng</b>: khối lượng nhân với gia tốc rơi tự do $g = 9{,}81\\ \\text{m/s}^2$.', [S.write(D.ct)]);
    S.step('Mang đúng kiện hàng đó lên Mặt Trăng. Nó vẫn là $100$ kg.', [S.create(T.tran), S.write(T.ten), S.create(T.lx, { delay: 0.4 }), S.create(T.hop, { delay: 0.8 }), S.write(T.kg, { delay: 1.2 })]);
    S.step('Nhưng Mặt Trăng hút yếu hơn, $g$ chỉ bằng $1{,}62\\ \\text{m/s}^2$. Lò xo giãn rất ít.', [S.show([T.W, T.so]), S.set(T.t, { v: W[1] }, { dur: 1.4 }), S.write(T.ct, { delay: 1.2 })]);
    S.step('So hai bên: con số <b>kg</b> giữ nguyên, con số <b>N</b> thay đổi khoảng sáu lần.', [S.indicate([D.kg, T.kg]), S.indicate([D.ct, T.ct], { delay: 1.3 })]);
    S.step('Ghi nhớ: $m$ thuộc về vật, còn $W$ phụ thuộc nơi đặt vật. Trong tĩnh học, ta luôn tính với <b>lực</b>, tức là với $W$.', [S.write(fin), S.indicate(fin, { delay: 1.4 })], { wait: 1 });
  }
});
