/* Hoạt hình ch12 b2: kiểm tra trượt F = G.tan(n.phi) và lật M_R = G.B/2 */
GeoAnim.register('ch12_kiem_tra_truot_va_lat', {
  bbox: [-8, 5.4, 8, -4.6],
  build: function (S, K) {
    var RAD = Math.PI / 180, phi = 31.51, nn = 0.8, G = 522, Bf = 1.5, MO = 121;
    var tanF = Math.tan(nn * phi * RAD), F = G * tanF, MR = G * Bf / 2;
    var th = S.value(0), hv = S.value(200), nv = S.value(0);
    var T0 = [-2.5, 0];
    var loc = [[-3, 0], [0, 0], [0, 0.7], [-0.95, 0.7], [-0.95, 3], [-2.05, 3], [-2.05, 0.7], [-3, 0.7]];
    var block = S.polygon(function () {
      var a = th.s.v * RAD, c = Math.cos(a), s = Math.sin(a);
      return loc.map(function (p) { return [T0[0] + p[0] * c + p[1] * s, T0[1] - p[0] * s + p[1] * c]; });
    }, { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var soil = S.polygon([[-7.8, 0], [-0.6, 0], [-0.6, -1.1], [-7.8, -1.1]], { color: K.muted, fill: K.muted, fillOpacity: 0.12, width: 2 });
    var aH = S.arrow(function () { return [-4.55 - hv.s.v * 0.012, 2.6]; }, [-4.55, 2.6], { color: K.red, width: 4 });
    var tH = S.tex(function () { return [-4.55 - hv.s.v * 0.006, 3.05]; }, function () { return 'H = ' + S.fmt(hv.s.v, 0); }, { color: K.red, size: 0.85 });
    var aG = S.arrow([-4, 4.9], [-4, 3.1], { color: K.blue, width: 4 });
    var tG = S.tex([-3.75, 4.3], 'G = 522', { color: K.blue, anchor: 'left', size: 0.85 });
    var aF = S.arrow([-2.5, -0.5], [-2.5 - F * 0.01, -0.5], { color: K.green, width: 4 });
    var tF = S.tex([-2.5 - F * 0.01 - 0.1, -0.5], 'F', { color: K.green, anchor: 'right', size: 0.95 });
    var tfr = S.text([-7.6, -0.8], 'ma sát', { color: K.green, anchor: 'left' });
    var A = [2.6, 4.5], Bp = [2.6, 4.5 - G * 0.004];
    var Cp = function () { return [2.6 + G * Math.tan(nv.s.v * phi * RAD) * 0.004, Bp[1]]; };
    var tri = S.polygon(function () { return [A, Bp, Cp()]; }, { color: K.white, fill: K.white, fillOpacity: 0.08, width: 2 });
    var legG = S.segment(A, Bp, { color: K.blue, width: 4 });
    var legF = S.segment(Bp, Cp, { color: K.green, width: 4 });
    var ang = S.angle(Bp, A, Cp, { r: 0.8, color: K.yellow, width: 2 });
    var tGl = S.tex([2.05, 3.4], 'G', { color: K.blue, size: 0.95 });
    var tFl = S.tex(function () { var c = Cp(); return [(2.6 + c[0]) / 2, Bp[1] - 0.4]; }, 'F', { color: K.green, size: 0.95 });
    var tAng = S.tex([3.5, 4.0], function () { return 'n\\varphi = ' + S.fmt(nv.s.v * phi, 1) + '^\\circ'; }, { color: K.yellow, anchor: 'left', size: 0.85 });
    var e1 = S.tex([3.9, 3.2], 'F = G\\tan(n\\varphi)', { color: K.green, anchor: 'left', size: 0.95 });
    var e2 = S.tex([3.9, 2.4], '= 522\\cdot' + S.fmt(tanF, 3) + ' = ' + S.fmt(F, 1) + '\\ \\mathrm{kN}', { color: K.green, anchor: 'left', size: 0.8 });
    function bar(y, len, col) { return S.polygon(function () { var L = typeof len === 'function' ? len() : len; return [[0.8, y - 0.22], [0.8 + L, y - 0.22], [0.8 + L, y + 0.22], [0.8, y + 0.22]]; }, { color: col, fill: col, fillOpacity: 0.45, width: 2 }); }
    var bF = bar(1.5, F * 0.012, K.green);
    var bH = bar(0.85, function () { return hv.s.v * 0.012; }, function () { return hv.s.v > F ? K.red : K.red; });
    var tbF = S.tex([0.95 + F * 0.012, 1.5], 'F = ' + S.fmt(F, 1), { color: K.green, anchor: 'left', size: 0.8 });
    var tbH = S.tex(function () { return [0.95 + hv.s.v * 0.012, 0.85]; }, function () { return 'H = ' + S.fmt(hv.s.v, 0); }, { color: K.red, anchor: 'left', size: 0.8 });
    var ver = S.tex([0.8, 0.15], function () { return hv.s.v > F ? 'H > F:\\ \\text{trượt!}' : 'F > H:\\ \\text{không trượt}'; }, { anchor: 'left', size: 0.9, color: function () { return hv.s.v > F ? K.red : K.green; } });
    var Gneed = 300 / tanF;
    var tneed = S.tex([0.8, -0.5], 'G_{\\min} = \\dfrac{300}{' + S.fmt(tanF, 3) + '} = ' + S.fmt(Gneed, 0), { anchor: 'left', color: K.yellow, size: 0.85 });
    var bMo = S.polygon([[0.8, -1.3 - 0.2], [0.8 + MO * 0.011, -1.3 - 0.2], [0.8 + MO * 0.011, -1.3 + 0.2], [0.8, -1.3 + 0.2]], { color: K.red, fill: K.red, fillOpacity: 0.45, width: 2 });
    var bMr = S.polygon([[0.8, -2.2 - 0.2], [0.8 + MR * 0.011, -2.2 - 0.2], [0.8 + MR * 0.011, -2.2 + 0.2], [0.8, -2.2 + 0.2]], { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2 });
    var tMo = S.tex([0.95 + MO * 0.011, -1.3], 'M_{OT} = ' + MO, { color: K.red, anchor: 'left', size: 0.8 });
    var tMr = S.tex([0.95 + MR * 0.011, -2.2], 'M_R = ' + S.fmt(MR, 1), { color: K.green, anchor: 'left', size: 0.8 });
    var eMr = S.tex([0.8, -3.0], 'M_R = G\\cdot\\dfrac{B}{2} = 522\\cdot0{,}75', { anchor: 'left', color: K.green, size: 0.9 });
    var vMr = S.tex([0.8, -3.9], 'M_R > M_{OT}:\\ \\text{không lật}', { anchor: 'left', color: K.yellow, size: 0.95 });
    var toe = S.point(T0, { color: K.yellow, r: 5 });
    var ttoe = S.text([-2.3, 0.45], 'điểm lật', { color: K.yellow });

    S.step('Móng đơn chịu gió: ở chân cột có <b>lực ngang</b> $H$ đẩy móng trượt và mô men làm móng lật quanh mép.',
      [S.create(soil), S.create(block, { delay: 0.3 }), S.create(aH, { delay: 1 }), S.fadeIn(tH, { delay: 1.3 })]);
    S.step('Lấy hướng bất lợi nhất: chỉ tính <b>tĩnh tải</b> (DL + SDL), $G = 522$ kN; móng càng nặng càng khó trượt.',
      [S.create(aG), S.write(tG, { delay: 0.5 })]);
    S.step('Đất giữ móng bằng <b>ma sát</b> đáy móng, ngược chiều với $H$.',
      [S.create(aF), S.write(tF, { delay: 0.5 }), S.fadeIn(tfr, { delay: 0.8 })]);
    S.step('Hợp lực lệch khỏi phương thẳng đứng góc $n\\varphi$ ($n = 0{,}8$, $\\varphi = 31{,}51^\\circ$), nên $F = G\\tan(n\\varphi)$.',
      [S.create([tri, legG, legF], { dur: 1 }), S.create(ang, { delay: 0.8 }), S.fadeIn([tGl, tFl, tAng], { delay: 1 }), S.set(nv, { v: nn, dur: 2, delay: 1 }), S.write(e1, { delay: 1.5 }), S.write(e2, { delay: 2.2 })], { wait: 1 });
    S.step('So với lực ngang $H = 200$ kN: $F = 245{,}7$ kN lớn hơn — móng <b>không trượt</b>.',
      [S.create([bF, bH]), S.write([tbF, tbH], { delay: 0.8 }), S.write(ver, { delay: 1.2 })]);
    S.step('Nếu $H = 300$ kN thì $F < H$: <b>trượt</b>. Cần $G \\ge 300/\\tan(n\\varphi)$ — thêm trọng lượng móng, đất đắp hoặc tăng độ sâu.',
      [S.set(hv, { v: 300, dur: 1.5 }), S.write(tneed, { delay: 1.6 })], { wait: 1 });
    S.step('Sang bài toán <b>lật</b>: mô men gây lật làm móng xoay quanh mép (điểm lật), trọng lượng $G$ đặt ở tâm cách mép $B/2$.',
      [S.set(hv, { v: 200, dur: 0.8 }), S.fadeOut([tneed, ver, bF, bH, tbF, tbH, tri, legG, legF, ang, tGl, tFl, tAng, e1, e2], { delay: 0.3 }), S.create(toe, { delay: 1 }), S.fadeIn(ttoe, { delay: 1 }), S.set(th, { v: 7, dur: 1.2, delay: 1 })], { wait: 0.5 });
    S.step('Mô men giữ $M_R = G\\cdot B/2 = 391{,}5$ kN·m lớn hơn nhiều mô men gây lật $M_{OT} = 121$ kN·m.',
      [S.set(th, { v: 0, dur: 1 }), S.create([bMo, bMr], { delay: 0.5 }), S.write([tMo, tMr], { delay: 1.2 }), S.write(eMr, { delay: 1.6 })]);
    S.step('<b>Tổng kết:</b> trượt: $F = G\\tan(n\\varphi) \\ge H$; lật: $M_R = G\\,B/2 \\ge M_{OT}$ — đều lấy $G$ là tĩnh tải để thiên về an toàn.',
      [S.write(vMr), S.indicate(vMr, { delay: 0.8 })], { wait: 1.5 });
  }
});
