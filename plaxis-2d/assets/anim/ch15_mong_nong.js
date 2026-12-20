/* Cơ cấu phá hoại dưới móng băng và ba số hạng của qu (c = 10, φ = 25°, γ = 18, B = 2, Df = 1: cùng số với Ví dụ 1) */
GeoAnim.register('ch15_mong_nong', {
  bbox: [-9, 4.6, 9, -6.4],
  build: function (S, K) {
    var phi = 25 * Math.PI / 180, Nq = Math.exp(Math.PI * Math.tan(phi)) * Math.pow(Math.tan(Math.PI / 4 + phi / 2), 2), Nc = (Nq - 1) / Math.tan(phi), Ng = 2 * (Nq + 1) * Math.tan(phi);
    var tc = 10 * Nc, tq = 18 * Nq, tg = 0.5 * 18 * 2 * Ng, qu = tc + tq + tg, f = function (x) { return S.fmt(x, 0); };
    var soil = S.polygon([[-9, 0], [9, 0], [9, -4.6], [-9, -4.6]], { color: K.orange, fill: K.orange, fillOpacity: 0.16, width: 1.5 });
    var foot = S.polygon([[-2, 0], [2, 0], [2, 0.5], [-2, 0.5]], { color: K.grey, fill: K.grey, fillOpacity: 0.55, width: 2 });
    var load = S.arrow([0, 3.2], [0, 0.6], { color: K.red, width: 4 }), pl = S.tex([1.5, 2.6], 'p', { color: K.red, size: 1.3 });
    var wedge = S.polygon([[-2, 0], [2, 0], [0, -1.7]], { color: K.purple, fill: K.purple, fillOpacity: 0.4, width: 3 });
    var L = S.polyline([[0, -1.7], [-2.5, -1.45], [-4.4, -0.8], [-6, 0]], { color: K.green, width: 4 }), Rr = S.polyline([[0, -1.7], [2.5, -1.45], [4.4, -0.8], [6, 0]], { color: K.green, width: 4 });
    var up1 = S.arrow([-5.2, 0.1], [-5.2, 1.1], { color: K.yellow, width: 3 }), up2 = S.arrow([5.2, 0.1], [5.2, 1.1], { color: K.yellow, width: 3 });
    var sur1 = S.arrow([-7.8, 1.6], [-7.8, 0.15], { color: K.blue, width: 3 }), sur2 = S.arrow([-6.6, 1.6], [-6.6, 0.15], { color: K.blue, width: 3 }), sur3 = S.arrow([6.6, 1.6], [6.6, 0.15], { color: K.blue, width: 3 }), sur4 = S.arrow([7.8, 1.6], [7.8, 0.15], { color: K.blue, width: 3 });
    var tq1 = S.tex([-7.2, 2.4], 'q = \\gamma D_f', { color: K.blue, size: 1 });
    var t1 = S.tex([-3.6, -2.8], 'c\\,N_c = ' + f(tc), { color: K.green, size: 1.1 }), t2 = S.tex([5, 3.2], 'q\\,N_q = ' + f(tq), { color: K.blue, size: 1.1 }), t3 = S.tex([0.2, -2.7], '\\tfrac12\\gamma B N_\\gamma = ' + f(tg), { color: K.purple, size: 1.1 });
    var eq = S.tex([0, -5.4], 'q_u = ' + f(tc) + ' + ' + f(tq) + ' + ' + f(tg) + ' = ' + f(qu) + '\\ \\mathrm{kN/m^2}', { color: K.yellow, size: 1.15 });
    S.step('Móng băng đặt trên đất, chịu áp lực $p$. Hình vẽ minh họa, không đúng tỉ lệ.', [S.create(soil), S.create(foot, { delay: 0.5 }), S.create(load, { delay: 1 }), S.write(pl, { delay: 1.3 })]);
    S.step('Tăng $p$ dần. Đất ngay dưới móng bị ép thành một <b>nêm</b> đi xuống cùng móng.', [S.create(wedge), S.indicate(load, { delay: 0.8 })]);
    S.step('Nêm đẩy đất hai bên theo các mặt trượt cong, từ đáy nêm lên mặt đất.', [S.create([L, Rr], { dur: 1.6 })]);
    S.step('Đất hai bên <b>trồi lên</b>: đó là lúc nền phá hoại. Tải lúc này chính là sức chịu tải $q_u$.', [S.create([up1, up2], { dur: 1 })]);
    S.step('Nguồn chống thứ nhất: <b>lực dính</b> dọc mặt trượt. Đất có $c$ lớn thì mặt trượt khó trượt hơn.', [S.indicate([L, Rr], { color: K.green }), S.write(t1, { delay: 0.5 })]);
    S.step('Nguồn thứ hai: đất nằm cạnh móng ở độ sâu $D_f$ đè lên, như một <b>tải chống trồi</b> $q = \\gamma D_f$.', [S.create([sur1, sur2, sur3, sur4]), S.write(tq1, { delay: 0.4 }), S.write(t2, { delay: 0.8 })]);
    S.step('Nguồn thứ ba: <b>trọng lượng đất</b> trong nêm và vùng trượt. Móng càng rộng, nêm càng lớn, số hạng này tăng theo $B$.', [S.indicate(wedge, { color: K.purple }), S.write(t3, { delay: 0.5 })]);
    S.step('Cộng ba nguồn lại: ví dụ $B = 2$ m, $c = 10$, $\\varphi = 25^\\circ$, $\\gamma = 18$ kN/m³ cho $q_u$ cỡ 595 kN/m².', [S.write(eq), S.indicate(eq, { delay: 1.2 })], { wait: 1 });
  }
});
