/* Hoạt hình ch03 bài 3: đai xoắn bó lõi bê tông. Nở ngang → áp lực bó f2 = ρs·fyt/2 → lớp vỏ bong, lõi tăng cường độ → ρs,min = 0,45(Ag/Ach − 1)f'c/fyt; đường lực – co ngắn của cột đai thường và đai xoắn */
GeoAnim.register('ch03_dai_xoan', {
  bbox: [-8, 4.6, 8, -4.6],
  build: function (S, K) {
    // --- hình chiếu đứng cột tròn
    var xL = -6.9, xR = -4.1, xc = (xL + xR) / 2, yT = 3.0, yB = -3.4, cv = 0.32;
    var shell = S.polygon([[xL, yB], [xR, yB], [xR, yT], [xL, yT]], { color: K.white, fill: K.grey, fillOpacity: 0.25, width: 2 });
    var core = S.polygon([[xL + cv, yB], [xR - cv, yB], [xR - cv, yT], [xL + cv, yT]], { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 0 });
    var bars = [S.segment([xL + cv + 0.18, yB], [xL + cv + 0.18, yT], { color: K.blue, width: 3 }), S.segment([xR - cv - 0.18, yB], [xR - cv - 0.18, yT], { color: K.blue, width: 3 }),
      S.segment([xc, yB], [xc, yT], { color: K.blue, width: 2, dash: 4 })];
    var sp = [], p = 0.55, rr = (xR - xL) / 2 - cv;
    for (var i = 0; i <= 400; i++) { var y = yB + (yT - yB) * i / 400; sp.push([xc + rr * Math.cos(2 * Math.PI * (y - yB) / p), y]); }
    var spiral = S.polyline(sp, { color: K.orange, width: 2.2 });
    var Nar = S.arrow([xc, yT + 1.5], [xc, yT + 0.05], { color: K.red, width: 4 });
    var lN = S.tex([xc + 0.5, yT + 1.1], 'N', { color: K.red, size: 0.85 });
    var exp = [], conf = [];
    [-2, -0.6, 0.8, 2.2].forEach(function (y) {
      exp.push(S.arrow([xc - 0.4, y], [xL - 0.55, y], { color: K.yellow, width: 2.5 }), S.arrow([xc + 0.4, y], [xR + 0.55, y], { color: K.yellow, width: 2.5 }));
      conf.push(S.arrow([xL - 0.6, y + 0.25], [xL + cv - 0.02, y + 0.25], { color: K.orange, width: 2.5 }), S.arrow([xR + 0.6, y + 0.25], [xR - cv + 0.02, y + 0.25], { color: K.orange, width: 2.5 }));
    });
    var lexp = S.tex([xc, yB - 0.55], '\\text{bê tông nở ngang}', { color: K.yellow, size: 0.62 });
    var lconf = S.tex([xc, yB - 0.55], '\\text{đai xoắn ép lại: } f_2', { color: K.orange, size: 0.62 });
    // --- vật thể tự do nửa vòng xoắn (trên phải)
    var cx2 = 0.6, cy2 = 2.2, R2 = 1.3;
    var half = S.polyline(S.circlePts([cx2, cy2], R2, 0, Math.PI, 60), { color: K.orange, width: 3 });
    var cut = S.segment([cx2 - R2 - 0.3, cy2], [cx2 + R2 + 0.3, cy2], { color: K.grey, width: 1.5, dash: 4 });
    var pr = [];
    for (var j = 1; j < 8; j++) { var t = Math.PI * j / 8; pr.push(S.arrow([cx2 + (R2 + 0.55) * Math.cos(t), cy2 + (R2 + 0.55) * Math.sin(t)], [cx2 + (R2 + 0.08) * Math.cos(t), cy2 + (R2 + 0.08) * Math.sin(t)], { color: K.orange, width: 2 })); }
    var T1 = S.arrow([cx2 - R2, cy2], [cx2 - R2, cy2 - 1.1], { color: K.red, width: 3 }), T2 = S.arrow([cx2 + R2, cy2], [cx2 + R2, cy2 - 1.1], { color: K.red, width: 3 });
    var lT = S.tex([cx2 + R2 + 0.95, cy2 - 0.7], 'A_{sp} f_{yt}', { color: K.red, size: 0.65 });
    var eq1 = S.tex([4.9, 3.5], '2A_{sp} f_{yt} = f_2\\, D_{ch}\\, s', { color: K.white, size: 0.72 });
    var eq2 = S.tex([4.9, 2.6], 'f_2 = \\dfrac{\\rho_s f_{yt}}{2},\\quad \\rho_s = \\dfrac{4A_{sp}}{D_{ch}\\, s}', { color: K.white, size: 0.72 });
    var eq3 = S.tex([3.2, 0.2], '0{,}85 f\'_c (A_g - A_{ch}) \\approx 4{,}1 f_2 A_{ch}', { color: K.yellow, size: 0.72 });
    var eq4 = S.tex([3.2, -0.7], '\\Rightarrow\\ \\rho_s \\ge 0{,}45\\left(\\dfrac{A_g}{A_{ch}} - 1\\right)\\dfrac{f\'_c}{f_{yt}}', { color: K.green, size: 0.78 });
    // --- đồ thị lực – co ngắn (dưới phải)
    var gx0 = 0.2, gy0 = -4.2, gw = 6.6, gh = 2.6;
    var ax1 = S.arrow([gx0, gy0], [gx0 + gw + 0.3, gy0], { color: K.grey, width: 1.5 }), ax2 = S.arrow([gx0, gy0], [gx0, gy0 + gh + 0.3], { color: K.grey, width: 1.5 });
    var lax = S.tex([gx0 + gw + 0.1, gy0 + 0.3], '\\Delta', { color: K.grey, size: 0.6 }), lay = S.tex([gx0 + 0.35, gy0 + gh + 0.2], 'N', { color: K.grey, size: 0.6 });
    var tied = S.polyline([[gx0, gy0], [gx0 + 1.2, gy0 + gh * 0.85], [gx0 + 1.6, gy0 + gh * 0.9], [gx0 + 2.0, gy0 + gh * 0.45], [gx0 + 2.3, gy0 + gh * 0.15]], { color: K.blue, width: 3 });
    var spir = S.polyline([[gx0, gy0], [gx0 + 1.2, gy0 + gh * 0.85], [gx0 + 1.6, gy0 + gh * 0.9], [gx0 + 2.0, gy0 + gh * 0.78], [gx0 + 3.2, gy0 + gh * 0.84], [gx0 + 4.6, gy0 + gh * 0.9], [gx0 + 5.8, gy0 + gh * 0.82]], { color: K.orange, width: 3 });
    var lt = S.tex([gx0 + 2.75, gy0 + gh * 0.25], '\\text{đai thường}', { color: K.blue, size: 0.58 });
    var ls = S.tex([gx0 + 5.0, gy0 + gh * 0.6], '\\text{đai xoắn}', { color: K.orange, size: 0.58 });

    S.step('Cột tròn có cốt dọc và đai xoắn quấn liên tục ôm lấy lõi bê tông. Lớp bê tông bên ngoài đai xoắn là lớp vỏ bảo vệ.',
      [S.create(shell), S.create(core, { delay: 0.3 }), S.create(bars, { delay: 0.5 }), S.create(spiral, { delay: 0.8, dur: 1.6 }), S.create(Nar, { delay: 1.6 }), S.write(lN, { delay: 1.8 })], { wait: 0.4 });
    S.step('Khi bị nén dọc, bê tông co ngắn và nở ra theo phương ngang. Gần tới giới hạn, các vết nứt dọc làm độ nở ngang tăng nhanh.',
      [S.create(exp, { dur: 0.8 }), S.write(lexp, { delay: 0.6 })], { wait: 0.4 });
    S.step('Đai xoắn cản sự nở ngang đó: thép đai bị kéo và ép ngược vào lõi một áp lực ngang $f_2$. Bê tông bị bó ba chiều chịu nén tốt hơn nhiều.',
      [S.fadeOut(exp), S.fadeOut(lexp), S.create(conf, { delay: 0.4, dur: 0.8 }), S.write(lconf, { delay: 0.8 })], { wait: 0.4 });
    S.step('Cắt một nửa vòng xoắn có bước $s$. Áp lực $f_2$ trên đường kính lõi $D_{ch}$ cân bằng với hai lực kéo $A_{sp} f_{yt}$ ở hai đầu, cho $f_2 = \\rho_s f_{yt}/2$.',
      [S.create(half), S.create(cut, { delay: 0.2 }), S.create(pr, { delay: 0.5, dur: 0.8 }), S.create([T1, T2], { delay: 1.0 }), S.write(lT, { delay: 1.2 }), S.write(eq1, { delay: 1.5 }), S.write(eq2, { delay: 2.2 })], { wait: 0.6 });
    S.step('Ở tải lớn, lớp vỏ ngoài đai xoắn bong ra và mất khả năng chịu lực. Bù lại, lõi được bó tăng cường độ thêm khoảng 4,1 lần áp lực bó trên diện tích lõi.',
      [S.fadeOut(shell, { dur: 1.2 }), S.set(core, { fillOpacity: 0.5 }, { delay: 0.6 }), S.write(eq3, { delay: 1.0 })], { wait: 0.5 });
    S.step('Cho phần lõi bù đủ phần vỏ mất đi, ta được lượng đai xoắn tối thiểu. ACI 318-19 làm tròn hệ số lên 0,45.',
      [S.write(eq4), S.indicate(eq4, { delay: 1.2 })], { wait: 0.6 });
    S.step('Kết quả là hai kiểu phá hoại khác hẳn nhau: cột đai thường mất khả năng chịu lực đột ngột sau đỉnh, cột đai xoắn còn giữ tải qua biến dạng lớn. Vì vậy ACI cho cột đai xoắn $\\phi = 0{,}75$ và $0{,}85P_o$, so với $0{,}65$ và $0{,}80P_o$ của đai thường.',
      [S.create([ax1, ax2]), S.write([lax, lay], { delay: 0.3 }), S.create(tied, { delay: 0.5, dur: 1.4 }), S.write(lt, { delay: 1.6 }), S.create(spir, { delay: 1.8, dur: 2.0 }), S.write(ls, { delay: 3.2 })], { wait: 1.2 });
  }
});
