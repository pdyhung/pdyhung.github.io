/* Hoạt hình ch08 bài 1: khối lượng riêng — cùng 1 lít, khối lượng khác nhau; rho = m/V */
GeoAnim.register('ch08_khoi_luong_rieng', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var V = 0.001; // 1 lít = 10^-3 m^3
    var subs = [
      { n: 'Không khí', rho: 1.2, c: K.teal, x: -5, N: 4 },
      { n: 'Nước', rho: 1000, c: K.blue, x: 0, N: 25 },
      { n: 'Thủy ngân', rho: 13600, c: K.grey, x: 5, N: 25 }
    ];
    var w = 3.2, h = 3.2, d = 0.5, y0 = -2.6, tt = S.value(0), tgt = 0;
    function fm(m) { return m < 0.1 ? S.fmt(m * 1000, 1) + '\\,\\text{g}' : S.fmt(m, 1) + '\\,\\text{kg}'; }
    var faces = [], names = [], vls = [], dots = [], ms = [], rs = [];
    subs.forEach(function (s, i) {
      var x = s.x, a = x - w / 2, b = x + w / 2;
      s.front = S.polygon([[a, y0], [b, y0], [b, y0 + h], [a, y0 + h]], { color: s.c, fill: s.c, fillOpacity: 0.18, width: 3 });
      s.top = S.polygon([[a, y0 + h], [b, y0 + h], [b + d, y0 + h + d * 0.7], [a + d, y0 + h + d * 0.7]], { color: s.c, fill: s.c, fillOpacity: 0.08, width: 2 });
      s.side = S.polygon([[b, y0], [b + d, y0 + d * 0.7], [b + d, y0 + h + d * 0.7], [b, y0 + h]], { color: s.c, fill: s.c, fillOpacity: 0.12, width: 2 });
      faces.push(s.front, s.top, s.side);
      names.push(S.tex([x + d / 2, 2.55], '\\text{' + s.n + '}', { color: s.c === K.grey ? K.text : s.c, size: 0.95 }));
      vls.push(S.tex([x, -3.4], 'V = 1\\ \\text{L}', { color: K.green, size: 0.85 }));
      ms.push(S.tex([x, -4.0], 'm = ' + fm(s.rho * V), { color: K.orange, size: 0.9 }));
      rs.push(S.tex([x, -4.65], '\\rho = ' + S.fmt(s.rho, 1).replace('{,}0', '') + '\\ \\text{kg/m}^3', { color: K.yellow, size: 0.95 }));
      for (var k = 0; k < s.N; k++) {
        var bx, by, amp, rad;
        if (s.N === 4) { bx = x + [-0.7, 0.6, -0.3, 0.7][k]; by = y0 + h / 2 + [0.7, 0.4, -0.7, -0.5][k]; amp = 0.6; rad = 4; }
        else { bx = x - 1.2 + 0.6 * (k % 5); by = y0 + 0.4 + 0.6 * Math.floor(k / 5) + 0.3; amp = 0.07; rad = s.c === K.grey ? 8 : 5; }
        (function (bx, by, amp, rad, k) {
          dots.push(S.point(function () {
            return [bx + amp * Math.sin(tt.s.v * (1.3 + 0.17 * k) + k * 2.1), by + amp * Math.cos(tt.s.v * (1.1 + 0.13 * k) + k)];
          }, { color: s.c === K.grey ? K.white : s.c, r: rad }));
        })(bx, by, amp, rad, k);
      }
    });
    var units = S.tex([0, 4.0], '\\rho_{\\text{nước}} = 1000\\ \\text{kg/m}^3 = 1\\ \\text{g/cm}^3 = 1\\ \\text{kg/L}', { color: K.yellow, size: 1.0 });
    var formula = S.tex([0, 4.0], '\\rho = \\dfrac{m}{V}\\qquad m = \\rho V', { color: K.yellow, size: 1.3 });
    function run(sec) { tgt += sec * 1.5; return S.set(tt, { v: tgt, dur: sec, ease: 'linear' }); }

    S.step('Lấy ba hộp, mỗi hộp chứa đúng <b>1 lít</b> ($V = 10^{-3}$ m³) của ba chất: không khí, nước và thủy ngân.',
      [S.lag(faces.map(function (f) { return S.create(f); }), 0.15), S.lag(S.write(names), 0.3, 0.8), S.lag(S.write(vls), 0.3, 1.4)]);
    S.step('Nhìn vào bên trong: phân tử khí ở rất xa nhau, còn phân tử nước và thủy ngân nằm sát nhau — thủy ngân lại nặng hơn nhiều.',
      [S.fadeIn(dots, { scale: 0.3 }), run(4)]);
    S.step('Cùng một thể tích nhưng khối lượng rất khác nhau: ' + 'không khí khoảng $1{,}2$ g, nước $1$ kg, thủy ngân tới $13{,}6$ kg.',
      [S.lag(ms.map(function (m) { return S.write(m); }), 0.6), run(4)]);
    S.step('Đại lượng đặc trưng cho điều đó là <b>khối lượng riêng</b>: khối lượng của mỗi đơn vị thể tích, $\\rho = m/V$.',
      [S.write(formula), S.lag(rs.map(function (m) { return S.write(m); }), 0.5, 0.8), run(3)]);
    S.step('Thủy ngân đặc gấp ' + S.fmt(13600 / 1000, 1) + ' lần nước và đặc gấp hơn $11000$ lần không khí, vì phân tử xếp sát nhau và nặng hơn.',
      [S.indicate(rs[2]), S.indicate(rs[1], { delay: 0.7 }), S.indicate(rs[0], { delay: 1.4 }), run(3)]);
    S.step('Nhớ các đổi đơn vị: khối lượng riêng của nước là $1000$ kg/m³ $= 1$ g/cm³ $= 1$ kg/L.',
      [S.fadeOut(formula, { dur: 0.4 }), S.write(units, { delay: 0.5 }), run(3)]);
    S.step('<b>Tổng kết:</b> $\\rho = m/V$, suy ra $m = \\rho V$ và $V = m/\\rho$. Cùng thể tích, chất nào có $\\rho$ lớn thì khối lượng lớn.',
      [S.indicate(units, { dur: 1.2 }), S.indicate(rs[1], { delay: 0.3 })], { wait: 1.5 });
  }
});
