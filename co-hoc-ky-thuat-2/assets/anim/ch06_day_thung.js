/* Hoạt hình ch06 bài 1: đẩy thùng 400 N (μs = 0,5; μk = 0,4), lực ma sát và đồ thị. */
GeoAnim.register('ch06_day_thung', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180;
    var W = 400, mx = 200, mk = 160, p = S.value(0), x = S.value(0), truot = S.value(0);
    var F = function () { return truot.s.v > 0.5 ? mk : Math.min(p.s.v, mx); };
    var cx = function () { return -4 + x.s.v; };
    var san = S.segment([-7.8, -1], [0, -1], { color: K.grey, width: 4 });
    var thung = S.polygon(function () { return [[cx() - 1.1, -1], [cx() + 1.1, -1], [cx() + 1.1, 1], [cx() - 1.1, 1]]; }, { color: K.white, fill: K.teal, fillOpacity: 0.3 });
    var ten = S.tex(function () { return [cx(), 0.55]; }, '400\\text{ N}', { color: K.white });
    var day = S.arrow(function () { return [cx() - 1.1 - p.s.v / 150, -0.1]; }, function () { return [cx() - 1.1, -0.1]; }, { color: K.blue, width: 6, visible: function () { return p.s.v > 8; } });
    var tP = S.tex(function () { return [cx() - 1.1 - Math.max(1.2, p.s.v / 300), 0.5]; }, function () { return 'P = ' + S.fmt(p.s.v, 0); }, { color: K.blue });
    var ms = S.arrow(function () { return [cx(), -1.35]; }, function () { return [cx() - F() / 150, -1.35]; }, { color: K.orange, width: 6, visible: function () { return F() > 8; } });
    var tF = S.tex(function () { return [cx() - 0.4, -1.95]; }, function () { return 'F_{ms} = ' + S.fmt(F(), 0); }, { color: K.orange });
    /* đồ thị */
    var g = function (a, b) { return [1.5 + a / 50, -2.5 + b / 40]; };
    var tx = S.arrow([1.5, -2.5], [7.6, -2.5], { color: K.grey, width: 3 }), ty = S.arrow([1.5, -2.5], [1.5, 3.8], { color: K.grey, width: 3 });
    var lx = S.tex([6.9, -3.1], 'P\\,(\\text{N})', { color: K.grey }), ly = S.tex([2.3, 3.9], 'F_{ms}', { color: K.grey });
    var vet = S.polyline(function () { var v = p.s.v, L = [g(0, 0), g(Math.min(v, mx), Math.min(v, mx))]; if (truot.s.v > 0.5) L = L.concat([g(mx, mk), g(Math.max(v, mx), mk)]); return L; }, { color: K.orange, width: 5 });
    var cham = S.point(function () { return g(p.s.v, F()); }, { color: K.yellow, r: 7 });
    var tran = S.segment(g(0, mx), g(300, mx), { color: K.yellow, width: 2, dash: 8 }), tt = S.tex(g(265, 222), '\\mu_sN = 200', { color: K.yellow });
    var dong = S.segment(g(0, mk), g(mx, mk), { color: K.pink, width: 2, dash: 8 }), td = S.tex(g(265, 138), '\\mu_kN = 160', { color: K.pink });
    var trang = S.tex([-4, 3.6], function () { return truot.s.v > 0.5 ? '\\text{đang trượt}' : p.s.v >= mx - 0.5 ? '\\text{sắp trượt}' : '\\text{đứng yên}'; }, { color: K.yellow, size: 1.2 });
    var kl = S.tex([-4, 2.4], 'F_{ms} \\le \\mu_sN', { color: K.yellow, size: 1.1 });
    S.step('Thùng nặng $400$ N nằm trên sàn, $\\mu_s = 0{,}5$, $\\mu_k = 0{,}4$. Chưa ai đẩy: không có ma sát.', [S.create([san, thung]), S.write(ten, { delay: 0.6 }), S.show([day, ms]), S.write([tP, tF, trang], { delay: 0.8 })]);
    S.step('Dựng đồ thị: trục ngang là lực đẩy $P$, trục đứng là lực ma sát.', [S.create([tx, ty]), S.write([lx, ly], { delay: 0.6 }), S.show(cham, { delay: 1 }), S.show(vet)]);
    S.step('Đẩy $80$ N: thùng đứng yên nên ma sát đúng bằng $80$ N.', [S.set(p, { v: 80 }, { dur: 2 })]);
    S.step('Đẩy $150$ N: ma sát cũng tăng theo, $150$ N. Điểm trên đồ thị đi theo đường $F_{ms} = P$.', [S.set(p, { v: 150 }, { dur: 2 })]);
    S.step('Đến $P = 200$ N, ma sát chạm trần $\\mu_sN$: thùng <b>sắp trượt</b>.', [S.create(tran), S.write(tt, { delay: 0.5 }), S.set(p, { v: 200 }, { dur: 1.8 }), S.indicate(cham, { color: K.yellow })]);
    S.step('Đẩy thêm một chút: thùng trượt đi, ma sát tụt xuống $\\mu_kN = 160$ N.', [S.create(dong), S.write(td, { delay: 0.3 }), S.set(truot, { v: 1 }, { dur: 0.3, delay: 0.6 }), S.set(p, { v: 210 }, { dur: 0.3, delay: 0.6 }), S.set(x, { v: 1.3 }, { dur: 2.2, delay: 0.8, ease: 'inOut' })]);
    S.step('Đẩy mạnh hơn, ma sát động gần như giữ nguyên $160$ N. Phần lực thừa làm thùng tăng tốc.', [S.set(p, { v: 270 }, { dur: 2 }), S.set(x, { v: 2.4 }, { dur: 2, ease: 'linear' })]);
    S.step('Ghi nhớ: khi đứng yên, ma sát chỉ lớn <b>vừa đủ</b> để cân bằng, và không vượt quá $\\mu_sN$.', [S.write(kl), S.indicate(vet)], { wait: 1.5 });
  }
});
