/* Hoạt hình ch08 bài 4: đòn cứng treo thép (1 m) và nhôm (2 m), tải tại 3 m: tương thích → chia lực → chảy → tải giới hạn. */
GeoAnim.register('ch08_b4', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = S.value(0), x0 = -6.4, y0 = 0.6, u = 2.6;
    var k1 = 200000 * 400 / 1500, k2 = 70000 * 600 / 1500, N1y = 250 * 400, N2y = 276 * 600;
    var g = function () { return CH08.giai([{ k: k1, x: 1000, Ny: N1y }, { k: k2, x: 2000, Ny: N2y }], Math.min(P.s.v, 143.72) * 1000 * 3000); };
    var ha = function (x) { return Math.min(1.7, g().q * x * 1000 * 0.25); };
    var X = function (x) { return x0 + x * u; }, B = function (x) { return [X(x), y0 - ha(x)]; };
    var chot = CO.anim(S, CO.shape.pin([x0, y0 - 0.15], 0.7), { color: K.grey });
    var tran = [1, 2].map(function (x) { return CO.anim(S, CO.shape.fixed([X(x), 3.4], 0.55, 270), { color: K.grey }); });
    var t1 = S.segment([X(1), 3.4], function () { return B(1); }, { color: function () { return g().chay[0] ? K.red : K.blue; }, width: 7 });
    var t2 = S.segment([X(2), 3.4], function () { return B(2); }, { color: function () { return g().chay[1] ? K.red : K.purple; }, width: 7 });
    var goc = S.segment([x0, y0], [X(3), y0], { color: K.grey, dash: 8, width: 2 });
    var don = S.segment([x0, y0], function () { return B(3); }, { color: K.white, width: 9 });
    var mui = S.arrow(function () { return B(3); }, function () { return [X(3), y0 - ha(3) - 0.4 - P.s.v / 110]; }, { color: K.orange, width: 6 });
    var tP = S.tex(function () { return [X(3) - 1.9, y0 - ha(3) - 0.9]; }, function () { return 'P = ' + S.fmt(P.s.v, 0) + '\\ \\text{kN}'; }, { color: K.orange });
    var n1 = S.tex([X(1), 4.3], function () { return 'N_1 = ' + S.fmt(g().N[0] / 1000, 0); }, { color: K.blue });
    var n2 = S.tex([X(2), 4.3], function () { return 'N_2 = ' + S.fmt(g().N[1] / 1000, 0); }, { color: K.purple });
    var c1 = S.tex([3.9, 3.2], '\\delta_2 = 2\\,\\delta_1', { color: K.yellow, size: 1.2 });
    var c2 = S.tex([3.9, 2.1], 'N_1\\cdot 1 + N_2\\cdot 2 = P\\cdot 3', { color: K.white, size: 1.1 });
    var c3 = S.tex([3.9, 1.0], 'N_i = \\dfrac{E_iA_i}{L}\\,\\delta_i', { color: K.teal, size: 1.1 });
    var c4 = S.tex([0.5, -3.45], 'P_{ch} = 103\\ \\text{kN}:\\ \\text{thép chảy}', { color: K.red, size: 1.15 });
    var c5 = S.tex([0.5, -4.4], 'P_{gh} = \\dfrac{100\\cdot 1 + 166\\cdot 2}{3} = 144\\ \\text{kN}', { color: K.yellow, size: 0.9 });
    S.step('Đòn cứng quay quanh chốt A, treo bằng thanh <span style="color:#58c4dd">thép</span> và thanh <span style="color:#b388eb">nhôm</span>.', [S.create(chot), S.create(tran[0]), S.create(tran[1]), S.create([t1, t2, don], { delay: 0.5 })]);
    S.step('Đặt tải $P$. Đòn nghiêng đi, cả hai thanh cùng giãn.', [S.create(goc), S.create(mui), S.write(tP), S.set(P, { v: 60 }, { dur: 2.5, delay: 0.5 })]);
    S.step('<b>Tương thích:</b> đòn thẳng nên thanh xa chốt gấp đôi thì giãn gấp đôi.', [S.write(c1)]);
    S.step('<b>Cân bằng</b> mômen quanh A. Một phương trình, hai ẩn.', [S.write(c2), S.fadeIn([n1, n2])]);
    S.step('<b>Vật liệu</b> nối lực với độ giãn. Đủ phương trình để giải: $N_1 = 58$, $N_2 = 61$ kN.', [S.write(c3), S.indicate(n1), S.indicate(n2)], { wait: 1 });
    S.step('Tăng tải đến $103$ kN: thép đạt giới hạn chảy trước, lực của nó dừng ở $100$ kN.', [S.set(P, { v: 104 }, { dur: 2.5 }), S.write(c4, { delay: 2 })], { wait: 1 });
    S.step('Phần tải thêm dồn hết sang thanh nhôm, đòn hạ nhanh hơn.', [S.set(P, { v: 130 }, { dur: 2.5 })]);
    S.step('Khi nhôm cũng chảy, hệ đạt <b>tải giới hạn dẻo</b>. Chỉ cần cân bằng là tính được.', [S.set(P, { v: 143.72 }, { dur: 2 }), S.write(c5, { delay: 1.5 })], { wait: 1.5 });
  }
});
