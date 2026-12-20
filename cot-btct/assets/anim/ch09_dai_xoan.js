/* Hoạt hình ch09 bài 1: cột tròn đai xoắn, vùng lõi bị bó, hàm lượng đai xoắn tối thiểu và lợi ích Pn,max, φ theo ACI 318-19 */
GeoAnim.register('ch09_dai_xoan', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var cx = -6.0, cy = 0.9, R = 2.25, Rc = R * 520 / 600, rs = R * (600 - 2 * 62.5) / 600;
    var sec = S.circle([cx, cy], R, { color: K.white, width: 2.5, fill: K.grey, fillOpacity: 0.12 });
    var core = S.circle([cx, cy], Rc, { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.28 });
    var ring = S.polygon(S.circlePts([cx, cy], R, 0, 2 * Math.PI, 96).concat(S.circlePts([cx, cy], Rc, 2 * Math.PI, 0, 96)), { color: K.red, width: 0, fill: K.red, fillOpacity: 0.35 });
    var bars = [];
    for (var i = 0; i < 8; i++) { var u = Math.PI / 2 + i * Math.PI / 4; bars.push(S.circle([cx + rs * Math.cos(u), cy + rs * Math.sin(u)], 0.13, { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 1 })); }
    var lD = S.tex([cx, cy - R - 0.45], 'D = 600\\ \\text{mm},\\ 8\\Phi 25', { color: K.white, size: 0.75 });
    var lC = S.tex([cx, cy + 0.15], 'A_{ch}', { color: K.blue, size: 0.9 });
    var lCov = S.tex([cx, cy + R + 0.4], '\\text{lớp bảo vệ bong ra}', { color: K.red, size: 0.7 });
    // mặt đứng
    var ex = -1.7, w = 1.35, y0 = -3.2, y1 = 4.0, p = 0.45, wc = w * 520 / 600;
    var col = S.polygon([[ex - w, y0], [ex + w, y0], [ex + w, y1], [ex - w, y1]], { color: K.white, width: 2.5, fill: K.grey, fillOpacity: 0.12 });
    var front = [], back = [];
    for (var y = y0; y < y1 - 0.01; y += p) {
      front.push(S.segment([ex - wc, y], [ex + wc, Math.min(y + p / 2, y1)], { color: K.blue, width: 2.2 }));
      if (y + p / 2 < y1) back.push(S.segment([ex + wc, y + p / 2], [ex - wc, Math.min(y + p, y1)], { color: K.blue, width: 1.2, dash: 5 }));
    }
    var dimS = S.segment([ex + w + 0.35, y0 + 4 * p], [ex + w + 0.35, y0 + 5 * p], { color: K.yellow, width: 2.5 });
    var lS = S.tex([ex + w + 0.6, y0 + 4.5 * p], 's', { color: K.yellow, size: 0.9, anchor: 'left' });
    var f1 = S.tex([4.6, 3.1], '\\rho_s \\ge 0{,}45\\left(\\dfrac{A_g}{A_{ch}} - 1\\right)\\dfrac{f\'_c}{f_{yt}}', { color: K.white, size: 0.85 });
    var f2 = S.tex([4.6, 1.6], '= 0{,}45\\,(1{,}331 - 1)\\,\\dfrac{30}{420} = 1{,}065\\%', { color: K.white, size: 0.75 });
    var f3 = S.tex([4.6, 0.5], 's \\le \\dfrac{4A_{sp}}{D_c\\,\\rho_s} = \\dfrac{4 \\cdot 78{,}5}{520 \\cdot 0{,}01065} = 56{,}7\\ \\text{mm}', { color: K.yellow, size: 0.75 });
    var r1 = S.tex([4.6, -1.0], '\\text{Đai thường: } 0{,}65 \\cdot 0{,}80\\,P_o = 4555\\ \\text{kN}', { color: K.orange, size: 0.75 });
    var r2 = S.tex([4.6, -2.0], '\\text{Đai xoắn: } 0{,}75 \\cdot 0{,}85\\,P_o = 5584\\ \\text{kN}', { color: K.green, size: 0.75 });
    var r3 = S.tex([4.6, -3.1], '\\text{Tăng khoảng } 23\\%', { color: K.green, size: 0.8 });
    S.step('Cột tròn đường kính 600 mm có tám thanh Φ25 đặt đều theo chu vi. Đai xoắn là một thanh thép uốn liên tục thành lò xo bao quanh cốt dọc.',
      [S.create(sec), S.create(bars, { delay: 0.5 }), S.write(lD, { delay: 0.9 }), S.create(col, { delay: 0.6 }), S.lag(S.create(front.concat(back), { dur: 0.4 }), 0.03, 1.0)], { wait: 0.4 });
    S.step('Bước xoắn $s$ là khoảng cách tim đến tim giữa hai vòng liền nhau. ACI yêu cầu khoảng hở giữa hai vòng từ 25 đến 75 mm.',
      [S.create(dimS), S.write(lS, { delay: 0.3 }), S.indicate(dimS, { delay: 0.6 })]);
    S.step('Khi cột gần phá hoại, lớp bê tông bảo vệ bên ngoài đai xoắn bong ra. Phần lõi bên trong, diện tích $A_{ch}$, bị đai xoắn ôm chặt nên vẫn chịu được ứng suất lớn.',
      [S.create(core), S.write(lC, { delay: 0.4 }), S.fadeIn(ring, { delay: 0.8 }), S.write(lCov, { delay: 1.0 })], { wait: 0.4 });
    S.step('Đai xoắn phải đủ dày để sức chịu của lõi bù được phần vỏ đã mất. Đó là ý nghĩa của hàm lượng đai xoắn tối thiểu $\\rho_s$.',
      [S.write(f1), S.write(f2, { delay: 1.3 })], { wait: 0.4 });
    S.step('Với đai Φ10 và đường kính lõi 520 mm, bước xoắn không được lớn hơn khoảng 57 mm. Chọn bước 55 mm, khoảng hở 45 mm, nằm trong khoảng cho phép.',
      [S.write(f3)], { wait: 0.4 });
    S.step('Đổi lại, ACI cho cột đai xoắn giới hạn $0{,}85P_o$ thay vì $0{,}80P_o$ và hệ số $\\phi = 0{,}75$ thay vì $0{,}65$. Sức chịu nén thiết kế lớn nhất tăng khoảng 23 phần trăm.',
      [S.write(r1), S.write(r2, { delay: 1.2 }), S.write(r3, { delay: 2.4 }), S.indicate(core, { delay: 2.6 })], { wait: 1.2 });
  }
});
