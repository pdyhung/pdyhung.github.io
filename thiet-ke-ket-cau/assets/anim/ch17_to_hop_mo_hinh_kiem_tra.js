/* Hoạt hình ch17 bài 2: các tổ hợp tải của một cột, kiểm tra tổng thể và trang kiểm tra cột C01 */
GeoAnim.register('ch17_to_hop_mo_hinh_kiem_tra', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    var s = { DL: 1000, SDL: 400, BW: 100, LL: 500, LLA: 50, W: 150, E1: 250, E2: 75 };
    var U1 = 1.1 * s.DL + 1.25 * s.SDL + 1.1 * s.BW;
    var V = {
      ULS1: U1, ULS12: U1 + 1.2 * s.LL + 1.3 * s.LLA, ULS13: U1 + 1.2 * s.W,
      ULS123: U1 + 1.08 * s.LL + 1.17 * s.LLA + 1.08 * s.W,
      ULS15: s.DL + s.SDL + s.BW + s.E1 + 0.3 * s.E2
    };
    V.ULS125 = V.ULS15 + 0.3 * (s.LL + s.LLA);
    V.PLS13 = 0.92 * s.DL + 1.05 * s.SDL + 0.92 * s.BW + s.W;
    // ---- hàng chip ký hiệu tải
    var chips = [['DL', K.blue], ['SDL', K.teal], ['BW', K.grey], ['LL', K.orange], ['LLA', K.pink], ['W', K.green], ['E', K.purple]];
    var chipObjs = [], i;
    chips.forEach(function (c, j) {
      var x = -6.6 + j * 2.2;
      chipObjs.push(rect(x - 0.9, 4.7, x + 0.9, 3.9, { color: c[1], fill: c[1], fillOpacity: 0.2, width: 2.5 }));
      chipObjs.push(S.tex([x, 4.3], '\\text{' + c[0] + '}', { color: c[1], size: 0.95 }));
    });
    var chipTxt = S.text([0, 3.35], 'bản thân · hoàn thiện · tường · hoạt tải (p ≥ 2 / p < 2) · gió · động đất', { color: K.muted, size: 0.85 });
    // ---- các hàng thanh
    var names = ['ULS1', 'ULS12', 'ULS13', 'ULS123', 'ULS15', 'ULS125', 'PLS13'];
    var cols = [K.white, K.white, K.green, K.green, K.purple, K.purple, K.teal];
    var xs = -5.6, scl = 7.4 / 2500, rows = {};
    names.forEach(function (n, j) {
      var y = 2.45 - 0.78 * j, v = S.value(0);
      rows[n] = {
        v: v,
        lab: S.tex([-7.7, y], '\\text{' + n + '}', { color: cols[j], size: 0.8, anchor: 'left' }),
        bar: S.polygon(function () { var L = Math.max(v.s.v * scl, 0.001); return [[xs, y - 0.25], [xs + L, y - 0.25], [xs + L, y + 0.25], [xs, y + 0.25]]; },
          { color: cols[j], fill: cols[j], fillOpacity: 0.4, width: 2 }),
        val: S.tex(function () { return [xs + v.s.v * scl + 0.75, y]; }, function () { return S.fmt(v.s.v, 1); }, { color: cols[j], size: 0.8 })
      };
    });
    function show(n) { var r = rows[n]; return [S.fadeIn([r.lab, r.bar, r.val], { dur: 0.3 }), S.set(r.v, { v: V[n], dur: 1.4, delay: 0.2, ease: 'inOut' })]; }
    // ---- bảng hệ số
    var p1 = S.tex([5.7, 0.9], '0{,}9 \\times 1{,}2 = ' + S.fmt(0.9 * 1.2, 2), { color: K.orange, size: 0.85 });
    var p2 = S.tex([5.7, 0.1], '0{,}9 \\times 1{,}3 = ' + S.fmt(0.9 * 1.3, 2), { color: K.pink, size: 0.85 });
    var p3 = S.tex([5.7, -0.7], '0{,}9 \\times 1{,}2 = ' + S.fmt(0.9 * 1.2, 2), { color: K.green, size: 0.85 });
    var p0 = S.text([5.7, 1.7], 'khi có gió', { color: K.muted, size: 0.85 });
    var q1 = S.tex([5.4, -1.6], '0{,}92\\,DL + 1{,}05\\,SDL', { color: K.teal, size: 0.8 });
    var q2 = S.text([5.4, -2.3], 'tĩnh tải giảm vì có lợi cho nhổ', { color: K.muted, size: 0.75 });
    var mx = S.tex([2.3, -2.2], '\\max = ' + S.fmt(V.ULS123, 1) + '\\ \\text{kN}', { color: K.yellow, size: 1 });
    // ---- kiểm tra tổng thể: chuyển vị đỉnh
    var H = 14.7, Ux = 2.713, Hl = H * 1000 / 500, drift = 1 / 2.15e-4, gl = 8.2 / Hl;
    var g1 = rect(-6.6, 1.5, -6.6 + Hl * gl, 0.8, { color: K.yellow, width: 2.5, dash: 7 });
    var g2 = rect(-6.6, 1.5, -6.6 + Ux * gl, 0.8, { color: K.green, fill: K.green, fillOpacity: 0.6, width: 2.5 });
    var gt1 = S.tex([-6.6 + Hl * gl, 2.2], '\\dfrac{H}{500} = ' + S.fmt(Hl, 1) + '\\ \\text{mm}', { color: K.yellow, size: 0.9, anchor: 'right' });
    var gt2 = S.tex([-6.6 + Ux * gl + 0.2, 0.15], 'U = ' + S.fmt(Ux, 3) + '\\ \\text{mm}', { color: K.green, size: 0.9, anchor: 'left' });
    var gt3 = S.tex([0, -1.4], '\\dfrac{\\Delta}{h} = 2{,}15 \\cdot 10^{-4} \\approx \\dfrac{1}{' + S.fmt(drift, 0) + '}', { color: K.white, size: 1.1 });
    var gt4 = S.text([0, -2.7], 'Hệ khung - vách thấp rất cứng: vấn đề là cột và móng', { color: K.muted, size: 0.95 });
    // ---- cột C01: eta, M_design, FS
    var N = 884.17, Mx = 429.36, My = 453.02, Ncr = 36854;
    var eta = 1 / (1 - N / Ncr), Md = eta * Math.sqrt(Mx * Mx + My * My);
    var O = [-5.2, -3.9], sm = 0.0046, sn = 0.0027, Nb = 2200;
    var Bx = 1.68 * Md, By = 1.68 * N, Ma = Bx / Math.sqrt(1 - Math.pow(By / Nb, 2));
    function P(m, n) { return [O[0] + m * sm, O[1] + n * sn]; }
    var env = [], t;
    for (t = 0; t <= 40; t++) env.push(P(Ma * Math.cos(Math.PI / 2 * t / 40), Nb * Math.sin(Math.PI / 2 * t / 40)));
    var ax1 = S.arrow(O, [O[0] + 7.6, O[1]], { color: K.grey, width: 2 }), ax2 = S.arrow(O, [O[0], O[1] + 6.4], { color: K.grey, width: 2 });
    var axl = [S.tex([O[0] + 7.4, O[1] - 0.35], 'M', { color: K.grey, size: 0.85 }), S.tex([O[0] - 0.35, O[1] + 6.2], 'N', { color: K.grey, size: 0.85 })];
    var envP = S.path(env, { color: K.yellow, width: 3 });
    var pA = S.point(P(Md, N), { color: K.orange, r: 6, label: 'A', labelDir: [-0.4, 0.3] });
    var pB = S.point(P(Bx, By), { color: K.yellow, r: 6, label: 'B', labelDir: [0.4, 0.3] });
    var ray = S.segment(O, P(Bx, By), { color: K.white, width: 2, dash: 7 });
    var t1 = S.tex([4.6, 1.8], '\\eta = \\dfrac{1}{1 - N/N_{cr}} = ' + S.fmt(eta, 3), { color: K.blue, size: 0.9 });
    var t2 = S.tex([4.6, 0.6], 'M_{design} = ' + S.fmt(Md, 1) + '\\ \\text{kN}\\cdot\\text{m}', { color: K.orange, size: 0.9 });
    var oa = Math.hypot(Md * sm, N * sn), ob = Math.hypot(Bx * sm, By * sn);
    var t3 = S.tex([4.6, -0.8], 'FS = \\dfrac{OB}{OA} = ' + S.fmt(ob / oa, 2), { color: K.yellow, size: 1.05 });
    var t3b = S.text([4.6, -1.8], 'FS ≥ 1: đạt', { color: K.yellow, size: 0.95 });
    // ---- tổng kết
    var sm1 = S.tex([0, 2.4], '\\text{SLS},\\ \\text{ULS},\\ \\text{PLS}:\\ \\text{chạy đủ tổ hợp, lấy bao}', { color: K.white, size: 1 });
    var sm2 = S.tex([0, 1.2], '\\text{Gió + hoạt tải: } 1{,}08\\ \\&\\ 1{,}17;\\ \\ \\text{PLS: tĩnh tải giảm}', { color: K.green, size: 0.9 });
    var sm3 = S.tex([0, 0], '\\text{Chuyển vị} \\ll H/500;\\ \\ \\text{cột: } FS \\ge 1', { color: K.yellow, size: 1 });

    S.step('Một cột chịu nhiều loại tải: bản thân <b>DL</b>, hoàn thiện <b>SDL</b>, tường <b>BW</b>, hoạt tải <b>LL, LLA</b>, gió <b>W</b>, động đất <b>E</b>. Hồ sơ ghép chúng thành các tổ hợp.',
      [S.lag(S.fadeIn(chipObjs, { scale: 0.2 }), 0.12), S.fadeIn(chipTxt, { delay: 1.8 })]);
    S.step('Tĩnh tải: $ULS1 = 1{,}1\\,DL + 1{,}25\\,SDL + 1{,}1\\,BW$. Thêm hoạt tải ($1{,}2\\,LL + 1{,}3\\,LLA$) được $ULS12$.',
      [S.fadeOut(chipTxt, { dur: 0.3 }), show('ULS1'), S.lag(show('ULS12'), 0, 1.6)].reduce(function (a, b) { return a.concat(b); }, []));
    S.step('Có gió: hoạt tải và gió đều nhân thêm hệ số tổ hợp $0{,}9$, nên $LL$ lấy $1{,}08$, $LLA$ lấy $1{,}17$ trong $ULS123$.',
      [show('ULS13'), show('ULS123').map(function (a) { return a; }), S.fadeIn([p0, p1, p2, p3], { delay: 1.4 })].reduce(function (a, b) { return a.concat(b); }, []));
    S.step('Có động đất: tĩnh tải hệ số $1{,}0$, $E_1 + 0{,}3\\,E_2$ và hoạt tải $0{,}3$ ($ULS15$, $ULS125$).',
      [S.fadeOut([p0, p1, p2, p3], { dur: 0.3 })].concat(show('ULS15'), show('ULS125')));
    S.step('So sánh: với số liệu này <b>$ULS123$ khống chế lực dọc</b> của cột. Không đoán trước, hãy chạy đủ tổ hợp rồi lấy bao.',
      [S.set(rows.ULS123.bar, { color: K.yellow, fill: K.yellow, fillOpacity: 0.55 }), S.set(rows.ULS123.val, { color: K.yellow }), S.indicate(rows.ULS123.bar), S.write(mx, { delay: 0.6 })]);
    S.step('Tính cọc dùng tổ hợp <b>PLS</b>: khi có gió, tĩnh tải được <b>giảm</b> ($0{,}92$ và $1{,}05$) vì tĩnh tải có lợi cho lực nhổ.',
      [S.fadeOut(mx, { dur: 0.3 })].concat(show('PLS13'), [S.fadeIn([q1, q2], { delay: 1.5 })]));
    S.step('Kiểm tra tổng thể: chuyển vị đỉnh do gió chỉ $2{,}7$ mm so với giới hạn $H/500 \\approx 29$ mm, lệch tầng cỡ $1/4650$.',
      [S.fadeOut([q1, q2, chipObjs], { dur: 0.4 }), S.fadeOut(names.reduce(function (a, n) { return a.concat([rows[n].lab, rows[n].bar, rows[n].val]); }, []), { dur: 0.4 }),
        S.create(g1, { delay: 0.5 }), S.fadeIn(g2, { delay: 0.9 }), S.write([gt1, gt2], { delay: 1.2 }), S.write(gt3, { delay: 2 }), S.fadeIn(gt4, { delay: 2.8 })], { wait: 1 });
    S.step('Trang kiểm tra cột C01: nội lực $A(M_{design}, N)$ phải nằm <b>trong</b> đường bao khả năng chịu lực. Hệ số an toàn $FS = OB/OA$.',
      [S.fadeOut([g1, g2, gt1, gt2, gt3, gt4], { dur: 0.4 }), S.create([ax1, ax2], { delay: 0.4 }), S.fadeIn(axl, { delay: 0.6 }), S.create(envP, { delay: 0.8, dur: 1.6 }),
        S.create(pA, { delay: 2.4 }), S.create(ray, { delay: 2.8 }), S.create(pB, { delay: 3.4 }), S.write([t1, t2], { delay: 2.6 }), S.write(t3, { delay: 3.6 }), S.fadeIn(t3b, { delay: 4.2 })], { wait: 1.5 });
    S.step('Tổng kết: ghép tải thành tổ hợp (SLS, ULS, PLS), kiểm tổng thể, rồi kiểm từng cột với $FS \\ge 1$.',
      [S.fadeOut([ax1, ax2, envP, pA, pB, ray, t1, t2, t3, t3b].concat(axl), { dur: 0.4 }), S.lag(S.write([sm1, sm2, sm3]), 0.4, 0.5), S.indicate(sm3, { delay: 2 })], { wait: 1.5 });
  }
});
