/* Thí nghiệm thấm cột nước giảm: sét mềm lớp 2 (k ≈ 1·10⁻⁸ m/s); a = 0,5 cm², A = 50 cm², L = 4 cm, h1 = 100 cm, h2 = 90 cm, t = 4200 s */
GeoAnim.register('ch08_cot_nuoc_giam', {
  bbox: [-1.4, 9.4, 14.6, -1.2],
  build: function (S, K) {
    var a = 0.5, A = 50, L = 4, h1 = 100, h2 = 90, t = 4200, k = a * L / (A * t) * Math.log(h1 / h2), sc = 6 / h1, y0 = 1.0, ys = 3.0;
    var hv = S.value(h1);
    var soil = S.polygon([[4.8, y0], [8.6, y0], [8.6, ys], [4.8, ys]], { color: K.orange, fill: K.orange, fillOpacity: 0.35 });
    var pipe = S.polyline([[6.55, ys], [6.55, 9.0]], { color: K.grey, width: 2 }), pipe2 = S.polyline([[6.85, ys], [6.85, 9.0]], { color: K.grey, width: 2 });
    var tank = S.polygon([[4.8, ys], [8.6, ys], [8.6, ys + 0.25], [4.8, ys + 0.25]], { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 1 });
    var wat = S.polygon(function () { var y = y0 + hv.s.v * sc; return [[6.55, y], [6.85, y], [6.85, ys], [6.55, ys]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.55, width: 0 });
    var lv = S.segment(function () { return [6.0, y0 + hv.s.v * sc]; }, function () { return [7.4, y0 + hv.s.v * sc]; }, { color: K.blue, width: 3 });
    var tail = S.segment([3.4, y0], [10.2, y0], { color: K.blue, dash: 8, width: 2 }), tTail = S.text([10.3, y0], 'mực nước ra', { color: K.blue, anchor: 'left' });
    var hdim = S.arrow([5.5, y0], function () { return [5.5, y0 + hv.s.v * sc]; }, { color: K.yellow, width: 3 });
    var th = S.tex(function () { return [4.9, y0 + hv.s.v * sc / 2 + 0.2]; }, 'h(t)', { color: K.yellow });
    var Ld = S.segment([4.2, y0], [4.2, ys], { color: K.grey, width: 2 }), tL = S.tex([3.5, 2.0], 'L', { color: K.grey });
    var tA = S.text([6.7, 0.35], 'mẫu đất, diện tích $A$', { color: K.orange }), ta = S.text([7.2, 8.5], 'ống đứng $a$', { color: K.grey, anchor: 'left' });
    var arrows = [S.arrow([6.7, ys - 0.1], [6.7, y0 + 0.1], { color: K.blue, width: 3 })];
    var f1 = S.tex([12.0, 8.0], 'v = k\\,\\dfrac{h}{L}', { color: K.green, size: 0.95 });
    var f2 = S.tex([12.0, 6.4], '-a\\,\\dfrac{dh}{dt} = k\\,\\dfrac{h}{L}A', { color: K.teal, size: 0.95 });
    var f3 = S.tex([12.0, 4.8], 'k = \\dfrac{aL}{At}\\ln\\dfrac{h_1}{h_2}', { color: K.yellow, size: 0.95 });
    var f4 = S.tex([12.0, 3.1], 'k = ' + S.fmt(k * 1e8 / 100, 2) + '\\cdot10^{-8}\\ \\mathrm{m/s}', { color: K.red, size: 0.95 });
    var f5 = S.text([12.0, 1.8], '$= ' + S.fmt(k * 86400 / 100 * 1000, 2) + '\\cdot10^{-3}$ m/ngày', { color: K.red });
    S.step('Mẫu sét mềm (chiều cao $L$, diện tích $A$) đặt dưới một ống đứng nhỏ $a$. Nước chỉ thoát qua mẫu xuống mực nước ra.', [S.create([soil, tank]), S.create([pipe, pipe2], { delay: 0.5 }), S.write([tL, tA], { delay: 0.8 }), S.create(Ld, { delay: 0.8 }), S.fadeIn(ta, { delay: 1 }), S.create(tail, { delay: 1 }), S.fadeIn(tTail, { delay: 1.2 })]);
    S.step('Đổ nước vào ống tới cột nước $h_1 = ' + h1 + '$ cm trên mực nước ra. Nước bị ép chảy xuyên qua mẫu.', [S.create([wat, lv]), S.create(hdim, { delay: 0.5 }), S.write(th, { delay: 0.8 }), S.create(arrows, { delay: 1 })]);
    S.step('Sét thấm rất chậm. Sau ' + t + ' giây cột nước chỉ hạ xuống $h_2 = ' + h2 + '$ cm.', [S.set(hv, { v: h2 }, { dur: 3.5 })]);
    S.step('Định luật Darcy: vận tốc thấm tỉ lệ với gradien thủy lực $i = h/L$, hệ số tỉ lệ là $k$.', [S.write(f1)]);
    S.step('Nước mất khỏi ống đứng bằng nước đi qua mẫu: một phương trình cho $h(t)$.', [S.write(f2)]);
    S.step('Tích phân từ $h_1$ đến $h_2$ ra công thức tính $k$ (cột nước giảm).', [S.write(f3), S.indicate(f3, { delay: 0.8 })]);
    S.step('Thay số: $k \\approx 1\\cdot10^{-8}$ m/s, tức khoảng $10^{-3}$ m/ngày. Cùng bậc độ lớn với sét mềm lớp 2 của đồ án ($8{,}64\\cdot10^{-4}$ m/ngày).', [S.write(f4), S.write(f5, { delay: 0.5 })], { wait: 1.2 });
  }
});
