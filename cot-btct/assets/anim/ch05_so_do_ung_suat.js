/* Hoạt hình ch05 bài 1: từ biểu đồ biến dạng phẳng đến sơ đồ ứng suất tính toán của TCVN 5574:2018,
   khối nén chữ nhật x = 0,8c với ứng suất Rb, và chiều cao vùng nén giới hạn ξR = 0,8/(1 + εs,el/0,0035). */
GeoAnim.register('ch05_so_do_ung_suat', {
  bbox: [-8.6, 4.6, 8.6, -4.6],
  build: function (S, K) {
    var top = 3, bot = -3, H = 6, a = 0.48, h0 = H - a, eu = 0.0035, esel = 0.00175;
    var xs0 = -7.9, xs1 = -6.1, ax = -2.5, ku = 1.25 / eu, sx = 1.2, ky = 1.3 / 350;
    var cv = S.value(2.4), show = S.value(0), blk = S.value(0);
    function c() { return cv.s.v; }
    function epsS() { return eu * (h0 - c()) / c(); }            // dương: kéo
    function sigS() { return Math.max(-350, Math.min(350, 200000 * epsS())); }
    var sec = S.polygon([[xs0, bot], [xs1, bot], [xs1, top], [xs0, top]], { color: K.white, width: 2.5 });
    var barsT = [S.point([xs0 + 0.35, top - a], { color: K.blue, r: 7 }), S.point([xs1 - 0.35, top - a], { color: K.blue, r: 7 })];
    var barsB = [S.point([xs0 + 0.35, bot + a], { color: K.orange, r: 7 }), S.point([xs1 - 0.35, bot + a], { color: K.orange, r: 7 })];
    var lAs2 = S.tex([xs1 + 0.55, top - a], "A'_s", { color: K.blue, size: 0.75 });
    var lAs = S.tex([xs1 + 0.5, bot + a], 'A_s', { color: K.orange, size: 0.75 });
    var lh0 = S.tex([xs0 - 0.45, (top + bot + a) / 2], 'h_0', { color: K.grey, size: 0.75 });
    var na = S.segment(function () { return [xs0 - 0.3, top - c()]; }, function () { return [ax + 0.4, top - c()]; }, { color: K.purple, width: 2, dash: 6 });
    var lna = S.tex(function () { return [xs1 + 1.3, top - c() + 0.3]; }, '\\text{trục trung hoà}', { color: K.purple, size: 0.6 });
    var zone = S.polygon(function () { var y = top - c() * 0.8 * blk.s.v - c() * (1 - blk.s.v); return [[xs0, y], [xs1, y], [xs1, top], [xs0, top]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 1 });
    // biểu đồ biến dạng
    var axE = S.segment([ax, top + 0.2], [ax, bot - 0.2], { color: K.grey, width: 2 });
    var lE = S.tex([ax, top + 0.65], '\\varepsilon', { color: K.white, size: 0.9 });
    var strain = S.polygon(function () {
      var eb = eu * (c() - H) / c(); // biến dạng tại mép dưới (âm: kéo)
      return [[ax, top], [ax + ku * eu, top], [ax + ku * eb, bot], [ax, bot]];
    }, { color: K.purple, fill: K.purple, fillOpacity: 0.2, width: 2 });
    var lEu = S.tex([ax + ku * eu + 0.2, top + 0.4], '\\varepsilon_{b2} = 0{,}0035', { color: K.purple, size: 0.65 });
    var lEs = S.tex(function () { return [ax - ku * epsS() - 0.3, bot + a - 0.45]; }, function () { return '\\varepsilon_s = ' + S.fmt(epsS() * 1000, 2) + '\\cdot 10^{-3}'; }, { color: K.orange, size: 0.65 });
    var esLine = S.segment(function () { return [ax, bot + a]; }, function () { return [ax - ku * epsS(), bot + a]; }, { color: K.orange, width: 3 });
    var elLine = S.segment([ax - ku * esel, bot - 0.4], [ax - ku * esel, bot + 1.3], { color: K.green, width: 2, dash: 4 });
    var lel = S.tex([ax - ku * esel, bot - 0.75], '\\varepsilon_{s,el}', { color: K.green, size: 0.65 });
    // sơ đồ ứng suất
    var axS = S.segment([sx, top + 0.2], [sx, bot - 0.2], { color: K.grey, width: 2 });
    var lS = S.tex([sx + 0.9, top + 0.65], '\\sigma', { color: K.white, size: 0.9 });
    var curved = S.polygon(function () {
      var p = [[sx, top]], m = 30, cc = c(), w = 1.3, t = blk.s.v;
      for (var i = 0; i <= m; i++) {
        var d = cc * i / m, e = eu * (cc - d) / cc, r = e >= 0.002 ? 1 : (2 * e / 0.002 - Math.pow(e / 0.002, 2));
        var dRect = 0.8 * cc, rr = d <= dRect ? 1 : 0, dd = d * (1 - t) + Math.min(d, dRect) * t;
        p.push([sx + w * (r * (1 - t) + rr * t), top - dd]);
      }
      p.push([sx, top - (cc * (1 - t) + 0.8 * cc * t)]);
      return p;
    }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 });
    var lRb = S.tex(function () { return [sx + 1.75, top - 0.4 * c()]; }, 'R_b', { color: K.blue, size: 0.8 });
    var lx = S.tex(function () { return [sx - 0.55, top - 0.4 * c()]; }, 'x = 0{,}8c', { color: K.blue, size: 0.65 });
    var fA2 = S.arrow([sx + 1.3 + 1.3, top - a], [sx + 1.3 + 0.05, top - a], { color: K.blue, width: 3 });
    var lA2 = S.tex([sx + 3.4, top - a + 0.05], "R_{sc}A'_s", { color: K.blue, size: 0.65 });
    var fAs = S.arrow(function () { return [sx + 0.05 + (sigS() < 0 ? -ky * sigS() : 0), bot + a]; }, function () { return [sx + 0.05 + (sigS() > 0 ? ky * sigS() : 0), bot + a]; }, { color: K.orange, width: 3 });
    var lAsS = S.tex(function () { return [sx + 2.6, bot + a - 0.5]; }, function () { return '\\sigma_s = ' + S.fmt(sigS(), 0) + '\\text{ MPa}'; }, { color: K.orange, size: 0.65 });
    // công thức
    var fR = S.tex([5.9, 2.2], '\\xi_R = \\dfrac{0{,}8}{1 + \\dfrac{\\varepsilon_{s,el}}{0{,}0035}}', { color: K.green, size: 0.8 });
    var fR4 = S.tex([5.9, 0.6], '\\text{CB400-V: } \\xi_R = 0{,}533', { color: K.green, size: 0.7 });
    var fXi = S.tex([5.9, -0.7], function () { return '\\xi = \\dfrac{x}{h_0} = ' + S.fmt(0.8 * c() / h0, 3); }, { color: K.white, size: 0.75 });
    var fCase = S.tex([5.9, -2.2], function () { return 0.8 * c() / h0 <= 0.5334 ? '\\text{lệch tâm lớn: } \\sigma_s = R_s' : '\\text{lệch tâm bé: } \\sigma_s < R_s'; }, { color: K.yellow, size: 0.7 });
    S.step('Tiết diện chữ nhật chịu nén lệch tâm. Phía trên nén nhiều, có cốt thép $A\'_s$; phía dưới chịu kéo hoặc nén ít, có cốt thép $A_s$. Chiều cao làm việc $h_0$ tính từ mép nén tới trọng tâm $A_s$.',
      [S.create(sec), S.lag(barsT.concat(barsB).map(function (b) { return S.fadeIn(b); }), 0.1, 0.4), S.write([lAs2, lAs, lh0], { delay: 0.8 })]);
    S.step('Giả thiết tiết diện phẳng: biến dạng phân bố tuyến tính theo chiều cao. Ở trạng thái giới hạn, thớ bê tông chịu nén ngoài cùng đạt $\\varepsilon_{b2} = 0{,}0035$. Trục trung hoà nằm ở độ sâu $c$.',
      [S.create([axE]), S.write(lE), S.create(strain, { delay: 0.4 }), S.write(lEu, { delay: 0.9 }), S.create(na, { delay: 1 }), S.write(lna, { delay: 1.2 }), S.create(esLine, { delay: 1.2 }), S.write(lEs, { delay: 1.4 })]);
    S.step('Biểu đồ ứng suất thật của bê tông vùng nén là một đường cong. Tiêu chuẩn thay nó bằng khối chữ nhật cao $x$, ứng suất bằng $R_b$. Cốt thép $A\'_s$ chịu nén với $R_{sc}$.',
      [S.create(axS), S.write(lS), S.create(curved, { delay: 0.3 }), S.create(zone, { delay: 0.3 }), S.set(blk, { v: 1 }, { delay: 1.4, dur: 1.6 }), S.write([lRb, lx], { delay: 2.4 }), S.create(fA2, { delay: 2.6 }), S.write(lA2, { delay: 2.8 })]);
    S.step('Biến dạng của cốt thép $A_s$ tỉ lệ với khoảng cách tới trục trung hoà. Khi vùng nén nhỏ, $\\varepsilon_s$ lớn hơn biến dạng chảy $\\varepsilon_{s,el} = R_s/E_s$: thép chảy, ứng suất bằng $R_s$.',
      [S.create(elLine), S.write(lel, { delay: 0.3 }), S.create(fAs, { delay: 0.5 }), S.write(lAsS, { delay: 0.7 }), S.write(fXi, { delay: 0.9 }), S.set(cv, { v: 2.0 }, { delay: 1.2, dur: 1.5 })]);
    S.step('Hạ dần trục trung hoà. Đến lúc $\\varepsilon_s$ vừa bằng $\\varepsilon_{s,el}$ thì chiều cao vùng nén đạt giá trị giới hạn. Từ tam giác đồng dạng ta có công thức $\\xi_R$; với thép CB400-V, $\\xi_R = 0{,}533$.',
      [S.set(cv, { v: eu / (eu + esel) * h0 }, { dur: 2.5 }), S.write(fR, { delay: 2.2 }), S.write(fR4, { delay: 3 }), S.indicate(elLine, { delay: 2.5 })], { wait: 0.5 });
    S.step('Nếu $\\xi \\le \\xi_R$, thép $A_s$ chảy: đó là <b>lệch tâm lớn</b>. Nếu $\\xi > \\xi_R$, thép $A_s$ chưa chảy, có khi chuyển sang chịu nén: đó là <b>lệch tâm bé</b>.',
      [S.write(fCase), S.set(cv, { v: 6.6 }, { delay: 0.8, dur: 2.5 }), S.set(cv, { v: 2.2 }, { delay: 3.6, dur: 2.5 })], { wait: 0.8 });
  }
});
