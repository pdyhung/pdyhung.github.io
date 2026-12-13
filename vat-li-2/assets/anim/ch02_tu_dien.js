/* Hoạt hình ch02 bài 6: tụ điện — Q = CV, C = kappa*eps0*A/d, E = V/d, U = CV^2/2 (nối nguồn 12 V) */
GeoAnim.register('ch02_tu_dien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var eps0 = 8.85e-12, V = 12;
    var w = S.value(4), g = S.value(3), kv = S.value(1);       // w: bề rộng bản (A = 50w cm2), g: khe (d = g/3 mm), kv: hằng số điện môi
    var A = function () { return w.s.v * 50 * 1e-4; };
    var dm = function () { return g.s.v / 3 * 1e-3; };
    var Cf = function () { return kv.s.v * eps0 * A() / dm(); };
    var C0 = eps0 * 0.02 / 1e-3;
    var Qf = function () { return Cf() * V; }, Ef = function () { return V / dm(); }, Uf = function () { return 0.5 * Cf() * V * V; };
    var nCh = function () { return Math.max(4, Math.min(16, Math.round(4 * Cf() / C0))); };
    // bản tụ
    var top = S.polygon(function () { var h = g.s.v / 2, x = w.s.v / 2; return [[-x, h], [x, h], [x, h + 0.25], [-x, h + 0.25]]; }, { color: K.red, fill: K.red, fillOpacity: 0.5, width: 2 });
    var bot = S.polygon(function () { var h = -g.s.v / 2, x = w.s.v / 2; return [[-x, h], [x, h], [x, h - 0.25], [-x, h - 0.25]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2 });
    var diel = S.polygon(function () { var h = g.s.v / 2, x = w.s.v / 2; return [[-x, -h], [x, -h], [x, h], [-x, h]]; }, { color: K.green, fill: K.green, fillOpacity: 0.28, width: 1.5, dash: 6 });
    var dl = S.tex([-3.9, 0], '\\kappa = 5', { color: K.green, size: 0.85, anchor: 'left' });
    var chT = [], chB = [], i;
    for (i = 0; i < 16; i++) {
      (function (i) {
        chT.push(S.point(function () { var n = nCh(); return [-w.s.v / 2 + w.s.v * (i + 0.5) / n, g.s.v / 2 - 0.2]; }, { color: K.red, r: 4, visible: function () { return i < nCh(); } }));
        chB.push(S.point(function () { var n = nCh(); return [-w.s.v / 2 + w.s.v * (i + 0.5) / n, -g.s.v / 2 + 0.2]; }, { color: K.blue, r: 4, visible: function () { return i < nCh(); } }));
      })(i);
    }
    var Ear = [-1.4, 0.2, 1.8].map(function (x) { return S.arrow(function () { return [x, g.s.v / 2 - 0.4]; }, function () { return [x, -g.s.v / 2 + 0.4]; }, { color: K.orange, width: 3 }); });
    var pT = S.tex(function () { return [-w.s.v / 2 - 0.6, g.s.v / 2 + 0.12]; }, '+Q', { color: K.red, size: 0.95 });
    var pB = S.tex(function () { return [-w.s.v / 2 - 0.6, -g.s.v / 2 - 0.12]; }, '-Q', { color: K.blue, size: 0.95 });
    var tV = S.tex([6.3, -2.6], 'V = 12\\ \\text{V}', { color: K.white, size: 1.0 });
    var tV2 = S.text([6.3, -3.3], '(nối nguồn)', { color: K.muted, size: 0.8 });
    var tdA = S.tex(function () { return [0, g.s.v / 2 + 0.9]; }, function () { return 'A = ' + S.fmt(A() * 1e4, 0) + '\\ \\text{cm}^2'; }, { color: K.white, size: 0.85 });
    var tdd = S.tex(function () { return [w.s.v / 2 + 1.8, 0]; }, function () { return 'd = ' + S.fmt(dm() * 1e3, 2) + '\\ \\text{mm}'; }, { color: K.white, size: 0.85 });
    var gd = S.segment(function () { return [w.s.v / 2 + 0.3, g.s.v / 2]; }, function () { return [w.s.v / 2 + 0.3, -g.s.v / 2]; }, { color: K.grey, width: 1.5 });
    // số đo
    var rC = S.tex([-7.6, 4.3], function () { return 'C = ' + S.fmt(Cf() * 1e12, 0) + '\\ \\text{pF}'; }, { color: K.teal, size: 1.0, anchor: 'left' });
    var rQ = S.tex([-7.6, 3.3], function () { return 'Q = CV = ' + S.fmt(Qf() * 1e9, 2) + '\\ \\text{nC}'; }, { color: K.yellow, size: 1.0, anchor: 'left' });
    var rE = S.tex([7.6, 4.3], function () { return 'E = \\dfrac{V}{d} = ' + S.fmt(Ef() / 1e3, 1) + '\\ \\text{kV/m}'; }, { color: K.orange, size: 1.0, anchor: 'right' });
    var rU = S.tex([7.6, 3.0], function () { return 'U = \\tfrac12 CV^2 = ' + S.fmt(Uf() * 1e9, 1) + '\\ \\text{nJ}'; }, { color: K.purple, size: 1.0, anchor: 'right' });
    var form = S.tex([0, -3.9], 'C = \\kappa\\varepsilon_0\\dfrac{A}{d}', { color: K.teal, size: 1.4 });
    var s1 = S.tex([0, 2.6], 'C = \\dfrac{Q}{V},\\qquad C = \\kappa\\varepsilon_0\\dfrac{A}{d}', { color: K.teal, size: 1.4 });
    var s2 = S.tex([0, 0.9], 'E = \\dfrac{V}{d},\\qquad U = \\tfrac12 QV = \\tfrac12 CV^2 = \\dfrac{Q^2}{2C}', { color: K.purple, size: 1.3 });
    var s3 = S.text([0, -0.8], 'Nối nguồn: $V$ không đổi, $C$ tăng thì $Q$ và $U$ tăng', { color: K.white, size: 1.0 });
    var s4 = S.text([0, -1.9], 'Ngắt nguồn: $Q$ không đổi (xem bảng so sánh trong bài)', { color: K.muted, size: 0.9 });
    var hideAll = [top, bot, diel, dl, pT, pB, tV, tV2, tdA, tdd, gd, rC, rQ, rE, rU, form].concat(chT, chB, Ear);

    S.step('Tụ điện gồm hai bản kim loại song song. Nối với nguồn $12$ V: bản trên tích $+Q$, bản dưới tích $-Q$, giữa hai bản có điện trường đều.',
      [S.create([top, bot]), S.fadeIn([pT, pB], { delay: 0.6 }), S.lag(chT.map(function (p) { return S.create(p); }), 0.1, 0.8), S.lag(chB.map(function (p) { return S.create(p); }), 0.1, 0.8), S.create(Ear, { delay: 1.8 }), S.fadeIn([tV, tV2, gd, tdd, tdA], { delay: 2 })]);
    S.step('Điện dung $C = Q/V$ cho biết tụ chứa được bao nhiêu điện tích với mỗi vôn. Tụ này: $C \\approx 177$ pF, $Q = CV$.',
      [S.write([rC, rQ]), S.write([rE, rU], { delay: 0.8 })]);
    S.step('<b>Tăng diện tích</b> bản $A$ gấp đôi: $C$ tăng gấp đôi, tụ tích được nhiều điện tích hơn ($Q$ gấp đôi); $E = V/d$ không đổi.',
      [S.write(form), S.set(w, { v: 8, dur: 2.5, delay: 0.6, ease: 'inOut' }), S.indicate([rC, rQ], { delay: 3.1 })]);
    S.step('<b>Giảm khoảng cách</b> $d$ còn một nửa: $C$ lại gấp đôi và $E = V/d$ cũng gấp đôi.',
      [S.set(g, { v: 1.5, dur: 2.5, ease: 'inOut' }), S.indicate([rC, rE], { delay: 2.6 })]);
    S.step('Chèn <b>điện môi</b> (thủy tinh, $\\kappa \\approx 5$) vào giữa: $C$ tăng $\\kappa$ lần, $Q$ và $U$ cũng tăng $\\kappa$ lần (vẫn nối nguồn).',
      [S.create(diel), S.fadeIn(dl, { delay: 0.6 }), S.set(kv, { v: 5, dur: 2, delay: 0.8, ease: 'inOut' }), S.indicate([rC, rQ, rU], { delay: 2.8 })]);
    S.step('Năng lượng tích trữ trong tụ là $U = \\tfrac12 QV = \\tfrac12 CV^2$: hệ số $\\tfrac12$ vì khi sạc, hiệu điện thế tăng dần từ $0$ đến $V$.',
      [S.indicate(rU, { dur: 1.5 }), S.indicate(rU, { delay: 1.6, dur: 1.5 })]);
    S.step('Tổng kết: $C = Q/V = \\kappa\\varepsilon_0 A/d$; $E = V/d$; $U = \\tfrac12 CV^2$. Tăng $A$, giảm $d$, thêm điện môi đều làm tăng $C$.',
      [S.fadeOut(hideAll, { dur: 0.7 }), S.write([s1, s2], { delay: 0.8, dur: 1.2 }), S.fadeIn([s3, s4], { delay: 2.4 }), S.indicate(s1, { delay: 3 })]);
  }
});
