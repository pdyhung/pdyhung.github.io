/* Hoạt hình ch03 bài 8: mạch RC — nạp/phóng tụ, hằng số thời gian τ = RC, năng lượng */
GeoAnim.register('ch03_mach_rc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var eps = 12, R = 10, C = 100, tau = R * C / 1000;            // V, kΩ, μF -> τ = 1 s
    var Q = eps * C, I0 = eps / R;                                 // μC, mA
    var F0 = 1 - Math.exp(-5);                                     // tụ gần đầy sau 5τ
    var T = S.value(0), Td = S.value(0);
    function Fq() { return Td.s.v > 0 ? F0 * Math.exp(-Td.s.v) : 1 - Math.exp(-T.s.v); }
    function Ir() { return Td.s.v > 0 ? F0 * Math.exp(-Td.s.v) : Math.exp(-T.s.v); }
    function along(P, s) {
      var n = P.length, i, tot = 0, seg = [];
      for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push(l); tot += l; }
      s = ((s % tot) + tot) % tot;
      for (i = 0; i < n; i++) { if (s <= seg[i] || i === n - 1) { var a2 = P[i], b2 = P[(i + 1) % n], t = s / seg[i]; return [a2[0] + (b2[0] - a2[0]) * t, a2[1] + (b2[1] - a2[1]) * t]; } s -= seg[i]; }
    }
    var P = [[-7, 2], [-2, 2], [-2, -2], [-7, -2]];
    var wires = [S.polyline([[-7, 0.18], [-7, 2], [-5.3, 2]], { color: K.grey, width: 3 }),
      S.polyline([[-3.7, 2], [-2, 2], [-2, 0.25]], { color: K.grey, width: 3 }),
      S.polyline([[-2, -0.25], [-2, -2], [-7, -2], [-7, -0.18]], { color: K.grey, width: 3 })];
    var bridge = S.segment([-7, 0.18], [-7, -0.18], { color: K.grey, width: 3 });
    var bat = [S.segment([-7.5, 0.18], [-6.5, 0.18], { color: K.green, width: 4 }), S.segment([-7.25, -0.18], [-6.75, -0.18], { color: K.green, width: 4 })];
    var res = S.polygon([[-5.3, 1.7], [-3.7, 1.7], [-3.7, 2.3], [-5.3, 2.3]], { color: K.purple, fill: K.purple, fillOpacity: 0.12, width: 3 });
    var cap = [S.segment([-2.6, 0.25], [-1.4, 0.25], { color: K.blue, width: 4 }), S.segment([-2.6, -0.25], [-1.4, -0.25], { color: K.blue, width: 4 })];
    var lE = S.tex([-6.1, 0], '\\varepsilon', { color: K.green }), lR = S.tex([-4.5, 2.85], 'R', { color: K.purple }), lC = S.tex([-0.9, 0], 'C', { color: K.blue });
    var plus = [], minus = [], i;
    for (i = 0; i < 5; i++) (function (i) {
      var x = -2.5 + i * 0.25;
      plus.push(S.point([x, 0.5], { color: K.red, r: 3.5, visible: function () { return Fq() > (i + 0.5) / 5; } }));
      minus.push(S.point([x, -0.5], { color: K.blue, r: 3.5, visible: function () { return Fq() > (i + 0.5) / 5; } }));
    })(i);
    var dots = [];
    for (i = 0; i < 8; i++) (function (i) {
      var pos = function () { return along(P, i * 18 / 8 + 13 * Fq()); };
      dots.push(S.point(pos, { color: K.orange, r: 4.5, visible: function () { var p = pos(); return !(Math.abs(p[0] + 2) < 0.01 && Math.abs(p[1]) < 0.3); } }));
    })(i);
    var panel = S.tex([-7.8, 3.95], function () {
      var f = Fq();
      return 'q/Q = ' + S.fmt(f * 100, 1) + '\\%\\quad V_C = ' + S.fmt(eps * f, 2) + '\\ \\text{V}\\quad I = ' + S.fmt(I0 * Ir(), 2) + '\\ \\text{mA}';
    }, { color: K.white, size: 0.85, anchor: 'left' });
    // đồ thị
    var gx = function (t) { return 1.8 + 1.2 * t; }, gy = function (f) { return -3 + 5.2 * f; };
    var ax1 = S.arrow([1.8, -3], [7.9, -3], { color: K.grey, width: 2 }), ax2 = S.arrow([1.8, -3], [1.8, 3.4], { color: K.grey, width: 2 });
    var aT = S.tex([7.6, -2.6], 't', { color: K.text }), t5 = S.tex([gx(5) - 0.3, -3.5], '5\\tau', { color: K.yellow, size: 0.85 }), tt = S.tex([gx(1), -3.5], '\\tau', { color: K.yellow });
    var y1 = S.tex([1.4, gy(1)], '1', { color: K.text, size: 0.85 });
    function curve(fn, tmax) { return function () { var n = 70, a = [], k, tm = tmax(); for (k = 0; k <= n; k++) { var t = tm * k / n; a.push([gx(t), gy(fn(t))]); } return a; }; }
    var cq = S.path(curve(function (t) { return 1 - Math.exp(-t); }, function () { return T.s.v; }), { color: K.blue, width: 3.5 });
    var ci = S.path(curve(function (t) { return Math.exp(-t); }, function () { return T.s.v; }), { color: K.orange, width: 3.5 });
    var dI = S.path(curve(function (t) { return F0 * Math.exp(-t); }, function () { return Td.s.v; }), { color: K.orange, width: 6 });
    var dq = S.path(curve(function (t) { return F0 * Math.exp(-t); }, function () { return Td.s.v; }), { color: K.blue, width: 2.5 });
    var lq = S.tex([gx(4.3), gy(1) + 0.45], 'q/Q', { color: K.blue, size: 0.9 }), li = S.tex([gx(1.9), -1.3], 'I/I_0', { color: K.orange, size: 0.9 });
    var ld = S.tex([gx(2.4), gy(0.5)], 'q/Q_0\\ \\text{và}\\ I/I_0', { color: K.blue, size: 0.85 });
    var h63 = S.segment([1.8, gy(1 - Math.exp(-1))], [gx(1), gy(1 - Math.exp(-1))], { color: K.yellow, dash: 5, width: 2 });
    var v63 = S.segment([gx(1), -3], [gx(1), gy(1 - Math.exp(-1))], { color: K.yellow, dash: 5, width: 2 });
    var l63 = S.tex([1.0, gy(1 - Math.exp(-1))], S.fmt(100 * (1 - Math.exp(-1)), 1) + '\\%', { color: K.yellow, size: 0.8 });
    var h37 = S.segment([1.8, gy(F0 * Math.exp(-1))], [gx(1), gy(F0 * Math.exp(-1))], { color: K.yellow, dash: 5, width: 2 });
    var v37 = S.segment([gx(1), -3], [gx(1), gy(F0 * Math.exp(-1))], { color: K.yellow, dash: 5, width: 2 });
    var l37 = S.tex([1.0, gy(F0 * Math.exp(-1))], S.fmt(100 * Math.exp(-1), 1) + '\\%', { color: K.yellow, size: 0.8 });
    var def = S.tex([-7.8, 3.95], '\\varepsilon = ' + eps + '\\ \\text{V},\\ R = ' + R + '\\ \\text{k}\\Omega,\\ C = ' + C + '\\ \\mu\\text{F}', { color: K.white, size: 0.9, anchor: 'left' });
    var tauT = S.tex([-7.8, -3.3], '\\tau = RC = ' + R + '\\cdot10^3\\cdot' + C + '\\cdot10^{-6} = ' + S.fmt(tau, 0) + '\\ \\text{s}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var Wc = 0.5 * C * 1e-6 * eps * eps * 1e3, Wn = C * 1e-6 * eps * eps * 1e3;
    var e1 = S.tex([-7.8, -3.3], 'W_C = \\tfrac12C\\varepsilon^2 = ' + S.fmt(Wc, 1) + '\\ \\text{mJ},\\quad W_{\\text{nguồn}} = C\\varepsilon^2 = ' + S.fmt(Wn, 1) + '\\ \\text{mJ}', { color: K.white, size: 0.8, anchor: 'left' });
    var e2 = S.tex([-7.8, -4.1], 'Q_{\\text{nhiệt}} = ' + S.fmt(Wn - Wc, 1) + '\\ \\text{mJ}\\ \\ (\\text{không phụ thuộc }R)', { color: K.orange, size: 0.85, anchor: 'left' });
    var f1 = S.tex([-7.8, -3.4], 'q = Q\\,(1 - e^{-t/RC}),\\quad I = \\dfrac{\\varepsilon}{R}e^{-t/RC}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var f2 = S.tex([-7.8, -4.25], 'q = Q_0\\,e^{-t/RC},\\quad \\tau = RC', { color: K.yellow, size: 0.95, anchor: 'left' });

    S.step('Một mạch gồm nguồn $\\varepsilon$, điện trở $R$ nối tiếp với tụ điện $C$. Ban đầu tụ chưa tích điện.',
      [S.lag(S.create(wires, { dur: 1 }), 0.2), S.create(bat, { delay: 0.6 }), S.create(res, { delay: 0.8 }), S.create(cap, { delay: 1 }),
       S.fadeIn([lE, lR, lC], { delay: 1.4 }), S.write(def, { delay: 1.5 }), S.fadeIn(dots, { delay: 1.8, scale: 0.2 })]);
    S.step('Đóng mạch lúc $t = 0$: tụ chưa nạp, $V_C = 0$, nên toàn bộ $\\varepsilon$ rơi trên $R$ và dòng lớn nhất $I_0 = \\varepsilon/R = ' + S.fmt(I0, 1) + '$ mA. Tụ như một dây nối.',
      [S.fadeOut(def, { dur: 0.4 }), S.fadeIn(panel, { delay: 0.5 }), S.create([ax1, ax2], { delay: 0.6 }), S.fadeIn([aT, y1, t5, tt, lq, li], { delay: 1.1 })]);
    S.step('Dòng điện đưa điện tích lên hai bản; tụ nạp dần, $V_C$ tăng nên dòng $I$ giảm. Điện tích tụ $q$ (xanh) tăng, dòng $I$ (cam) giảm.',
      [S.show([cq, ci]), S.set(T, { v: 1 }, { dur: 4, ease: 'linear' }), S.fadeIn([plus, minus], { dur: 0.1 })]);
    S.step('Sau thời gian $\\tau = RC = ' + S.fmt(tau, 0) + '$ s, tụ nạp được $1 - e^{-1} \\approx ' + S.fmt(100 * (1 - Math.exp(-1)), 1) + '\\%$ điện tích cực đại, còn dòng giảm xuống $' + S.fmt(100 * Math.exp(-1), 1) + '\\%$ giá trị đầu.',
      [S.create([h63, v63]), S.fadeIn(l63, { delay: 0.6 }), S.write(tauT, { delay: 0.8 }), S.indicate(tt, { delay: 1.4 })]);
    S.step('Tiếp tục đến $5\\tau$: tụ nạp trên $99\\%$, dòng gần như bằng $0$. Lúc ổn định tụ như mạch hở, $V_C = \\varepsilon$ và $Q = \\varepsilon C = ' + S.fmt(Q, 0) + '$ μC.',
      [S.set(T, { v: 5 }, { dur: 5, ease: 'linear' }), S.fadeOut([h63, v63, l63], { delay: 0.2 })]);
    S.step('<b&gt;Phóng tụ</b&gt;: bỏ nguồn, nối tắt qua $R$. Điện tích chạy ngược lại, cả $q$ và $I$ giảm theo hàm mũ: $q = Q_0e^{-t/RC}$.',
      [S.fadeOut([cq, ci, lq, li, tauT], { dur: 0.6 }), S.fadeOut(bat, { dur: 0.6 }), S.fadeOut(lE, { dur: 0.6 }), S.create(bridge, { delay: 0.5 }),
       S.fadeIn([dI, dq, ld], { delay: 0.8 }), S.set(Td, { v: 3 }, { delay: 1, dur: 5, ease: 'linear' })]);
    S.step('Sau $\\tau$ khi phóng, $q$ còn $e^{-1} \\approx ' + S.fmt(100 * Math.exp(-1), 1) + '\\%$ giá trị ban đầu: nhớ "$63\\%$ khi nạp, $37\\%$ khi phóng".',
      [S.create([h37, v37]), S.fadeIn(l37, { delay: 0.6 }), S.indicate(dq, { delay: 0.8, color: K.yellow })]);
    S.step('Năng lượng: nguồn cung cấp $C\\varepsilon^2 = ' + S.fmt(Wn, 1) + '$ mJ, tụ chỉ dự trữ $\\tfrac12C\\varepsilon^2 = ' + S.fmt(Wc, 1) + '$ mJ. Nửa còn lại tỏa nhiệt ở $R$.',
      [S.fadeOut([h37, v37, l37], { dur: 0.4 }), S.write(e1, { delay: 0.5 }), S.write(e2, { delay: 1.5 })]);
    S.step('Tổng kết: nạp $q = Q(1 - e^{-t/RC})$, phóng $q = Q_0e^{-t/RC}$; hằng số thời gian $\\tau = RC$ quyết định tốc độ, $\\varepsilon$ chỉ quyết định $Q$ và $I_0$.',
      [S.fadeOut([e1, e2], { dur: 0.4 }), S.write(f1, { delay: 0.5 }), S.write(f2, { delay: 1.5 }), S.indicate(f1, { delay: 2.5 })], { wait: 1.5 });
  }
});
