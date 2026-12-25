/* Hoạt hình ch06 bài 2: K thay đổi theo lỗ, vai lượn và lỗ chặn vết nứt. */
GeoAnim.register('ch06_b2', {
  bbox: [-7.2, 4.4, 7.2, -4.4],
  build: function (S, K) {
    var W = window.CH06, H = 1.7;
    var d = S.value(0.15);
    var tam = S.polygon([[-4.6, -H + 0.9], [1.4, -H + 0.9], [1.4, H + 0.9], [-4.6, H + 0.9]], { color: K.white, fill: K.grey, fillOpacity: 0.16 });
    var lo = S.circle([-1.6, 0.9], function () { return d.s.v * H; }, { color: K.red, fill: K.red, fillOpacity: 0.25, width: 4 });
    var P = [S.arrow([1.4, 0.9], [2.7, 0.9], { color: K.blue, width: 6 }), S.arrow([-4.6, 0.9], [-5.9, 0.9], { color: K.blue, width: 6 })];
    var t1 = S.tex([4.7, 2.9], function () { return 'd/w = ' + S.fmt(d.s.v, 2); }, { color: K.red, size: 1.15 });
    var t2 = S.tex([4.7, 1.8], function () { return 'K = ' + S.fmt(VL.Klo(d.s.v, 1), 2); }, { color: K.purple, size: 1.15 });
    /* σmax / (P/wt) = K/(1 − d/w) */
    var t3 = S.tex([4.7, 0.5], function () { return '\\dfrac{\\sigma_{max}}{P/(wt)} = ' + S.fmt(VL.Klo(d.s.v, 1) / (1 - d.s.v), 2); }, { color: K.yellow, size: 1.1 });
    var GX = function (x) { return -4.6 + 6 * x / 0.6; }, GY = function (k) { return -3.9 + 2.2 * (k - 2) / 1.0; };
    var truc = [S.segment([-4.6, -3.9], [1.7, -3.9], { color: K.grey }), S.segment([-4.6, -3.9], [-4.6, -1.4], { color: K.grey })];
    var nh = [S.tex([-5, GY(3)], '3', { color: K.grey }), S.tex([-5, GY(2)], '2', { color: K.grey }), S.tex([2.3, -3.9], 'd/w', { color: K.grey }), S.tex([-4.1, -1.3], 'K', { color: K.purple })];
    var cong = S.graph(function (x) { return GY(VL.Klo((x + 4.6) * 0.1, 1)); }, -4.6, 1.4, { color: K.purple, width: 4 });
    var diem = S.point(function () { return [GX(d.s.v), GY(VL.Klo(d.s.v, 1))]; }, { color: K.yellow, r: 8 });
    S.step('Tấm bề rộng $w$, lỗ tròn đường kính $d$ ở giữa, chịu kéo.', [S.create(tam), S.create(lo, { delay: 0.5 }), S.create(P, { delay: 0.8 }), S.write(t1, { delay: 1 })]);
    S.step('Hệ số $K$ chỉ phụ thuộc tỉ số $d/w$. Người ta vẽ sẵn thành đường cong.', [S.create(truc), S.fadeIn(nh, { delay: 0.3 }), S.create(cong, { delay: 0.6 }), S.create(diem, { delay: 1.4 }), S.write(t2, { delay: 1 })]);
    S.step('Lỗ lớn dần: $K$ (theo tiết diện thực) <b>giảm</b>.', [S.set(d, { v: 0.55 }, { dur: 3 })]);
    S.step('Nhưng ứng suất đỉnh so với cùng một lực thì <b>tăng</b>, vì tiết diện còn lại ít đi.', [S.write(t3), S.set(d, { v: 0.15 }, { dur: 1.5, delay: 1 }), S.set(d, { v: 0.55 }, { dur: 3, delay: 2.8 })], { wait: 1 });
    var cu = [tam, lo, t1, t2, t3, cong, diem].concat(P, truc, nh);
    var rr = S.value(0.15);
    var mep = function (g) { return W.vai(3.6, 2.2, rr.s.v, 5).map(function (p) { return [p[0], g * p[1]]; }); };
    var vai = S.polygon(function () { return mep(1).concat(mep(-1).reverse()); }, { color: K.white, fill: K.grey, fillOpacity: 0.16 });
    var v1 = S.tex([0, 3.2], function () { return 'r/d = ' + S.fmt(rr.s.v / 2.2, 2) + ',\\quad K = ' + S.fmt(VL.Kvai(3.6, 2.2, rr.s.v), 2); }, { color: K.yellow, size: 1.25 });
    var v2 = S.arrow([5, 0], [6.6, 0], { color: K.blue, width: 6 }), v3 = S.arrow([-5, 0], [-6.6, 0], { color: K.blue, width: 6 });
    S.step('Ở vai thu hẹp, góc gần như vuông làm ứng suất dồn rất mạnh.', [S.fadeOut(cu), S.create(vai, { delay: 0.6 }), S.create([v2, v3], { delay: 1 }), S.write(v1, { delay: 1.2 })]);
    S.step('Lượn tròn góc với bán kính $r$ lớn hơn: $K$ giảm rõ rệt, gần như không tốn vật liệu.', [S.set(rr, { v: 1.4 }, { dur: 3.5 })], { wait: 1 });
    var tam2 = S.polygon([[-5.2, -2.4], [5.2, -2.4], [5.2, 2.4], [-5.2, 2.4]], { color: K.white, fill: K.grey, fillOpacity: 0.16 });
    var nut = S.polyline([[-2.4, 0], [-0.8, 0.07], [0.6, -0.07], [2.4, 0]], { color: K.red, width: 5 });
    var k1 = S.circle([-2.4, 0], 0.45, { color: K.green, width: 5 }), k2 = S.circle([2.4, 0], 0.45, { color: K.green, width: 5 });
    var c1 = S.tex([0, 3.2], 'K \\approx 1 + 2\\sqrt{a/\\rho}', { color: K.yellow, size: 1.3 });
    var c2 = S.tex([0, -3.4], '\\rho \\uparrow\\ \\Rightarrow\\ K \\downarrow', { color: K.green, size: 1.3 });
    S.step('Vết nứt là chỗ nguy hiểm nhất: đầu nứt cực nhọn, bán kính $\\rho$ gần bằng 0.', [S.fadeOut([vai, v1, v2, v3]), S.create(tam2, { delay: 0.5 }), S.create(nut, { delay: 0.9 }), S.write(c1, { delay: 1.4 })]);
    S.step('<b>Khoan chặn</b> ở hai đầu vết nứt: đầu nhọn thành lỗ tròn, $K$ tụt xuống.', [S.create([k1, k2]), S.write(c2, { delay: 0.8 })], { wait: 1.5 });
  }
});
