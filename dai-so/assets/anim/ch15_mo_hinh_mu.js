/* Hoạt hình ch15 bài 2: mô hình mũ f(t) = a·b^t — giá trị ban đầu, hệ số nhân, thời gian gấp đôi */
GeoAnim.register('ch15_mo_hinh_mu', {
  bbox: [-1.6, 5.6, 9.6, -0.9], axes: true,
  build: function (S, K) {
    var a = 200, b = 1.15, c = 0.8, U = 100; // trục đứng: 1 đơn vị = 100 nghìn đồng
    var F = function (t) { return a * Math.pow(b, t) / U; };
    var Gd = function (t) { return a * Math.pow(c, t) / U; };
    var ylabs = [1, 2, 3, 4, 5].map(function (k) { return S.tex([-0.55, k], String(k * U), { color: K.muted, size: 0.75 }); });
    var xlabs = [1, 2, 3, 4, 5, 6, 7].map(function (k) { return S.tex([k, -0.4], String(k), { color: K.muted, size: 0.75 }); });
    var tl = S.tex([9.0, -0.4], 't', { color: K.muted, size: 0.8 });
    var unit = S.text([0.75, 5.3], 'nghìn đồng', { color: K.muted, size: 0.75 });
    var pts = [];
    for (var k = 0; k <= 4; k++) pts.push(S.point([k, F(k)], { color: k === 0 ? K.yellow : K.blue, r: 6 }));
    var steps = [];
    for (var j = 1; j <= 4; j++) {
      steps.push(S.arrow([j - 1, F(j - 1)], [j, F(j)], { color: K.green, width: 2 }));
    }
    var mult = [];
    for (var j2 = 1; j2 <= 4; j2++) mult.push(S.tex([j2 - 0.62, F(j2 - 1) + 0.62 + 0.14 * j2], '\\times 1{,}15', { color: K.green, size: 0.75 }));
    var vals = [];
    for (var j3 = 1; j3 <= 4; j3++) vals.push(S.tex([j3 + 0.05, F(j3) - 0.5], S.fmt(a * Math.pow(b, j3), 1), { color: K.blue, size: 0.75 }));
    var curve = S.graph(F, 0, 7, { color: K.blue, width: 3 });
    var form = S.tex([1.5, 4.8], 'f(t) = 200 \\cdot 1{,}15^{\\,t}', { color: K.blue, size: 1.1 });
    var a0 = S.tex([1.0, 1.55], 'a = f(0) = 200', { color: K.yellow, size: 0.9 });
    var bb = S.tex([9.4, 1.0], 'b = 1 + 15\\% = 1{,}15', { color: K.green, size: 0.9, anchor: 'right' });
    var decay = S.graph(Gd, 0, 8, { color: K.red, width: 3 });
    var dform = S.tex([9.4, 1.95], 'b = 0{,}8:\\ \\text{giảm } 20\\%', { color: K.red, size: 0.9, anchor: 'right' });
    var td = Math.log(2) / Math.log(b);
    var dbl = S.segment([-0.0, 2 * a / U], [td, 2 * a / U], { color: K.yellow, dash: 6, width: 2 });
    var dropd = S.segment([td, 2 * a / U], [td, 0], { color: K.yellow, dash: 6, width: 2 });
    var Pd = S.point([td, 2 * a / U], { color: K.yellow, r: 7 });
    var dtex = S.tex([9.4, 3.6], 't = \\dfrac{\\ln 2}{\\ln 1{,}15} \\approx ' + S.fmt(td, 2), { color: K.yellow, size: 0.95, anchor: 'right' });
    var dtex2 = S.text([9.4, 3.0], 'tháng để số dư gấp đôi', { color: K.yellow, size: 0.8, anchor: 'right' });

    S.step('Gửi $200$ nghìn đồng vào ví, mỗi tháng số dư tăng $15\\%$. Tại $t = 0$ ta có <b>giá trị ban đầu</b> $200$.',
      [S.fadeIn(ylabs.concat(xlabs, [tl, unit])), S.create(pts[0], { delay: 0.5 }), S.write(a0, { delay: 0.8 })]);
    S.step('Mỗi tháng ta <b>nhân</b> với cùng một số $1{,}15$: $230$; $264{,}5$; $304{,}2\\ldots$ — không phải cộng thêm một lượng cố định.',
      [S.lag(steps.map(function (s, i) { return S.create(s, { dur: 0.8 }); }), 0.9),
       S.lag(pts.slice(1).map(function (p) { return S.create(p); }), 0.9, 0.5),
       S.lag(mult.map(function (m) { return S.write(m, { dur: 0.6 }); }), 0.9, 0.3),
       S.lag(vals.map(function (v) { return S.write(v, { dur: 0.6 }); }), 0.9, 0.6)], { wait: 0.5 });
    S.step('Nối các điểm, ta được đường cong của mô hình mũ $f(t) = a \\cdot b^t$ với $a = 200$, $b = 1{,}15$.',
      [S.create(curve, { dur: 1.8 }), S.fadeOut(mult.concat(vals, steps), { delay: 1.2 }), S.write(form, { delay: 1.6 })]);
    S.step('Hai con số làm nên mô hình: $a = f(0)$ là điểm cắt trục đứng, còn $b = 1 + r$ với $r = 15\\%$ là <b>hệ số nhân</b> mỗi kỳ.',
      [S.indicate(pts[0], { dur: 1 }), S.write(bb, { delay: 0.8 }), S.indicate(bb, { delay: 1.8 })]);
    S.step('Nếu hệ số nhân nhỏ hơn $1$, chẳng hạn $b = 0{,}8 = 1 - 20\\%$, đại lượng <b>suy giảm</b> mỗi kỳ.',
      [S.create(decay, { dur: 1.8 }), S.write(dform, { delay: 1.2 })]);
    S.step('Hỏi: bao lâu thì số dư gấp đôi? Giải $200 \\cdot 1{,}15^t = 400$ ta được $t \\approx ' + S.fmt(td, 2) + '$ tháng.',
      [S.create(dbl), S.create(Pd, { delay: 0.8 }), S.create(dropd, { delay: 1.1 }), S.write(dtex, { delay: 1.5 }), S.write(dtex2, { delay: 2 })]);
    S.step('<b>Tóm lại:</b> $f(t) = a \\cdot b^t$; $a$ là giá trị ban đầu, $b > 1$ là tăng trưởng, $0 < b < 1$ là suy giảm.',
      [S.indicate(form, { dur: 1.2 }), S.indicate(bb, { delay: 0.5 }), S.indicate(dform, { delay: 1 })], { wait: 1.5 });
  }
});
