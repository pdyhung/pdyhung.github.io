/* Hoạt hình ch04 bài 3: bảo toàn động lượng — hai xe đẩy nhau bằng lò xo, tổng động lượng vẫn bằng 0, khối tâm đứng yên */
GeoAnim.register('ch04_bao_toan', {
  bbox: [-8.5, 5.3, 8.5, -5.3],
  build: function (S, K) {
    var m1 = 2, m2 = 3, M = m1 + m2, v1 = -6, v2 = -m1 * v1 / m2;   // v2 suy ra từ m1v1 + m2v2 = 0
    var p1 = m1 * v1, p2 = m2 * v2, ps = p1 + p2;
    var K1 = 0.5 * m1 * v1 * v1, K2 = 0.5 * m2 * v2 * v2, Kt = K1 + K2;
    var w1 = 0.5 + 0.25 * m1, w2 = 0.5 + 0.25 * m2, G = 0.5, H = 1.0, kx = 0.4, tr = 0.12;
    var x10 = -w1 / 2 - 0.1, x20 = w2 / 2 + 0.1;
    var t = S.value(0);
    function moving() { return t.s.v > tr; }
    function x1() { return x10 + v1 * kx * t.s.v; }
    function x2() { return x20 + v2 * kx * t.s.v; }
    function box(x, w) { return function () { var c = x(); return [[c - w / 2, G], [c + w / 2, G], [c + w / 2, G + H], [c - w / 2, G + H]]; }; }
    var ground = S.segment([-8, G], [8, G], { color: K.grey, width: 2 });
    var b1 = S.polygon(box(x1, w1), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var b2 = S.polygon(box(x2, w2), { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var l1 = S.tex(function () { return [x1(), G + H / 2]; }, m1 + '\\,\\text{kg}', { color: K.blue, size: 0.8 });
    var l2 = S.tex(function () { return [x2(), G + H / 2]; }, m2 + '\\,\\text{kg}', { color: K.green, size: 0.8 });
    var spring = S.polyline(function () {
      var a = x1() + w1 / 2, b = x2() - w2 / 2, y = G + H / 2, n = 8, i, pts = [[a, y]];
      for (i = 1; i < n; i++) pts.push([a + (b - a) * i / n, y + (i % 2 ? 0.28 : -0.28)]);
      pts.push([b, y]); return pts;
    }, { color: K.orange, width: 3, visible: function () { return t.s.v < tr; } });
    var p0 = S.tex([0, 4.55], 'p_{\\text{trước}} = 0\\ \\text{(hệ đứng yên)}', { color: K.white, size: 1.0 });
    // mũi tên động lượng
    var ya = 2.4, sc = 0.2;
    var pa1 = S.arrow(function () { return [x1(), ya]; }, function () { return [x1() + sc * p1, ya]; }, { color: K.blue, width: 6 });
    var pa2 = S.arrow(function () { return [x2(), ya]; }, function () { return [x2() + sc * p2, ya]; }, { color: K.green, width: 6 });
    var pl1 = S.tex(function () { return [x1() + sc * p1 / 2, ya + 0.5]; }, 'p_1 = ' + p1, { color: K.blue, size: 0.9 });
    var pl2 = S.tex(function () { return [x2() + sc * p2 / 2, ya + 0.5]; }, 'p_2 = +' + p2, { color: K.green, size: 0.9 });
    var eq1 = S.tex([0, 4.55], 'm_1v_1 + m_2v_2 = ' + m1 + '\\cdot(' + v1 + ') + ' + m2 + '\\cdot ' + S.fmt(v2, 0) + ' = ' + ps, { color: K.yellow, size: 1.0 });
    var eq2 = S.tex([0, 3.75], '\\Delta p_1 = ' + p1 + ',\\quad \\Delta p_2 = +' + p2 + '\\ \\Rightarrow\\ \\Delta p_1 = -\\Delta p_2', { color: K.white, size: 0.95 });
    // đồ thị p–t
    var O = [-7, -2.8], ts = 5.2, ps2 = 0.115;
    function path(p, from) {
      return function () {
        var T = t.s.v, a = [[O[0], O[1]]];
        if (T > tr) { a.push([O[0] + ts * tr, O[1]]); a.push([O[0] + ts * tr, O[1] + ps2 * p]); }
        a.push([O[0] + ts * Math.max(T, 0.001), O[1] + ps2 * (T > tr ? p : 0)]);
        return a;
      };
    }
    var axT = S.arrow([O[0], O[1]], [3.4, O[1]], { color: K.grey, width: 2 });
    var axP = S.arrow([O[0], -4.8], [O[0], -0.85], { color: K.grey, width: 2 });
    var aT = S.tex([3.5, O[1] - 0.45], 't', { color: K.white, size: 0.9 });
    var aP = S.tex([O[0] + 0.3, -0.7], 'p', { color: K.white, size: 0.9 });
    var tk1 = S.tex([O[0] - 0.2, O[1] + ps2 * 12], '+12', { color: K.green, size: 0.75, anchor: 'right' });
    var tk2 = S.tex([O[0] - 0.2, O[1] - ps2 * 12], '-12', { color: K.blue, size: 0.75, anchor: 'right' });
    var g1 = S.path(path(p1), { color: K.blue, width: 4, visible: function () { return t.s.v > 0.01; } });
    var g2 = S.path(path(p2), { color: K.green, width: 4, visible: function () { return t.s.v > 0.01; } });
    var gs = S.path(path(0), { color: K.yellow, width: 4, visible: function () { return t.s.v > 0.01; } });
    var gl1 = S.tex([3.8, O[1] + ps2 * p2], 'p_2', { color: K.green, size: 0.9, anchor: 'left' });
    var gl2 = S.tex([3.8, O[1] + ps2 * p1], 'p_1', { color: K.blue, size: 0.9, anchor: 'left' });
    var gls = S.tex([3.8, O[1] + 0.3], 'p_1 + p_2 = 0', { color: K.yellow, size: 0.85, anchor: 'left' });
    // khối tâm
    function xcm() { return (m1 * x1() + m2 * x2()) / M; }
    var cm = S.point(function () { return [xcm(), G - 0.55]; }, { color: K.yellow, r: 7, label: 'G', labelDir: [0, -0.5] });
    var cmL = S.tex([0.9, -0.1], 'v_{cm} = \\dfrac{p}{M} = 0', { color: K.yellow, size: 0.9, anchor: 'left' });
    // động năng
    var kt1 = S.tex([0, 2.35], 'K_1 = p_1^2/(2m_1) = ' + S.fmt(K1, 0) + '\\ \\text{J},\\quad K_2 = p_2^2/(2m_2) = ' + S.fmt(K2, 0) + '\\ \\text{J}', { color: K.orange, size: 0.95 });
    var kt2 = S.tex([0, 1.8], 'K = ' + S.fmt(Kt, 0) + '\\ \\text{J} > 0\\ \\text{(trước đó } K = 0\\text{)}', { color: K.orange, size: 0.95 });
    var kt3 = S.tex([0, 3.75], '\\dfrac{v_1}{v_2} = -\\dfrac{m_2}{m_1} = ' + S.fmt(-m2 / m1, 1) + ',\\qquad \\dfrac{K_1}{K_2} = \\dfrac{m_2}{m_1}', { color: K.white, size: 0.95 });
    var fin = S.tex([0, 4.55], '\\sum\\vec p_{\\text{trước}} = \\sum\\vec p_{sau}\\ \\ (\\text{hệ cô lập})', { color: K.yellow, size: 1.15 });

    S.step('Hai xe đẩy trên mặt phẳng nhẵn, ép vào nhau qua một lò xo nén: xe 1 nặng $' + m1 + '$ kg, xe 2 nặng $' + m2 + '$ kg. Cả hệ đang đứng yên.',
      [S.create(ground), S.fadeIn([b1, b2, l1, l2], { shift: [0, 0.4] }), S.create(spring, { delay: 0.6 }), S.write(p0, { delay: 1 })]);
    S.step('Thả lò xo ra: nó đẩy hai xe về hai phía. Đồ thị $p$–$t$ vẽ song song với chuyển động.',
      [S.fadeOut(p0, { dur: 0.4 }), S.create([axT, axP]), S.write([aT, aP], { delay: 0.3 }), S.show([g1, g2]), S.set(t, { v: 1, dur: 3.2, ease: 'linear', delay: 0.6 })]);
    S.step('Xe 1 chạy sang trái, xe 2 sang phải. Động lượng của mỗi xe là một vectơ: $p_1 = ' + p1 + '$ và $p_2 = +' + p2 + '$ kg·m/s &mdash; <b>bằng nhau về độ lớn, ngược chiều</b>.',
      [S.create([pa1, pa2]), S.write([pl1, pl2], { delay: 0.5 }), S.write([tk1, tk2, gl1, gl2], { delay: 0.8 }), S.set(t, { v: 1.4, dur: 1.5, ease: 'linear', delay: 0.5 })]);
    S.step('Cộng lại: $p_1 + p_2 = ' + ps + '$. Tổng động lượng <b>không đổi</b> (vẫn bằng $0$) dù mỗi xe đã thay đổi. Lực lò xo là nội lực: xe này mất bao nhiêu thì xe kia nhận bấy nhiêu.',
      [S.write(gls), S.create(gs), S.write(eq1, { delay: 0.5 }), S.write(eq2, { delay: 1.3 }), S.indicate(gs, { delay: 1.6 })], { wait: 1 });
    S.step('Điểm vàng $G$ là khối tâm: nó <b>đứng yên</b> trong khi hai xe tách ra xa. Hệ cô lập có $v_{cm}$ không đổi.',
      [S.fadeOut([eq1, eq2], { dur: 0.4 }), S.fadeIn(cm, { delay: 0.4 }), S.write(cmL, { delay: 0.8 }), S.set(t, { v: 1.8, dur: 2.5, ease: 'linear', delay: 0.5 })]);
    S.step('Hai xe cùng $|p|$ nên xe nhẹ chạy nhanh hơn: $v_1/v_2 = -m_2/m_1$. Động năng thì <b>không</b> bảo toàn: từ $0$ lên $' + S.fmt(Kt, 0) + '$ J, lấy từ thế năng lò xo.',
      [S.fadeOut([cmL, pa1, pa2, pl1, pl2], { dur: 0.4 }), S.write(kt3, { delay: 0.4 }), S.write(kt1, { delay: 1.2 }), S.write(kt2, { delay: 2.0 })]);
    S.step('<b>Tổng kết:</b> hệ cô lập có tổng động lượng không đổi, $\\sum\\vec p_{\\text{trước}} = \\sum\\vec p_{sau}$; nội lực chỉ chuyển động lượng giữa các vật.',
      [S.fadeOut([kt1, kt2, kt3], { dur: 0.5 }), S.write(fin, { delay: 0.6 }), S.indicate([gs, fin], { delay: 1.3 })], { wait: 1.5 });
  }
});
