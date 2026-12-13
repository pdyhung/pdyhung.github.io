/* Hoạt hình ch02 bài 5: điện thế — V = kQ/r, mặt đẳng thế, cộng vô hướng, E = V/d, eV */
GeoAnim.register('ch02_dien_the', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var kC = 8.99e9, eC = 1.60e-19;
    var Qn = 2e-9, kQ = kC * Qn;                         // Q = +2 nC
    var Vr = function (r) { return kQ / r; };
    var rp = S.value(4);
    // ---- Pha A: một điện tích điểm
    var Q = S.point([0, 0], { color: K.red, r: 14, label: '+Q', labelDir: [-0.2, 0.9] });
    var P = S.point(function () { return [rp.s.v, 0]; }, { color: K.pink, r: 8, label: 'P', labelDir: [0, 0.7] });
    var seg = S.segment([0, 0], function () { return [rp.s.v, 0]; }, { color: K.grey, dash: 6, width: 1.5 });
    var rd1 = S.tex([-7.6, 4.2], function () { return 'r = ' + S.fmt(rp.s.v, 1) + '\\ \\text{m}'; }, { color: K.white, size: 0.95, anchor: 'left' });
    var rd2 = S.tex([-7.6, 3.1], function () { return 'V = k\\dfrac{Q}{r} = ' + S.fmt(Vr(rp.s.v), 1) + '\\ \\text{V}'; }, { color: K.teal, size: 1.05, anchor: 'left' });
    // ---- Pha B: mặt đẳng thế
    var rings = [1, 2, 3, 4].map(function (r) { return S.circle([0, 0], r, { color: K.teal, width: 2.5, dash: 7 }); });
    var rlab = [1, 2, 3, 4].map(function (r) { return S.tex([r * 0.966 + 0.05, r * 0.259 + 0.3], S.fmt(Vr(r), 1) + '\\ \\text{V}', { color: K.teal, size: 0.8, anchor: 'left' }); });
    // ---- Pha C: đường sức vuông góc
    var lines = [], i, a;
    for (i = 0; i < 12; i++) { a = i * Math.PI / 6; lines.push(S.segment([0.4 * Math.cos(a), 0.4 * Math.sin(a)], [4.7 * Math.cos(a), 4.7 * Math.sin(a)], { color: K.orange, width: 2 })); }
    // ---- Pha D: hai điện tích, cộng vô hướng
    var D1 = S.point([-3, 0], { color: K.red, r: 13, label: '+3\\ \\text{nC}', labelDir: [-0.2, -0.9] });
    var D2 = S.point([3, 0], { color: K.blue, r: 13, label: '-1\\ \\text{nC}', labelDir: [0.2, -0.9] });
    var Pd = S.point([0, 3], { color: K.white, r: 7, label: 'P', labelDir: [0.3, 0.5] });
    var l1 = S.segment([-3, 0], [0, 3], { color: K.red, dash: 6, width: 2 }), l2 = S.segment([3, 0], [0, 3], { color: K.blue, dash: 6, width: 2 });
    var rd = Math.sqrt(18), V1 = kC * 3e-9 / rd, V2 = -kC * 1e-9 / rd;
    var tV1 = S.tex([-2.9, 2.5], 'V_1 = ' + S.fmt(V1, 2) + '\\ \\text{V}', { color: K.red, size: 0.85, anchor: 'right' });
    var tV2 = S.tex([2.9, 2.5], 'V_2 = ' + S.fmt(V2, 2) + '\\ \\text{V}', { color: K.blue, size: 0.85, anchor: 'left' });
    var tVs = S.tex([-7.6, 4.2], 'V = V_1 + V_2 = ' + S.fmt(V1 + V2, 2) + '\\ \\text{V}', { color: K.yellow, size: 1.05, anchor: 'left' });
    var tVn = S.text([0, -3.7], 'Điện thế là đại lượng <b>vô hướng</b>: cộng số có dấu, không cần phân tích vectơ', { color: K.white, size: 0.85 });
    // ---- Pha E: tụ phẳng, E = V/d
    var V0 = 100, dm = 0.02, Eu = V0 / dm;
    var plL = S.polygon([[-4.35, -3.2], [-4.0, -3.2], [-4.0, 3.2], [-4.35, 3.2]], { color: K.red, fill: K.red, fillOpacity: 0.5, width: 2 });
    var plR = S.polygon([[4.0, -3.2], [4.35, -3.2], [4.35, 3.2], [4.0, 3.2]], { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2 });
    var eqs = [0, 1, 2, 3, 4].map(function (k) { var x = -4 + 2 * k; return S.segment([x, -3.2], [x, 3.2], { color: K.teal, dash: 7, width: 2, show: false }); });
    var eql = [0, 1, 2, 3, 4].map(function (k) { return S.tex([-4 + 2 * k, 3.8], S.fmt(V0 * (1 - k / 4), 0) + '\\ \\text{V}', { color: K.teal, size: 0.85 }); });
    var Ear = [-2, 2].map(function (y) { return [-2.4, 0.4].map(function (x) { return S.arrow([x, y], [x + 1.6, y], { color: K.orange, width: 3 }); }); }).reduce(function (p, c) { return p.concat(c); }, []);
    var Elb = S.tex([-1.5, -1.3], '\\vec E', { color: K.orange, size: 0.95 });
    var tE = S.tex([0, -4.2], 'E = \\dfrac{V}{d} = \\dfrac{' + V0 + '\\ \\text{V}}{' + S.fmt(dm * 100, 0) + '\\ \\text{cm}} = ' + S.fmt(Eu, 0) + '\\ \\text{V/m}', { color: K.orange, size: 1.0 });
    // ---- Pha F: proton tăng tốc, eV
    var sv = S.value(0);
    var pro = S.point(function () { return [-4 + 8 * sv.s.v, 0]; }, { color: K.red, r: 9, label: 'p', labelDir: [0, 0.8] });
    var rdV = S.tex([-7.6, -3.6], function () { return 'V = ' + S.fmt(V0 * (1 - sv.s.v), 0) + '\\ \\text{V}'; }, { color: K.teal, size: 1.0, anchor: 'left' });
    var rdK = S.tex([-1.0, -3.6], function () { return 'K = q\\,\\Delta V = ' + S.fmt(V0 * sv.s.v, 0) + '\\ \\text{eV}'; }, { color: K.green, size: 1.0, anchor: 'left' });
    var tJ = S.tex([0, -4.4], '1\\ \\text{eV} = 1{,}60\\cdot10^{-19}\\ \\text{J}\\ \\Rightarrow\\ 100\\ \\text{eV} = ' + S.fmt(V0 * eC / 1e-17, 2) + '\\cdot10^{-17}\\ \\text{J}', { color: K.green, size: 0.95 });
    // ---- tổng kết
    var s1 = S.tex([0, 2.7], 'V = \\dfrac{U}{q},\\qquad V = k\\dfrac{Q}{r}', { color: K.teal, size: 1.4 });
    var s2 = S.tex([0, 1.0], 'W_{AB} = -q\\,\\Delta V = q(V_A - V_B)', { color: K.yellow, size: 1.4 });
    var s3 = S.tex([0, -0.7], 'E = \\dfrac{V}{d}\\ \\ (\\text{điện trường đều})', { color: K.orange, size: 1.3 });
    var s4 = S.text([0, -2.4], 'Mặt đẳng thế <b>vuông góc</b> với đường sức; vật dẫn là vật đẳng thế', { color: K.white, size: 0.95 });

    S.step('Quanh điện tích $+Q = 2$ nC, mỗi điểm có một <b>điện thế</b> $V = kQ/r$ ("độ cao điện"). Đưa điểm $P$ lại gần: $V$ tăng.',
      [S.create([Q, P], { dur: 0.8 }), S.create(seg, { delay: 0.5 }), S.write([rd1, rd2], { delay: 0.8 }), S.set(rp, { v: 1.2, dur: 3.5, delay: 1.8, ease: 'inOut' })]);
    S.step('Những điểm cùng $r$ thì cùng $V$: đó là các <b>mặt đẳng thế</b> (mặt cầu đồng tâm). $V$ giảm dần khi ra xa, về $0$ ở vô cực.',
      [S.fadeOut([P, seg, rd1, rd2], { dur: 0.5 }), S.lag(rings.map(function (c) { return S.create(c, { dur: 1 }); }), 0.5, 0.6), S.lag(rlab.map(function (l) { return S.fadeIn(l); }), 0.5, 1.2)]);
    S.step('Đường sức của $+Q$ là các tia <b>vuông góc</b> với mọi mặt đẳng thế và chỉ về hướng điện thế <b>giảm</b>. Dời điện tích trên một mặt đẳng thế thì công bằng $0$.',
      [S.lag(lines.map(function (l) { return S.create(l, { dur: 1 }); }), 0.08, 0.2), S.indicate(rings, { delay: 1.6 })]);
    S.step('Nhiều điện tích: điện thế là <b>tổng đại số</b> $V = k\\sum Q_i/r_i$. Tại $P$: $V_1$ do $+3$ nC dương, $V_2$ do $-1$ nC âm.',
      [S.fadeOut([Q].concat(rings, rlab, lines), { dur: 0.6 }), S.create([D1, D2, Pd], { delay: 0.7 }), S.create([l1, l2], { delay: 1.2 }), S.write([tV1, tV2], { delay: 1.8 }), S.write(tVs, { delay: 3 }), S.fadeIn(tVn, { delay: 3.4 })]);
    S.step('Giữa hai bản song song cách nhau $d = 2$ cm, hiệu điện thế $100$ V: điện thế giảm <b>đều</b> từ bản dương sang bản âm, các mặt đẳng thế là mặt phẳng song song với bản.',
      [S.fadeOut([D1, D2, Pd, l1, l2, tV1, tV2, tVs, tVn], { dur: 0.6 }), S.create([plL, plR], { delay: 0.7 }), S.lag(eqs.map(function (l) { return S.create(l); }), 0.25, 1.1), S.lag(eql.map(function (l) { return S.fadeIn(l); }), 0.25, 1.1), S.create(Ear, { delay: 2.6 }), S.fadeIn(Elb, { delay: 2.8 }), S.write(tE, { delay: 3.2 })]);
    S.step('Thả proton từ bản dương: nó đi qua hiệu điện thế $100$ V nên thu động năng $K = e\\,\\Delta V = 100$ eV, tăng đều theo độ giảm điện thế.',
      [S.fadeOut([tE, Elb], { dur: 0.5 }), S.create(pro, { delay: 0.5 }), S.write([rdV, rdK], { delay: 0.8 }), S.tween(function (t) { sv.s.v = t * t; }, { dur: 3.5, delay: 1.5, ease: 'linear' }), S.fadeIn(tJ, { delay: 5.2 })]);
    S.step('Tổng kết: $V = U/q = kQ/r$ (đại lượng vô hướng); $W = -q\\Delta V$; trong điện trường đều $E = V/d$.',
      [S.fadeOut([plL, plR, pro, rdV, rdK, tJ].concat(eqs, eql, Ear), { dur: 0.7 }), S.write([s1, s2, s3], { delay: 0.8, dur: 1.2 }), S.fadeIn(s4, { delay: 2.4 }), S.indicate([s1, s2], { delay: 3 })]);
  }
});
