/* Hoạt hình ch05 bài 3: khúc xạ ánh sáng — định luật Snell, đổi chiều truyền, góc giới hạn, phản xạ toàn phần, sợi quang */
GeoAnim.register('ch05_khuc_xa', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var RAD = Math.PI / 180, DEG = 180 / Math.PI, L = 4.2;
    var n1 = S.value(1), n2 = S.value(1.5), th = S.value(40);
    function sn() { return Math.sin(th.s.v * RAD); }
    function cs() { return Math.cos(th.s.v * RAD); }
    function sr() { return n1.s.v * sn() / n2.s.v; }
    function tir() { return sr() > 1; }
    function rdeg() { return Math.asin(Math.min(1, sr())) * DEG; }
    var O = [0, 0];

    var tintB = S.polygon([[-7.6, 0], [7.6, 0], [7.6, -4.8], [-7.6, -4.8]], { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.2 });
    var tintT = S.polygon([[-7.6, 0], [7.6, 0], [7.6, 4.8], [-7.6, 4.8]], { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.2 });
    var iface = S.segment([-7.6, 0], [7.6, 0], { color: K.white, width: 3 });
    var normal = S.segment([0, -4.3], [0, 4.5], { color: K.grey, dash: 8, width: 2 });
    var Ip = S.point(O, { color: K.white, r: 5, label: 'I', labelDir: [0.35, -0.45] });
    var l1 = S.tex([-7.6, 4.3], function () { return 'n_1 = ' + S.fmt(n1.s.v, 2); }, { color: K.text, size: 1, anchor: 'left' });
    var l2 = S.tex([-7.6, -4.3], function () { return 'n_2 = ' + S.fmt(n2.s.v, 2); }, { color: K.text, size: 1, anchor: 'left' });
    var v1 = S.tex([3.3, -3.1], function () { return 'v_1 = \\dfrac{c}{n_1} = ' + S.fmt(3 / n1.s.v, 2) + '\\cdot10^{8}\\ \\text{m/s}'; }, { color: K.green, size: 0.8, anchor: 'left' });
    var v2 = S.tex([3.3, -4.1], function () { return 'v_2 = \\dfrac{c}{n_2} = ' + S.fmt(3 / n2.s.v, 2) + '\\cdot10^{8}\\ \\text{m/s}'; }, { color: K.green, size: 0.8, anchor: 'left' });

    var A = function () { return [-L * sn(), L * cs()]; };
    var inc = S.arrow(A, O, { color: K.blue, width: 3 });
    var refr = S.arrow(O, function () { var r = rdeg() * RAD; return [L * Math.sin(r), -L * Math.cos(r)]; }, { color: K.orange, width: 3, visible: function () { return !tir(); } });
    var refl = S.arrow(O, function () { return [L * sn(), L * cs()]; }, { color: K.teal, width: 3, visible: tir });
    var angI = S.angle(A, O, [0, 3], { r: 1.2, color: K.blue, width: 2 });
    var angR = S.angle([0, -3], O, function () { var r = rdeg() * RAD; return [3 * Math.sin(r), -3 * Math.cos(r)]; }, { r: 1.7, color: K.orange, width: 2, visible: function () { return !tir(); } });
    var angF = S.angle([0, 3], O, function () { return [3 * sn(), 3 * cs()]; }, { r: 1.7, color: K.teal, width: 2, visible: tir });
    var ri = S.tex([-7.6, -1.3], function () { return 'i = ' + S.fmt(th.s.v, 1) + '^\\circ'; }, { color: K.blue, size: 0.95, anchor: 'left' });
    var rr = S.tex([-7.6, -2.3], function () { return tir() ? '\\text{không còn tia khúc xạ}' : 'r = ' + S.fmt(rdeg(), 1) + '^\\circ'; }, { color: K.orange, size: 0.95, anchor: 'left' });
    var rf = S.tex([-7.6, -3.3], function () { return "i' = i = " + S.fmt(th.s.v, 1) + '^\\circ'; }, { color: K.teal, size: 0.95, anchor: 'left', visible: tir });
    var law = S.tex([7.8, 4.2], 'n_1\\sin i = n_2\\sin r', { color: K.yellow, size: 1.05, anchor: 'right' });
    var num = S.tex([7.8, 3.2], function () { return tir() ? '\\sin r > 1 \\;\\Rightarrow\\; \\text{vô nghiệm}' : '\\sin r = ' + S.fmt(sr(), 3); }, { color: K.yellow, size: 0.85, anchor: 'right' });
    var icr = Math.asin(1 / 1.5) * DEG;
    var gh = S.tex([7.8, 2.2], 'i_{gh} = \\arcsin\\dfrac{n_2}{n_1} = ' + S.fmt(icr, 1) + '^\\circ', { color: K.purple, size: 0.85, anchor: 'right' });
    var labs = [l1, l2];
    var core = [ri, rr, rf, inc, refr, refl, angI, angR, angF, Ip, normal];

    /* sợi quang */
    var nc = 1.5, nm = 1.4, ang = 15, hw = 0.6;
    var wallU = S.segment([-7.5, hw], [7.5, hw], { color: K.white, width: 3 });
    var wallD = S.segment([-7.5, -hw], [7.5, -hw], { color: K.white, width: 3 });
    var coreT = S.tex([-7.6, 0], 'n_1 = ' + S.fmt(nc, 2), { color: K.blue, size: 0.9, anchor: 'left' });
    var clT = S.tex([-7.6, 1.6], 'n_2 = ' + S.fmt(nm, 2), { color: K.muted, size: 0.9, anchor: 'left' });
    var clT2 = S.tex([-7.6, -1.6], 'n_2 = ' + S.fmt(nm, 2), { color: K.muted, size: 0.9, anchor: 'left' });
    var pts = [[-5, 0]], x = -5, y = 0, dir = 1, tn = Math.tan(ang * RAD);
    while (x < 7) {
      var dy = dir > 0 ? hw - y : y + hw, nx = x + dy / tn;
      if (nx > 7) { pts.push([7, y + dir * (7 - x) * tn]); break; }
      x = nx; y = dir * hw; pts.push([x, y]); dir = -dir;
    }
    var ray = S.path(pts, { color: K.blue, width: 3 });
    var iw = 90 - ang, igh = Math.asin(nm / nc) * DEG;
    var fibTx = S.tex([0, -3], 'i = ' + S.fmt(iw, 0) + '^\\circ \\;>\\; i_{gh} = ' + S.fmt(igh, 1) + '^\\circ \\;\\Rightarrow\\; \\text{phản xạ toàn phần}', { color: K.yellow, size: 1 });
    var fibGrp = [wallU, wallD, coreT, clT, clT2, ray, fibTx];

    var s1 = S.tex([0, 3.2], 'n = \\dfrac{c}{v},\\qquad n_1\\sin i = n_2\\sin r', { color: K.yellow, size: 1.35 });
    var s2 = S.tex([0, 1.3], '\\sin i_{gh} = \\dfrac{n_2}{n_1}\\quad (n_1 > n_2,\\ i \\ge i_{gh})', { color: K.purple, size: 1.2 });
    var s3 = S.text([0, -0.3], 'Sang môi trường chiết quang hơn: tia <b>lại gần</b> pháp tuyến; ngược lại: <b>ra xa</b>.', { color: K.text, size: 0.85 });
    var s4 = S.text([0, -1.4], 'Tần số không đổi; $v$ và $\\lambda = \\lambda_0/n$ thay đổi.', { color: K.muted, size: 0.85 });

    S.step('Ánh sáng đi chậm hơn trong môi trường trong suốt khác chân không: $v = c/n$. Mặt phân cách giữa không khí ($n_1 = 1{,}00$) và thủy tinh ($n_2 = 1{,}50$).',
      [S.create(iface), S.fadeIn(tintB, { delay: 0.5 }), S.fadeIn([l1, l2], { delay: 0.8 }), S.write([v1, v2], { delay: 1.4 })]);
    S.step('Tia sáng tới mặt phân cách tại $I$. <b>Góc tới</b> $i$ đo từ pháp tuyến (đường vuông góc với mặt phân cách).',
      [S.create(normal, { dur: 0.8 }), S.fadeIn(Ip, { delay: 0.6 }), S.create(inc, { delay: 1, dur: 1.2 }), S.create(angI, { delay: 2 }), S.fadeIn(ri, { delay: 2.2 })]);
    S.step('Vào thủy tinh, tia bị <b>bẻ lại gần pháp tuyến</b>: góc khúc xạ $r < i$.',
      [S.fadeOut([v1, v2], { dur: 0.5 }), S.create(refr, { delay: 0.3, dur: 1.2 }), S.create(angR, { delay: 1.4 }), S.fadeIn(rr, { delay: 1.6 })]);
    S.step('Định luật Snell: $n_1\\sin i = n_2\\sin r$. Với $i = 40^\\circ$: $\\sin r = \\dfrac{1{,}00\\cdot\\sin 40^\\circ}{1{,}50} = ' + S.fmt(Math.sin(40 * RAD) / 1.5, 3) + '$, nên $r \\approx ' + S.fmt(Math.asin(Math.sin(40 * RAD) / 1.5) * DEG, 1) + '^\\circ$.',
      [S.write(law), S.fadeIn(num, { delay: 1 }), S.indicate(rr, { delay: 1.8 })]);
    S.step('Đổi góc tới: $r$ luôn nhỏ hơn $i$. Dù $i$ tiến đến $90^\\circ$, $r$ không vượt quá $\\arcsin\\dfrac{1}{1{,}5} \\approx ' + S.fmt(icr, 1) + '^\\circ$.',
      [S.set(th, { v: 80 }, { dur: 2.5, ease: 'inOut' }), S.set(th, { v: 20 }, { dur: 3, delay: 2.8, ease: 'inOut' }), S.set(th, { v: 40 }, { dur: 1.5, delay: 6 })], { wait: 0.5 });
    S.step('Đảo chiều: ánh sáng đi từ thủy tinh ra không khí ($n_1 = 1{,}50 > n_2 = 1{,}00$). Lần này tia <b>ra xa</b> pháp tuyến: $r > i$.',
      [S.fadeOut(tintB, { dur: 0.6 }), S.fadeIn(tintT, { delay: 0.4 }), S.set(n1, { v: 1.5 }, { dur: 2.5, delay: 0.6, ease: 'inOut' }), S.set(n2, { v: 1 }, { dur: 2.5, delay: 0.6, ease: 'inOut' })], { wait: 1 });
    S.step('Tăng $i$: $r$ tăng nhanh đến $90^\\circ$ khi $i = i_{gh} = ' + S.fmt(icr, 1) + '^\\circ$ ($\\sin i_{gh} = n_2/n_1$). Vượt qua đó, <b>không còn tia khúc xạ</b>: toàn bộ ánh sáng bị phản xạ.',
      [S.set(th, { v: icr }, { dur: 3, ease: 'inOut' }), S.fadeIn(gh, { delay: 2.5 }), S.fadeIn([refl, angF, rf], { delay: 3 }), S.fadeOut(angR, { delay: 2.9, dur: 0.2 }), S.set(th, { v: 65 }, { dur: 2.5, delay: 4.5, ease: 'inOut' })], { wait: 1.2 });
    S.step('Ứng dụng: <b>sợi quang</b>. Lõi $n_1 = 1{,}50$, vỏ $n_2 = 1{,}40$. Tia gặp vách ở góc ' + S.fmt(iw, 0) + '$^\\circ$ lớn hơn $i_{gh} = ' + S.fmt(igh, 1) + '^\\circ$ nên bị phản xạ toàn phần hết lần này đến lần khác.',
      [S.fadeOut(core.concat([iface, tintT, l1, l2, law, num, gh]), { dur: 0.6 }), S.create([wallU, wallD], { delay: 0.7 }), S.fadeIn([coreT, clT, clT2], { delay: 1.2 }), S.create(ray, { delay: 1.5, dur: 3 }), S.write(fibTx, { delay: 4.2 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> chiết suất $n = c/v$; khúc xạ theo $n_1\\sin i = n_2\\sin r$; từ môi trường chiết quang hơn ra kém hơn có thể xảy ra phản xạ toàn phần khi $i \\ge i_{gh}$.',
      [S.fadeOut(fibGrp, { dur: 0.6 }), S.write(s1, { delay: 0.6 }), S.write(s2, { delay: 1.6 }), S.fadeIn([s3, s4], { delay: 2.6 }), S.indicate(s2, { delay: 3.4 })], { wait: 1.2 });
  }
});
