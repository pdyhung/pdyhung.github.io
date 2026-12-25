/* Hoạt hình ch06 bài 2: mỗi liên kết cản chuyển động nào thì sinh phản lực đó. */
GeoAnim.register('ch06_lien_ket', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var dx = S.value(0), dy = S.value(0), th = S.value(0), D = Math.PI / 180;
    var P = function (x, y) { return function () { var c = Math.cos(th.s.v * D), s = Math.sin(th.s.v * D); return [x * c - y * s + dx.s.v, x * s + y * c + dy.s.v]; }; };
    var vat = S.polygon(function () { return [P(0, 0.25)(), P(4.5, 0.25)(), P(4.5, -0.25)(), P(0, -0.25)()]; }, { color: K.white, fill: K.blue, fillOpacity: 0.3 });
    var O = S.point(P(0, 0), { color: K.white, r: 6, label: 'O', labelDir: [0.5, -0.65] });
    var tit = S.tex([0, 3.9], '\\text{Ba chuyển động: ngang, đứng, quay}', { color: K.yellow, size: 1.05 }), info = S.tex([0, -3.9], '\\text{chưa có liên kết: 0 ẩn}', { color: K.orange });
    var mk = function (l, col) { return CO.anim(S, l, { color: col || K.grey }); };
    var day = mk(CO.shape.fixed([-2, 2], 0.6, 90).concat([[[-2, 2], [0, 0]]]));
    var mat = mk(CO.shape.ground(-1.2, 1.2, -0.27, 0.3)), dd = mk(CO.shape.roller([0, -0.27], 1.3)), cd = mk(CO.shape.pin([0, -0.27], 1.3)), ng = mk(CO.shape.fixed([0, 0], 1.3));
    var tr = mk([[[0, -2.6], [0, 2.6]], [[-0.32, -0.55], [0.32, -0.55], [0.32, 0.55], [-0.32, 0.55], [-0.32, -0.55]]]);
    var lk = mk([[[0, 0], [-1.8, -1.8]]].concat(CO.shape.circle([-1.8, -1.8], 0.15), CO.shape.fixed([-1.8, -1.95], 0.5, 90)));
    var ar = function (a, b) { return S.arrow(a, b, { color: K.orange, width: 6 }); }, nh = function (p, t, c) { return S.tex(p, t, { color: c || K.orange }); };
    var fT = [ar([0, 0], [-1.3, 1.3]), nh([-0.55, 1.45], 'T')], fN = [ar([0, -2.2], [0, -0.3]), nh([0.45, -1.8], 'N')];
    var fx = [ar([-2.4, 0], [-0.1, 0]), nh([-2.4, 0.5], 'A_x')], fy = [ar([0, -2.6], [0, -0.3]), nh([0.55, -2.3], 'A_y')];
    var cung = CO.anim(S, CO.shape.moment([0, 0], 1.25, 1), { color: K.purple, width: 4 }), lM = nh([-1.1, 1.35], 'M_A', K.purple);
    var fx2 = [ar([-2.4, 0], [-0.3, 0]), nh([-2.4, 0.5], 'N')];
    var fL = [ar([-1.7, -1.7], [-0.15, -0.15]), nh([-0.55, -1.25], 'F')];
    var tren = function (s) { return S.retex(info, s); };
    var lac = function (v, q) { return [S.set(v, { v: q }, { dur: 0.7 }), S.set(v, { v: 0 }, { dur: 0.7, delay: 0.75 })]; };
    S.step('Một thanh tự do trong mặt phẳng làm được ba việc: dời ngang, dời đứng và quay.', [S.create(vat), S.fadeIn(O), S.write(tit)].concat([S.set(dx, { v: 1.2 }, { delay: 1, dur: 0.6 }), S.set(dx, { v: 0 }, { delay: 1.7, dur: 0.6 }), S.set(dy, { v: 0.9 }, { delay: 2.4, dur: 0.6 }), S.set(dy, { v: 0 }, { delay: 3.1, dur: 0.6 }), S.set(th, { v: 18 }, { delay: 3.8, dur: 0.6 }), S.set(th, { v: 0 }, { delay: 4.5, dur: 0.6 })]));
    S.step('<b>Dây</b> chỉ giữ không cho O đi xa điểm neo: một lực căng $T$ dọc dây, luôn là kéo.', [S.create(day), S.create(fT[0], { delay: 0.8 }), S.write(fT[1], { delay: 1.2 }), tren('\\text{dây: 1 ẩn}')]);
    S.step('<b>Mặt nhẵn</b> chỉ không cho vật lún vào: một lực $N$ vuông góc mặt. Vật vẫn trượt ngang được.', [S.fadeOut(day), S.fadeOut(fT), S.create(mat), S.create(fN[0], { delay: 0.6 }), S.write(fN[1], { delay: 1 }), tren('\\text{mặt nhẵn: 1 ẩn}'), S.set(dx, { v: 1 }, { delay: 1.6, dur: 0.6 }), S.set(dx, { v: 0 }, { delay: 2.4, dur: 0.6 })]);
    S.step('<b>Gối di động</b> cũng vậy: lăn và quay tự do, chỉ cản phương vuông góc mặt lăn.', [S.fadeOut(mat), S.create(dd), tren('\\text{gối di động: 1 ẩn}'), S.set(th, { v: 14 }, { delay: 1, dur: 0.6 }), S.set(th, { v: 0 }, { delay: 1.7, dur: 0.6 })]);
    S.step('<b>Gối cố định</b> cản cả hai phương dời, nhưng vẫn cho quay: $A_x$ và $A_y$.', [S.fadeOut(dd), S.fadeOut(fN), S.create(cd), S.create(fx[0], { delay: 0.6 }), S.create(fy[0], { delay: 0.6 }), S.write(fx[1], { delay: 1 }), S.write(fy[1], { delay: 1 }), tren('\\text{gối cố định: 2 ẩn}'), S.set(th, { v: 18 }, { delay: 1.6, dur: 0.6 }), S.set(th, { v: 0 }, { delay: 2.3, dur: 0.6 })]);
    S.step('<b>Ngàm</b> cản thêm chuyển động quay, nên có thêm mômen phản lực $M_A$.', [S.fadeOut(cd), S.create(ng), S.create(cung, { delay: 0.7 }), S.write(lM, { delay: 1.2 }), tren('\\text{ngàm: 3 ẩn}')]);
    S.step('<b>Con trượt không xoay</b>: trượt dọc trụ được, nhưng không dời ngang và không quay.', [S.fadeOut(ng), S.fadeOut(fx), S.fadeOut(fy), S.create(tr), S.create(fx2[0], { delay: 0.6 }), S.write(fx2[1], { delay: 1 }), tren('\\text{con trượt: 2 ẩn (lực và mômen)}')]);
    S.step('<b>Thanh hai lực</b>: thanh nhẹ, khớp hai đầu. Lực nằm đúng trên đường nối hai khớp.', [S.fadeOut(tr), S.fadeOut(fx2), S.fadeOut(cung), S.fadeOut(lM), S.create(lk), S.create(fL[0], { delay: 0.7 }), S.write(fL[1], { delay: 1.1 }), tren('\\text{thanh hai lực: 1 ẩn}')]);
    S.step('Chỉ một câu hỏi cho mọi liên kết: <b>nó cản chuyển động nào?</b>', [S.retex(tit, '\\text{cản dời} \\to \\text{lực}, \\qquad \\text{cản quay} \\to \\text{mômen}'), S.indicate(tit, { delay: 0.8 })], { wait: 1 });
  }
});
