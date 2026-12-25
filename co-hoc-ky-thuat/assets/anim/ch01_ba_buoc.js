/* Hoạt hình ch01 bài 5: ba bước viết lực căng dây neo AB, A(0;0;12), B(4;6;0), T = 7 kN. Phép chiếu q() giống hinh.js (iso). */
GeoAnim.register('ch01_ba_buoc', {
  bbox: [-8, 5.6, 8.6, -5],
  build: function (S, K) {
    var A = [0, 0, 12], B = [4, 6, 0], T = 7, r = CO.sub(B, A), L = CO.len(r), e = CO.unit(r), F = CO.mul(T, e), k = 0.58, O = [-4.4, -2.7];
    var q = function (v) { return [O[0] + k * (0.94 * v[1] - 0.62 * v[0]), O[1] + k * (v[2] - 0.42 * v[0] - 0.12 * v[1])]; }, o3 = [0, 0, 0], len = S.value(L);
    var truc = [[8, 0, 0], [0, 10, 0], [0, 0, 13.6]].map(function (v) { return S.arrow(q(o3), q(v), { color: K.muted, width: 1.8 }); }), tt = [[8.8, 0, 0], [0, 10.7, 0], [0.9, 0, 13.6]].map(function (v, i) { return S.tex(q(v), 'xyz'[i], { color: K.muted, size: 0.75 }); });
    var cot = S.segment(q(o3), q(A), { color: K.grey, width: 8 }), day = S.segment(q(A), q(B), { color: K.white, width: 2 });
    var dA = S.point(q(A), { color: K.yellow, r: 6, label: 'A', labelDir: [-0.45, 0.05] }), dB = S.point(q(B), { color: K.yellow, r: 6, label: 'B', labelDir: [0.4, -0.2] });
    var ch = [[A, o3, K.red, '-12', [-0.65, 0]], [o3, [4, 0, 0], K.orange, '+4', [-0.35, 0.35]], [[4, 0, 0], B, K.teal, '+6', [0, -0.45]]].map(function (c) { return [S.arrow(q(c[0]), q(c[1]), { color: c[2], width: 5 }), S.tex(CO.add(CO.mul(0.5, CO.add(q(c[0]), q(c[1]))), c[4]), c[3], { color: c[2], size: 0.85 })]; });
    var mt = S.arrow(q(A), function () { return q(CO.add(A, CO.mul(len.s.v, e))); }, { color: function () { return len.s.v > 13.9 ? K.white : len.s.v < 1.05 ? K.green : K.blue; }, width: 7 });
    var X = 4.3, t = function (y, s, c, z) { return S.tex([X, y], s, { color: c, size: z || 0.85 }); };
    var t0 = t(4.6, 'A(0;\\ 0;\\ 12), \\quad B(4;\\ 6;\\ 0), \\quad T = 7\\text{ kN}', K.yellow, 0.75);
    var t1 = t(3.2, '\\vec r_{AB} = ' + CO.vec(r), K.white), t2 = t(2.1, 'r_{AB} = \\sqrt{4^2 + 6^2 + 12^2} = ' + S.fmt(L, 0) + '\\text{ m}', K.white, 0.8);
    var t3 = t(0.6, '\\vec e_{AB} = \\tfrac{\\vec r_{AB}}{14} = \\tfrac27\\,\\vec i + \\tfrac37\\,\\vec j - \\tfrac67\\,\\vec k', K.green), t4 = t(-0.9, '\\vec T = 7\\,\\vec e_{AB} = ' + CO.vec(F) + '\\ \\text{(kN)}', K.blue);
    var t5 = t(-2, '\\sqrt{2^2 + 3^2 + 6^2} = 7 \\ \\checkmark', K.muted, 0.8), fin = S.tex([2.6, -4.2], '\\vec T = T\\,\\frac{\\vec r_{AB}}{r_{AB}}', { color: K.yellow, size: 1.1 });
    S.step('Dây neo kéo đỉnh cột $A$ về phía chân neo $B$ với lực $7$ kN. Hãy viết lực ấy theo ba trục.', [S.create(truc), S.fadeIn(tt, { delay: 0.5 }), S.create(cot, { delay: 0.5 }), S.create(day, { delay: 1 }), S.create([dA, dB], { delay: 1 }), S.write(t0, { delay: 1.5 })]);
    S.step('Đi từ $A$ tới $B$ dọc theo các trục: xuống $12$ m, ra trước $4$ m, sang phải $6$ m.', [S.lag(ch.map(function (c) { return S.create(c[0]); }), 0.8), S.lag(ch.map(function (c) { return S.write(c[1]); }), 0.8, 0.5)]);
    S.step('<b>Bước 1.</b> Gom ba chặng lại, ta có vectơ vị trí $\\vec r_{AB}$: ngọn trừ gốc.', [S.create(mt), S.write(t1, { delay: 0.7 })]);
    S.step('Độ dài của nó là $14$ m. Đây là chiều dài dây, <b>chưa phải</b> lực.', [S.write(t2)]);
    S.step('<b>Bước 2.</b> Chia cho $14$ để co mũi tên về độ dài $1$. Độ dài mất đi, chỉ còn lại <b>hướng</b>.', [S.set(len, { v: 1 }, { dur: 1.8 }), S.write(t3, { delay: 1.2 })]);
    S.step('<b>Bước 3.</b> Nhân với độ lớn $7$ kN: mũi tên giờ là lực, nằm đúng dọc theo dây.', [S.set(len, { v: T }, { dur: 1.6 }), S.write(t4, { delay: 1 })]);
    S.step('Kiểm tra lại độ lớn: đúng $7$ kN. Dấu trừ ở thành phần $z$ cho biết dây kéo cột xuống.', [S.write(t5), S.indicate(t4, { delay: 1.2 })]);
    S.step('Ba bước này dùng được cho mọi dây, xích và thanh, chỉ cần biết <b>tọa độ hai đầu</b>.', [S.write(fin), S.indicate(fin, { delay: 1.6 })], { wait: 1 });
  }
});
