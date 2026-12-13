/* Hoạt hình ch03 b3: dầm chính, dầm phụ và số dầm phụ n = ceil(dy/s) - 1 */
GeoAnim.register('ch03_dam_chinh_phu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var dx = 8, dy = 6, s = 1.5, x0 = -7, x1 = x0 + dx, y0 = -3, y1 = y0 + dy;
    function nSec(d, st) { return Math.ceil(d / st - 1e-9) - 1; }
    var n = nSec(dy, s), step = dy / (n + 1);
    function f(x, d) { return (+x.toFixed(d)).toString().replace('.', '{,}'); }
    var gl = [S.segment([x0, -4.5], [x0, 4.5], { color: K.muted, dash: 6, width: 1.5 }), S.segment([x1, -4.5], [x1, 4.5], { color: K.muted, dash: 6, width: 1.5 }),
      S.segment([-8, y0], [2.0, y0], { color: K.muted, dash: 6, width: 1.5 }), S.segment([-8, y1], [2.0, y1], { color: K.muted, dash: 6, width: 1.5 })];
    function sq(x, y) { return S.polygon([[x - 0.25, y - 0.25], [x + 0.25, y - 0.25], [x + 0.25, y + 0.25], [x - 0.25, y + 0.25]], { color: K.white, fill: K.white, fillOpacity: 0.5, width: 2 }); }
    var cols = [sq(x0, y0), sq(x1, y0), sq(x1, y1), sq(x0, y1)];
    var main = [S.segment([x0, y0], [x1, y0], { color: K.blue, width: 7 }), S.segment([x1, y0], [x1, y1], { color: K.blue, width: 7 }),
      S.segment([x1, y1], [x0, y1], { color: K.blue, width: 7 }), S.segment([x0, y1], [x0, y0], { color: K.blue, width: 7 })];
    var sec = [], dots = [];
    for (var i = 1; i <= n; i++) {
      sec.push(S.segment([x0, y0 + i * step], [x1, y0 + i * step], { color: K.green, width: 5 }));
      dots.push(S.point([x0, y0 + i * step], { color: K.yellow, r: 5 }), S.point([x1, y0 + i * step], { color: K.yellow, r: 5 }));
    }
    var tm = S.text([-3, y1 + 0.55], 'dầm chính (chọn trước)', { color: K.blue, size: 0.75 });
    var ts = S.text([-3, y0 + step + 0.4], 'dầm phụ (chọn sau)', { color: K.green, size: 0.75 });
    var dim = S.arrow([-7.8, y0], [-7.8, y1], { color: K.yellow });
    var dim2 = S.arrow([-7.8, y1], [-7.8, y0], { color: K.yellow });
    var ldy = S.tex([-6.3, 0], 'd_y', { color: K.yellow, size: 0.85 });
    var rx = 2.3;
    var e1 = S.tex([rx, 3.3], 'd_y = ' + dy * 1000 + ',\\ s = ' + s * 1000, { size: 0.8, anchor: 'left', color: K.yellow });
    var e2 = S.tex([rx, 2.2], 'n = \\left\\lceil \\dfrac{d_y}{s} \\right\\rceil - 1', { size: 0.9, anchor: 'left' });
    var e3 = S.tex([rx, 0.9], '= \\lceil ' + f(dy / s, 2) + ' \\rceil - 1 = ' + n, { size: 0.9, anchor: 'left', color: K.green });
    var e4 = S.tex([rx, -0.3], '\\text{bước} = \\dfrac{d_y}{n+1} = ' + f(step * 1000, 0) + '\\ \\text{mm}', { size: 0.8, anchor: 'left', color: K.yellow });
    var n2 = nSec(3, s), n3 = nSec(4, s);
    var x1l = S.tex([rx, -1.9], 'd_y = 3000:\\ n = \\lceil 2 \\rceil - 1 = ' + n2, { size: 0.8, anchor: 'left', color: K.teal });
    var x2l = S.tex([rx, -3.0], 'd_y = 4000:\\ n = \\lceil ' + f(4 / s, 2) + ' \\rceil - 1 = ' + n3, { size: 0.8, anchor: 'left', color: K.teal });
    var x3l = S.tex([rx, -3.9], '\\Rightarrow \\text{bước} = ' + f(4000 / (n3 + 1), 0) + '\\ \\text{mm} \\le s', { size: 0.8, anchor: 'left', color: K.teal });

    S.step('Một ô sàn trên mặt bằng: bốn cột ở giao điểm lưới trục, rộng ' + dx * 1000 + ' mm và dài ' + dy * 1000 + ' mm.',
      [S.create(gl, { dur: 1 }), S.lag(S.create(cols, { dur: 0.5 }), 0.15, 0.6)]);
    S.step('<b>Dầm chính</b> chạy theo trục lưới, nối cột với cột (bộ thuộc tính prefix SB-).',
      [S.lag(S.create(main, { dur: 0.8 }), 0.4), S.fadeIn(tm, { delay: 1.8 })]);
    S.step('Ô còn rộng quá, nên ta gác thêm <b>dầm phụ</b> song song trục X, cách nhau không quá ' + s * 1000 + ' mm.',
      [S.lag(S.create(sec, { dur: 0.9 }), 0.6), S.fadeIn(ts, { delay: 1.5 })]);
    S.step('Hai đầu dầm phụ tựa lên dầm chính. Khi làm liên kết, dầm chính là phần tử chính, dầm phụ là phần tử phụ.',
      [S.create(dots, { dur: 0.6 }), S.indicate(dots, { delay: 0.6 })]);
    S.step('Bao nhiêu dầm phụ? Với nhịp $d_y = ' + dy * 1000 + '$ và bước tối đa $s = ' + s * 1000 + '$: $n = \\lceil d_y / s \\rceil - 1 = ' + n + '$.',
      [S.create([dim, dim2]), S.write(ldy, { delay: 0.5 }), S.write(e1, { delay: 0.8 }), S.write(e2, { delay: 1.6 }), S.write(e3, { delay: 2.6 })]);
    S.step('Ba dầm phụ chia nhịp thành 4 khoảng đều nhau, mỗi khoảng $d_y/(n+1) = ' + step * 1000 + '$ mm.',
      [S.write(e4), S.indicate(sec, { delay: 0.8 })]);
    S.step('Thử với ô khác: nhịp 3000 chỉ cần $n = ' + n2 + '$ dầm giữa; nhịp 4000 cần $n = ' + n3 + '$, bước ' + f(4000 / (n3 + 1), 0) + ' mm.',
      [S.write(x1l), S.write(x2l, { delay: 1 }), S.write(x3l, { delay: 2 })]);
    S.step('Tóm lại: dầm chính nối cột và đỡ dầm phụ; số dầm phụ trong ô là $n = \\lceil d_y / s \\rceil - 1$.',
      [S.indicate(e2, { dur: 1.2 }), S.indicate(main, { delay: 0.4 })], { wait: 1.5 });
  }
});
