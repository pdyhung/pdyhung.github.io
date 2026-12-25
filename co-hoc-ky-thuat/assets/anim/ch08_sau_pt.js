/* Hoạt hình ch08 bài 1: khối hộp có 3 cách trượt, 3 cách quay → 6 phương trình; rồi bàn ba chân (W = 60 N, P = 90 N) chỉ cần 3 phương trình. */
GeoAnim.register('ch08_sau_pt', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, O = [-3.6, -0.6], k = 1.25, V = [0, 1, 2, 3, 4, 5].map(function () { return S.value(0); });
    var q = function (v) { return [O[0] + k * (0.94 * v[1] - 0.62 * v[0]), O[1] + k * (v[2] - 0.42 * v[0] - 0.12 * v[1])]; };
    var bien = function (p) {                                                    // quay quanh x, y, z (bàn tay phải) rồi trượt
      var x = p[0], y = p[1], z = p[2], a = V[3].s.v * D, b = V[4].s.v * D, c = V[5].s.v * D, t;
      t = y * Math.cos(a) - z * Math.sin(a); z = y * Math.sin(a) + z * Math.cos(a); y = t;
      t = z * Math.sin(b) + x * Math.cos(b); z = z * Math.cos(b) - x * Math.sin(b); x = t;
      t = x * Math.cos(c) - y * Math.sin(c); y = x * Math.sin(c) + y * Math.cos(c); x = t;
      return [x + V[0].s.v, y + V[1].s.v, z + V[2].s.v];
    };
    var a = 0.8, b = 1.1, c = 0.6, mat = function (L, op) { return S.polygon(function () { return L.map(function (p) { return q(bien(p)); }); }, { color: K.white, width: 2.5, fill: K.blue, fillOpacity: op }); };
    var hop = [mat([[a, -b, -c], [a, b, -c], [a, b, c], [a, -b, c]], 0.45), mat([[-a, -b, c], [a, -b, c], [a, b, c], [-a, b, c]], 0.25), mat([[a, b, -c], [-a, b, -c], [-a, b, c], [a, b, c]], 0.6)];
    var dv = [[3, 0, 0], [0, 3.2, 0], [0, 0, 2.9]], truc = dv.map(function (v) { return S.arrow(q([0, 0, 0]), q(v), { color: K.muted, width: 2 }); }), tt = dv.map(function (v, i) { return S.tex(q(CO.mul(1.13, v)), 'xyz'[i], { color: K.muted, size: 0.85 }); });
    var pt = ['\\sum F_x = 0', '\\sum F_y = 0', '\\sum F_z = 0', '\\sum M_x = 0', '\\sum M_y = 0', '\\sum M_z = 0'].map(function (s, i) { return S.tex([i < 3 ? 2.6 : 5.9, 2.6 - 1.05 * (i % 3)], s, { color: i < 3 ? K.blue : K.purple, size: 0.95 }); });
    var td = [S.text([2.6, 3.8], 'Không trượt', { color: K.blue, size: 0.9 }), S.text([5.9, 3.8], 'Không quay', { color: K.purple, size: 0.9 })];
    var vt = S.tex([4.2, -1.3], '\\sum\\vec F = \\vec 0,\\qquad \\sum\\vec M_P = \\vec 0', { color: K.yellow, size: 1.05 });
    var truot = function (i, d) { return [S.set(V[i], { v: 1 }, { dur: 0.9, delay: d }), S.set(V[i], { v: 0 }, { dur: 0.7, delay: d + 0.95 }), S.write(pt[i], { delay: d + 0.4 })]; };
    var quay = function (i, d) { return [S.indicate(truc[i - 3], { delay: d }), S.set(V[i], { v: 28 }, { dur: 1, delay: d }), S.set(V[i], { v: 0 }, { dur: 0.8, delay: d + 1.05 }), S.write(pt[i], { delay: d + 0.4 })]; };
    /* Bàn ba chân */
    var U = [-4.2, -1.6], m = 3.3, h = 0.7, w = function (x, y, z) { return [U[0] + m * (0.94 * y - 0.62 * x), U[1] + m * (z - 0.42 * x - 0.12 * y)]; }, L = [[0, 0], [0, 1.2], [0.9, 0.9]], px = S.value(0.3), py = S.value(0.9);
    var N = function () { var x = px.s.v, y = py.s.v, C = (x * 90 + 27) / 0.9, B = (y * 90 + 36 - 0.9 * C) / 1.2; return [150 - B - C, B, C]; };
    var chan = L.map(function (p) { return S.segment(w(p[0], p[1], 0), w(p[0], p[1], h), { color: K.grey, width: 7 }); }), ban = S.polygon([w(-0.15, -0.15, h), w(1.05, -0.15, h), w(1.05, 1.35, h), w(-0.15, 1.35, h)], { color: K.white, fill: K.yellow, fillOpacity: 0.25, width: 2.5 });
    var tam = S.polygon(L.map(function (p) { return w(p[0], p[1], 0); }), { color: K.orange, fill: K.orange, fillOpacity: 0.15, width: 2 });
    var fl = function (x) { return 0.0055 * x; };
    var mN = L.map(function (p, i) { return S.arrow(function () { var v = N()[i]; return v >= 0 ? w(p[0], p[1], -0.12 - fl(v)) : w(p[0], p[1], 0); }, function () { var v = N()[i]; return v >= 0 ? w(p[0], p[1], 0) : w(p[0], p[1], -0.25); }, { color: function () { return N()[i] < -0.05 ? K.red : K.orange; }, width: 5 }); });
    var tN = L.map(function (p, i) { return S.tex(function () { var t = w(p[0], p[1], 0); return [t[0] + (i === 0 ? -0.65 : 0.65), t[1] - 0.45]; }, 'N_' + 'ABC'[i], { color: K.orange, size: 0.8 }); });
    var mP = S.arrow(function () { return w(px.s.v, py.s.v, h + 0.5); }, function () { return w(px.s.v, py.s.v, h); }, { color: K.blue, width: 6 }), tP = S.tex(function () { var t = w(px.s.v, py.s.v, h + 0.5); return [t[0], t[1] + 0.35]; }, 'P', { color: K.blue, size: 0.85 });
    var mW = S.arrow(w(0.45, 0.6, h + 0.32), w(0.45, 0.6, h), { color: K.blue, width: 4 }), tW = S.tex([w(0.45, 0.6, h + 0.32)[0] - 0.35, w(0.45, 0.6, h + 0.32)[1] + 0.1], 'W', { color: K.blue, size: 0.75 });
    var bien2 = S.point(function () { return w(px.s.v, py.s.v, 0); }, { color: K.blue, r: 5 }), tAB = S.line(w(0, 0, 0), w(0, 1.2, 0), { color: K.yellow, width: 2.5, dash: 8 });
    var kq = ['C', 'B', 'A'].map(function (c, i) { return S.tex([4.2, -1.1 - 0.95 * i], function () { return 'N_' + c + ' = ' + S.fmt(N()[2 - i], 1) + '\\text{ N}'; }, { color: function () { return N()[2 - i] < -0.05 ? K.red : K.yellow; }, size: 0.95 }); });
    var pC = S.tex([4.2, -1.1], '0{,}9\\,N_C = 0{,}3\\cdot 90 + 0{,}45\\cdot 60', { color: K.white, size: 0.85 });
    var tatCa = [ban, tam].concat(chan, mN, tN, [mP, tP, mW, tW, bien2]);

    S.step('Một khối hộp lơ lửng trong không gian. Nó có thể chuyển động theo bao nhiêu cách?', [S.create(truc), S.fadeIn(tt, { delay: 0.5 }), S.create(hop, { delay: 0.8 })]);
    S.step('Nó <b>trượt</b> được theo ba phương. Chặn cả ba, ta có ba phương trình lực.', [S.fadeIn(td[0])].concat(truot(0, 0.3), truot(1, 2.1), truot(2, 3.9)));
    S.step('Nó còn <b>quay</b> được quanh ba trục. Chặn cả ba, ta có thêm ba phương trình mômen.', [S.fadeIn(td[1])].concat(quay(3, 0.3), quay(4, 2.4), quay(5, 4.5)));
    S.step('Sáu phương trình ấy viết gọn trong hai phương trình vectơ. Điểm $P$ do ta tự chọn.', [S.write(vt)], { wait: 1 });
    S.step('Áp dụng cho bàn ba chân nặng $60$ N, chở chồng sách $90$ N. Mọi lực đều thẳng đứng.', [S.fadeOut([].concat(hop, truc, tt, [vt])), S.create([tam].concat(chan), { delay: 0.8 }), S.create(ban, { delay: 1.2 }), S.create([mW, mP], { delay: 1.8 }), S.fadeIn([tW, tP, bien2], { delay: 2 }), S.create(mN, { delay: 2.3 }), S.fadeIn(tN, { delay: 2.6 })]);
    S.step('Không lực nào theo $x$ hay $y$, cũng không lực nào xoắn quanh $z$. Ba phương trình tự thỏa mãn, còn lại ba.', [S.set([pt[0], pt[1], pt[5]], { opacity: 0.2 }), S.indicate([pt[2], pt[3], pt[4]], { delay: 1 })]);
    S.step('Lấy mômen quanh trục $AB$. Hai phản lực $N_A$, $N_B$ nằm ngay trên trục nên biến mất, chỉ còn $N_C$.', [S.create(tAB), S.indicate(mN[2], { delay: 0.8 }), S.write(pC, { delay: 1 })], { wait: 1 });
    S.step('Từ đó $N_C = 60$ N. Hai phương trình còn lại cho $N_B$ và $N_A$.', [S.fadeOut([pC, tAB]), S.write(kq[0], { delay: 0.7 }), S.write(kq[1], { delay: 1.4 }), S.write(kq[2], { delay: 2.1 })]);
    S.step('Dời chồng sách ra <b>ngoài</b> tam giác ba chân: $N_B$ thành số âm. Sàn không kéo được, nên bàn lật.', [S.set(px, { v: 0.9 }, { dur: 3, ease: 'inOut' }), S.set(py, { v: 0.3 }, { dur: 3, ease: 'inOut' }), S.indicate(kq[1], { delay: 3.2 })], { wait: 1.5 });
  }
});
