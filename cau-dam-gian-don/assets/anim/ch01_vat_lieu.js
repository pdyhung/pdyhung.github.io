/* Hoạt hình ch01 bài 3: mô đun đàn hồi Ec theo f'c, cường độ kéo uốn fr, tỉ số mô đun n */
GeoAnim.register('ch01_vat_lieu', {
  bbox: [8, 48, 68, 12],
  build: function (S, K) {
    var f = function (v, d) { return S.fmt(v, d); };
    var gam = 2400, Ec = function (fc) { return 0.043 * Math.pow(gam, 1.5) * Math.sqrt(fc) / 1000; };
    var Ep = 197, fc0 = 45, E45 = Ec(fc0), n = Ep / E45, fr = 0.63 * Math.sqrt(fc0);
    var ax = S.arrow([15, 15], [66, 15], { color: K.muted, width: 2 });
    var ay = S.arrow([15, 15], [15, 46], { color: K.muted, width: 2 });
    var tk = [], v;
    for (v = 20; v <= 60; v += 10) { tk.push(S.segment([v, 15], [v, 15.8], { color: K.muted, width: 2 })); tk.push(S.tex([v, 13.3], String(v), { color: K.muted, size: 0.7 })); }
    for (v = 20; v <= 40; v += 10) { tk.push(S.segment([15, v], [15.9, v], { color: K.muted, width: 2 })); tk.push(S.tex([13.3, v], String(v), { color: K.muted, size: 0.7 })); }
    var lx = S.tex([62, 12.9], "f_c^{\\prime}\\ (\\text{MPa})", { color: K.muted, size: 0.8 });
    var ly = S.tex([21, 46.5], 'E_c\\ (\\text{GPa})', { color: K.muted, size: 0.8 });
    var title = S.tex([40, 46], 'E_c = 0{,}043\\,\\gamma_c^{1{,}5}\\sqrt{f_c^{\\prime}}\\quad(\\gamma_c = 2400\\ \\text{kg/m}^3)', { color: K.yellow, size: 0.95, anchor: 'left' });
    var curve = S.graph(function (x) { return Ec(x); }, 20, 60, { color: K.blue, width: 4 });
    function pt(fc, col, dir) {
      var p = S.point([fc, Ec(fc)], { color: col, r: 6 });
      var dl = S.segment([fc, 15], [fc, Ec(fc)], { color: col, dash: 6, width: 1.5 });
      var tl = S.tex([fc + dir[0], Ec(fc) + dir[1]], 'E_c = ' + f(Ec(fc), 1), { color: col, size: 0.8 });
      return { p: p, dl: dl, tl: tl };
    }
    var p30 = pt(30, K.green, [0, 2.3]), p50 = pt(50, K.orange, [6, -2.5]), p45 = pt(45, K.yellow, [3.5, -2.6]);
    var side = S.tex([54, 24], "\\dfrac{E_c(50)}{E_c(30)} = " + f(Ec(50) / Ec(30), 2) + ' < ' + f(50 / 30, 2), { color: K.white, size: 0.9 });
    var tn1 = S.tex([20, 42], 'n = \\dfrac{E_p}{E_c} = \\dfrac{197{,}0}{' + f(E45, 1) + '} = ' + f(n, 2), { color: K.yellow, size: 1, anchor: 'left' });
    var tfr = S.tex([20, 38.5], 'f_r = 0{,}63\\sqrt{f_c^{\\prime}} = 0{,}63\\sqrt{' + fc0 + '} = ' + f(fr, 2) + '\\ \\text{MPa}', { color: K.green, size: 0.85, anchor: 'left' });
    S.step('Bê tông càng mạnh thì càng cứng. Ta xem <b>mô đun đàn hồi</b> $E_c$ thay đổi thế nào theo cường độ $f\'_c$.',
      [S.create([ax, ay], { dur: 0.8 }), S.create(tk, { delay: 0.5 }), S.write(lx, { delay: 0.8 }), S.write(ly, { delay: 0.8 }), S.write(title, { delay: 1.2 })]);
    S.step('Đường cong $E_c$ theo $f\'_c$ (khối lượng riêng $2400$ kg/m³): tăng nhưng <b>cong dần</b>, vì $E_c \\sim \\sqrt{f\'_c}$.',
      [S.create(curve, { dur: 2 })]);
    S.step('Bê tông $30$ MPa có $E_c = ' + f(Ec(30), 1) + '$ GPa; bê tông $50$ MPa có ' + f(Ec(50), 1) + ' GPa. Cường độ tăng $67\\%$ nhưng độ cứng chỉ tăng ' + f((Ec(50) / Ec(30) - 1) * 100, 0) + '$\\%$.',
      [S.create([p30.p, p30.dl, p50.p, p50.dl]), S.write([p30.tl, p50.tl], { delay: 0.8 }), S.write(side, { delay: 1.2 })], { wait: 1 });
    S.step('Dầm dự ứng lực thường dùng $f\'_c = 45$ MPa: $E_c = ' + f(E45, 1) + '$ GPa $\\approx ' + f(E45 * 1000, 0) + '$ MPa.',
      [S.fadeOut([side], { dur: 0.3 }), S.create([p45.p, p45.dl]), S.write(p45.tl, { delay: 0.8 })]);
    S.step('Cáp có $E_p = 197\\,000$ MPa. <b>Tỉ số mô đun</b> $n = E_p/E_c$ dùng để quy đổi diện tích thép về bê tông.',
      [S.write(tn1)], { wait: 1 });
    S.step('Bê tông chịu kéo kém: cường độ kéo khi uốn chỉ $f_r = 0{,}63\\sqrt{f\'_c} = ' + f(fr, 2) + '$ MPa, nên dầm dễ nứt.',
      [S.write(tfr)], { wait: 1 });
    S.step('<b>Tóm lại:</b> từ $f\'_c$ ta suy ra $E_c$, $f_r$ và $n$ – nền tảng của mọi bảng tính sau này.',
      [S.indicate(title, { dur: 1.2 }), S.indicate(tn1, { delay: 0.3 }), S.indicate(tfr, { delay: 0.6 })], { wait: 1.5 });
  }
});
