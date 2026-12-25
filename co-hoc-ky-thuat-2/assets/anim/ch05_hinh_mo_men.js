/* Hoạt hình ch05 bài 2: hình cáp = biểu đồ mômen dầm lật xuống / H. Nhịp 12 m, 6 kN tại 3 m, 12 kN tại 8 m. */
GeoAnim.register('ch05_hinh_mo_men', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var VA = 8.5, VB = 9.5, MC = 25.5, MD = 38, H = S.value(17), s = 1.2, y0 = 3.8, yd = -0.9, km = 0.09;
    var X = [-6, -3, 2, 6], A = [X[0], y0], B = [X[3], y0];
    var C = function () { return [X[1], y0 - s * MC / H.s.v]; }, D = function () { return [X[2], y0 - s * MD / H.s.v]; };
    var day = S.polyline(function () { return [A, C(), D(), B]; }, { color: K.white, width: 5 });
    var cung = S.segment(A, B, { color: K.grey, width: 2, dash: 8 });
    var g = [S.point(A, { color: K.white, r: 6 }), S.point(B, { color: K.white, r: 6 })];
    var duoi = function (p) { return function () { var q = p(); return [q[0], q[1] - 0.75]; }; };
    var t1 = S.arrow(C, duoi(C), { color: K.blue, width: 5 }), t2 = S.arrow(D, duoi(D), { color: K.blue, width: 5 });
    var l1 = S.tex(function () { return [C()[0] - 0.8, C()[1] - 0.6]; }, '6\\text{ kN}', { color: K.blue }), l2 = S.tex(function () { return [D()[0] + 0.95, D()[1] - 0.6]; }, '12\\text{ kN}', { color: K.blue });
    var dam = S.segment([X[0], yd], [X[3], yd], { color: K.white, width: 8 });
    var d1 = S.arrow([X[1], yd + 0.7], [X[1], yd + 0.05], { color: K.blue, width: 5 }), d2 = S.arrow([X[2], yd + 0.7], [X[2], yd + 0.05], { color: K.blue, width: 5 });
    var r1 = S.arrow([X[0], yd - 1], [X[0], yd - 0.1], { color: K.orange, width: 5 }), r2 = S.arrow([X[3], yd - 1], [X[3], yd - 0.1], { color: K.orange, width: 5 });
    var lr1 = S.tex([X[0] - 0.9, yd - 0.7], '8{,}5', { color: K.orange }), lr2 = S.tex([X[3] + 0.9, yd - 0.7], '9{,}5', { color: K.orange });
    var M = S.polygon([[X[0], yd], [X[1], yd - km * MC], [X[2], yd - km * MD], [X[3], yd]], { color: K.purple, width: 3, fill: K.purple, fillOpacity: 0.25 });
    var mC = S.tex([X[1] - 1.35, yd - km * MC - 0.25], 'M^0_C = 25{,}5', { color: K.purple }), mD = S.tex([X[2], yd - km * MD - 0.4], 'M^0_D = 38', { color: K.purple });
    var fC = S.segment(function () { return [X[1], y0]; }, C, { color: K.yellow, width: 4 }), fD = S.segment(function () { return [X[2], y0]; }, D, { color: K.yellow, width: 4 });
    var nC = S.tex([X[1], y0 + 0.45], function () { return 'f_C = ' + S.fmt(MC / H.s.v, 2); }, { color: K.yellow }), nD = S.tex([X[2], y0 + 0.45], function () { return 'f_D = ' + S.fmt(MD / H.s.v, 2); }, { color: K.yellow });
    var cthuc = S.tex([-0.5, y0 + 0.5], 'H\\, f = M^0', { color: K.yellow, size: 1.1 });
    var so = S.tex([-6.9, 1], function () { return 'H = ' + S.fmt(H.s.v, 1); }, { color: K.green, anchor: 'left' });
    S.step('Cáp nhịp $12$ m đỡ hai vật $6$ kN và $12$ kN. Dây gãy thành ba đoạn thẳng.', [S.create(day), S.show(g), S.create(cung, { delay: 0.4 }), S.create([t1, t2], { delay: 0.8 }), S.write([l1, l2], { delay: 1.2 })]);
    S.step('Đặt bên dưới một <b>dầm</b> cùng nhịp, cùng tải. Phản lực đứng giống hệt: $8{,}5$ và $9{,}5$ kN.', [S.create(dam), S.create([d1, d2], { delay: 0.6 }), S.create([r1, r2], { delay: 1 }), S.write([lr1, lr2], { delay: 1.3 })]);
    S.step('Biểu đồ mômen $M^0$ của dầm (vẽ phía dưới, kN·m) gãy đúng tại hai điểm đặt tải.', [S.create(M), S.write([mC, mD], { delay: 0.8 })]);
    S.step('Dây không chịu mômen, nên $H$ nhân độ võng phải “gánh” đúng $M^0$ tại mỗi điểm.', [S.write(cthuc), S.create([fC, fD], { delay: 0.5 })]);
    S.step('Biết $H = 17$ kN thì có ngay mọi độ võng: $f = M^0/H$.', [S.write(so), S.write([nC, nD], { delay: 0.4 })]);
    S.step('Kéo căng hơn, $H$ tăng: dây nông đi nhưng <b>tỉ lệ $f_C : f_D$ không đổi</b>.', [S.set(H, { v: 30 }, { dur: 2.5 })], { wait: 1.5 });
    S.step('Nới lỏng, $H$ giảm: dây sâu thêm, vẫn là hình của $M^0$.', [S.set(H, { v: 15 }, { dur: 2.5 })], { wait: 1.5 });
    S.step('Vậy chỉ cần <b>một</b> độ võng (hoặc $H$) là cố định được cả hình dạng cáp.', [S.set(H, { v: 17 }, { dur: 1 }), S.indicate([day, M], { delay: 1 })]);
  }
});
