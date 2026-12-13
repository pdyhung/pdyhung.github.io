/* Hoạt hình ch02 b4: dầm kết cấu: L, L0 = L − c, tiết diện b×h, z Offset, dầm dốc, thể tích */
GeoAnim.register('ch02_dam_ket_cau', {
  bbox: [-0.5, 9.8, 16.5, -0.2],
  build: function (S, K) {
    var f = function (x, d) { return S.fmt(x, d); };
    var s = 2.4, ev = 5, L = 4.2, c = 0.22, b = 0.22, h = 0.4, L0 = L - c;
    var cx1 = 1.8, cx2 = cx1 + L * s, hc = c * s / 2, x1 = cx1 + hc, x2 = cx2 - hc, Y0 = 6.2, hh = h * s;
    var zo = S.value(0), de = S.value(0);
    function dm(a, bb, col) { return [S.arrow(a, bb, { color: col, width: 2 }), S.arrow(bb, a, { color: col, width: 2 })]; }
    function col(cx) { return S.polygon([[cx - hc, 3.2], [cx + hc, 3.2], [cx + hc, 8.4], [cx - hc, 8.4]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 }); }
    var c1 = col(cx1), c2 = col(cx2);
    var t1 = S.segment([cx1, 2.9], [cx1, 8.7], { color: K.muted, width: 1.5, dash: 8 });
    var t2 = S.segment([cx2, 2.9], [cx2, 8.7], { color: K.muted, width: 1.5, dash: 8 });
    var dL = dm([cx1, 9.0], [cx2, 9.0], K.yellow);
    var tL = S.tex([(cx1 + cx2) / 2, 9.45], 'L = ' + f(L, 1), { color: K.yellow, size: 0.85 });
    var ref = S.segment([0.2, Y0], [12.7, Y0], { color: K.yellow, width: 2, dash: 10 });
    var refn = S.text([12.9, Y0], 'Reference Level', { color: K.yellow, anchor: 'left', size: 0.8 });
    function top1() { return Y0 + ev * zo.s.v; }
    function top2() { return Y0 + ev * (zo.s.v + de.s.v); }
    var tim = S.segment(function () { return [cx1, top1() - hh / 2]; }, function () { return [cx2, top2() - hh / 2]; }, { color: K.green, width: 2, dash: 8 });
    var beam = S.polygon(function () { return [[x1, top1()], [x2, top2()], [x2, top2() - hh], [x1, top1() - hh]]; },
      { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var dL0 = dm([x1, 2.6], [x2, 2.6], K.orange);
    var tL0 = S.tex([(x1 + x2) / 2, 2.05], 'L_0 = L - c = ' + f(L, 1) + ' - ' + f(c, 2) + ' = ' + f(L0, 2), { color: K.orange, size: 0.8 });
    var sx = 14.2, sy = 8.0, ss = 3.5;
    var sec = S.polygon([[sx - b * ss / 2, sy], [sx + b * ss / 2, sy], [sx + b * ss / 2, sy + h * ss], [sx - b * ss / 2, sy + h * ss]],
      { color: K.green, fill: K.green, fillOpacity: 0.3, width: 3 });
    var sb = S.tex([sx, sy - 0.35], 'b = 220', { color: K.orange, size: 0.7 });
    var sh = S.tex([sx + 0.7, sy + h * ss / 2], 'h = 400', { color: K.orange, size: 0.7, anchor: 'left' });
    var V0 = b * h * L0, de1 = 0.1, V1 = b * h * Math.sqrt(L0 * L0 + de1 * de1), slope = de1 / L0 * 100;
    var fv = S.tex([0.5, 1.2], 'V = b\\,h\\,L_0 = 0{,}22\\cdot 0{,}4\\cdot ' + f(L0, 2) + ' = ' + f(V0, 3) + '\\ \\mathrm{m^3}', { color: K.white, size: 0.8, anchor: 'left' });
    var zt = S.text([12.9, Y0 - 0.9], 'z Offset = −50', { color: K.orange, anchor: 'left', size: 0.8 });
    var zb = S.tex([0.5, 0.5], '\\text{đáy dầm: } -50 - 400 = -450\\ \\mathrm{mm}', { color: K.orange, size: 0.8, anchor: 'left' });
    var et = S.text([5.0, 3.95], 'End Level Offset = −100', { color: K.orange, anchor: 'left', size: 0.8 });
    var fs = S.tex([8.2, 0.5], 'i = \\dfrac{\\Delta}{L_0}\\cdot 100\\% = \\dfrac{0{,}1}{' + f(L0, 2) + '}\\cdot 100 \\approx ' + f(slope, 2) + '\\%', { color: K.yellow, size: 0.75, anchor: 'left' });
    var fv2 = S.tex([0.5, 1.2], 'V = b\\,h\\sqrt{L_0^2+\\Delta^2} \\approx ' + f(V1, 3) + '\\ \\mathrm{m^3}', { color: K.yellow, size: 0.85, anchor: 'left' });

    S.step('Hai cột cách nhau khoảng cách tim $L = 4{,}2$ m. Dầm sẽ nối hai cột này.',
      [S.create([c1, c2], { dur: 1 }), S.create([t1, t2], { delay: 0.5 }), S.create(dL, { delay: 1 }), S.write(tL, { delay: 1.2 })]);
    S.step('Dầm là một <b>đường tim</b> đi qua hai điểm đầu cuối, cộng thêm tiết diện. Đỉnh dầm bám Reference Level.',
      [S.create(ref), S.write(refn, { delay: 0.6 }), S.create(tim, { delay: 0.8 }), S.create(beam, { delay: 1.4, dur: 1.2 })]);
    S.step('Phần dầm thật sự nằm giữa hai mặt cột: $L_0 = L - c$, với $c = 0{,}22$ m là cạnh cột theo phương dầm.',
      [S.indicate([c1, c2]), S.create(dL0, { delay: 0.6 }), S.write(tL0, { delay: 0.9 })]);
    S.step('Tiết diện dầm $b \\times h = 220 \\times 400$ nên thể tích là diện tích tiết diện nhân $L_0$.',
      [S.create(sec), S.write([sb, sh], { delay: 0.5 }), S.write(fv, { delay: 1 })]);
    S.step('<b>z Offset Value = −50</b> hạ cả dầm xuống 50 mm (vẽ phóng đại): đáy dầm ở $-450$ mm so với Level.',
      [S.write(zt), S.tween(function (t) { zo.s.v = -0.05 * t; }, { dur: 1.2 }), S.write(zb, { delay: 1.2 })]);
    S.step('Cho <b>End Level Offset = −100</b> mm, hai đầu lệch nhau $\\Delta = 0{,}1$ m: dầm nghiêng, độ dốc $i = \\Delta / L_0$.',
      [S.write(et), S.tween(function (t) { de.s.v = -0.1 * t; }, { dur: 1.5 }), S.write(fs, { delay: 1.6 })]);
    S.step('Dầm dốc nhẹ nên chiều dài thực $\\sqrt{L_0^2+\\Delta^2}$ gần như không đổi: thể tích hầu như bằng nhau.',
      [S.fadeOut(fv, { dur: 0.4 }), S.write(fv2, { delay: 0.5 })]);
    S.step('Tóm lại: $L_0 = L - c$; $V = b\\,h\\sqrt{L_0^2+\\Delta^2}$; $i = \\Delta / L_0$. Offset chỉ dời hay nghiêng dầm, không đổi tiết diện.',
      [S.indicate([fv2, fs], { dur: 1.2 }), S.indicate(beam, { dur: 1.2 })], { wait: 1.2 });
  }
});
