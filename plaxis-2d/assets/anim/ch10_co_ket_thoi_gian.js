/* Cố kết: áp lực nước lỗ rỗng dư tiêu tán theo thời gian (đường đẳng thời u/u0, thoát nước một mặt phía trên) */
GeoAnim.register('ch10_co_ket_thoi_gian', {
  bbox: [-4.6, 1.8, 10.4, -8.6],
  build: function (S, K) {
    var h = 6.2;
    function uz(Z, Tv) { var s = 0; for (var m = 0; m < 200; m++) { var M = Math.PI * (2 * m + 1) / 2, t = Math.exp(-M * M * Tv); s += 2 / M * Math.sin(M * Z) * t; if (t < 1e-12) break; } return s; }
    function U(Tv) { var s = 0; for (var m = 0; m < 200; m++) { var M = Math.PI * (2 * m + 1) / 2, t = Math.exp(-M * M * Tv); s += 2 / (M * M) * t; if (t < 1e-12) break; } return 1 - s; }
    var x0 = 1.5, w = 8;
    function prof(Tv) { var a = []; for (var i = 0; i <= 60; i++) { var Z = i / 60; a.push([x0 + w * (Tv <= 0 ? 1 : uz(Z, Tv)), -h * Z]); } return a; }
    var layer = S.polygon([[-4, 0], [-1.2, 0], [-1.2, -h], [-4, -h]], { color: K.orange, fill: K.orange, fillOpacity: 0.3 }), tl = S.text([-2.6, -h / 2], 'sét', { color: K.orange, size: 1 });
    var sand = S.polygon([[-4.4, 0.5], [-0.8, 0.5], [-0.8, 0], [-4.4, 0]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.3 }), ts = S.text([-2.6, 1.05], 'cát: thoát nước', { color: K.yellow, size: 0.8 });
    var imp = S.segment([-4.4, -h], [-0.8, -h], { color: K.white, width: 5 }), ti = S.text([-2.6, -h - 0.55], 'không thấm', { color: K.white, size: 0.8 });
    var ax = S.arrow([x0, 0], [x0 + w + 0.5, 0], { color: K.grey, width: 2 }), ay = S.arrow([x0, 0], [x0, -h - 0.4], { color: K.grey, width: 2 });
    var t1 = S.tex([x0 + w, 0.8], 'u/u_0 = 1', { color: K.muted, size: 0.85 }), t0 = S.tex([x0, 0.8], '0', { color: K.muted, size: 0.85 }), tz = S.text([x0 - 0.3, -h / 2], 'độ sâu $z$', { color: K.muted, size: 0.8, anchor: 'right' });
    var cs = [0, 0.05, 0.2, 0.5, 1.2], col = [K.white, K.blue, K.green, K.orange, K.purple], cv = cs.map(function (T, i) { return S.polyline(prof(T), { color: col[i], width: i ? 4 : 3, dash: i ? 0 : 8 }); });
    var tag = cs.map(function (T, i) { return S.tex([x0 + w * (T <= 0 ? 1 : uz(1, T)) + (i === 1 ? -0.2 : 0), -h - 0.6], i ? 'T_v = ' + S.fmt(T, T < 0.1 ? 2 : 1) : '', { color: col[i], size: 0.8 }); });
    var f1 = S.tex([6.2, -h - 1.7], 'T_v = \\dfrac{c_v\\,t}{H_{dr}^{2}}', { color: K.yellow, size: 1.05 }), f2 = S.tex([2.0, -h - 1.7], 'c_v = \\dfrac{k\\,E_{oed}}{\\gamma_w}', { color: K.teal, size: 1.05 });
    var ut = cs.map(function (T) { return S.tex([4.6, 0.95], 'U = ' + S.fmt(100 * U(T), 0) + '\\%', { color: K.yellow, size: 0.95 }); });
    S.step('Một lớp sét bão hòa nằm giữa lớp cát phía trên và đáy không thấm. Đào đất hoặc đặt tải làm áp lực nước lỗ rỗng tăng ngay một lượng $u_0$.', [S.fadeIn([layer, tl]), S.fadeIn([sand, ts], { delay: 0.4 }), S.create(imp, { delay: 0.6 }), S.fadeIn(ti, { delay: 0.8 })]);
    S.step('Ngay lúc đầu ($T_v = 0$), nước chưa kịp đi đâu: $u = u_0$ khắp lớp sét. Đây chính là trạng thái của giai đoạn Plastic, Undrained (A).', [S.create([ax, ay]), S.fadeIn([t0, t1, tz]), S.create(cv[0], { delay: 0.6 })]);
    S.step('Nước chỉ thoát qua mặt trên. Sau một thời gian ($T_v = 0{,}05$), phần sét sát mặt trên đã tiêu tán áp lực dư, phần sâu hầu như chưa đổi.', [S.create(cv[1], { dur: 1.5 }), S.fadeIn(tag[1], { delay: 1 }), S.fadeIn(ut[1], { delay: 1 })]);
    S.step('$T_v = 0{,}2$: vùng tiêu tán lan xuống sâu. Độ cố kết trung bình tăng, nhưng đáy lớp vẫn giữ áp lực dư lớn.', [S.fadeOut(ut[1]), S.create(cv[2], { dur: 1.5 }), S.fadeIn(tag[2], { delay: 1 }), S.fadeIn(ut[2], { delay: 1 })]);
    S.step('$T_v = 0{,}5$: đường cong dịch dần về trục. Mỗi giai đoạn Consolidation với một khoảng thời gian cho trước (time interval) dừng ở một đường như vậy.', [S.fadeOut(ut[2]), S.create(cv[3], { dur: 1.5 }), S.fadeIn(tag[3], { delay: 1 }), S.fadeIn(ut[3], { delay: 1 })]);
    S.step('$T_v = 1{,}2$: gần như hết áp lực dư, đất đã chuyển sang trạng thái thoát nước hoàn toàn (drained). Chờ lâu hơn không làm thay đổi kết quả.', [S.fadeOut(ut[3]), S.create(cv[4], { dur: 1.5 }), S.fadeIn(tag[4], { delay: 1 }), S.fadeIn(ut[4], { delay: 1 })]);
    S.step('Thời gian thực hiện được đổi sang $T_v$ nhờ $c_v$ và đường thoát nước $H_{dr}$: đất càng thấm tốt, lớp càng mỏng thì cố kết càng nhanh.', [S.fadeOut(ut[4]), S.write(f2), S.write(f1, { delay: 0.6 })], { wait: 1.2 });
  }
});
