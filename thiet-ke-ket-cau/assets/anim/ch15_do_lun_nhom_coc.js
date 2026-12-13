/* Hoạt hình ch15 bài 1: lún nhóm cọc bằng móng khối quy ước (TCVN 10304:2014 Phụ lục C) */
GeoAnim.register('ch15_do_lun_nhom_coc', {
  bbox: [-8, 4.6, 8, -5.4],
  build: function (S, K) {
    var cx = -3.5, vs = 0.27, ys = function (z) { return 3.2 - vs * z; };
    var Bw = 1.5, Dbun = 14.8, Lc = 18, llv = Lc - Dbun, phi = 14.4, N = 58.2, W = 200, E = 2121, g = 1.92, sb0 = 25;
    var al = phi / 4, Bqu = Bw + 2 * llv * Math.tan(al * Math.PI / 180);
    function K0c(z, b) {
      if (z <= 0) return 1;
      var m = b / 2 / z, n = m, t = m * m + n * n + 1;
      var A = 2 * m * n * Math.sqrt(t) / (m * m + n * n + m * m * n * n + 1), Bv = (m * m + n * n + 2) / t;
      return (A * Bv + Math.atan2(2 * m * n * Math.sqrt(t), t - m * m * n * n)) / Math.PI;
    }
    var stb = (N + W) / (Bqu * Bqu), rows = [], sb = sb0, Ssum = 0, stopI = -1, i;
    for (i = 0; i < 12; i++) {
      var sg = K0c(i, Bqu) * stb, lim = 0.2 * sb, Si = 0.8 * sg * 1 / E * 100;
      rows.push({ sg: sg, lim: lim, Si: Si });
      if (sg <= lim) { stopI = i; break; }
      Ssum += Si; sb += g;
    }
    var yt = ys(Lc), yb = ys(Dbun);
    var bun = S.polygon([[-7.6, ys(0)], [0.4, ys(0)], [0.4, yb], [-7.6, yb]], { color: K.muted, fill: K.muted, fillOpacity: 0.25, width: 1 });
    var tot = S.polygon([[-7.6, yb], [0.4, yb], [0.4, ys(24)], [-7.6, ys(24)]], { color: K.green, fill: K.green, fillOpacity: 0.12, width: 1 });
    var lb = S.text([-6.7, 1.0], 'bùn', { color: K.muted });
    var lt = S.text([-6.7, -2.2], 'đất tốt', { color: K.green });
    var cap = S.polygon([[cx - 0.75, ys(0)], [cx + 0.75, ys(0)], [cx + 0.75, ys(0) + 0.35], [cx - 0.75, ys(0) + 0.35]], { color: K.white, fill: K.white, fillOpacity: 0.3, width: 3 });
    var piles = [-0.55, 0, 0.55].map(function (d) { return S.segment([cx + d, ys(0)], [cx + d, yt], { color: K.white, width: 4 }); });
    var nA = S.arrow([cx, 4.35], [cx, ys(0) + 0.4], { color: K.red, width: 3 });
    var nL = S.tex([cx + 0.55, 4.1], 'N', { color: K.red });
    var brace = S.segment([cx + 1.25, yb], [cx + 1.25, yt], { color: K.teal, width: 2 });
    var bt1 = S.segment([cx + 1.15, yb], [cx + 1.35, yb], { color: K.teal, width: 2 });
    var bt2 = S.segment([cx + 1.15, yt], [cx + 1.35, yt], { color: K.teal, width: 2 });
    var blk = S.polygon([[cx - Bw / 2, yb], [cx + Bw / 2, yb], [cx + Bqu / 2, yt], [cx - Bqu / 2, yt]], { color: K.teal, fill: K.teal, fillOpacity: 0.22, width: 2.5, dash: 8 });
    var vr = S.segment([cx + Bw / 2, yb], [cx + Bw / 2, yt], { color: K.grey, dash: 5, width: 1.5 });
    var ang = S.angle([cx + Bw / 2, yt], [cx + Bw / 2, yb], [cx + Bqu / 2, yt], { r: 1.1, color: K.purple, width: 2.5, label: '\\alpha', fill: K.purple });
    var dim = S.segment([cx - Bqu / 2, yt - 0.2], [cx + Bqu / 2, yt - 0.2], { color: K.yellow, width: 3 });
    var dimL = S.tex([cx, yt - 0.5], 'B_{qu}', { color: K.yellow, size: 0.9 });
    var x0 = cx + 1.3, sc = 0.04, ds = [], bars = [], ticks = [];
    rows.forEach(function (r, k) {
      var a = yt - vs * k - 0.03, b = yt - vs * (k + 1) + 0.03, col = (k === stopI) ? K.red : K.blue;
      bars.push(S.polygon([[x0, a], [x0 + r.sg * sc, a], [x0 + r.sg * sc, b], [x0, b]], { color: col, fill: col, fillOpacity: 0.5, width: 1.5 }));
      ticks.push(S.segment([x0 + r.lim * sc, a], [x0 + r.lim * sc, b], { color: K.orange, width: 3 }));
    });
    var P = 'x';
    var t1 = S.tex([4.5, 3.6], 'l_{lv} = ' + Lc + ' - ' + S.fmt(Dbun, 1) + ' = ' + S.fmt(llv, 1) + '\\ \\text{m}', { color: K.teal, size: 0.9 });
    var t2 = S.tex([4.5, 2.6], '\\varphi_{tb} = ' + S.fmt(phi, 1) + '^\\circ \\Rightarrow \\alpha = \\dfrac{\\varphi_{tb}}{4} = ' + S.fmt(al, 1) + '^\\circ', { color: K.purple, size: 0.9 });
    var t3 = S.tex([4.5, 1.4], 'B_{qu} = B + 2 l_{lv}\\tan\\alpha = ' + S.fmt(Bqu, 2) + '\\ \\text{m}', { color: K.yellow, size: 0.9 });
    var t4 = S.tex([4.5, 0.2], '\\sigma_{tb} = \\dfrac{N + W}{B_{qu}^2} = \\dfrac{' + S.fmt(N, 1) + ' + ' + W + '}{' + S.fmt(Bqu, 2) + '^2} = ' + S.fmt(stb, 1), { color: K.red, size: 0.8 });
    var t5 = S.tex([4.5, -1.1], '\\sigma_{gl} = K_0\\,\\sigma_{tb},\\quad S_i = \\dfrac{0{,}8\\,\\sigma_{gl}\\,dz}{E}', { color: K.blue, size: 0.85 });
    var t6 = S.tex([4.5, -2.3], 'z = ' + stopI + '\\ \\text{m}: \\ \\sigma_{gl} = ' + S.fmt(rows[stopI].sg, 1) + ' \\le 0{,}2\\sigma_{bt} = ' + S.fmt(rows[stopI].lim, 1), { color: K.orange, size: 0.8 });
    var t7 = S.tex([4.5, -3.6], 'S = \\sum S_i = ' + S.fmt(Ssum, 2) + '\\ \\text{cm} < 8\\ \\text{cm}', { color: K.yellow, size: 1.05 });

    S.step('Cọc ma sát đi qua <b>' + S.fmt(Dbun, 1) + ' m bùn</b> rồi ngàm vào đất tốt, mũi cọc ở ' + Lc + ' m. Tải $N$ từ chân cột truyền xuống đài và các cọc.',
      [S.create(bun), S.create(tot, { delay: 0.3 }), S.fadeIn([lb, lt], { delay: 0.8 }), S.create(cap, { delay: 0.5 }), S.lag(piles.map(function (p) { return S.create(p); }), 0.2, 0.8), S.create(nA, { delay: 1.2 }), S.write(nL, { delay: 1.6 })]);
    S.step('Các cọc và đất giữa chúng làm việc như một <b>móng khối quy ước</b>. Vì bùn rất yếu, khối chỉ bắt đầu từ mặt đất tốt, chiều dài làm việc $l_{lv} = ' + Lc + ' - ' + S.fmt(Dbun, 1) + ' = ' + S.fmt(llv, 1) + '$ m.',
      [S.create(blk, { dur: 1.5 }), S.create([brace, bt1, bt2]), S.write(t1, { delay: 0.8 })]);
    S.step('Khối tẻ ra theo góc $\\alpha = \\varphi_{tb}/4 = ' + S.fmt(al, 1) + '^\\circ$ kể từ mép đáy khối, với $\\varphi_{tb} = ' + S.fmt(phi, 1) + '^\\circ$ (chỉ lấy lớp đất tốt, lớp bùn $\\varphi = 0$ không đưa vào).',
      [S.create(vr), S.create(ang, { delay: 0.4 }), S.write(t2, { delay: 0.8 })]);
    S.step('Bề rộng đáy khối: $B_{qu} = B + 2 l_{lv}\\tan\\alpha = ' + S.fmt(Bw, 1) + ' + 2\\cdot' + S.fmt(llv, 1) + '\\cdot\\tan ' + S.fmt(al, 1) + '^\\circ \\approx ' + S.fmt(Bqu, 2) + '$ m.',
      [S.create(dim), S.write(dimL, { delay: 0.4 }), S.write(t3, { delay: 0.8 }), S.indicate(dim, { delay: 1.8 })]);
    S.step('Ứng suất trung bình dưới đáy khối từ tải <b>SLS</b>: $N = ' + S.fmt(N, 1) + '$ T cộng trọng lượng đất $W = ' + W + '$ T, chia diện tích $B_{qu}^2$.',
      [S.write(t4, { dur: 1.6 }), S.indicate(nA, { delay: 0.6 })]);
    S.step('Chia đất dưới đáy khối thành lớp $dz = 1$ m. Ứng suất gây lún $\\sigma_{gl} = K_0\\sigma_{tb}$ (thanh xanh) <b>giảm dần</b> theo độ sâu; vạch cam là $0{,}2\\sigma_{bt}$ tăng nhẹ.',
      [S.write(t5), S.lag(bars.map(function (b, k) { return S.create(b, { dur: 0.7 }); }), 0.45, 0.4), S.lag(ticks.map(function (b) { return S.fadeIn(b, { dur: 0.4 }); }), 0.45, 0.6)]);
    S.step('Đến $z = ' + stopI + '$ m thì $\\sigma_{gl} \\le 0{,}2\\sigma_{bt}$: <b>STOP</b>, vùng nén kết thúc. Chỉ cộng lún các lớp phía trên.',
      [S.indicate(bars[stopI], { color: K.red, dur: 1.2 }), S.write(t6, { delay: 0.3 })]);
    S.step('Tổng lún $S = \\sum S_i = ' + S.fmt(Ssum, 2) + '$ cm, nhỏ hơn giới hạn $8$ cm của nhà khung BTCT: <b>đạt</b>. Nhóm cọc lún nhiều hơn cọc đơn vì vùng nén sâu và rộng hơn.',
      [S.write(t7), S.indicate(t7, { delay: 0.8, dur: 1.2 })], { wait: 1.5 });
  }
});
