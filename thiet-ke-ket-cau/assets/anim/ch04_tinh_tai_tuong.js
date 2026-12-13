/* Hoạt hình ch04 bài 1: tĩnh tải hoàn thiện SDL = Σ γ·t và tải tường q = q_mặt · h */
GeoAnim.register('ch04_tinh_tai_tuong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var X0 = -7.4, X1 = -1.4, i;
    var L = [
      { n: 'Gạch ceramic', t: 10, g: 2000, y0: 0.8, y1: 1.2, col: K.orange, ly: 1.0 },
      { n: 'Vữa lót', t: 35, g: 1800, y0: 0, y1: 0.8, col: K.green, ly: 0.4 }
    ];
    L.forEach(function (l) { l.q = l.t * l.g * 0.001; });
    var ceil = 50, q = L[0].q + L[1].q + ceil, qkN = q * 0.01;
    var slab = S.polygon(rect(X0, -1, X1, 0), { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2.5 });
    var sup = [S.polygon(rect(X0 - 0.4, -1.8, X0, 0), { color: K.muted, fill: K.muted, fillOpacity: 0.25, width: 2 }),
      S.polygon(rect(X1, -1.8, X1 + 0.4, 0), { color: K.muted, fill: K.muted, fillOpacity: 0.25, width: 2 })];
    var tBT = S.text([-4.4, -0.5], 'Bản bê tông cốt thép: chỉ có tự trọng', { color: K.text, size: 0.7 });
    var lay = [], lab = [];
    L.forEach(function (l) {
      lay.push(S.polygon(rect(X0, l.y0, X1, l.y1), { color: l.col, fill: l.col, fillOpacity: 0.4, width: 2 }));
      lab.push(S.text([-0.9, l.ly], l.n + ': $' + l.t + '\\times' + l.g + '\\times0{,}001=' + l.q + '$', { color: l.col, size: 0.72, anchor: 'left' }));
    });
    var tran = S.polygon(rect(X0, -1.6, X1, -1), { color: K.teal, fill: K.teal, fillOpacity: 0.35, width: 2 });
    var ltran = S.text([-0.9, -1.3], 'Trần giả + thiết bị: $' + ceil + '$', { color: K.teal, size: 0.72, anchor: 'left' });
    var arrs = [];
    for (i = 0; i < 7; i++) arrs.push(S.arrow([X0 + 0.5 + i * 0.9, 2.9], [X0 + 0.5 + i * 0.9, 1.35], { color: K.yellow, width: 2.5 }));
    var eq1 = S.tex([-0.9, -2.6], 'q_{tc}=\\gamma\\cdot t\\ \\ (\\mathrm{kG/m^2})', { color: K.text, size: 0.9, anchor: 'left' });
    var eq2 = S.tex([-0.9, 2.2], 'SDL = 20 + 63 + 50 = ' + q + '\\ \\mathrm{kG/m^2}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var eq3 = S.tex([-0.9, 3.3], '\\approx ' + S.fmt(qkN, 1) + '\\ \\mathrm{kN/m^2}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var title = S.text([0, 4.3], 'Mặt cắt một sàn tầng điển hình', { color: K.muted, size: 0.8 });
    // tải tường
    var h = 3, qm = 330, qw = qm * h, qwkN = qw * 0.01, sc = 0.9;
    var bm = S.polygon(rect(-3.2, -3.9, 3.2, -3.2), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var wall = S.polygon(rect(-3, -3.2, 3, -3.2 + h * sc), { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 2.5 });
    var dim = S.arrow([3.7, -3.2], [3.7, -3.2 + h * sc], { color: K.white, width: 2 });
    var dimL = S.tex([4.1, -1.9], 'h = 3\\ \\mathrm{m}', { color: K.white, size: 0.85, anchor: 'left' });
    var wl = S.text([0, -0.95], 'Tường 200 gạch ống', { color: K.orange, size: 0.8 });
    var wq = S.tex([0, 0.6], 'q_{\\mathrm{mat}}=' + qm + '\\ \\mathrm{kG/m^2}', { color: K.orange, size: 0.95 });
    var wd = [];
    for (i = 0; i < 9; i++) wd.push(S.arrow([-2.8 + i * 0.7, -1.9], [-2.8 + i * 0.7, -3.15], { color: K.yellow, width: 2.5 }));
    var weq = S.tex([0, 1.9], 'q = ' + qm + '\\times' + h + ' = ' + qw + '\\ \\mathrm{kG/m}', { color: K.yellow, size: 1 });
    var weq2 = S.tex([0, 3.1], '\\approx ' + S.fmt(qwkN, 1) + '\\ \\Rightarrow\\ 10\\ \\mathrm{kN/m}', { color: K.yellow, size: 1 });
    var wB = S.text([0, -4.5], 'Dầm đỡ tường', { color: K.blue, size: 0.7 });

    S.step('Sàn bê tông cốt thép vừa dựng xong: phần mềm mới chỉ biết <b>tự trọng</b> của bản.',
      [S.create(slab), S.create(sup), S.write(tBT, { delay: 0.6 }), S.write(title)]);
    S.step('Phía trên có lớp <b>gạch ceramic</b> dày 10 mm, $\\gamma = 2000$ kG/m³. Tải của lớp: $q = \\gamma\\cdot t = 20$ kG/m².',
      [S.fadeOut(tBT), S.create(lay[0]), S.write(lab[0], { delay: 0.5 }), S.write(eq1, { delay: 0.8 })]);
    S.step('Dưới gạch là <b>vữa lót</b> 35 mm, $\\gamma = 1800$: $0{,}035\\times1800 = 63$ kG/m².',
      [S.create(lay[1]), S.write(lab[1], { delay: 0.5 })]);
    S.step('Mặt dưới sàn có trần giả và thiết bị, lấy trọn gói $50$ kG/m².',
      [S.create(tran), S.write(ltran, { delay: 0.5 })]);
    S.step('Cộng các lớp lại: <b>SDL = ' + q + ' kG/m²</b>. Đổi đơn vị chia khoảng 100, được ' + S.fmt(qkN, 1).replace('{,}', ',') + ' kN/m² phủ đều lên sàn.',
      [S.lag(arrs.map(function (a) { return S.create(a); }), 0.08), S.write(eq2, { delay: 0.6 }), S.write(eq3, { delay: 1.2 })]);
    var all = [slab, eq1, eq2, eq3, title, ltran, tran].concat(sup, lay, lab, arrs);
    S.step('Còn <b>tường xây</b> thì tính theo mét dài. Tường 200 gạch ống có tải mặt $330$ kG/m², cao $h = 3$ m.',
      [S.fadeOut(all, { dur: 0.6 }), S.create(bm, { delay: 0.7 }), S.create(wall, { delay: 0.9 }), S.write(wl, { delay: 1.3 }),
        S.write(wq, { delay: 1.5 }), S.create(dim, { delay: 1.5 }), S.write(dimL, { delay: 1.8 }), S.write(wB, { delay: 1.5 })], { wait: 0.8 });
    S.step('Tải tường trên mét dài $q = q_{mat}\\cdot h = 330\\times3 = 990$ kG/m, xấp xỉ $9{,}9$ kN/m: <b>làm tròn 10 kN/m</b> và gán lên dầm.',
      [S.set(wall, { fillOpacity: 0.08, width: 1 }, { dur: 0.8 }), S.lag(wd.map(function (a) { return S.create(a); }), 0.06, 0.5),
        S.write(weq, { delay: 0.6 }), S.write(weq2, { delay: 1.4 })]);
    S.step('Tóm lại: <b>SDL = Σ γ·t</b> cho từng lớp cấu tạo sàn, còn <b>tải tường = tải mặt × chiều cao</b>. Cả hai phải do người thiết kế tính và khai báo.',
      [S.indicate(weq, { dur: 1.2 }), S.indicate(weq2, { dur: 1.2, delay: 0.3 })], { wait: 1.5 });
  }
});
