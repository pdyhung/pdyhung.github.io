/* Nền đắp trên sét yếu: u dư tiêu tán, lún tăng, đường cong U(Tv), bấc thấm, đắp giai đoạn (Δσ = 54, H = 8 m, Hdr = 4 m: Ví dụ 1) */
GeoAnim.register('ch15_nen_dap', {
  bbox: [-9, 5.4, 9, -6.6],
  build: function (S, K) {
    function U(T) { var s = 0, m, M; for (m = 0; m < 40; m++) { M = (2 * m + 1) * Math.PI / 2; s += 2 / (M * M) * Math.exp(-M * M * T); } return 1 - s; }
    var cv = 2e-4 * 1500 / 10, Hd = 4, t90 = 0.848 * Hd * Hd / cv, sinf = 54 * 8 / 1500 * 1000;
    var clay = S.polygon([[-8.6, 0], [-1.4, 0], [-1.4, -3.6], [-8.6, -3.6]], { color: K.orange, fill: K.orange, fillOpacity: 0.16, width: 1.5 });
    var sandT = S.polygon([[-8.6, 0.0], [-1.4, 0.0], [-1.4, -0.35], [-8.6, -0.35]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 0 });
    var sandB = S.polygon([[-8.6, -3.6], [-1.4, -3.6], [-1.4, -3.95], [-8.6, -3.95]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 0 });
    var emb = S.polygon([[-7.4, 0], [-6.1, 1.7], [-3.9, 1.7], [-2.6, 0]], { color: K.grey, fill: K.grey, fillOpacity: 0.5, width: 2.5 });
    var ar = S.arrow([-5, 3.5], [-5, 1.9], { color: K.red, width: 4 }), tds = S.tex([-3.1, 3.1], '\\Delta\\sigma=\\gamma h', { color: K.red, size: 1.05 });
    var tu = S.tex([-5, -1.6], 'u=\\Delta\\sigma', { color: K.blue, size: 1.2 }), tH = S.tex([-1.0, -1.8], 'H', { color: K.muted, size: 1 });
    var dz = S.value(0), tu2 = S.tex([-5, -1.6], 'u\\to 0', { color: K.blue, size: 1.2 });
    var settle = S.polyline(function () { var a = [], i, x; for (i = 0; i <= 40; i++) { x = -8.6 + 7.2 * i / 40; a.push([x, -dz.s.v * Math.exp(-Math.pow(x + 5, 2) / 5)]); } return a; }, { color: K.yellow, width: 4 });
    var w1 = S.arrow([-7, -3.2], [-7, -0.6], { color: K.blue, width: 3 }), w2 = S.arrow([-3, -3.2], [-3, -0.6], { color: K.blue, width: 3 }), w3 = S.arrow([-5, -2.8], [-5, -0.6], { color: K.blue, width: 3 });
    var ax = S.arrow([1.2, -5], [8.5, -5], { color: K.grey, width: 2 }), ay = S.arrow([1.2, -5], [1.2, 2.2], { color: K.grey, width: 2 });
    var gx = function (T) { return 1.2 + 6.8 * T / 1.2; }, gu = S.graph(function (x) { return -5 + 6.4 * U((x - 1.2) / 6.8 * 1.2); }, 1.25, 8, { color: K.blue, width: 4 });
    var tl = S.tex([2.2, 2.0], 'U=\\dfrac{s}{s_\\infty}', { color: K.blue, size: 1.05 }), tx = S.tex([8.2, -4.4], 'T_v', { color: K.grey, size: 1 });
    var p90 = S.point([gx(0.848), -5 + 6.4 * 0.9], { color: K.yellow, r: 6 }), l90 = S.segment([gx(0.848), -5], [gx(0.848), -5 + 6.4 * 0.9], { color: K.yellow, dash: 6, width: 2 });
    var t90t = S.tex([4.8, -5.8], 't_{90} = 0{,}848\\,H_{dr}^2/c_v = ' + S.fmt(t90, 0) + '\\ \\text{ngày}', { color: K.yellow, size: 1.0 });
    var drains = [-7, -6, -5, -4, -3].map(function (x) { return S.segment([x, -0.2], [x, -3.8], { color: K.teal, width: 3 }); });
    var hz = [S.arrow([-6.4, -1.5], [-6.9, -1.5], { color: K.blue, width: 3 }), S.arrow([-6.6, -1.5], [-6.1, -1.5], { color: K.blue, width: 3 })];
    var emb2 = S.polygon([[-6.6, 1.7], [-5.8, 3.1], [-4.2, 3.1], [-3.4, 1.7]], { color: K.grey, fill: K.grey, fillOpacity: 0.5, width: 2.5 }), t2 = S.text([-1.4, 3.3], 'lớp đắp thứ hai', { color: K.purple });
    S.step('Nền sét yếu dày $H$ kẹp giữa hai lớp cát. Nước trong lỗ rỗng đang cân bằng với mực nước ngầm.', [S.create([clay, sandT, sandB]), S.write(tH, { delay: 0.5 })]);
    S.step('Đắp nền: tải $\\Delta\\sigma = \\gamma h$ đặt xuống sét. Đắp nhanh hơn nước kịp thoát.', [S.create(emb), S.create(ar, { delay: 0.5 }), S.write(tds, { delay: 0.9 })]);
    S.step('Ngay lúc đó <b>nước gánh toàn bộ tải</b>: áp lực nước dư $u = \\Delta\\sigma$ và nền chưa lún.', [S.write(tu), S.indicate(tu, { delay: 0.8 })]);
    S.step('Nước thoát dần lên hai lớp cát, $u$ giảm, hạt đất gánh thêm tải và nền <b>lún dần</b> tới $s_\\infty = ' + S.fmt(sinf, 0) + '$ mm.', [S.fadeOut(tu), S.create([w1, w2, w3]), S.show(settle), S.write(tu2, { delay: 0.6 }), S.set(dz, { v: 0.9 }, { dur: 2.8 })]);
    S.step('Tiến độ chỉ phụ thuộc $T_v = c_v t/H_{dr}^2$. Đường cong $U(T_v)$: lúc đầu dốc, về sau thoải.', [S.fadeOut([w1, w2, w3]), S.create([ax, ay]), S.show(gu), S.write(tl, { delay: 0.5 }), S.write(tx, { delay: 0.6 })]);
    S.step('$U = 90\\,\\%$ ứng với $T_v = 0{,}848$. Với $c_v$ và $H_{dr}$ của ví dụ, đó là hơn 15 tháng.', [S.create(l90), S.create(p90, { delay: 0.5 }), S.write(t90t, { delay: 0.8 }), S.indicate(p90, { delay: 1.4 })]);
    S.step('<b>Bấc thấm</b> cho nước thoát <b>ngang</b> về bấc. Đường đi chỉ cỡ khoảng cách giữa các bấc nên nhanh hơn hàng chục lần.', [S.fadeOut(tu2), S.create(drains, { dur: 1.2 }), S.create(hz, { delay: 1 })]);
    S.step('Muốn đắp cao hơn thì <b>đắp theo giai đoạn</b>: đắp lớp 1, chờ cố kết cho sét cứng lên, rồi đắp lớp 2.', [S.fadeOut([ar, tds, hz[0], hz[1]]), S.create(emb2), S.write(t2, { delay: 0.5 }), S.indicate(emb2, { delay: 1 })], { wait: 1 });
  }
});
