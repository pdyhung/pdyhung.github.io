/* Hoạt hình ch02 bài 5: hình chiếu trục đo của ba cáp; đổi điểm neo D, lực căng đổi theo. */
GeoAnim.register('ch02_ba_cap_anim', {
  bbox: [-8, 5.2, 8, -4.8],
  build: function (S, K) {
    var W = 520, h = 6, dx = S.value(-4.5), k = 0.72, O = [-2.8, -1.8];
    var P = function (p) { return [O[0] + k * (0.94 * p[1] - 0.62 * p[0]), O[1] + k * (p[2] - 0.42 * p[0] - 0.12 * p[1])]; };
    var N = [function () { return [2, 3, h]; }, function () { return [2, -3, h]; }, function () { return [dx.s.v, 0, h]; }];
    var e = function (i) { return CO.unit(N[i]()); };
    var T = function () { var E = [e(0), e(1), e(2)]; return CO.solve([0, 1, 2].map(function (j) { return E.map(function (v) { return v[j]; }); }), [0, 0, W]) || [0, 0, 0]; };
    var trục = [[3.6, 0, 0], [0, 5, 0], [0, 0, 7]].map(function (q) { return S.arrow(P([0, 0, 0]), P(q), { color: K.muted, width: 1.5 }); });
    var nhanT = [S.tex(P([4.2, 0, 0]), 'x', { color: K.muted, size: 0.8 }), S.tex(P([0, 5.5, 0]), 'y', { color: K.muted, size: 0.8 }), S.tex(P([0, 0, 7.5]), 'z', { color: K.muted, size: 0.8 })];
    var day = N.map(function (f) { return S.segment(P([0, 0, 0]), function () { return P(f()); }, { color: K.white, width: 3 }); });
    var dot = N.map(function (f) { return S.point(function () { return P(f()); }, { color: K.orange, r: 6 }); });
    var ten = N.map(function (f, i) { return S.tex(function () { var p = P(f()); return [p[0] + (i === 1 ? -0.45 : 0.45), p[1] + 0.35]; }, 'BCD'[i], { color: K.orange, size: 0.9 }); });
    var fT = N.map(function (f, i) { return S.arrow(P([0, 0, 0]), function () { var t = T()[i]; return P(CO.mul(t / 100, e(i))); }, { color: K.orange, width: 6 }); });
    var fW = S.arrow(P([0, 0, 0]), P([0, 0, -2.6]), { color: K.blue, width: 6 }), lW = S.tex(P([0, 0.9, -2.3]), 'W', { color: K.blue });
    var A = S.point(P([0, 0, 0]), { color: K.white, r: 8 }), lA = S.tex([O[0] - 0.55, O[1] - 0.1], 'A', { size: 0.9 });
    var so = function (i) { return function () { return 'T_{A' + 'BCD'[i] + '} = ' + S.fmt(T()[i], 0) + '\\text{ N}'; }; };
    var r = [0, 1, 2].map(function (i) { return S.tex([4.8, 2.6 - 1.1 * i], so(i), { color: K.orange, size: 0.95 }); });
    var e1 = S.tex([4.8, -0.9], '\\vec T_{AB} = T_{AB}\\,\\vec e_{AB}', { size: 0.9 });
    var e2 = S.tex([4.8, -2.3], '\\sum F_x = \\sum F_y = \\sum F_z = 0', { color: K.yellow, size: 0.85 });
    var e3 = S.tex([4.8, -3.7], 'W = 520\\text{ N}', { color: K.blue, size: 0.9 });
    S.step('Nút $A$ treo vật bằng ba dây, neo tại $B$, $C$, $D$ trên trần. Trục $z$ hướng lên.', [S.create(trục), S.write(nhanT[0]), S.write(nhanT[1]), S.write(nhanT[2]), S.create(A), S.create(day, { delay: 0.6 }), S.create(dot, { delay: 1 }), S.write(ten[0], { delay: 1.2 }), S.write(ten[1], { delay: 1.2 }), S.write(ten[2], { delay: 1.2 }), S.write(lA)]);
    S.step('Trọng lượng $W$ kéo nút xuống theo $-z$.', [S.create(fW), S.write(lW, { delay: 0.6 }), S.write(e3, { delay: 0.6 })]);
    S.step('Mỗi dây kéo nút dọc theo dây, về phía điểm neo. Hướng đã biết từ tọa độ, chỉ còn độ lớn là ẩn.', [S.create(fT), S.write(e1, { delay: 0.8 })]);
    S.step('Ba phương trình cân bằng, ba ẩn: giải được.', [S.write(e2), S.lag(r.map(function (x) { return S.write(x); }), 0.6, 0.8)]);
    S.step('Đưa điểm neo $D$ ra xa. Dây $AD$ nằm ngang hơn, lực căng ba dây đổi theo.', [S.set(dx, { v: -6 }, { dur: 2.5 })]);
    S.step('Kéo $D$ về gần phương đứng: dây $AD$ gần thẳng đứng, gánh ít dần lực ngang nhưng nhiều phần đứng.', [S.set(dx, { v: -1 }, { dur: 3 })]);
    S.step('Trở lại vị trí ban đầu. Luôn kiểm tra: cả ba lực căng phải dương.', [S.set(dx, { v: -4.5 }, { dur: 2 }), S.indicate(r[2], { delay: 2 })], { wait: 1 });
  }
});
