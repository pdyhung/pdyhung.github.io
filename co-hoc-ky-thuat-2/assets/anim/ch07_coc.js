/* Hoạt hình ch07 bài 1: dây quấn quanh cọc, góc ôm và bán kính thay đổi. */
GeoAnim.register('ch07_coc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, mu = 0.3, cx = -3.6, cy = 0.8, b = S.value(180), rr = S.value(1.7);
    var Rt = function (th) { return rr.s.v * (1 + 0.11 * (180 - th) / 360); };
    var pt = function (th, k) { var R = Rt(th) * (k || 1); return [cx + R * Math.cos(th * D), cy + R * Math.sin(th * D)]; };
    var a0 = function () { return 180 - b.s.v; };
    var u0 = function () { return [Math.sin(a0() * D), -Math.cos(a0() * D)]; };
    var cong = function (p, u, l) { return [p[0] + u[0] * l, p[1] + u[1] * l]; };
    var p2 = function () { return cong(pt(a0()), u0(), 1.6); }, p1 = function () { return [cx - rr.s.v, cy - 2]; };
    var coc = S.circle([cx, cy], function () { return rr.s.v * 0.9; }, { color: K.grey, fill: K.grey, fillOpacity: 0.25 });
    var day = S.polyline(function () { var p = [p2()], i, n = Math.ceil(b.s.v / 5); for (i = 0; i <= n; i++) p.push(pt(a0() + b.s.v * i / n)); p.push(p1()); return p; }, { color: K.white, width: 4 });
    var f1 = S.arrow(p1, function () { var p = p1(); return [p[0], p[1] - 1.5]; }, { color: K.blue, width: 6 });
    var f2 = S.arrow(p2, function () { return cong(p2(), u0(), 0.9); }, { color: K.green, width: 6 });
    var n1 = S.tex(function () { var p = p1(); return [p[0] - 0.6, p[1] - 1.2]; }, 'T_1', { color: K.blue });
    var n2 = S.tex(function () { var p = cong(p2(), u0(), 0.9), u = u0(); return [p[0] + u[0] * 0.3 - u[1] * 0.55, p[1] + u[1] * 0.3 + u[0] * 0.55]; }, 'T_2', { color: K.green });
    var ms = [30, 90, 150].map(function (th) { var u = [Math.sin(th * D), -Math.cos(th * D)]; var g = pt(th, 1.28); return S.arrow([g[0] - u[0] * 0.45, g[1] - u[1] * 0.45], [g[0] + u[0] * 0.45, g[1] + u[1] * 0.45], { color: K.orange, width: 5 }); });
    var nms = S.tex([cx, 3.9], 'dF = \\mu\\, dN', { color: K.orange });
    var manh = S.polyline([pt(76), pt(83), pt(90), pt(97), pt(104)], { color: K.yellow, width: 10 });
    var t1 = S.tex([3.2, 3.6], 'dN = T\\, d\\theta', { color: K.white });
    var t2 = S.tex([3.2, 2.5], 'dT = \\mu\\, dN = \\mu T\\, d\\theta', { color: K.yellow });
    var t3 = S.tex([3.2, 1.0], '\\int_{T_2}^{T_1}\\frac{dT}{T} = \\mu\\int_0^{\\beta} d\\theta', { color: K.white });
    var t4 = S.tex([3.2, -0.7], '\\frac{T_1}{T_2} = e^{\\mu\\beta}', { color: K.yellow, size: 1.3 });
    var so = S.tex([3.2, -2.5], function () { return '\\mu = 0{,}3,\\ \\beta = ' + S.fmt(b.s.v, 0) + '^\\circ'; }, { color: K.white });
    var so2 = S.tex([3.2, -3.7], function () { return '\\frac{T_1}{T_2} = ' + S.fmt(Math.exp(mu * b.s.v * D), 2); }, { color: K.yellow, size: 1.2 });
    S.step('Dây vắt nửa vòng qua một cọc cố định. Đầu $T_1$ sắp kéo dây đi, đầu $T_2$ do tay giữ.', [S.create(coc), S.create(day, { delay: 0.5 }), S.create([f1, f2], { delay: 1.4 }), S.write([n1, n2], { delay: 1.8 })]);
    S.step('Dây sắp trượt về phía $T_1$. Ma sát của cọc lên dây hướng <b>ngược lại</b>, dọc theo cả cung.', [S.create(ms), S.write(nms, { delay: 0.6 })]);
    S.step('Xét một mẩu dây nhỏ góc $d\\theta$: nó ép vào cọc một lực tỉ lệ với lực căng.', [S.fadeOut([nms].concat(ms)), S.create(manh), S.write(t1, { delay: 0.6 })]);
    S.step('Lực căng tăng thêm đúng bằng ma sát trên mẩu đó.', [S.indicate(manh), S.write(t2, { delay: 0.4 })]);
    S.step('Cộng mọi mẩu dọc cung ôm, từ $T_2$ tới $T_1$.', [S.fadeOut(manh), S.write(t3)]);
    S.step('Kết quả: tỉ số lực căng tăng theo <b>hàm mũ</b> của góc ôm.', [S.write(t4), S.write(so, { delay: 0.8 }), S.write(so2, { delay: 1.2 })]);
    S.step('Quấn thêm một vòng: góc ôm $540^\\circ$. Tỉ số được <b>nhân</b> thêm hơn 6 lần.', [S.set(b, { v: 540 }, { dur: 3, ease: 'linear' })], { wait: 1 });
    S.step('Thêm vòng nữa, $900^\\circ$: một lực tay nhỏ giữ được lực lớn gấp hơn trăm lần.', [S.set(b, { v: 900 }, { dur: 3, ease: 'linear' })], { wait: 1 });
    S.step('Thu nhỏ cọc: tỉ số <b>không đổi</b>. Chỉ μ và β quyết định.', [S.set(rr, { v: 1.1 }, { dur: 2 }), S.indicate(t4, { delay: 1.6 })], { wait: 1.5 });
  }
});
