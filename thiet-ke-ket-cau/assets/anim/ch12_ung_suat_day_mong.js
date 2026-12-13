/* Hoạt hình ch12 b1: áp lực đáy móng (ba điều kiện) và thép móng tại mép cột */
GeoAnim.register('ch12_ung_suat_day_mong', {
  bbox: [-8, 4.6, 8, -5.4],
  build: function (S, K) {
    var RAD = Math.PI / 180, cot = function (x) { return 1 / Math.tan(x); };
    var ph = 31.51 * RAD, den = cot(ph) + ph - Math.PI / 2;
    var A_ = 0.25 * Math.PI / den, B_ = 1 + Math.PI / den, D_ = Math.PI * cot(ph) / den;
    var R = 1.3 * 1.3 * (A_ * 1.5 * 19.04 + B_ * 32.3 + D_ * 2.1), R12 = 1.2 * R;
    var N = 700, Bf = 1.5, Df = 1.7, Gf = Bf * Bf * Df * 20, ptb = (N + Gf) / (Bf * Bf), W = Bf * Bf * Bf / 6;
    var cx = -3.7, hw = 1.5, yb = -0.8, sc = 0.0058;
    var m = S.value(0), u = S.value(0);
    function pl() { return ptb * u.s.v - m.s.v / W * (u.s.v > 0 ? 1 : 0); }
    function pr() { return ptb * u.s.v + m.s.v / W; }
    var ground1 = S.segment([-7.8, 0], [cx - hw, 0], { color: K.muted, width: 2 });
    var ground2 = S.segment([cx + hw, 0], [-0.4, 0], { color: K.muted, width: 2 });
    var gl = S.text([-7.0, 0.35], 'mặt đất', { color: K.muted });
    var foot = S.polygon([[cx - hw, 0], [cx + hw, 0], [cx + hw, yb], [cx - hw, yb]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var col = S.polygon([[cx - 0.55, 0], [cx - 0.55, 2.6], [cx + 0.55, 2.6], [cx + 0.55, 0]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var aN = S.arrow([cx, 4.2], [cx, 2.7], { color: K.blue, width: 4 });
    var tN = S.tex([cx + 0.25, 3.6], 'N = 700', { color: K.blue, anchor: 'left', size: 0.9 });
    var tM = S.tex([cx - 0.8, 1.5], 'M_x', { color: K.purple, anchor: 'right', size: 0.95 });
    var pres = S.polygon(function () {
      var b = yb;
      return [[cx - hw, b], [cx + hw, b], [cx + hw, b - pr() * sc], [cx - hw, b - pl() * sc]];
    }, { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 3 });
    var tPtb = S.tex([cx, -4.7], function () { return m.s.v < 1 ? 'p_{tb} = ' + S.fmt(ptb, 1) + '\\ \\mathrm{kPa}' : ''; }, { color: K.orange, size: 0.9 });
    var tPmax = S.tex([cx + hw + 0.15, yb - 2.4], function () { return m.s.v < 1 ? '' : 'p_{max} = ' + S.fmt(pr(), 0); }, { color: function () { return pr() > R12 ? K.red : K.orange; }, anchor: 'left', size: 0.85 });
    var tPmin = S.tex([cx - hw - 0.15, yb - 1.4], function () { return m.s.v < 1 ? '' : 'p_{min} = ' + S.fmt(pl(), 0); }, { color: K.orange, anchor: 'right', size: 0.85 });
    var xr = cx + hw + 0.1;
    var lR = S.segment([cx - hw, yb - R * sc], [cx + hw, yb - R * sc], { color: K.teal, width: 2.5, dash: 8 });
    var lR12 = S.segment([cx - hw, yb - R12 * sc], [cx + hw, yb - R12 * sc], { color: K.green, width: 2.5, dash: 8 });
    var tR = S.tex([cx - hw - 0.15, yb - R * sc], 'R_{tc} = ' + S.fmt(R, 1), { color: K.teal, anchor: 'right', size: 0.85 });
    var tR12 = S.tex([cx - hw - 0.15, yb - R12 * sc], '1{,}2R_{tc} = ' + S.fmt(R12, 1), { color: K.green, anchor: 'right', size: 0.85 });
    var tRv = S.tex([cx + hw + 0.15, yb - R * sc], S.fmt(R, 1), { color: K.teal, anchor: 'left', size: 0.8 });
    var tR12v = S.tex([cx + hw + 0.15, yb - R12 * sc], S.fmt(R12, 1), { color: K.green, anchor: 'left', size: 0.8 });
    var e1 = S.tex([0.6, 3.5], function () { return 'p_{tb} = \\dfrac{N+G}{A} = \\dfrac{700+' + S.fmt(Gf, 1) + '}{2{,}25} = ' + S.fmt(ptb, 1); }, { anchor: 'left', color: K.orange, size: 0.9 });
    var c1 = S.tex([0.6, 2.3], function () { return 'p_{tb} = ' + S.fmt(ptb, 1) + (ptb <= R ? ' \\le ' : ' > ') + 'R_{tc}'; }, { anchor: 'left', color: K.teal, size: 0.95 });
    var c2 = S.tex([0.6, 1.4], function () { var v = pr(); return 'p_{max} = ' + S.fmt(v, 1) + (v <= R12 ? ' \\le ' : ' > ') + '1{,}2R_{tc}'; }, { anchor: 'left', color: function () { return pr() > R12 ? K.red : K.green; }, size: 0.95 });
    var c3 = S.tex([0.6, 0.5], function () { var v = pl(); return 'p_{min} = ' + S.fmt(v, 1) + (v >= 0 ? ' \\ge 0' : ' < 0'); }, { anchor: 'left', color: K.orange, size: 0.95 });
    var lcant = S.segment([cx + 0.55, 0.0], [cx + hw, 0.0], { color: K.yellow, width: 6 });
    var tcant = S.text([cx + 1.05, 0.7], 'mép cột', { color: K.yellow });
    var dm = S.tex([0.6, -0.6], 'M = 100\\ \\mathrm{kN\\cdot m}', { anchor: 'left', color: K.yellow, size: 0.95 });
    var h0 = 350, am = 100e6 / (14.5 * 1500 * h0 * h0), xi = 1 - Math.sqrt(1 - 2 * am), As = 14.5 * 1500 * h0 * xi / 260;
    var nb = Math.floor((1500 - 100) / 200) + 1, Asb = nb * Math.PI * 14 * 14 / 4;
    var d2 = S.tex([0.6, -1.5], '\\alpha_m = ' + S.fmt(am, 4) + ',\\ \\xi = ' + S.fmt(xi, 3), { anchor: 'left', color: K.white, size: 0.9 });
    var d3 = S.tex([0.6, -2.5], 'A_s = \\dfrac{R_b b h_0 \\xi}{R_s} = ' + S.fmt(As, 0) + '\\ \\mathrm{mm^2}', { anchor: 'left', color: K.green, size: 0.95 });
    var bars = [];
    for (var i = 0; i < nb; i++) bars.push(S.point([cx - hw + 0.1 + 0.4 * i, yb + 0.2], { color: K.green, r: 5 }));
    var tb = S.tex([0.6, -3.7], '\\varnothing 14\\,a200:\\ ' + nb + '\\varnothing 14 = ' + S.fmt(Asb, 0) + ' \\ge ' + S.fmt(As, 0), { anchor: 'left', color: K.green, size: 0.95 });

    S.step('Móng đơn <b>1,5 × 1,5 m</b> dưới một cột: chân cột truyền xuống lực nén $N = 700$ kN và mô men $M_x$ do gió.',
      [S.create(foot), S.create(col, { delay: 0.3 }), S.create(ground1), S.create(ground2), S.fadeIn(gl), S.create(aN, { delay: 0.8 }), S.write(tN, { delay: 1 }), S.write(tM, { delay: 1.3 })]);
    S.step('Chỉ có lực đứng: cộng thêm trọng lượng móng và đất đắp, đất đáy móng chịu áp lực <b>đều</b> $p_{tb} = (N+G)/A$.',
      [S.create(pres, { dur: 0.1 }), S.tween(function () {}, { dur: 0.1 }), S.set(u, { v: 1, dur: 1.5 }), S.write(e1, { delay: 1 })]);
    S.step('Thêm mô men $M_x = 90$ kN·m: một phía bị ép mạnh hơn, phía kia giảm đi — áp lực thành <b>hình thang</b>, $\\Delta p = M/W$.',
      [S.set(m, { v: 90, dur: 2 }), S.fadeIn([tPmax, tPmin], { delay: 1.8 })], { wait: 1 });
    S.step('Điều kiện: áp lực phải không vượt sức chịu tải $R_{tc}$ của nền, tính theo TCVN 9362 ($R_{tc} \\approx 427$ kPa); tổ hợp có gió được phép đến $1{,}2R_{tc}$.',
      [S.create(lR), S.create(lR12, { delay: 0.5 }), S.write([tR, tR12], { delay: 0.8 })]);
    S.step('Kiểm tra ba điều kiện: $p_{tb} \\le R$, $p_{max} \\le 1{,}2R$ và $p_{min} \\ge 0$ (đất không bị kéo). Móng này đều <b>đạt</b>.',
      [S.fadeOut(e1), S.write(c1, { delay: 0.3 }), S.write(c2, { delay: 0.9 }), S.write(c3, { delay: 1.5 })]);
    S.step('Nếu mô men tăng lên $M_x = 120$ kN·m, $p_{max}$ vượt $1{,}2R_{tc}$: <b>không đạt</b>, phải tăng bề rộng móng.',
      [S.set(m, { v: 120, dur: 2 })], { wait: 1.2 });
    S.step('Trở lại $M_x = 90$. Để tính thép, lấy mô men dải tại <b>mép cột</b> (phần móng nhô ra làm việc như công xôn), ví dụ $M = 100$ kN·m, rồi tính $A_s$.',
      [S.set(m, { v: 90, dur: 1 }), S.fadeOut([c1, c2, c3, tPmax, tPmin, tPtb], { delay: 0.5 }), S.create(lcant, { delay: 1 }), S.fadeIn(tcant, { delay: 1.2 }), S.write(dm, { delay: 1.5 }), S.write(d2, { delay: 2.2 }), S.write(d3, { delay: 3 })], { wait: 1 });
    S.step('Chọn thép Ø14 bước 200 mm: 8 thanh, $A_{s,bt}$ lớn hơn $A_s$ cần thiết nên <b>đạt</b>. Mô men tính thép luôn lấy ở mép cột, không lấy ở tâm móng.',
      [S.lag(S.create(bars), 0.12), S.write(tb, { delay: 1.2 }), S.indicate(tb, { delay: 2.2 })], { wait: 1.5 });
  }
});
