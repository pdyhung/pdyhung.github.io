/* Hoạt hình ch10 bài 1: dầm ngàm – gối di động. Bỏ gối thừa B → hệ cơ bản võng Δ1P → đặt X1 = 1 cho δ11 →
   tăng dần X1 tới khi đầu B trở về gối: δ11·X1 + Δ1P = 0 */
GeoAnim.register('ch10_bo_lien_ket', {
  bbox: [-8, 4.6, 8, -4.4],
  build: function (S, K) {
    var x0 = -6.5, Lv = 10, yb = 1.6, A = 1.7, xB = x0 + Lv;
    var tw = S.value(0), tx = S.value(0), tf = S.value(0);   // tw: tải w đặt vào; tx: phần X1 (0 → X1 thật); tf: X1 = 1 riêng
    function vw(s) { return -s * s * (6 - 4 * s + s * s) / 3; }
    function vx(s) { return s * s * (3 - s) / 2; }
    function curve(f) { var p = []; for (var i = 0; i <= 50; i++) { var s = i / 50; p.push([x0 + Lv * s, yb + A * f(s)]); } return p; }
    var wall = S.segment([x0, yb - 1.2], [x0, yb + 1.2], { color: K.white, width: 4 });
    var hat = [];
    for (var i = 0; i < 6; i++) hat.push(S.segment([x0, yb - 1.0 + i * 0.4], [x0 - 0.4, yb - 1.3 + i * 0.4], { color: K.grey, width: 1.5 }));
    var beam0 = S.segment([x0, yb], [xB, yb], { color: K.grey, width: 2, dash: 6 });
    var beam = S.path(function () { return curve(function (s) { return tw.s.v * vw(s) + tx.s.v * vx(s) + tf.s.v * vx(s) * 0.55; }); }, { color: K.white, width: 4 });
    var sup = S.polygon([[xB, yb], [xB - 0.4, yb - 0.7], [xB + 0.4, yb - 0.7]], { color: K.white, width: 2 });
    var supG = S.polygon([[xB, yb], [xB - 0.4, yb - 0.7], [xB + 0.4, yb - 0.7]], { color: K.grey, width: 2, dash: 5 });
    var lA = S.tex([x0 - 0.7, yb + 1.5], 'A', { size: 0.85 }), lB = S.tex([xB + 0.7, yb + 0.6], 'B', { size: 0.85 });
    var wl = [];
    for (i = 0; i <= 10; i++) (function (s) { wl.push(S.arrow(function () { var y = yb + A * (tw.s.v * vw(s) + tx.s.v * vx(s)); return [x0 + Lv * s, y + 1.1]; }, function () { var y = yb + A * (tw.s.v * vw(s) + tx.s.v * vx(s)); return [x0 + Lv * s, y + 0.15]; }, { color: K.red, width: 2 })); })(i / 10);
    var lw = S.tex([x0 + Lv * 0.5, yb + 1.55], 'w', { color: K.red, size: 0.9 });
    var d1 = S.segment([xB + 0.9, yb], [xB + 0.9, yb - A], { color: K.yellow, width: 3, arrow: true });
    var ld1 = S.tex([xB + 2.1, yb - A * 0.5], '\\Delta_{1P}', { color: K.yellow, size: 0.85 });
    var X1 = S.arrow(function () { return [xB, yb + A * (tw.s.v * vw(1) + tx.s.v + tf.s.v * 0.55) - 1.5]; }, function () { return [xB, yb + A * (tw.s.v * vw(1) + tx.s.v + tf.s.v * 0.55) - 0.12]; }, { color: K.orange, width: 3.5 });
    var lX = S.tex(function () { return [xB - 0.9, yb + A * (tw.s.v * vw(1) + tx.s.v + tf.s.v * 0.55) - 1.0]; }, 'X_1', { color: K.orange, size: 0.9 });
    var d11 = S.segment([xB + 0.9, yb], [xB + 0.9, yb + A * 0.55], { color: K.teal, width: 3, arrow: true });
    var ld11 = S.tex([xB + 1.9, yb + A * 0.3], '\\delta_{11}', { color: K.teal, size: 0.85 });
    var eq = S.tex([1.5, -2.2], '\\delta_{11} X_1 + \\Delta_{1P} = 0', { color: K.white, size: 1 });
    var res = S.tex([1.5, -3.5], 'X_1 = -\\frac{\\Delta_{1P}}{\\delta_{11}} = \\frac{wL^4/8EI}{L^3/3EI} = \\frac{3wL}{8}', { color: K.green, size: 0.9 });
    var tag = S.text([-3.5, -2.2], 'Hệ cơ bản: công xôn', { color: K.muted, size: 0.75 });
    S.step('Dầm $AB$ ngàm tại $A$, gối di động tại $B$, chịu tải đều $w$. Có bốn thành phần phản lực mà chỉ ba phương trình cân bằng: hệ siêu tĩnh bậc một.',
      [S.create([wall, beam]), S.create(hat, { delay: 0.2 }), S.create(sup, { delay: 0.4 }), S.write([lA, lB], { delay: 0.5 }), S.lag(S.create(wl, { dur: 0.4 }), 0.05, 0.8), S.write(lw, { delay: 1.2 })]);
    S.step('Chọn gối $B$ là liên kết thừa. Bỏ nó đi, ta được hệ cơ bản tĩnh định: một công xôn.',
      [S.fadeOut(sup, { dur: 0.6 }), S.fadeIn(supG, { delay: 0.3 }), S.write(tag, { delay: 0.4 }), S.show(beam0, { delay: 0.2 })]);
    S.step('Để tải $w$ tác dụng lên hệ cơ bản: đầu $B$ võng xuống một đoạn $\\Delta_{1P}$, điều mà gối thật không cho phép.',
      [S.set(tw, { v: 1 }, { dur: 2 }), S.create(d1, { delay: 1.6 }), S.write(ld1, { delay: 1.9 })]);
    S.step('Riêng một lực đơn vị $X_1 = 1$ đặt tại $B$, hướng lên, làm đầu $B$ đi lên $\\delta_{11}$. Hai số này tính bằng nhân biểu đồ.',
      [S.set(tw, { v: 0 }, { dur: 1 }), S.fadeOut([d1, ld1].concat(wl, [lw]), { dur: 0.6 }), S.set(tf, { v: 1 }, { dur: 1.2, delay: 0.8 }), S.create(X1, { delay: 1.2 }), S.write(lX, { delay: 1.4 }), S.create(d11, { delay: 1.8 }), S.write(ld11, { delay: 2 })]);
    S.step('Đặt lại tải $w$ và tăng dần $X_1$. Chuyển vị của $B$ là $\\Delta_{1P} + \\delta_{11}X_1$; ta dừng khi nó bằng 0, đúng như gối thật.',
      [S.fadeOut([d11, ld11], { dur: 0.5 }), S.set(tf, { v: 0 }, { dur: 0.8 }), S.set(tw, { v: 1 }, { dur: 1, delay: 0.3 }), S.fadeIn(wl.concat([lw]), { delay: 0.3 }), S.set(tx, { v: 1 }, { dur: 2.6, delay: 1.4 }), S.write(eq, { delay: 2.2 })]);
    S.step('Phương trình chính tắc cho $X_1 = 3wL/8$, chính là phản lực gối $B$. Có $X_1$ rồi, mọi nội lực tính như hệ tĩnh định: $M = M_P + X_1\\bar m_1$.',
      [S.fadeOut(supG, { dur: 0.3 }), S.fadeIn(sup, { delay: 0.2 }), S.write(res, { delay: 0.5 }), S.indicate(res, { delay: 1.8 })], { wait: 1.5 });
  }
});
