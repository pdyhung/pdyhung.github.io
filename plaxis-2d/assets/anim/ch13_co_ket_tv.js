/* Lớp á sét của Đồ án 2: áp lực nước thừa tiêu tán theo Tv, hai mặt thoát nước; Tv = 1 là vài tuần */
GeoAnim.register('ch13_co_ket_tv', {
  bbox: [-5, 2.2, 11, -8],
  build: function (S, K) {
    var D = window.DA2W, l = D.layers[3], cv = D.cv(l.k, l.E, l.nu), Hd = l.h / 2, t1 = Hd * Hd / cv, t1m = l.h * l.h / cv, sy = 0.6;
    function uz(z, Tv) { var Z = Math.min(z, l.h - z) / Hd, s = 0, m, M; for (m = 0; m < 160; m++) { M = Math.PI * (2 * m + 1) / 2; s += 2 / M * Math.sin(M * Z) * Math.exp(-M * M * Tv); } return Math.max(0, s); }
    var tv = S.value(0.0005);
    var layer = S.polygon([[-4.2, 0], [-0.8, 0], [-0.8, -l.h * sy], [-4.2, -l.h * sy]], { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 2 });
    var tl = S.tex([-2.5, -3], '\\text{á sét}', { color: K.orange, size: 0.9 }), th = S.tex([-2.5, -3.9], '10\\ \\mathrm{m}', { color: K.orange, size: 0.9 });
    var aU = S.arrow([-2.5, 0.2], [-2.5, 1.6], { color: K.blue, width: 4 }), aD = S.arrow([-2.5, -l.h * sy - 0.2], [-2.5, -l.h * sy - 1.6], { color: K.blue, width: 4 });
    var ax = S.arrow([0, 0], [9.2, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, -l.h * sy - 0.4], { color: K.grey, width: 2 });
    var tx = S.tex([9.8, 0], 'u/u_0', { color: K.muted, size: 0.9 }), t8 = S.tex([8, 0.7], '1', { color: K.muted, size: 0.8 });
    var iso = S.polyline(function () { var a = [], i; for (i = 0; i <= 50; i++) { var z = l.h * i / 50; a.push([8 * uz(z, tv.s.v), -z * sy]); } return a; }, { color: K.yellow, width: 4 });
    var lab = S.tex([2.2, 1.4], function () { return 'T_v=' + S.fmt(tv.s.v < 0.001 ? 0 : tv.s.v, 2) + '\\ ;\\ t=' + S.fmt(tv.s.v * t1, 1) + '\\ \\text{ngày}'; }, { color: K.green, size: 0.95, anchor: 'left' });
    var tail = S.tex([3.2, -6.9], 'T_v=1:\\ ' + S.fmt(t1, 1) + '\\ \\text{ngày (2 mặt)};\\ ' + S.fmt(t1m, 0) + '\\ \\text{ngày (1 mặt)}', { color: K.yellow, size: 0.9 });
    var tail2 = S.tex([3.2, -7.7], '\\approx ' + S.fmt(t1 / 7, 1) + '\\ \\text{đến}\\ ' + S.fmt(t1m / 7, 1) + '\\ \\text{tuần}', { color: K.yellow, size: 0.9 });
    S.step('Lớp á sét dày 10 m, nằm giữa hai lớp cát. Nước trong sét thoát lên cát trên và xuống cát dưới: <b>hai mặt thoát nước</b>, đường thoát dài nhất $H_{dr} = 5$ m.', [S.fadeIn(layer), S.write([tl, th], { delay: 0.4 }), S.create([aU, aD], { delay: 0.8 })]);
    S.step('Đào hố làm đất bị dỡ tải nhanh, trong sét xuất hiện <b>áp lực nước thừa</b> $u_0$ (vẽ chuẩn hóa $u/u_0 = 1$ ở mọi độ sâu, trừ hai mặt thoát nước).', [S.create([ax, ay]), S.write([tx, t8], { delay: 0.4 }), S.show(iso), S.write(lab, { delay: 0.6 })]);
    S.step('Sau $T_v = 0{,}05$: chỉ lớp sát mặt thoát nước đã tiêu tán. Phần giữa lớp vẫn như lúc đầu, sét đang ở trạng thái <b>Undrained</b>.', [S.set(tv, { v: 0.05 }, { dur: 2 })]);
    S.step('Sau $T_v = 0{,}2$: vùng tiêu tán lan vào giữa lớp.', [S.set(tv, { v: 0.2 }, { dur: 2 })]);
    S.step('Sau $T_v = 0{,}5$: phần lớn áp lực nước thừa đã mất, nhưng giữa lớp còn dư.', [S.set(tv, { v: 0.5 }, { dur: 2 })]);
    S.step('Sau $T_v = 1$: áp lực nước thừa gần như hết, sét trở về trạng thái <b>Drained</b>.', [S.set(tv, { v: 1 }, { dur: 2 })]);
    S.step('Với số liệu của đồ án, $T_v = 1$ ứng với vài tuần. Mỗi đợt đào cũng cỡ vài tuần, nên sét ở trạng thái <b>trung gian</b>: hãy chạy cả hai cách (Undrained (A) và Drained) để biết khoảng dao động.', [S.write(tail), S.write(tail2, { delay: 0.7 }), S.indicate(tail, { delay: 1.4 })], { wait: 1 });
  }
});
