/* Hoạt hình ch11 bài 1: chồng chất bốn trạng thái để có phương trình góc xoay – độ võng */
GeoAnim.register('ch11_chong_chat', {
  bbox: [-8, 4.6, 8, -4.6],
  build: function (S, K) {
    var x0 = -5, x1 = 5, y0 = 2.2, Lv = x1 - x0;
    /* đường đàn hồi (đơn vị vẽ): góc đầu t1, t2 (rad vẽ), lún đầu phải d, tải đều q (độ võng giữa nhịp) */
    function curve(t1, t2, d, q) {
      var pts = [];
      for (var i = 0; i <= 60; i++) {
        var s = i / 60, s2 = s * s, s3 = s2 * s;
        var v = Lv * t1 * (s - 2 * s2 + s3) + d * (3 * s2 - 2 * s3) + Lv * t2 * (-s2 + s3) - 16 * q * s2 * (1 - s) * (1 - s);
        pts.push([x0 + Lv * s, y0 + v]);
      }
      return pts;
    }
    var beam = S.path(curve(0, 0, 0, 0), { color: K.white, width: 4 });
    var wallA = S.path([[x0, y0 - 1], [x0, y0 + 1]], { color: K.grey, width: 3 });
    var wallB = S.path([[x1, y0 - 1], [x1, y0 + 1]], { color: K.grey, width: 3 });
    var lA = S.tex([x0 - 0.5, y0 + 1.3], 'A'), lB = S.tex([x1 + 0.5, y0 + 1.3], 'B');
    var load = [];
    for (var i = 0; i <= 8; i++) { var xx = x0 + 0.6 + (Lv - 1.2) * i / 8; load.push(S.arrow([xx, y0 + 1.6], [xx, y0 + 0.3], { color: K.red, width: 2 })); }
    var lw = S.tex([0, y0 + 2], 'w', { color: K.red });
    /* mũi tên mômen ở hai đầu: ngược chiều kim đồng hồ ở A, cùng chiều ở B (chiều thực của mômen ngàm) */
    var mA = S.arc([x0, y0], 0.75, -60, 200, { color: K.yellow, width: 3, arrow: true });
    var mB = S.arc([x1, y0], 0.75, 240, -20, { color: K.yellow, width: 3, arrow: true });
    var tA = S.tex([x0 + 0.2, y0 - 1.5], 'M^F_{AB}', { color: K.yellow, size: 0.9 });
    var tB = S.tex([x1 - 0.2, y0 - 1.5], 'M^F_{BA}', { color: K.yellow, size: 0.9 });
    var rowY = -1.4;
    var f1 = S.tex([0, rowY], 'M_{AB} = M^F_{AB}', { size: 1.05 });
    var f2 = S.tex([0, rowY], 'M_{AB} = M^F_{AB} + \\dfrac{4EI}{L}\\theta_A', { size: 1.05 });
    var f3 = S.tex([0, rowY], 'M_{AB} = M^F_{AB} + \\dfrac{4EI}{L}\\theta_A + \\dfrac{2EI}{L}\\theta_B', { size: 1.05 });
    var f4 = S.tex([0, rowY], 'M_{AB} = M^F_{AB} + \\dfrac{4EI}{L}\\theta_A + \\dfrac{2EI}{L}\\theta_B - \\dfrac{6EI}{L}\\psi', { size: 1.05 });
    var f5 = S.tex([0, -3.2], 'M_{AB} = 2EK\\,(2\\theta_A + \\theta_B - 3\\psi) + M^F_{AB},\\quad K = I/L', { size: 1.1, color: K.yellow });
    var arcA = S.arc([x0, y0], 1.6, 0, 22, { color: K.teal, width: 2.5, arrow: true });
    var ltA = S.tex([x0 + 2, y0 + 0.7], '\\theta_A', { color: K.teal, size: 0.9 });
    var arcB = S.arc([x1, y0], 1.6, 180, 202, { color: K.teal, width: 2.5, arrow: true });
    var ltB = S.tex([x1 - 2, y0 - 0.9], '\\theta_B', { color: K.teal, size: 0.9 });
    var chord = S.path([[x0, y0], [x1, y0 + 1.2]], { color: K.orange, width: 2, dash: 6 });
    var lpsi = S.tex([0.6, y0 + 1.55], '\\psi = \\Delta/L', { color: K.orange, size: 0.85 });
    var dl = S.path([[x1 + 0.9, y0], [x1 + 0.9, y0 + 1.2]], { color: K.orange, width: 2 });
    var ld = S.tex([x1 + 1.5, y0 + 0.6], '\\Delta', { color: K.orange, size: 0.85 });

    S.step('Thanh $AB$ trong kết cấu: tách riêng ra. Trước hết giữ chặt hai đầu (ngàm) rồi đặt tải $w$. Mômen ở hai đầu lúc này là <b>mômen ngàm</b> $M^F_{AB}$, $M^F_{BA}$, tra bảng.',
      [S.create([beam, wallA, wallB]), S.write([lA, lB], { delay: 0.3 }), S.lag(S.create(load.concat([lw])), 0.05, 0.6),
       S.transform(beam, curve(0, 0, 0, 0.05), { delay: 1.2 }), S.create([mA, mB], { delay: 1.6 }), S.write([tA, tB], { delay: 1.9 }), S.write(f1, { delay: 2.3 })]);
    S.step('Từ đây tải đã nằm trong mômen ngàm. Thả đầu $A$ cho xoay một góc $\\theta_A$ (ngược chiều kim đồng hồ), đầu $B$ vẫn ngàm. Muốn vậy phải đặt ở $A$ mômen $4EI\\theta_A/L$, và ngàm $B$ nhận $2EI\\theta_A/L$.',
      [S.fadeOut(wallA), S.fadeOut(load.concat([lw])), S.transform(beam, curve(0.12, 0, 0, 0.05)), S.create(arcA, { delay: 0.6 }), S.write(ltA, { delay: 0.8 }), S.retex(f1, f2.s.tex, { delay: 1 })]);
    S.step('Tương tự, cho đầu $B$ xoay $\\theta_B$: đầu $A$ có thêm $2EI\\theta_B/L$. Hệ số truyền giữa hai đầu là một nửa.',
      [S.fadeOut(wallB), S.transform(beam, curve(0.12, 0.12, 0, 0.05)), S.create(arcB, { delay: 0.6 }), S.write(ltB, { delay: 0.8 }), S.retex(f1, f3.s.tex, { delay: 1 })]);
    S.step('Cuối cùng, đầu $B$ dịch chuyển lên một đoạn $\\Delta$ (vuông góc với thanh): dây cung quay ngược chiều kim đồng hồ một góc $\\psi = \\Delta/L$. Riêng chuyển vị này cần mômen $-6EI\\psi/L$ ở mỗi đầu.',
      [S.transform(beam, curve(0.12, 0.12, 1.2, 0.05)), S.create([chord, dl], { delay: 0.6 }), S.write([lpsi, ld], { delay: 0.9 }), S.retex(f1, f4.s.tex, { delay: 1.1 })]);
    S.step('Cộng bốn trạng thái và đặt $K = I/L$, ta được phương trình góc xoay – độ võng. Đổi vai $A$, $B$ cho nhau sẽ có $M_{BA}$.',
      [S.indicate(f1), S.write(f5, { delay: 0.6 })], { wait: 1.5 });
  }
});
