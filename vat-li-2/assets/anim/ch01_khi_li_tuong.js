/* Hoạt hình ch01 bài 2: phương trình trạng thái PV = nRT; đẳng nhiệt, đẳng áp, đẳng tích trên đồ thị P-V (1 mol) */
GeoAnim.register('ch01_khi_li_tuong', {
  bbox: [-8, 5, 10, -5],
  build: function (S, K) {
    var R = 8.31, n = 1, T0 = 300;
    var nRT = n * R * T0;                       // J = kPa·L
    var GX = -1, GY = -4.2;                     // gốc đồ thị
    function gx(V) { return GX + V * 0.18; }
    function gy(P) { return GY + P * 0.033; }
    var Pa = nRT / 10, Vb = nRT / 100;          // P tại 10 L; V tại 100 kPa
    var v = S.value(10), pv = S.value(100), w = S.value(0);
    function Pcur() { var iso = nRT / v.s.v; return iso + (pv.s.v - iso) * w.s.v; }
    function Tcur() { return Pcur() * v.s.v / (n * R); }
    var CX0 = -6.6, CX1 = -3.4, CB = -4;
    function top() { return CB + v.s.v * 0.14; }
    var cyl = S.polyline([[CX0, 4.2], [CX0, CB], [CX1, CB], [CX1, 4.2]], { color: K.white, width: 3 });
    var gas = S.polygon(function () { return [[CX0, CB], [CX1, CB], [CX1, top()], [CX0, top()]]; }, { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.22 });
    var piston = S.segment(function () { return [CX0 - 0.15, top()]; }, function () { return [CX1 + 0.15, top()]; }, { color: K.yellow, width: 7 });
    var rod = S.segment(function () { return [(CX0 + CX1) / 2, top()]; }, function () { return [(CX0 + CX1) / 2, top() + 1.3]; }, { color: K.yellow, width: 4 });
    var dots = [], seed = 3;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    var fr = [];
    for (var i = 0; i < 22; i++) fr.push([rnd(), rnd()]);
    fr.forEach(function (f) {
      dots.push(S.point(function () { return [CX0 + 0.25 + f[0] * (CX1 - CX0 - 0.5), CB + 0.25 + f[1] * Math.max(0.2, top() - CB - 0.5)]; }, { color: K.blue, r: 3.5 }));
    });
    var lbl1 = S.tex([-5, -4.7], 'n = 1\\ \\text{mol},\\ N = nN_A \\approx 6{,}02\\cdot10^{23}', { color: K.white, size: 0.7 });
    var eq = S.tex([4, 4.5], 'PV = nRT', { color: K.yellow, size: 1.3 });
    var eqn = S.tex([4, 3.5], 'nRT = ' + S.fmt(nRT, 0) + '\\ \\text{J}\\ (T = 300\\ \\text{K})', { color: K.white, size: 0.75 });
    var ax = S.arrow([GX, GY], [GX + 9.9, GY], { color: K.grey, width: 2 });
    var ay = S.arrow([GX, GY], [GX, GY + 8.8], { color: K.grey, width: 2 });
    var lx = S.tex([GX + 9.3, GY - 0.45], 'V\\ (\\text{L})', { color: K.grey, size: 0.8 });
    var ly = S.tex([GX + 0.65, GY + 8.6], 'P\\ (\\text{kPa})', { color: K.grey, size: 0.8 });
    var iso = S.graph(function (x) { return gy(nRT / ((x - GX) / 0.18)); }, gx(10), gx(50), { color: K.orange, width: 3 });
    var isoL = S.tex([gx(40) + 0.2, gy(nRT / 40) + 0.55], 'T = 300\\ \\text{K}', { color: K.orange, size: 0.8 });
    var pt = S.point(function () { return [gx(v.s.v), gy(Pcur())]; }, { color: K.yellow, r: 7 });
    var isoB = S.segment([gx(Vb), gy(100)], [gx(2 * Vb), gy(100)], { color: K.green, width: 3 });
    var isoC = S.segment([gx(2 * Vb), gy(100)], [gx(2 * Vb), gy(50)], { color: K.red, width: 3 });
    var rd = S.tex([4, 2.6], function () {
      return 'P = ' + S.fmt(Pcur(), 0) + '\\ \\text{kPa},\\ V = ' + S.fmt(v.s.v, 1) + '\\ \\text{L},\\ T = ' + S.fmt(Tcur(), 0) + '\\ \\text{K}';
    }, { color: K.white, size: 0.75 });
    var law1 = S.tex([4, -3.3], 'T\\ \\text{không đổi}:\\ PV = \\text{hằng số}', { color: K.orange, size: 0.85 });
    var law2 = S.tex([4, -3.3], 'P\\ \\text{không đổi}:\\ V/T = \\text{hằng số}', { color: K.green, size: 0.85 });
    var law3 = S.tex([4, -3.3], 'V\\ \\text{không đổi}:\\ P/T = \\text{hằng số}', { color: K.red, size: 0.85 });
    var all = S.tex([4, -3.3], '\\dfrac{PV}{T} = nR = \\text{hằng số}', { color: K.yellow, size: 1.1 });

    S.step('Một xi lanh chứa $1$ mol khí: khoảng $6{,}02\\cdot10^{23}$ phân tử (số Avogadro), nhốt dưới một pít-tông.',
      [S.create(cyl), S.fadeIn(gas), S.fadeIn(dots, { delay: 0.5 }), S.fadeIn([piston, rod], { delay: 0.8 }), S.write(lbl1, { delay: 1.2 })]);
    S.step('Ba đại lượng áp suất $P$, thể tích $V$, nhiệt độ $T$ liên hệ qua <b>phương trình trạng thái</b> $PV = nRT$.',
      [S.write(eq), S.write(eqn, { delay: 1 })]);
    S.step('Vẽ trạng thái của khí trên đồ thị $P$–$V$: mỗi trạng thái là một điểm.',
      [S.create([ax, ay]), S.write([lx, ly], { delay: 0.6 }), S.fadeIn(pt, { delay: 1 }), S.write(rd, { delay: 1.2 })]);
    S.step('<b>Đẳng nhiệt</b> ($T = 300$ K): đẩy pít-tông ra, $V$ tăng thì $P$ giảm — tích $PV$ không đổi.',
      [S.create(iso, { dur: 5, ease: 'linear' }), S.set(v, { v: Vb, dur: 5, ease: 'linear' }), S.write(isoL, { delay: 4.5 }), S.write(law1, { delay: 2 })]);
    S.step('<b>Đẳng áp</b> ($P = 100$ kPa): đun nóng, khí nở ra — $V$ tỉ lệ với $T$. Gấp đôi $V$ thì $T$ gấp đôi (600 K).',
      [S.set(w, { v: 1, dur: 0.05 }), S.create(isoB, { dur: 4, ease: 'linear' }), S.set(v, { v: 2 * Vb, dur: 4, ease: 'linear', delay: 0.05 }), S.fadeOut(law1, { dur: 0.4 }), S.write(law2, { delay: 1.2 })]);
    S.step('<b>Đẳng tích</b> ($V$ cố định): làm lạnh, $P$ giảm tỉ lệ với $T$. $P$ giảm một nửa thì $T$ về lại $300$ K.',
      [S.create(isoC, { dur: 4, ease: 'linear' }), S.set(pv, { v: 50, dur: 4, ease: 'linear' }), S.fadeOut(law2, { dur: 0.4 }), S.write(law3, { delay: 1.2 })]);
    S.step('Điểm cuối nằm đúng trên đường đẳng nhiệt $300$ K: ba định luật chất khí đều là trường hợp riêng của $PV = nRT$.',
      [S.indicate(iso, { dur: 1.2 }), S.indicate(pt, { delay: 0.4 })]);
    S.step('<b>Tóm lại:</b> $\\dfrac{PV}{T} = nR$ không đổi cho một lượng khí; nhớ đổi nhiệt độ sang kelvin.',
      [S.fadeOut(law3, { dur: 0.4 }), S.write(all, { delay: 0.5 }), S.indicate(eq, { delay: 1.2 })], { wait: 1.5 });
  }
});
