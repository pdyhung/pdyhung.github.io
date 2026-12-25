/* Hoạt hình ch06 bài 4: phản lực của liên kết không gian, vẽ theo hình chiếu trục đo. */
GeoAnim.register('ch06_khong_gian', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = function (x, y, z) { return [1.15 * (0.94 * y - 0.62 * x) - 1.2, 1.15 * (z - 0.42 * x - 0.12 * y) - 0.3]; };
    var mui = function (a, b, col, dash) { return S.arrow(a, b, { color: col, width: 5, dash: dash }); };
    var O = [0, 0, 0], e = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], ten = ['x', 'y', 'z'];
    var nhan = function (p, t, col) { return S.tex(p, t, { color: col, size: 0.9 }); };
    var at = function (i, d) { return P(e[i][0] * d, e[i][1] * d, e[i][2] * d); };
    var truc = [], lt = [];
    [0, 1, 2].forEach(function (i) { truc.push(S.arrow(P(0, 0, 0), at(i, [3, 3.4, 3][i]), { color: K.grey, width: 2 })); lt.push(nhan(at(i, [3.4, 3.75, 3.35][i]), ten[i], K.muted)); });
    /* lực: ngọn gần gốc, đi từ phía âm; mômen: mũi tên đôi ở phía dương */
    var F = [0, 1, 2].map(function (i) { return { a: mui(at(i, -2.3), at(i, -0.12), K.orange), t: nhan(at(i, -2.75), 'F_' + ten[i], K.orange) }; });
    var M = [0, 1, 2].map(function (i) { var d = [2.3, 3, 2.1][i]; return { a: [mui(at(i, 0.4), at(i, d), K.purple), mui(at(i, 0.4), at(i, d - 0.3), K.purple)], t: nhan(CO.add(at(i, d), [[0.75, -0.3], [0, 0.55], [0.65, -0.1]][i]), 'M_' + ten[i], K.purple) }; });
    var thanh = S.segment(P(0, 0, 0), P(0, 1.6, 0), { color: K.white, width: 9 }), O0 = S.point(P(0, 0, 0), { color: K.yellow, r: 8 });
    var tit = S.tex([4.6, 3.8], '\\text{6 chuyển động}', { color: K.yellow, size: 1.1 }), sub = S.tex([4.6, 2.9], '\\text{dời và quay theo } x, y, z', { color: K.white, size: 0.85 });
    var hF = function (i) { return [S.create(F[i].a), S.write(F[i].t, { delay: 0.5 })]; }, hM = function (i) { return [S.create(M[i].a), S.write(M[i].t, { delay: 0.5 })]; };
    var an = function (i) { return [S.fadeOut(M[i].a), S.fadeOut(M[i].t)]; };
    var doi = function (a, b) { return [S.retex(tit, a), S.retex(sub, b)]; };
    S.step('Trong không gian, vật có thể dời theo ba trục và quay quanh ba trục.', [S.create(truc), S.write(lt[0], { delay: 0.5 }), S.write(lt[1], { delay: 0.6 }), S.write(lt[2], { delay: 0.7 }), S.create(thanh, { delay: 0.8 }), S.fadeIn(O0, { delay: 1 }), S.write(tit, { delay: 1 }), S.write(sub, { delay: 1.2 })]);
    S.step('<b>Khớp cầu</b> giữ chặt điểm O nhưng cho quay mọi hướng: ba lực $F_x, F_y, F_z$.', doi('\\text{Khớp cầu}', '\\text{3 ẩn lực}').concat(hF(0), hF(1), hF(2)));
    S.step('<b>Ổ đỡ</b> đơn lẻ ôm trục $y$: cho trượt dọc và quay quanh $y$. Còn hai lực và hai mômen.', doi('\\text{Ổ đỡ (trục } y\\text{)}', '2\\text{ lực} + 2\\text{ mômen}').concat([S.fadeOut(F[1].a), S.fadeOut(F[1].t)], hM(0), hM(2)));
    S.step('<b>Bản lề</b> đơn lẻ còn giữ không cho trượt dọc trục: thêm $F_y$. Chỉ còn quay quanh $y$.', doi('\\text{Bản lề (trục } y\\text{)}', '3\\text{ lực} + 2\\text{ mômen}').concat(hF(1), [S.indicate(thanh, { delay: 1 })]));
    S.step('<b>Ngàm</b> khóa nốt chuyển động quay cuối cùng: đủ sáu ẩn.', doi('\\text{Ngàm}', '3\\text{ lực} + 3\\text{ mômen}').concat(hM(1)));
    S.step('Hai bản lề lắp <b>thẳng hàng</b> đã giữ nhau bằng lực, nên thường bỏ mômen của từng cái.', doi('\\text{Cặp bản lề thẳng hàng}', '\\text{mỗi cái: chỉ còn lực}').concat(an(0), an(1), an(2)));
    S.step('Đếm mũi tên là đếm ẩn. Một vật trong không gian có $6$ phương trình.', [S.retex(tit, '\\sum \\vec F = \\vec 0'), S.retex(sub, '\\sum \\vec M_O = \\vec 0'), S.indicate(tit, { delay: 0.8 }), S.indicate(sub, { delay: 1 })], { wait: 1 });
  }
});
