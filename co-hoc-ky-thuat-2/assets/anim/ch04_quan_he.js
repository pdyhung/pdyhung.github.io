/* Chương 4 bài 3: phân tố dx → dV/dx = −q, dM/dx = V → diện tích. */
GeoAnim.register('ch04_quan_he', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    /* phần 1: phân tố */
        var hop = S.polygon([[-5.5, 2], [-2.5, 2], [-2.5, 0.4], [-5.5, 0.4]], { color: K.white, fill: K.grey, fillOpacity: 0.3 });
    var tai = CO.anim(S, CO.shape.dist(-5.5, -2.5, 2, [1, 1], 0.9, 6), { color: K.blue, width: 2 }), tq = S.tex([-4, 3.3], 'q\\,dx', { color: K.blue });
    var v1 = S.arrow([-5.75, -0.4], [-5.75, 1.6], { color: K.green, width: 5 }), v2 = S.arrow([-2.25, 2], [-2.25, 0], { color: K.green, width: 5 });
    var tv1 = S.tex([-5.75, -0.8], 'V', { color: K.green }), tv2 = S.tex([-2.1, -0.45], 'V + dV', { color: K.green });
    var m1 = CO.anim(S, CO.shape.moment([-5.5, 1.2], 1.1, -1, 130, 230), { color: K.purple, width: 4 }), m2 = CO.anim(S, CO.shape.moment([-2.5, 1.2], 1.1, 1, -50, 50), { color: K.purple, width: 4 });
    var tm1 = S.tex([-7, 2.1], 'M', { color: K.purple }), tm2 = S.tex([-0.8, 2.3], 'M + dM', { color: K.purple });
    var dx = [S.segment([-5.5, -1.5], [-2.5, -1.5], { color: K.grey, width: 2 }), S.tex([-4, -1.95], 'dx', { color: K.grey })];
    var f1 = S.tex([3.6, 2.2], 'V - q\\,dx - (V + dV) = 0', { color: K.white }), k1 = S.tex([3.6, 1], '\\dfrac{dV}{dx} = -q', { color: K.green, size: 1.4 });
    var f2 = S.tex([3.6, -0.6], '-M - V dx + q\\,\\tfrac{dx^2}{2} + M + dM = 0', { color: K.white }), k2 = S.tex([3.6, -2], '\\dfrac{dM}{dx} = V', { color: K.purple, size: 1.4 });
    var p1 = [hop, v1, v2, tq, tv1, tv2, tm1, tm2, f1, f2].concat(tai, m1, m2, dx);
    /* phần 2: diện tích trên dầm thật */
    var X = function (x) { return -6.5 + x * 1.55; }, yb = 2.9, yv = 0.2, ym = -2.3, kv = 0.16, km = 0.17;
    var B = KC.beam({ L: 6, A: 0, B: 6, q: [[0, 3, 4, 4]] }), x1 = S.value(0), x2 = S.value(0);
    var dam = CH04.aBeam(S, K, [X(0), yb], [X(6), yb]);
    var goi = CH04.aShape(S, CO.shape.pin([X(0), yb - 0.12], 0.5).concat(CO.shape.roller([X(6), yb - 0.12], 0.5)), { color: K.grey });
    var q2 = CH04.aDist(S, K, X(0), X(3), yb, 0.9, 7), tq2 = S.tex([X(1.5), yb + 1.45], '4\\text{ kN/m}', { color: K.blue });
    var truc = [S.segment([X(0), yv], [X(6), yv], { color: K.grey, width: 2 }), S.segment([X(0), ym], [X(6), ym], { color: K.grey, width: 2 }), S.tex([X(6) + 0.45, yv], 'V', { color: K.green }), S.tex([X(6) + 0.45, ym], 'M', { color: K.purple })];
    var P = function (c, y0, s, a, b) { return CH04.points(B, c, a, b).map(function (p) { return [X(p[0]), y0 + s * p[1]]; }); };
    var dv = S.polyline(P('V', yv, kv, 0, 6), { color: K.green, width: 3 }), dm = S.polyline(P('M', ym, -km, 0, 6), { color: K.purple, width: 3 });
    var vung = function (c, y0, s, col) { return S.polygon(function () { var a = x1.s.v, b = Math.max(x2.s.v, a + 1e-3); return [[X(a), y0]].concat(P(c, y0, s, a, b), [[X(b), y0]]); }, { color: col, width: 1, fill: col, fillOpacity: 0.4 }); };
    var sv = vung('V', yv, kv, K.green), sq = S.polygon(function () { var a = Math.min(x1.s.v, 3), b = Math.min(x2.s.v, 3); return [[X(a), yb + 0.12], [X(a), yb + 1.02], [X(b), yb + 1.02], [X(b), yb + 0.12]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.5 });
    var cur = [x1, x2].map(function (v) { return S.segment(function () { return [X(v.s.v), yb + 1.1]; }, function () { return [X(v.s.v), -4.6]; }, { color: K.red, width: 2, dash: 7 }); });
    var so1 = S.tex([5.6, 1.6], function () { return '\\text{diện tích tải} = ' + S.fmt(4 * (Math.min(x2.s.v, 3) - Math.min(x1.s.v, 3)), 2); }, { color: K.blue });
    var so2 = S.tex([5.6, 0.7], function () { return '\\Delta V = ' + S.fmt(B.V(x2.s.v, -1) - B.V(x1.s.v, 1), 2); }, { color: K.green });
    var so3 = S.tex([5.6, -1.3], function () { return '\\int V\\,dx = ' + S.fmt(B.M(x2.s.v) - B.M(x1.s.v), 2); }, { color: K.purple });
    var so4 = S.tex([5.6, -2.2], function () { return '\\Delta M = ' + S.fmt(B.M(x2.s.v) - B.M(x1.s.v), 2); }, { color: K.purple });
    var dinh = S.tex([X(2.25) + 1.7, ym - 2.05], 'M_{max} = 10{,}125', { color: K.yellow });
    var kl = S.tex([5.4, -3.6], 'V = 0 \\Rightarrow M \\text{ cực trị}', { color: K.yellow });

    S.step('Cắt ra một mẩu dầm rất ngắn dài $dx$, có tải $q$. Qua nó, $V$ và $M$ đổi thêm một chút.', [S.create(hop), S.create(tai), S.write(tq), S.create([v1, v2]), S.create(m1.concat(m2)), S.fadeIn([tv1, tv2, tm1, tm2].concat(dx))]);
    S.step('Cân bằng lực đứng: độ dốc của $V$ bằng <b>âm cường độ tải</b>.', [S.write(f1), S.write(k1, { delay: 1.2 })]);
    S.step('Cân bằng mômen, bỏ số hạng rất nhỏ $q\\,dx^2/2$: độ dốc của $M$ bằng <b>lực cắt</b>.', [S.write(f2), S.write(k2, { delay: 1.2 })]);
    S.step('Áp dụng cho dầm $6$ m, tải $4$ kN/m trên nửa trái. Đây là biểu đồ $V$ và $M$.', [S.fadeOut(p1.concat(k1, k2)), S.create(dam, { delay: 1 }), S.create(goi, { delay: 1 }), S.create(q2, { delay: 1 }), S.write(tq2, { delay: 1 }), S.create(truc, { delay: 1 }), S.create([dv, dm], { delay: 1.5, dur: 1.5 })]);
    S.step('Đặt mặt cắt $x_1$ tại $A$ và kéo $x_2$ sang phải. Diện tích tải quét được đúng bằng lượng $V$ <b>giảm</b>.', [S.show([sq, sv].concat(cur)), S.fadeIn([so1, so2]), S.set(x2, { v: 2.25 }, { dur: 3, ease: 'linear' })]);
    S.step('Cùng lúc, diện tích dưới biểu đồ $V$ đúng bằng lượng $M$ <b>tăng</b>. Tại $x = 2{,}25$ m, $V = 0$.', [S.fadeIn([so3, so4]), S.write(dinh), S.indicate(sv)]);
    S.step('Đi tiếp, $V$ âm: diện tích tính âm, $M$ giảm. Vậy chỗ $V$ đổi dấu là đỉnh của $M$.', [S.set(x2, { v: 6 }, { dur: 4, ease: 'linear' }), S.write(kl, { delay: 2 })]);
  }
});
