/* Góc giãn nở ψ: hộp cắt, khối trên trượt ngang u thì nâng lên u·tanψ */
GeoAnim.register('ch05_hat_gian_no', {
  bbox: [-6, 7.6, 10.5, -3.4],
  build: function (S, K) {
    var u = S.value(0), tp = S.value(0), phi = 35, psi = 5, uMax = 5, T = function (d) { return Math.tan(d * Math.PI / 180); };
    var low = S.polygon([[-4, -2.6], [4, -2.6], [4, 0], [-4, 0]], { color: K.orange, fill: K.orange, fillOpacity: 0.25 });
    var up = S.polygon(function () { var dx = u.s.v, dy = u.s.v * tp.s.v; return [[-4 + dx, dy], [4 + dx, dy], [4 + dx, 2 + dy], [-4 + dx, 2 + dy]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.4 });
    var pl = S.segment([-5, 0], [9.5, 0], { color: K.white, dash: 6, width: 1.5 }), tl = S.text([7.8, -0.7], 'mặt cắt', { color: K.muted });
    var tlo = S.text([0, -1.3], 'hộp dưới (đứng yên)', { color: K.muted }), tup = S.text([0, 1.0], 'hộp trên', { color: K.muted });
    var P0 = S.point([4, 2], { color: K.yellow, r: 5 }), P1 = S.point(function () { return [4 + u.s.v, 2 + u.s.v * tp.s.v]; }, { color: K.yellow, r: 6 });
    var arU = S.arrow([4.2, 6.6], function () { return [4.2 + Math.max(0.01, u.s.v), 6.6]; }, { color: K.blue, width: 3 }), tu = S.tex([7.0, 7.1], '\\Delta u', { color: K.blue });
    var arV = S.arrow(function () { return [9.9, 2]; }, function () { return [9.9, 2 + u.s.v * tp.s.v + 0.01]; }, { color: K.green, width: 3 }), tv = S.tex([9.8, 6.4], '\\Delta v', { color: K.green });
    var tr = S.tex([-5.7, 5.4], '\\tan\\psi = \\dfrac{\\Delta v}{\\Delta u}', { color: K.yellow, anchor: 'left' });
    var n1 = S.text([-2.3, 3.5], '$\\psi = 0$: không nở', { color: K.muted }), n2 = S.text([-2.3, 3.5], '$\\psi = 5°$: nở nhẹ', { color: K.green }), n3 = S.text([-2.3, 3.5], '$\\psi = \\varphi = 35°$: nở rất mạnh', { color: K.red });
    var res = S.tex([-5.7, -2.9], '\\Delta v/\\Delta u:\\ 0\\ \\rightarrow\\ ' + S.fmt(T(psi), 3) + '\\ \\rightarrow\\ ' + S.fmt(T(phi), 3), { color: K.yellow, size: 0.95, anchor: 'left' });
    S.step('Thí nghiệm cắt trực tiếp: hộp dưới giữ yên, hộp trên bị đẩy ngang qua mặt cắt.', [S.create([low, up]), S.create(pl, { delay: 0.6 }), S.fadeIn([tl, tlo, tup], { delay: 0.8 }), S.show(P0)]);
    S.step('Nếu $\\psi = 0$, khối trên chỉ trượt ngang $\\Delta u$. Đất không đổi thể tích khi chảy dẻo.', [S.fadeIn(n1), S.create(arU), S.write(tu, { delay: 0.3 }), S.show(P1), S.set(u, { v: uMax }, { dur: 2.2, delay: 0.4 })]);
    S.step('Đất chặt thì các hạt phải leo qua nhau: khối trên vừa trượt vừa <b>nâng lên</b>. Góc nâng chính là góc giãn nở $\\psi$.', [S.set(u, { v: 0 }, { dur: 1 }), S.fadeOut(n1, { delay: 0.5 }), S.fadeIn(n2, { delay: 1 }), S.set(tp, { v: T(psi) }, { dur: 0.1, delay: 1 }), S.fadeIn([arV, tv], { delay: 1.2 }), S.set(u, { v: uMax }, { dur: 2.2, delay: 1.3 })]);
    S.step('Độ nâng $\\Delta v$ chia độ trượt $\\Delta u$ cho $\\tan\\psi$. Với $\\psi = 5°$ (cát chặt, $\\varphi = 35°$): $\\Delta v/\\Delta u = ' + S.fmt(T(psi), 3) + '$.', [S.write(tr)]);
    S.step('Nếu lấy $\\psi = \\varphi$, ta được ' + S.fmt(T(phi), 2) + ' : nâng gấp ' + S.fmt(T(phi) / T(psi), 1) + ' lần. Đất nở mãi, không dừng.', [S.set(u, { v: 0 }, { dur: 1 }), S.fadeOut(n2, { delay: 0.5 }), S.fadeIn(n3, { delay: 1 }), S.set(tp, { v: T(phi) }, { dur: 0.1, delay: 1 }), S.set(u, { v: uMax }, { dur: 2.4, delay: 1.3 })]);
    S.step('MC không có giới hạn dừng nở: $\\psi$ quá lớn làm tăng độ bền ảo, nhất là khi đất bị chặn hoặc không thoát nước.', [S.indicate([up, arV], { color: K.red })]);
    S.step('Quy ước dùng: $\\psi = \\varphi - 30°$ cho cát thạch anh chặt, và $\\psi = 0$ khi $\\varphi \\lt 30°$ hoặc đất sét. <b>Không bao giờ</b> lấy $\\psi = \\varphi$.', [S.write(res)], { wait: 1.5 });
  }
});
