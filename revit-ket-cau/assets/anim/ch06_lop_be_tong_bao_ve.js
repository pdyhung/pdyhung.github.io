/* Hoạt hình ch06 bài 1: lớp bê tông bảo vệ và khoảng hở thông thủy giữa các thanh thép */
GeoAnim.register('ch06_lop_be_tong_bao_ve', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var k = 0.0125, X0 = -5.4, Y0 = -2.5, b = 220, h = 400, c = 25, ds = 8, d = 20, amin = 25;
    function P(x, y) { return [X0 + x * k, Y0 + y * k]; }
    function gapN(n) { return (b - 2 * (c + ds) - n * d) / (n - 1); }
    var core = b - 2 * (c + ds), g3 = gapN(3), g4 = gapN(4);
    var nmax = Math.floor((core + amin) / (d + amin));
    var yb = c + ds + d / 2;
    var sec = S.polygon([P(0, 0), P(b, 0), P(b, h), P(0, h)], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var ttl = S.tex([X0 + b * k / 2, 3.2], 'b \\times h = 220 \\times 400', { size: 0.95 });
    var stir = S.polygon([P(c, c), P(b - c, c), P(b - c, h - c), P(c, h - c)], { color: K.green, width: 3 });
    var stirTag = S.tex([X0 + b * k / 2, Y0 + h * k * 0.5], '\\text{đai Ø8}', { color: K.green, size: 0.8 });
    var cDim = S.segment(P(0, 300), P(c, 300), { color: K.orange, width: 5 });
    var cLab = S.tex([X0 - 0.85, Y0 + 300 * k], 'c = 25', { color: K.orange, size: 0.85 });
    var cDim2 = S.segment(P(0, yb), P(c + ds, yb), { color: K.orange, width: 5 });
    var cLab2 = S.tex([X0 - 1.05, Y0 + yb * k + 0.05], 'c + d_{\\text{đ}} = ' + (c + ds), { color: K.orange, size: 0.8 });
    function bars(n) {
      var a = gapN(n), o = [];
      for (var i = 0; i < n; i++) o.push(S.circle(P(c + ds + d / 2 + i * (d + a), yb), d / 2 * k, { color: K.blue, fill: K.blue, fillOpacity: 0.75, width: 2 }));
      return o;
    }
    function gaps(n, col) {
      var a = gapN(n), o = [];
      for (var i = 0; i < n - 1; i++) {
        var x1 = c + ds + d / 2 + i * (d + a) + d / 2, x2 = x1 + a;
        o.push(S.segment(P(x1, -30), P(x2, -30), { color: col, width: 4 }));
        if (n < 4 || i === 1) o.push(S.tex(P((x1 + x2) / 2, -80), S.fmt(a, 1), { color: col, size: 0.8 }));
      }
      return o;
    }
    var bars3 = bars(3), bars4 = bars(4), gp3 = gaps(3, K.yellow), gp4 = gaps(4, K.red);
    /* bảng lớp bảo vệ */
    var rows = [['Cột', 30], ['Dầm', 25], ['Sàn', 20], ['Móng', 50]], tab = [], tabF = [];
    var tTitle = S.tex([2.4, 3.9], '\\text{Rebar Cover Settings}', { color: K.yellow, size: 1 });
    rows.forEach(function (r, i) {
      var y = 2.3 - i * 1.3;
      tab.push(S.tex([-1.6, y], '\\text{' + r[0] + '}', { size: 0.95, anchor: 'left' }));
      tab.push(S.segment([0.3, y], [0.3 + r[1] * 0.07, y], { color: K.orange, width: 12 }));
      tab.push(S.tex([0.5 + r[1] * 0.07, y], 'c = ' + r[1] + '\\ \\text{mm}', { color: K.orange, size: 0.9, anchor: 'left' }));
    });
    var f1 = S.tex([3.2, 3.4], 'a = \\dfrac{b - 2(c + d_{\\text{đ}}) - n\\,d}{n - 1}', { size: 1.15 });
    var f2 = S.tex([3.2, 1.7], 'a = \\dfrac{220 - 2\\cdot 33 - 3\\cdot 20}{3 - 1} = ' + S.fmt(g3, 0), { size: 1 });
    var f3 = S.tex([3.2, 0.3], S.fmt(g3, 0) + ' \\ge \\max(20;\\,25) \\;\\Rightarrow\\; \\text{đạt}', { color: K.green, size: 1 });
    var f4 = S.tex([3.2, 1.7], 'a = \\dfrac{220 - 2\\cdot 33 - 4\\cdot 20}{4 - 1} = ' + S.fmt(g4, 1), { size: 1, color: K.red });
    var f5 = S.tex([3.2, 0.3], S.fmt(g4, 1) + ' < 25 \\;\\Rightarrow\\; \\text{không đạt}', { color: K.red, size: 1 });
    var f6 = S.tex([3.2, 1.2], 'n_{max} = \\left\\lfloor \\dfrac{220 - 66 + 25}{20 + 25} \\right\\rfloor = ' + nmax, { color: K.yellow, size: 1.1 });
    var f7 = S.tex([3.2, -0.6], '\\Rightarrow\\; \\text{tối đa } ' + nmax + '\\text{ thanh Ø20 / lớp}', { size: 1 });
    var coreDim = S.segment(P(c + ds, 100), P(b - c - ds, 100), { color: K.teal, width: 3, dash: 6 });
    var coreLab = S.tex(P(110, 135), '154', { color: K.teal, size: 0.8 });

    S.step('Một mặt cắt <b>dầm D1</b> rộng $b = 220$, cao $h = 400$ mm. Thép nằm <b>bên trong</b>, không được sát mặt bê tông.',
      [S.create(sec, { dur: 1.4 }), S.write(ttl, { delay: 0.8 })]);
    S.step('Cốt đai Ø8 (xanh lá) cách mặt ngoài một khoảng <b>lớp bê tông bảo vệ</b> $c = 25$ mm.',
      [S.create(stir, { dur: 1.2 }), S.create(cDim, { delay: 1 }), S.write(cLab, { delay: 1.2 }), S.write(stirTag, { delay: 1.3 })]);
    S.step('Thép dọc Ø20 nằm trong đai, nên lớp bảo vệ của thép dọc là $c + d_{\\text{đ}} = 25 + 8 = 33$ mm.',
      [S.lag(S.create(bars3, { dur: 0.7 }), 0.25), S.create(cDim2, { delay: 1 }), S.write(cLab2, { delay: 1.2 })]);
    S.step('Revit lưu các giá trị này ở <b>Rebar Cover Settings</b>: cột 30, dầm 25, sàn 20, móng 50 mm — móng dày nhất vì tiếp xúc đất.',
      [S.fadeOut([ttl], { dur: 0.3 }), S.write(tTitle), S.lag(S.fadeIn(tab, { shift: [0.3, 0], dur: 0.6 }), 0.12, 0.3)], { wait: 1 });
    S.step('Bây giờ kiểm tra chỗ đặt thép: bề rộng lõi còn $220 - 2\\cdot 33 = 154$ mm. Với $n = 3$ thanh, khoảng hở giữa chúng là $a = 47$ mm.',
      [S.fadeOut([tTitle].concat(tab), { dur: 0.4 }), S.create(coreDim, { delay: 0.4 }), S.write(coreLab, { delay: 0.6 }),
       S.write(f1, { delay: 0.5 }), S.create(gp3, { delay: 1.5 }), S.write(f2, { delay: 2 }), S.write(f3, { delay: 3 })], { wait: 1 });
    S.step('Thử đặt <b>4 thanh</b> Ø20: hở chỉ còn $24{,}7$ mm, nhỏ hơn $\\max(d;25) = 25$ mm — vữa bê tông khó chui lọt, không đạt.',
      [S.fadeOut([f2, f3].concat(gp3).concat(bars3), { dur: 0.4 }), S.fadeIn(bars4, { delay: 0.5 }), S.create(gp4, { delay: 1 }), S.write(f4, { delay: 1.2 }), S.write(f5, { delay: 2.2 })], { wait: 1 });
    S.step('Số thanh tối đa trong một lớp với hở tối thiểu $a_{min} = 25$ mm: $n_{max} = ' + nmax + '$. Vậy 4Ø20 không vừa — phải đổi Ø nhỏ hơn hoặc xếp hai lớp.',
      [S.fadeOut([f4, f5], { dur: 0.3 }), S.write(f6, { delay: 0.4 }), S.write(f7, { delay: 1.4 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> lớp bảo vệ đo đến mặt ngoài của đai; hở thông thủy $a = \\dfrac{b - 2(c + d_{\\text{đ}}) - n\\,d}{n - 1}$ phải đủ lớn để bê tông lấp đầy.',
      [S.indicate([f1, f6], { dur: 1.2 })], { wait: 1.2 });
  }
});
