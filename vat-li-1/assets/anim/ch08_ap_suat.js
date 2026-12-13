/* Hoạt hình ch08 bài 2: áp suất P = F/A, P = P0 + rho g h, nguyên lí Pascal (máy thủy lực) */
GeoAnim.register('ch08_ap_suat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var g = 9.8, P0 = 101300, rho = 1000;
    /* --- Phần 1: cùng lực, diện tích khác nhau --- */
    var F = 100, A1 = 0.01, A2 = 0.03, p1 = F / A1, p2 = F / A2;
    var gy = -3;
    var ground = S.segment([-8, gy], [8, gy], { color: K.muted, width: 3 });
    var bl = S.polygon([[-5.1, gy], [-3.9, gy], [-3.9, gy + 2.4], [-5.1, gy + 2.4]], { color: K.text, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var br = S.polygon([[1.2, gy], [4.8, gy], [4.8, gy + 0.9], [1.2, gy + 0.9]], { color: K.text, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var fl = S.arrow([-4.5, gy + 4.0], [-4.5, gy + 2.5], { color: K.red, width: 4 });
    var fr = S.arrow([3.0, gy + 2.5], [3.0, gy + 1.0], { color: K.red, width: 4 });
    var fll = S.tex([-3.6, gy + 3.4], 'F = ' + F + '\\ \\text{N}', { color: K.red, size: 0.9, anchor: 'left' });
    var frl = S.tex([3.8, gy + 2.0], 'F = ' + F + '\\ \\text{N}', { color: K.red, size: 0.9, anchor: 'left' });
    var al = S.segment([-5.1, gy - 0.12], [-3.9, gy - 0.12], { color: K.green, width: 6 });
    var ar = S.segment([1.2, gy - 0.12], [4.8, gy - 0.12], { color: K.green, width: 6 });
    var all = S.tex([-4.5, gy - 0.65], 'A_1 = ' + S.fmt(A1, 2) + '\\ \\text{m}^2', { color: K.green, size: 0.85 });
    var arl = S.tex([3.0, gy - 0.65], 'A_2 = ' + S.fmt(A2, 2) + '\\ \\text{m}^2', { color: K.green, size: 0.85 });
    var pl = S.tex([-4.5, gy - 1.3], 'P_1 = ' + S.fmt(p1 / 1000, 1).replace('{,}0', '') + '\\ \\text{kPa}', { color: K.yellow, size: 1.0 });
    var pr = S.tex([3.0, gy - 1.3], 'P_2 \\approx ' + S.fmt(p2 / 1000, 1) + '\\ \\text{kPa}', { color: K.yellow, size: 1.0 });
    var def = S.tex([0, 3.7], 'P = \\dfrac{F_\\perp}{A}\\qquad 1\\ \\text{Pa} = 1\\ \\text{N/m}^2', { color: K.yellow, size: 1.25 });
    var part1 = [ground, bl, br, fl, fr, fll, frl, al, ar, all, arl, pl, pr, def];

    /* --- Phần 2: áp suất theo độ sâu --- */
    var yS = 3.2, k = 1.36, xP = -4.25;
    function yh(h) { return yS - k * h; }
    var hv = S.value(0);
    var water = S.polygon([[-7, yS], [-1.5, yS], [-1.5, -3.6], [-7, -3.6]], { color: K.blue, fill: K.blue, fillOpacity: 0.22, width: 0 });
    var tank = S.polyline([[-7, yS + 0.6], [-7, -3.6], [-1.5, -3.6], [-1.5, yS + 0.6]], { color: K.text, width: 3 });
    var surf = S.segment([-7, yS], [-1.5, yS], { color: K.blue, width: 3 });
    var atm = [];
    for (var i = 0; i < 4; i++) atm.push(S.arrow([-6.2 + i * 1.4, yS + 1.1], [-6.2 + i * 1.4, yS + 0.1], { color: K.muted, width: 3 }));
    var atmL = S.tex([-4.25, yS + 1.6], 'P_0', { color: K.muted, size: 0.95 });
    var probe = S.point(function () { return [xP, yh(hv.s.v)]; }, { color: K.white, r: 6 });
    function Pof(hh) { return P0 + rho * g * hh; }
    function pa(dx, dy) {
      return S.arrow(function () { var L = 0.9 * Pof(hv.s.v) / P0; return [xP + dx * (L + 0.1), yh(hv.s.v) + dy * (L + 0.1)]; },
        function () { return [xP + dx * 0.12, yh(hv.s.v) + dy * 0.12]; }, { color: K.yellow, width: 3 });
    }
    var pas = [pa(1, 0), pa(-1, 0), pa(0, 1), pa(0, -1)];
    var hdl = S.segment(function () { return [-1.2, yS]; }, function () { return [-1.2, yh(hv.s.v)]; }, { color: K.green, width: 3 });
    var hlb = S.tex(function () { return [-0.5, (yS + yh(hv.s.v)) / 2]; }, function () { return 'h = ' + S.fmt(hv.s.v, 1) + '\\ \\text{m}'; }, { color: K.green, size: 0.9, anchor: 'left' });
    var bx = 1.8, bs = 2.6;
    var bar0 = S.polygon([[bx, 1.6], [bx + bs, 1.6], [bx + bs, 2.4], [bx, 2.4]], { color: K.muted, fill: K.muted, fillOpacity: 0.5, width: 2 });
    var bar1 = S.polygon(function () { var e = bx + bs + bs * rho * g * hv.s.v / P0; return [[bx + bs, 1.6], [e, 1.6], [e, 2.4], [bx + bs, 2.4]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2 });
    var b0l = S.tex([bx + bs / 2, 1.0], 'P_0', { color: K.muted, size: 0.95 });
    var b1l = S.tex(function () { return [bx + bs + bs * rho * g * hv.s.v / P0 / 2 + 0.2, 1.0]; }, '\\rho g h', { color: K.blue, size: 0.95 });
    var fP = S.tex([1.8, 3.9], 'P = P_0 + \\rho g h', { color: K.yellow, size: 1.35, anchor: 'left' });
    var rd = S.tex([1.8, -0.2], function () { return 'P = ' + S.fmt(Pof(hv.s.v), 0).replace(/\{,\}0+$/, '') + '\\ \\text{Pa}'; }, { color: K.yellow, size: 1.0, anchor: 'left' });
    var rd2 = S.tex([1.8, -1.2], function () { return '\\approx ' + S.fmt(Pof(hv.s.v) / P0, 2) + '\\ \\text{atm}'; }, { color: K.yellow, size: 1.0, anchor: 'left' });
    var note = S.tex([1.8, -2.5], '\\text{Xuống } 10\\ \\text{m: } +\\,1\\ \\text{atm}', { color: K.text, size: 0.85, anchor: 'left' });
    var part2 = [water, tank, surf].concat(atm, [atmL, probe], pas, [hdl, hlb, bar0, bar1, b0l, b1l, fP, rd, rd2, note]);

    /* --- Phần 3: máy thủy lực (Pascal) --- */
    var F1 = 150, a1 = 20e-4, a2 = 400e-4, P = F1 / a1, F2 = P * a2, d1 = 0.2, d2 = d1 * a1 / a2;
    var u = S.value(0);
    var yl = function () { return 0.6 - 1.2 * u.s.v; }, yr = function () { return 0.6 + 0.3 * u.s.v; };
    var fluid = S.polygon(function () {
      return [[-5.5, yl()], [-4.5, yl()], [-4.5, -2.6], [0.5, -2.6], [0.5, yr()], [4.5, yr()], [4.5, -3.6], [-5.5, -3.6]];
    }, { color: K.blue, fill: K.blue, fillOpacity: 0.28, width: 0 });
    var walls = S.polyline([[-5.5, 1.6], [-5.5, -3.6], [4.5, -3.6], [4.5, 1.6]], { color: K.text, width: 3 });
    var walls2 = S.polyline([[-4.5, 1.6], [-4.5, -2.6], [0.5, -2.6], [0.5, 1.6]], { color: K.text, width: 3 });
    var pis1 = S.polygon(function () { return [[-5.45, yl()], [-4.55, yl()], [-4.55, yl() + 0.25], [-5.45, yl() + 0.25]]; }, { color: K.text, fill: K.text, fillOpacity: 0.5, width: 2 });
    var pis2 = S.polygon(function () { return [[0.55, yr()], [4.45, yr()], [4.45, yr() + 0.25], [0.55, yr() + 0.25]]; }, { color: K.text, fill: K.text, fillOpacity: 0.5, width: 2 });
    var car = S.polygon(function () { return [[1.3, yr() + 0.25], [3.7, yr() + 0.25], [3.7, yr() + 1.15], [1.3, yr() + 1.15]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 3 });
    var f1a = S.arrow(function () { return [-5, yl() + 1.6]; }, function () { return [-5, yl() + 0.3]; }, { color: K.red, width: 4 });
    var f1l = S.tex(function () { return [-4.2, yl() + 1.2]; }, 'F_1 = ' + F1 + '\\ \\text{N}', { color: K.red, size: 0.9, anchor: 'left' });
    var f2l = S.tex(function () { return [2.5, yr() + 0.7]; }, 'F_2 = ' + S.fmt(F2, 0) + '\\ \\text{N}', { color: K.red, size: 1.0 });
    var a1l = S.tex([-5, -4.3], 'A_1 = 20\\ \\text{cm}^2', { color: K.green, size: 0.85 });
    var a2l = S.tex([2.5, -4.3], 'A_2 = 400\\ \\text{cm}^2', { color: K.green, size: 0.85 });
    var eqP = S.tex([0, 3.7], 'P_1 = P_2\\;\\Rightarrow\\;\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}', { color: K.yellow, size: 1.2 });
    var eqF = S.tex([0, 2.8], 'F_2 = F_1\\,\\dfrac{A_2}{A_1} = ' + S.fmt(F1, 0) + '\\cdot ' + S.fmt(a2 / a1, 0) + ' = ' + S.fmt(F2, 0) + '\\ \\text{N}', { color: K.yellow, size: 1.1 });
    var eqW = S.tex([6.2, -0.4], 'F_1 d_1 = F_2 d_2', { color: K.yellow, size: 0.95 });
    var eqW2 = S.tex([6.2, -1.3], '30\\ \\text{J}', { color: K.yellow, size: 0.95 });
    var part3 = [fluid, walls, walls2, pis1, pis2, car, f1a, f1l, f2l, a1l, a2l, eqP, eqF];

    S.step('Cùng một lực $F = ' + F + '$ N ép xuống mặt sàn: khối thon chỉ chạm sàn bằng một diện tích nhỏ, khối bè chạm bằng diện tích lớn.',
      [S.create(ground), S.lag([S.create(bl), S.create(br)], 0.3, 0.3), S.lag([S.create(fl), S.create(fr)], 0.2, 1.2), S.lag([S.write(fll), S.write(frl)], 0.2, 1.6)]);
    S.step('Diện tích tiếp xúc $A_1 = ' + S.fmt(A1, 2) + '$ m² và $A_2 = ' + S.fmt(A2, 2) + '$ m². Chỗ diện tích nhỏ bị ép mạnh hơn: $P_1 = ' + p1 / 1000 + '$ kPa, $P_2 \\approx ' + S.fmt(p2 / 1000, 1) + '$ kPa.',
      [S.create(al), S.create(ar, { delay: 0.3 }), S.lag([S.write(all), S.write(arl)], 0.2, 0.8), S.lag([S.write(pl), S.write(pr)], 0.3, 1.8)]);
    S.step('<b>Áp suất</b> là lực vuông góc trên một đơn vị diện tích: $P = F_\\perp/A$, đơn vị pascal, $1$ Pa $= 1$ N/m².',
      [S.write(def), S.indicate(pl, { delay: 1 })]);
    S.step('Trong chất lỏng, áp suất còn tăng theo độ sâu. Mặt thoáng chịu áp suất khí quyển $P_0 = 101300$ Pa.',
      [S.fadeOut(part1, { dur: 0.6 }), S.fadeIn([water, tank, surf], { delay: 0.8 }), S.lag(atm.map(function (a) { return S.create(a); }), 0.15, 1.2), S.write(atmL, { delay: 1.6 })]);
    S.step('Thả một đầu dò xuống sâu dần. Áp suất tác dụng lên nó từ mọi phía, càng sâu càng lớn.',
      [S.fadeIn([probe].concat(pas, [hdl, hlb]), { delay: 0.3 }), S.fadeIn([bar0, b0l, bar1, b1l, rd, rd2], { delay: 0.5 }), S.set(hv, { v: 5, dur: 4, delay: 1, ease: 'inOut' })]);
    S.step('Cột chất lỏng phía trên có trọng lượng nên <b>$P = P_0 + \\rho g h$</b>. Ở sâu $5$ m: $P = ' + S.fmt(P0 + rho * g * 5, 0) + '$ Pa $\\approx ' + S.fmt((P0 + rho * g * 5) / P0, 2) + '$ atm.',
      [S.write(fP), S.write(note, { delay: 1 }), S.indicate(bar1, { delay: 0.8 })]);
    S.step('Nguyên lí Pascal: áp suất tác dụng lên chất lỏng kín được truyền nguyên vẹn tới mọi điểm. Đây là máy thủy lực (hình không theo tỉ lệ).',
      [S.fadeOut(part2, { dur: 0.6 }), S.fadeIn([fluid, walls, walls2, pis1, pis2, car], { delay: 0.8 }), S.fadeIn([f1a, f1l, a1l, a2l], { delay: 1.4 })]);
    S.step('Áp suất hai nhánh bằng nhau: $F_2 = F_1 A_2/A_1 = ' + S.fmt(F2, 0) + '$ N. Lực nhỏ $150$ N nâng được vật nặng gấp ' + (a2 / a1) + ' lần.',
      [S.write(eqP), S.write(eqF, { delay: 1 }), S.fadeIn(f2l, { delay: 1.2 }), S.set(u, { v: 1, dur: 3, delay: 1.5, ease: 'inOut' })]);
    S.step('<b>Tổng kết:</b> $P = F/A$; $P = P_0 + \\rho g h$; áp suất truyền nguyên vẹn trong chất lỏng kín. Piston lớn chỉ nhích $d_2 = ' + S.fmt(d2 * 100, 0) + '$ cm khi piston nhỏ đi $' + S.fmt(d1 * 100, 0) + '$ cm: công $F_1 d_1 = F_2 d_2 = ' + S.fmt(F1 * d1, 0) + '$ J.',
      [S.indicate(eqP, { dur: 1.2 }), S.indicate(eqF, { delay: 0.5 })], { wait: 1.5 });
  }
});
