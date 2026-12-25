/* Hoạt hình ch08 bài 6: đòn cứng — đặt tải, rồi nung thanh thép: thanh thép trút bớt lực sang thanh nhôm. */
GeoAnim.register('ch08_b6', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = S.value(0), T = S.value(0), x0 = -6.6, y0 = 0.4, u = 2.5;
    var k1 = 200000 * 400 / 1500, k2 = 70000 * 600 / 1500;
    var g = function () { return CH08.giai([{ k: k1, x: 1000, d0: 12e-6 * T.s.v * 1500 }, { k: k2, x: 2000 }], P.s.v * 3e6); };
    var X = function (x) { return x0 + x * u; }, B = function (x) { return [X(x), y0 - g().q * x * 1000 * 0.3]; };
    var chot = CO.anim(S, CO.shape.pin([x0, y0 - 0.15], 0.7), { color: K.grey });
    var tran = [1, 2].map(function (x) { return CO.anim(S, CO.shape.fixed([X(x), 3.2], 0.55, 270), { color: K.grey }); });
    var t1 = S.segment([X(1), 3.2], function () { return B(1); }, { color: function () { return T.s.v > 1 ? K.red : K.blue; }, width: 7 });
    var t2 = S.segment([X(2), 3.2], function () { return B(2); }, { color: K.purple, width: 7 });
    var goc = S.segment([x0, y0], [X(3), y0], { color: K.grey, dash: 8, width: 2 });
    var don = S.segment([x0, y0], function () { return B(3); }, { color: K.white, width: 9 });
    var mui = S.arrow(function () { return B(3); }, function () { var b = B(3); return [b[0], b[1] - 0.4 - P.s.v / 90]; }, { color: K.orange, width: 6 });
    var n1 = S.tex([X(1), 4.1], function () { return 'N_1 = ' + S.fmt(g().N[0] / 1000, 1); }, { color: K.blue, size: 0.95 });
    var n2 = S.tex([X(2), 4.1], function () { return 'N_2 = ' + S.fmt(g().N[1] / 1000, 1); }, { color: K.purple, size: 0.95 });
    var tT = S.tex([X(1) - 0.3, 2], function () { return '+' + S.fmt(T.s.v, 0) + '^\\circ\\text{C}'; }, { color: K.red, anchor: 'right' });
    var c1 = S.tex([4.4, 3.4], '\\delta_i = \\dfrac{N_iL}{E_iA_i} + \\alpha_i\\Delta T_i L', { color: K.yellow });
    var c2 = S.tex([4.4, 2.0], '\\delta_2 = 2\\,\\delta_1', { color: K.white });
    var c3 = S.tex([4.4, 0.9], 'N_1 + 2N_2 = 3P', { color: K.white });
    var tP = S.tex([X(3) + 0.3, -3.2], 'P = 60\\ \\text{kN}', { color: K.orange, anchor: 'left' });
    var kl = S.tex([-1, -4.3], '\\text{(tải)} + \\text{(nhiệt)} = \\text{tổng}', { color: K.green, size: 1.2 });
    S.step('Đòn cứng quen thuộc: thanh thép tại 1 m, thanh nhôm tại 2 m.', [S.create(chot), S.create(tran[0]), S.create(tran[1]), S.create([t1, t2, don], { delay: 0.5 }), S.create(goc, { delay: 0.8 })]);
    S.step('<b>Bước 1: chỉ có tải</b> $60$ kN. Thép chịu $58{,}1$ kN, nhôm $61$ kN.', [S.create(mui), S.write(tP), S.set(P, { v: 60 }, { dur: 2.5 }), S.fadeIn([n1, n2], { delay: 0.5 })], { wait: 1 });
    S.step('<b>Bước 2:</b> nung riêng thanh thép thêm $40^\\circ$C. Nó muốn dài ra.', [S.write(tT), S.set(T, { v: 40 }, { dur: 3 })], { wait: 1 });
    S.step('Đòn hạ thêm. Thanh thép <b>bớt căng</b>, thanh nhôm phải gánh thêm.', [S.indicate(n1), S.indicate(n2, { delay: 0.6 })]);
    S.step('Phương trình: độ giãn gồm phần do lực và phần do nhiệt.', [S.write(c1)]);
    S.step('Tương thích và cân bằng không đổi so với khi chưa nung.', [S.write(c2), S.write(c3, { delay: 0.6 })]);
    S.step('Mọi phương trình đều bậc nhất, nên được <b>cộng tác dụng</b> khi còn đàn hồi.', [S.write(kl)], { wait: 1.5 });
  }
});
