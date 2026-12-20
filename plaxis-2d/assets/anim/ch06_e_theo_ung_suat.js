/* E phụ thuộc ứng suất: E = E_ref·((c·cosφ + σ3'·sinφ)/(c·cosφ + p_ref·sinφ))^m, ba giá trị m. Số tính bằng JS. */
GeoAnim.register('ch06_e_theo_ung_suat', {
  bbox: [-2.8, 14.6, 13.6, -2.6],
  build: function (S, K) {
    var D = Math.PI / 180, c = 1, phi = 30, sn = Math.sin(phi * D), cs = Math.cos(phi * D), Eref = 30000;
    var E = function (s, m) { return Eref * Math.pow((c * cs + s * sn) / (c * cs + 100 * sn), m); }, X = function (s) { return s / 40; }, Y = function (v) { return v / 10000; };
    var nf = function (v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); };
    var ax = S.arrow([0, 0], [11.2, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 13.6], { color: K.grey, width: 2 });
    var tx = S.tex([12.0, -0.8], "\\sigma_3'", { color: K.grey }), ty = S.tex([1.3, 13.8], 'E', { color: K.grey });
    var cur = function (m, col) { return S.graph(function (x) { return Y(E(x * 40, m)); }, 0.02, 10.2, { color: col, width: 4 }); };
    var c0 = cur(0, K.grey), c5 = cur(0.5, K.blue), c1 = cur(1, K.orange);
    var t0 = S.tex([2.2, Y(Eref) + 0.9], 'm=0', { color: K.grey }), t5 = S.tex([10.6, Y(E(400, 0.5)) + 0.9], 'm=0{,}5', { color: K.blue }), t1 = S.tex([9.4, Y(E(400, 1)) + 0.3], 'm=1', { color: K.orange });
    var pr = S.segment([X(100), 0], [X(100), Y(Eref)], { color: K.yellow, dash: 6, width: 2 }), pp = S.point([X(100), Y(Eref)], { color: K.yellow, r: 7 }), tp = S.tex([X(100), -1.0], 'p_{ref}', { color: K.yellow });
    var tE = S.tex([X(100) + 0.2, Y(Eref) - 1.4], 'E_{ref}=' + nf(Eref), { color: K.yellow, size: 0.95, anchor: 'left' });
    var a1 = S.segment([X(25), 0], [X(25), Y(E(25, 0.5))], { color: K.blue, dash: 6 }), a2 = S.segment([X(400), 0], [X(400), Y(E(400, 0.5))], { color: K.blue, dash: 6 });
    var d1 = S.point([X(25), Y(E(25, 0.5))], { color: K.blue, r: 6 }), d2 = S.point([X(400), Y(E(400, 0.5))], { color: K.blue, r: 6 });
    var t25 = S.tex([X(25) + 0.2, Y(E(25, 0.5)) - 1.2], nf(E(25, 0.5)), { color: K.blue, size: 0.95, anchor: 'left' }), t400 = S.tex([X(400) - 0.3, Y(E(400, 0.5)) - 1.2], nf(E(400, 0.5)), { color: K.blue, size: 0.95, anchor: 'right' });
    var eq = S.tex([6.0, -2.0], "E_{50}=E_{50}^{ref}\\left(\\dfrac{c\\cos\\varphi+\\sigma_3'\\sin\\varphi}{c\\cos\\varphi+p_{ref}\\sin\\varphi}\\right)^m", { color: K.yellow, size: 0.9 });
    S.step('Trục ngang là ứng suất hữu hiệu $\\sigma_3\'$, trục đứng là độ cứng $E$. Đất cát, $c\' = 1$, $\\varphi\' = 30°$.', [S.create([ax, ay]), S.write([tx, ty], { delay: 0.5 })]);
    S.step('Mohr–Coulomb coi $E$ không đổi ($m = 0$): một đường nằm ngang, dù đất ở độ sâu 2 m hay 20 m.', [S.create(c0, { dur: 1.6 }), S.write(t0, { delay: 1.2 })]);
    S.step('Áp lực tham chiếu $p_{ref} = 100$ kN/m²: tại đó mọi đường đều đi qua $E^{ref}$. Đây là <b>cách định nghĩa</b> thông số $E^{ref}$.', [S.create(pr), S.create(pp, { delay: 0.5 }), S.write([tp, tE], { delay: 0.8 })]);
    S.step('Cát dùng $m \\approx 0{,}5$: ứng suất lớn gấp đôi thì độ cứng tăng khoảng $\\sqrt{2} \\approx 1{,}4$ lần.', [S.create(c5, { dur: 2 }), S.write(t5, { delay: 1.8 })]);
    S.step('Sét mềm dùng $m$ gần 1: độ cứng tỉ lệ gần thuận với ứng suất, đường cong gần thẳng.', [S.create(c1, { dur: 2 }), S.write(t1, { delay: 1.8 })]);
    S.step('Đọc đường $m = 0{,}5$: ở $\\sigma_3\' = 25$ chỉ $' + nf(E(25, 0.5)) + '$, ở $\\sigma_3\' = 400$ lên tới $' + nf(E(400, 0.5)) + '$ kN/m², chênh ' + (E(400, 0.5) / E(25, 0.5)).toFixed(1).replace('.', ',') + ' lần.', [S.create([a1, a2]), S.create([d1, d2], { delay: 0.5 }), S.write([t25, t400], { delay: 0.8 })]);
    S.step('Trong hố đào, đất sâu bị nén nhiều nên cứng hơn; đất ngay sát mặt rất mềm. Mô hình HS tự có tính chất này, MC phải gán tay từng lớp.', [S.indicate([c5, d2])]);
    S.step('Công thức đầy đủ (cùng dạng cho $E_{ur}$; $E_{oed}$ dùng $\\sigma_1\'$ thay cho $\\sigma_3\'$).', [S.write(eq), S.indicate(eq, { delay: 1 })], { wait: 1 });
  }
});
