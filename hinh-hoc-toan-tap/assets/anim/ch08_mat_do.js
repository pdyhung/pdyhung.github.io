/* Hoạt hình ch08 bài 7: mật độ dân số và khối lượng riêng (nổi hay chìm) */
GeoAnim.register('ch08_mat_do', {
  bbox: [-8, 4.6, 8, -4.6],
  build: function (S, K) {
    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    function grid(x0, y0, n, col) {
      var ls = [];
      for (var i = 0; i <= n; i++) { ls.push(S.segment([x0 + i, y0], [x0 + i, y0 + n], { color: col, width: i % n ? 1 : 2.5 })); ls.push(S.segment([x0, y0 + i], [x0 + n, y0 + i], { color: col, width: i % n ? 1 : 2.5 })); }
      return ls;
    }
    function dots(x0, y0, n, per, col) {
      var out = [];
      for (var cy = 0; cy < n; cy++) for (var cx = 0; cx < n; cx++) for (var q = 0; q < per; q++)
        out.push(S.point([x0 + cx + 0.12 + 0.76 * rnd(), y0 + cy + 0.12 + 0.76 * rnd()], { color: col, r: 2.6 }));
      return out;
    }
    // Thị trấn A: 4 km² (2×2), 6000 người; B: 9 km² (3×3), 9000 người. 1 chấm = 100 người.
    var ax = -7.6, ay = -0.6, bx = -4.6, by = -1.1;
    var gA = grid(ax, ay, 2, K.blue), gB = grid(bx, by, 3, K.green);
    var tA = S.text([ax - 0.1, 2.0], 'A: $6000$ người, $4$ km²', { color: K.blue, size: 0.8, anchor: 'left' });
    var tB = S.text([bx, 2.6], 'B: $9000$ người, $9$ km²', { color: K.green, size: 0.8, anchor: 'left' });
    var dA = dots(ax, ay, 2, 15, K.blue), dB = dots(bx, by, 3, 10, K.green);
    var cA = S.polygon([[ax, ay], [ax + 1, ay], [ax + 1, ay + 1], [ax, ay + 1]], { color: K.yellow, width: 3 });
    var cB = S.polygon([[bx, by], [bx + 1, by], [bx + 1, by + 1], [bx, by + 1]], { color: K.yellow, width: 3 });
    var mA = S.tex([ax + 1, -1.3], '\\tfrac{6000}{4} = 1500', { color: K.blue, size: 0.85 });
    var mB = S.tex([bx + 1.5, -1.8], '\\tfrac{9000}{9} = 1000', { color: K.green, size: 0.85 });
    var fm = S.tex([-4.6, -3.2], '\\text{mật độ} = \\dfrac{\\text{dân số}}{\\text{diện tích}}', { color: K.yellow, size: 0.95 });

    // Bể nước và khối lập phương cạnh 10 cm (vẽ cạnh 2 đơn vị), mặt nước y = 0, đáy bể y = -3.6
    var W0 = 1.95, W1 = 7.4, yW = 0, yBot = -3.6, side = 2, xc = 4.7;
    var tank = S.polyline([[W0, 2.2], [W0, yBot], [W1, yBot], [W1, 2.2]], { color: K.grey, width: 2.5 });
    var water = S.polygon([[W0, yBot], [W1, yBot], [W1, yW], [W0, yW]], { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.22 });
    var D = S.value(0.5), drop = S.value(0);
    function rest(d) { return d < 1 ? yW - side * d : yBot; }   // vị trí đáy khối khi cân bằng
    function yb() { return 2.4 + (rest(D.s.v) - 2.4) * drop.s.v; }
    function col() { var d = D.s.v; return d < 0.7 ? K.orange : d < 1.5 ? '#bfe6ff' : K.grey; }
    var cube = S.polygon(function () { var b = yb(); return [[xc - 1, b], [xc + 1, b], [xc + 1, b + side], [xc - 1, b + side]]; },
      { color: col, fill: col, fillOpacity: 0.55, width: 2.5 });
    var sub = S.polygon(function () { var b = yb(), top = Math.min(b + side, yW); return top > b ? [[xc - 1, b], [xc + 1, b], [xc + 1, top], [xc - 1, top]] : [[xc, b], [xc, b]]; },
      { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.35 });
    var lD = S.tex([4.7, 4.0], function () { var d = D.s.v; return (d < 0.7 ? '\\text{gỗ thông}' : d < 1.5 ? '\\text{nước đá}' : '\\text{sắt}') + ':\\ D = ' + S.fmt(d, 2) + '\\ \\text{g/cm}^3'; }, { color: col, size: 0.85 });
    var lS = S.tex([4.7, -4.15], function () {
      var b = yb(), pct = Math.max(0, Math.min(side, yW - b)) / side * 100;
      return '\\text{phần chìm} = ' + S.fmt(pct, 0) + '\\%';
    }, { color: K.blue, size: 0.85 });
    var lm = S.tex([4.7, 3.2], 'm = D \\cdot V = 0{,}5 \\cdot 1000 = 500\\ \\text{g}', { color: K.yellow, size: 0.8 });

    S.step('Hai thị trấn: A có $6000$ người trên $4$ km², B có $9000$ người trên $9$ km². Nơi nào <b>đông đúc</b> hơn?',
      [S.lag([S.create(gA, { dur: 0.8 }), S.create(gB, { dur: 0.8 })], 0.4), S.write(tA, { delay: 0.6 }), S.write(tB, { delay: 0.9 })]);
    S.step('Mỗi chấm là $100$ người: A có $60$ chấm, B có $90$ chấm. B nhiều người hơn…',
      [S.lag(S.fadeIn(dA, { dur: 0.3, scale: 0.2 }), 0.015), S.lag(S.fadeIn(dB, { dur: 0.3, scale: 0.2 }), 0.015, 0.3)]);
    S.step('…nhưng hãy nhìn <b>một km²</b>: mỗi ô của A có $15$ chấm, mỗi ô của B chỉ có $10$.',
      [S.create([cA, cB]), S.indicate(dA.slice(0, 15), { delay: 0.8 }), S.indicate(dB.slice(0, 10), { delay: 0.8 })]);
    S.step('Chia dân số cho diện tích: A có $1500$ người/km², B có $1000$ người/km². A đông đúc hơn dù ít dân hơn.',
      [S.write(mA), S.write(mB, { delay: 0.4 }), S.write(fm, { delay: 1.2 })]);
    S.step('Với vật chất, mật độ là <b>khối lượng riêng</b> $D = \\dfrac{m}{V}$. Đây là khối lập phương gỗ thông cạnh $10$ cm, $V = 1000$ cm³.',
      [S.create(tank), S.fadeIn(water, { delay: 0.4 }), S.create(cube, { delay: 0.8 }), S.write(lD, { delay: 1.2 })]);
    S.step('Khối lượng: $m = D \\cdot V = 0{,}5 \\cdot 1000 = 500$ g.', [S.write(lm)]);
    S.step('Thả vào nước ($D = 1$): gỗ có $D = 0{,}5 < 1$ nên <b>nổi</b>, và chìm đúng $50\\%$ thể tích.',
      [S.show(sub), S.set(drop, { v: 1 }, { dur: 1.6, ease: 'out' }), S.write(lS, { delay: 1.2 })]);
    S.step('Đổi thành nước đá, $D = 0{,}92$: vẫn nổi nhưng chìm tới $92\\%$ — vì thế tảng băng trôi chỉ lộ một phần nhỏ.',
      [S.fadeOut(lm, { dur: 0.4 }), S.set(D, { v: 0.92 }, { dur: 1.8 })]);
    S.step('Sắt có $D = 7{,}87 > 1$: <b>chìm</b> xuống đáy.', [S.set(D, { v: 7.87 }, { dur: 1.8, ease: 'inOut' })]);
    S.step('<b>Tổng kết:</b> mật độ $=$ lượng $:$ không gian chiếm. $D < 1$: nổi (phần chìm bằng $D$); $D = 1$: lơ lửng; $D > 1$: chìm.',
      [S.indicate([fm, lD], { dur: 1.2 })], { wait: 1.5 });
  }
});
