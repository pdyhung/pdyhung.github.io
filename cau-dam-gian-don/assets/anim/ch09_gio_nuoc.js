/* Hoạt hình ch09 bài 2: lực gió và áp lực dòng chảy lên trụ, quy về mô men tại đỉnh bệ */
GeoAnim.register('ch09_gio_nuoc', {
  bbox: [-8, 6.6, 8, -3.4],
  build: function (S, K) {
    var k = 0.45, cx = -3.8, y = function (m) { return m * k; };
    function R(x0, x1, y0, y1) { return [[cx + x0 * k, y(y0)], [cx + x1 * k, y(y0)], [cx + x1 * k, y(y1)], [cx + x0 * k, y(y1)]]; }
    /* số liệu cầu ví dụ */
    var wind = function (V, A, Cd) { return Math.max(0.0006 * V * V * A * Cd, 1.8 * A); };
    var L = 32.4, hss = 2.8, Ass = hss * L;
    var Pcalc = 0.0006 * 38 * 38 * Ass * 1.3, Pss = wind(38, Ass, 1.3);
    var WL = 1.5 * L, Pxm = wind(38, 1.6 * 1.5, 1.4), Pt = wind(38, 1.4 * 7, 1.4);
    var zb = 7 + 1.5 + 0.2, zss = zb + hss / 2, zWL = zb + 3.725, zxm = 7.75, zt = 3.5;
    var M = Pss * zss + WL * zWL + Pxm * zxm + Pt * zt;
    var pw = 0.514 * 0.7 * 4, Fw = pw * 1.4 * 4, FwSq = 0.514 * 1.4 * 4 * 1.4 * 4;
    var f1 = function (x) { return S.fmt(x, 1); }, f0 = function (x) { return S.fmt(Math.round(x), 0); }, f2 = function (x) { return S.fmt(x, 2); };

    var ground = S.polygon([[-8, 0], [8, 0], [8, -1], [-8, -1]], { color: K.grey, fill: K.grey, fillOpacity: 0.25, width: 2 });
    var stem = S.polygon(R(-3.5, 3.5, 0, 7), { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var xm = S.polygon(R(-5, 5, 7, 8.5), { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var ss = S.polygon(R(-5.5, 5.5, 8.7, 11.5), { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var truck = S.polygon(R(-2.5, 2.5, 11.5, 12.9), { color: K.muted, fill: K.muted, fillOpacity: 0.2, width: 2, dash: 6 });
    function harrow(zm, P, col) {
      var len = 0.8 + P / Pss * 1.6, x1 = cx - 5.5 * k - 0.1;
      return S.arrow([x1 - len, y(zm)], [x1, y(zm)], { color: col, width: 3.5 });
    }
    var aSS = [0.3, 0.5, 0.7].map(function (t) { return harrow(8.7 + hss * t + 0.0, Pss, K.orange); });
    var aWL = S.arrow([cx - 3.6, y(zWL)], [cx - 2.5 * k - 0.05, y(zWL)], { color: K.pink, width: 3 });
    var aXM = S.arrow([cx - 5 * k - 1.2, y(7.75)], [cx - 5 * k - 0.05, y(7.75)], { color: K.orange, width: 3 });
    var aT = S.arrow([cx - 3.5 * k - 1.2, y(3.5)], [cx - 3.5 * k - 0.05, y(3.5)], { color: K.orange, width: 3 });
    var water = S.polygon([[-8, 0], [0.4, 0], [0.4, y(4)], [-8, y(4)]], { color: K.teal, fill: K.teal, fillOpacity: 0.2, width: 0 });
    var wl = S.segment([-8, y(4)], [0.4, y(4)], { color: K.teal, width: 2, dash: 8 });
    var aW = [1, 2, 3].map(function (i) { return S.arrow([cx - 3.5 * k - 3.0, y(i)], [cx - 3.5 * k - 0.05, y(i)], { color: K.teal, width: 2.5 }); });
    var zl = [zss, zWL, zxm, zt].map(function (z) { return S.segment([cx + 5.8 * k, y(z)], [cx + 5.8 * k + 0.7, y(z)], { color: K.yellow, dash: 5, width: 1.5 }); });
    var base = S.arrow([cx + 3.7 * k + 0.3, 0.05], [cx + 3.7 * k + 0.3, 0.05], { color: K.yellow, width: 2 });

    var px = 0.9;
    var t1 = S.tex([px, 5.6], 'P_D = 0{,}0006\\,V^2 A_t C_d \\ge 1{,}8\\,A_t', { color: K.orange, size: 0.9, anchor: 'left' });
    var t2 = S.tex([px, 4.5], 'A_t = ' + f1(hss) + '\\cdot ' + f1(L) + ' = ' + f1(Ass) + '\\ \\text{m}^2', { color: K.blue, size: 0.85, anchor: 'left' });
    var t3 = S.tex([px, 3.6], '0{,}0006\\cdot 38^2\\cdot A_t\\cdot 1{,}3 = ' + f0(Pcalc) + '\\ \\text{kN}', { color: K.muted, size: 0.85, anchor: 'left' });
    var t4 = S.tex([px, 2.7], '1{,}8\\,A_t = ' + f0(Pss) + '\\ \\text{kN} \\Rightarrow \\text{lấy } P = ' + f0(Pss), { color: K.yellow, size: 0.85, anchor: 'left' });
    var tw = S.tex([px, 5.6], 'WL = 1{,}5\\cdot ' + f1(L) + ' = ' + f1(WL) + '\\ \\text{kN}', { color: K.pink, size: 0.9, anchor: 'left' });
    var tw2 = S.text([px, 4.8], 'gió vào xe, đặt cao hơn mặt đường 1,8 m', { color: K.pink, size: 0.8, anchor: 'left' });
    var ts = S.tex([px, 3.9], 'P_{xm} = ' + f1(Pxm) + '\\ \\text{kN},\\quad P_t = ' + f1(Pt) + '\\ \\text{kN}', { color: K.orange, size: 0.85, anchor: 'left' });
    var ts2 = S.text([px, 3.1], 'đều do giá trị tối thiểu 1,8·A<sub>t</sub> quyết định', { color: K.muted, size: 0.8, anchor: 'left' });
    var tn1 = S.tex([px, 5.6], 'p = 5{,}14\\cdot 10^{-4}\\,C_D V^2 = ' + f2(pw) + '\\ \\text{kN/m}^2', { color: K.teal, size: 0.85, anchor: 'left' });
    var tn2 = S.tex([px, 4.5], 'F = p\\,b\\,h_w = ' + f2(pw) + '\\cdot 1{,}4\\cdot 4 = ' + f1(Fw) + '\\ \\text{kN}', { color: K.teal, size: 0.85, anchor: 'left' });
    var tn3 = S.text([px, 3.6], 'đầu vuông ($C_D = 1{,}4$): ' + f1(FwSq) + ' kN, gấp đôi', { color: K.muted, size: 0.8, anchor: 'left' });
    var tm = S.tex([px, 5.6], 'M = \\sum P_i z_i', { color: K.yellow, size: 1, anchor: 'left' });
    var tm2 = S.tex([px, 4.5], f0(Pss) + '\\cdot ' + f1(zss) + ' + ' + f1(WL) + '\\cdot ' + f1(zWL), { color: K.muted, size: 0.8, anchor: 'left' });
    var tm3 = S.tex([px, 3.7], '+ ' + f1(Pxm) + '\\cdot ' + f2(zxm) + ' + ' + f1(Pt) + '\\cdot ' + f1(zt), { color: K.muted, size: 0.8, anchor: 'left' });
    var tm4 = S.tex([px, 2.5], 'M = ' + f0(M) + '\\ \\text{kN·m}', { color: K.yellow, size: 1.25, anchor: 'left' });
    var tz = S.text([cx + 5.8 * k + 0.75, y(zss) + 0.0], '', { color: K.yellow });
    var tfin = S.text([px, 1.0], 'Gió quyết định, nước chỉ ' + f1(Fw) + ' kN', { color: K.yellow, size: 0.9, anchor: 'left' });

    S.step('Gió thổi ngang cầu vào <b>kết cấu nhịp</b>, xà mũ và thân trụ. Lực gió tính theo diện tích hứng gió $A_t$.',
      [S.create([ground, stem, xm], { dur: 1 }), S.create(ss, { delay: 0.6 }), S.lag(S.fadeIn(aSS, { shift: [-0.6, 0] }), 0.15, 1.4), S.write(t1, { delay: 1.6 })]);
    S.step('Nhịp cao ' + f1(hss) + ' m, dài ' + f1(L) + ' m (nửa nhịp mỗi bên trụ), nên $A_t = ' + f1(Ass) + '$ m². Với $V = 38$ m/s, $C_d = 1{,}3$ công thức cho ' + f0(Pcalc) + ' kN…',
      [S.write(t2), S.write(t3, { delay: 1.2 })]);
    S.step('…nhỏ hơn giá trị tối thiểu $1{,}8A_t = ' + f0(Pss) + '$ kN. Vậy <b>giá trị tối thiểu quyết định</b>: $P = ' + f0(Pss) + '$ kN.',
      [S.indicate(t4, { delay: 0.8 }), S.write(t4), S.indicate(aSS, { delay: 1.5 })]);
    S.step('Gió vào xe cộ (WL): tải rải đều 1,5 kN/m dọc cầu, tức ' + f1(WL) + ' kN, đặt cao 1,8 m trên mặt đường. Xà mũ và thân trụ cũng nhận lực gió riêng.',
      [S.fadeOut([t2, t3, t4, t1], { dur: 0.4 }), S.create(truck, { delay: 0.3 }), S.fadeIn([aWL, aXM, aT], { shift: [-0.5, 0], delay: 0.5 }), S.write(tw, { delay: 0.6 }), S.fadeIn(tw2, { delay: 1.2 }), S.write(ts, { delay: 1.8 }), S.fadeIn(ts2, { delay: 2.4 })]);
    S.step('Bây giờ dòng chảy: nước ngập thân trụ sâu $h_w = 4$ m, đẩy ngang vào phần trụ ngập.',
      [S.fadeOut([tw, tw2, ts, ts2], { dur: 0.4 }), S.fadeIn([water, wl], { delay: 0.4 }), S.lag(S.fadeIn(aW, { shift: [-0.6, 0] }), 0.15, 0.8)]);
    S.step('Áp lực dòng chảy $p = 5{,}14\\cdot 10^{-4} C_D V^2$ với đầu bán nguyệt $C_D = 0{,}7$, $V = 2$ m/s: lực chỉ <b>' + f1(Fw) + ' kN</b>, rất nhỏ so với gió.',
      [S.write(tn1), S.write(tn2, { delay: 1.2 }), S.fadeIn(tn3, { delay: 2.4 })]);
    S.step('Muốn kiểm toán thân trụ, quy mọi lực về <b>mô men tại đỉnh bệ</b>: nhân mỗi lực với cánh tay đòn $z$ tính từ đáy thân.',
      [S.fadeOut([tn1, tn2, tn3, aW, water, wl], { dur: 0.5 }), S.lag(S.create(zl), 0.15, 0.4), S.write(tm, { delay: 0.6 }), S.write(tm2, { delay: 1.4 }), S.write(tm3, { delay: 2.2 })]);
    S.step('Cộng lại: $M_{gió} = ' + f0(M) + '$ kN·m. Lực gió lên kết cấu nhịp và xe có cánh tay đòn lớn nên chiếm gần hết mô men.',
      [S.write(tm4), S.indicate(aSS, { delay: 0.8 })]);
    S.step('<b>Tổng kết:</b> $P_D = 0{,}0006V^2A_tC_d \\ge 1{,}8A_t$; $p = 5{,}14\\cdot10^{-4}C_DV^2$; quy lực về mô men tại đỉnh bệ để kiểm toán thân trụ.',
      [S.fadeIn(tfin, { delay: 0.3 }), S.indicate(tm4, { dur: 1.2, delay: 0.5 })], { wait: 1.5 });
  }
});
