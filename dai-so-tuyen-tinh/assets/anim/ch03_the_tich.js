/* Hoạt hình ch03 bài 6: |a·(b × c)| = diện tích đáy × chiều cao = thể tích hình hộp. */
GeoAnim.register('ch03_the_tich', {
  bbox: [-4, 6, 12, -3.4], axes: false, grid: false,
  build: function (S, K) {
    var O2 = [0, 0];
    function pr(p) { return [p[1] - 0.55 * p[0], p[2] - 0.4 * p[0]]; }   // phép chiếu xiên: x hướng về phía người xem
    var b = [3, 0, 0], c = [0, 4, 0], sh = S.value(1), h = S.value(3);
    var a = function () { return [0.3 * sh.s.v, 1.4 * sh.s.v, h.s.v]; };
    function add(p, q) { return [p[0] + q[0], p[1] + q[1], p[2] + q[2]]; }
    var bc = add(b, c), P = [[0, 0, 0], b, bc, c];
    var base = S.polygon(P.map(pr), { color: K.green, fill: K.green, fillOpacity: 0.3, width: 2 });
    var top = S.polygon(function () { return P.map(function (p) { return pr(add(p, a())); }); }, { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 2 });
    var edges = [1, 2, 3].map(function (i) { return S.segment(pr(P[i]), function () { return pr(add(P[i], a())); }, { color: K.blue, width: 2 }); });
    var va = S.arrow(O2, function () { return pr(a()); }, { color: K.purple, width: 5 });
    var vb = S.arrow(O2, pr(b), { color: K.blue, width: 5 }), vc = S.arrow(O2, pr(c), { color: K.orange, width: 5 });
    var la = S.tex(function () { var p = pr(a()); return [p[0] * 0.7 - 0.4, p[1] * 0.7 + 0.25]; }, '\\vec a', { color: K.purple });
    var lb = S.tex([pr(b)[0] - 0.45, pr(b)[1]], '\\vec b', { color: K.blue }), lc = S.tex([4.45, 0.1], '\\vec c', { color: K.orange });
    var n = S.arrow(O2, [0, 4.6], { color: K.yellow, width: 3 }), ln = S.tex([-0.9, 4.6], '\\vec b\\times\\vec c', { color: K.yellow, size: 0.9 });
    var ht = S.segment([-1.8, 0], function () { return [-1.8, h.s.v]; }, { color: K.red, width: 4 });
    var lh = S.tex(function () { return [-2.3, h.s.v / 2]; }, 'h', { color: K.red });
    var g1 = S.segment([-2, 0], [0, 0], { color: K.grey, width: 1.2, dash: 5 });
    var f1 = S.tex([8.6, 5.1], '\\text{đáy} = \\|\\vec b\\times\\vec c\\| = 12', { color: K.green, size: 0.95 });
    var f2 = S.tex([8.6, 3.9], function () { return '\\text{cao } h = ' + S.fmt(h.s.v, 1); }, { color: K.red, size: 0.95 });
    var f3 = S.tex([4.5, -2], function () { return 'V = 12\\cdot h = ' + S.fmt(12 * h.s.v, 1); }, { color: K.teal, size: 1.05 });
    var f4 = S.tex([4.5, -2.9], 'V = |\\vec a\\cdot(\\vec b\\times\\vec c)|', { color: K.yellow, size: 1.15 });

    S.step('Đáy là hình bình hành dựng trên $\\vec b$ và $\\vec c$. Diện tích của nó là $\\|\\vec b\\times\\vec c\\|$.', [S.fadeIn(base), S.create([vb, vc], { delay: 0.4 }), S.write([lb, lc], { delay: 0.9 }), S.write(f1, { delay: 1.2 })]);
    S.step('Thêm vectơ thứ ba $\\vec a$ và dựng <b>hình hộp</b>.', [S.create(va), S.write(la, { delay: 0.4 }), S.fadeIn(top, { delay: 0.8 }), S.create(edges, { delay: 0.8 })]);
    S.step('Vectơ $\\vec b\\times\\vec c$ vuông góc với đáy. Chiều cao $h$ là hình chiếu của $\\vec a$ lên phương ấy.', [S.create(n), S.write(ln, { delay: 0.5 }), S.create(ht, { delay: 1 }), S.write(lh, { delay: 1.4 }), S.write(f2, { delay: 1.4 })]);
    S.step('Đẩy xiên mặt trên mà giữ nguyên chiều cao: thể tích <b>không đổi</b>.', [S.write(f3), S.set(sh, { v: 0 }, { delay: 0.8, dur: 1.4 }), S.set(sh, { v: 1.3 }, { delay: 2.4, dur: 1.4 })]);
    S.step('Hạ thấp $\\vec a$ xuống mặt đáy: hộp xẹp, thể tích bằng $0$ (ba vectơ đồng phẳng).', [S.set(h, { v: 0 }, { dur: 2 })], { wait: 1 });
    S.step('Đáy nhân chiều cao chính là trị tuyệt đối của <b>tích hỗn tạp</b>.', [S.set(h, { v: 3 }, { dur: 1.2 }), S.write(f4, { delay: 1 }), S.indicate(f4, { delay: 2.2 })], { wait: 1.2 });
  }
});
