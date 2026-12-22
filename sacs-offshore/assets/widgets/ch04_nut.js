/* ch04 bài 5: nút ống T, Y, K, X — vẽ mặt đứng nút, tính tham số hình học β = d/D, γ = D/(2T), τ = t/T, θ, khe hở g và độ lệch tâm e (nút K),
   chiều dài joint can theo quy tắc cấu tạo thường gặp (giá trị minh họa), và ứng suất cắt thủng tác dụng vp = τ f sinθ (mức khái niệm).
   Đơn vị vẽ: mm. Ống chính nằm ngang, trục tại y = 0. */
(function () {
  'use strict';
  GeoWidget.register('ch04_nut', function (ui, el) {
    var O = GeoWidget.Off, L4 = GeoWidget.ch04, fmt = GeoWidget.fmt;
    var D0 = { type: 'K', D: 1067, T: 38, T0: 25, d: 610, t: 19, th: 45, g: 100, N: 1800 };
    var st = Object.assign({}, D0), ctl = {};
    var sT = ui.select({ label: 'Loại nút', value: st.type, options: [['T', 'T: một ống nhánh vuông góc'], ['Y', 'Y: một ống nhánh xiên'], ['K', 'K: hai ống nhánh cùng phía, có khe hở'], ['X', 'X: ống nhánh xuyên qua hai phía']],
      onChange: function (v) { st.type = v; redraw(); } });
    ctl.D = ui.slider({ label: 'Ống chính: đường kính D', min: 300, max: 2500, step: 1, value: st.D, decimals: 0, unit: 'mm', onInput: function (v) { st.D = v; redraw(); } });
    ctl.T = ui.slider({ label: 'Ống chính tại nút (joint can): T', min: 8, max: 100, step: 0.1, value: st.T, decimals: 1, unit: 'mm', onInput: function (v) { st.T = v; redraw(); } });
    ctl.T0 = ui.slider({ label: 'Ống chính ngoài nút: T₀', min: 8, max: 100, step: 0.1, value: st.T0, decimals: 1, unit: 'mm', onInput: function (v) { st.T0 = v; redraw(); } });
    ctl.d = ui.slider({ label: 'Ống nhánh: đường kính d', min: 100, max: 2500, step: 1, value: st.d, decimals: 0, unit: 'mm', onInput: function (v) { st.d = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Ống nhánh: chiều dày t', min: 6, max: 80, step: 0.1, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    ctl.th = ui.slider({ label: 'Góc ống nhánh θ (nút Y, K, X)', min: 25, max: 90, step: 0.5, value: st.th, decimals: 1, unit: '°', onInput: function (v) { st.th = v; redraw(); } });
    ctl.g = ui.slider({ label: 'Khe hở g giữa hai ống nhánh (nút K)', min: -300, max: 600, step: 1, value: st.g, decimals: 0, unit: 'mm', onInput: function (v) { st.g = v; redraw(); } });
    ctl.N = ui.slider({ label: 'Lực dọc trong ống nhánh N', min: 0, max: 10000, step: 10, value: st.N, decimals: 0, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Nút K của Ví dụ 2', function () { st = Object.assign({}, D0); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sT.value = st.type; redraw(); }, 'btn secondary');
    var out = ui.readout([['b', 'β = d/D ; γ = D/(2T) ; τ = t/T'], ['g0', 'γ nếu không có joint can (D/2T₀)'], ['th', 'Góc θ'], ['k', 'Nút K: g/D ; độ lệch tâm e'], ['can', 'Vết ống nhánh ; joint can tối thiểu'], ['vp', 'f = N/A nhánh ; vp = τ f sinθ'], ['kl', 'Phạm vi hình học (minh họa)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2000, 1500, 2000, -900], axis: false, grid: false, ratio: 0.68, maxH: 460,
      hint: 'Mặt đứng nút. Xanh: ống chính · Cam: đoạn joint can (dày T) · Xanh lá: ống nhánh · Đỏ: giao tuyến (đường hàn) · Chấm tím: giao điểm trục ống nhánh (nút K).', aria: 'Mặt đứng nút ống' });
    var cur;
    function geo() {
      var R = st.D / 2, r = st.d / 2, th = (st.type === 'T' ? 90 : st.th) * Math.PI / 180, s = Math.sin(th), c = Math.cos(th), list = [];
      if (st.type === 'T' || st.type === 'Y') list.push({ xc: 0, u: [c, s], side: 1 });
      if (st.type === 'X') { list.push({ xc: 0, u: [c, s], side: 1 }); list.push({ xc: 0, u: [-c, -s], side: -1 }); }
      if (st.type === 'K') { var xc = st.g / 2 + r / s; list.push({ xc: -xc, u: [-c, s], side: 1 }); list.push({ xc: xc, u: [c, s], side: 1 }); }
      list.forEach(function (b) {
        var n = [-b.u[1], b.u[0]], c0 = [b.xc, b.side * R];
        b.n = n; b.c0 = c0;
        b.A0 = [c0[0] + n[0] * r + b.u[0] * (-n[1] * r) / b.u[1], b.side * R];
        b.B0 = [c0[0] - n[0] * r + b.u[0] * (n[1] * r) / b.u[1], b.side * R];
      });
      var xs = []; list.forEach(function (b) { xs.push(b.A0[0], b.B0[0]); });
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), fp = x1 - x0, ext = Math.max(st.D / 4, 300);
      return { R: R, r: r, th: th, s: s, c: c, list: list, x0: x0, x1: x1, fp: fp, ext: ext, Lc: fp + 2 * ext };
    }
    function calc() {
      var G = geo(), tb = O.tube(st.d, Math.min(st.t, st.d / 2 - 1)), f = st.N * 1e3 / tb.A;
      var beta = st.d / st.D, gam = st.D / (2 * st.T), tau = st.t / st.T, e = (st.g * G.s + st.d) / (2 * G.c) - st.D / 2;
      return { G: G, beta: beta, gam: gam, tau: tau, gam0: st.D / (2 * st.T0), e: e, f: f, vp: tau * f * G.s, A: tb.A };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), c = cur, G = c.G, R = G.R, r = G.r, Lb = 1.1 * st.D + 1.2 * st.d;
      var X = Math.max(G.Lc / 2 + 0.7 * st.D, 1.6 * st.D, Math.abs(G.list[G.list.length - 1].xc) + Lb * G.c + r);
      var mid = (G.x0 + G.x1) / 2, cx0 = mid - G.Lc / 2, cx1 = mid + G.Lc / 2;
      M.poly([[-X, R], [X, R], [X, -R], [-X, -R]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
      M.poly([[cx0, R], [cx1, R], [cx1, -R], [cx0, -R]], { fill: C.fillOrange, color: C.orange, width: 1.5 });
      // thành ống (nét khuất): dày T trong đoạn can, T₀ ngoài
      [[-X, cx0, st.T0], [cx0, cx1, st.T], [cx1, X, st.T0]].forEach(function (q) {
        [1, -1].forEach(function (sg) { M.line([q[0], sg * (R - q[2])], [q[1], sg * (R - q[2])], { color: q[2] === st.T ? C.orange : C.blue, width: 1, dash: 2 }); });
      });
      M.line([-X, 0], [X, 0], { color: C.muted, width: 1, dash: 2 });
      G.list.forEach(function (b) {
        var A1 = [b.A0[0] + b.u[0] * Lb, b.A0[1] + b.u[1] * Lb], B1 = [b.B0[0] + b.u[0] * Lb, b.B0[1] + b.u[1] * Lb];
        M.poly([b.A0, A1, B1, b.B0], { fill: C.fillGreen, color: C.green, width: 1.5 });
        // trục ống nhánh kéo dài tới trục ống chính
        var lam = -b.c0[1] / b.u[1];
        M.line([b.c0[0] + b.u[0] * Math.min(lam, 0), b.c0[1] + b.u[1] * Math.min(lam, 0)], [b.c0[0] + b.u[0] * (Lb + 120), b.c0[1] + b.u[1] * (Lb + 120)], { color: C.muted, width: 1, dash: 2 });
        // giao tuyến hai mặt trụ chiếu lên mặt đứng
        var xs = [], ys = [];
        for (var k = 0; k <= 72; k++) {
          var ph = 2 * Math.PI * k / 72, z = Math.max(-R * 0.999, Math.min(r * Math.sin(ph), R * 0.999)), yS = b.side * Math.sqrt(R * R - z * z);
          var sp = (yS - b.c0[1] - b.n[1] * r * Math.cos(ph)) / b.u[1];
          xs.push(b.c0[0] + b.n[0] * r * Math.cos(ph) + b.u[0] * sp); ys.push(yS);
        }
        board.create('curve', [xs, ys], { strokeColor: C.red, strokeWidth: 2.5, fixed: true, highlight: false });
      });
      if (st.type === 'K') {
        M.dot([0, -c.e], { color: C.purple, size: 4 });
        if (st.g > 0) M.dim([G.list[0].B0[0], R], [G.list[1].A0[0], R], 'g = ' + fmt(st.g, 0), [0, -0.35 * R], { ty: -0.12 * R, size: 12 });
        M.text([0.06 * st.D, -c.e - 0.12 * R], 'e = ' + fmt(c.e, 0), { size: 12, color: C.purple, ax: 'left' });
      }
      M.dim([cx0, -R], [cx1, -R], 'joint can ≥ ' + fmt(G.Lc, 0) + ' mm', [0, -0.45 * R], { ty: -0.18 * R });
      M.text([st.type === 'X' ? X - 30 : -X + 30, st.type === 'X' ? -2.3 * R : -1.95 * R], 'ống chính ' + fmt(st.D, 0) + '×' + fmt(st.T0, 1) + ' ; can T = ' + fmt(st.T, 1) + ' ; nhánh ' + fmt(st.d, 0) + '×' + fmt(st.t, 1), { size: 12, ax: st.type === 'X' ? 'right' : 'left' });
    }
    function redraw() {
      cur = calc(); var c = cur, G = c.G, thd = st.type === 'T' ? 90 : st.th;
      out('b', fmt(c.beta, 3) + ' ; ' + fmt(c.gam, 2) + ' ; ' + fmt(c.tau, 3));
      out('g0', fmt(c.gam0, 2) + (st.T > st.T0 ? ' (can giảm γ ' + fmt(100 * (1 - c.gam / c.gam0), 0) + ' %)' : ''));
      out('th', fmt(thd, 1) + '°');
      out('k', st.type === 'K' ? fmt(st.g / st.D, 3) + ' ; ' + fmt(c.e, 0) + ' mm' + (st.g < 0 ? ' (chồng lấn, overlap)' : '') : '— (chỉ cho nút K)');
      out('can', fmt(G.fp, 0) + ' mm ; ' + fmt(G.Lc, 0) + ' mm (mỗi bên thêm max(D/4; 300) = ' + fmt(G.ext, 0) + ')');
      out('vp', fmt(c.f, 1) + ' MPa ; ' + fmt(c.vp, 2) + ' MPa');
      var bad = [];
      if (c.beta < 0.2 || c.beta > 1) bad.push('β');
      if (c.gam < 10 || c.gam > 50) bad.push('γ');
      if (thd < 30) bad.push('θ');
      if (c.tau > 1) bad.push('τ > 1');
      if (st.type === 'K' && st.g >= 0 && st.g < 50) bad.push('g < 50 mm');
      out('kl', bad.length ? 'ngoài phạm vi: ' + bad.join(', ') : 'trong phạm vi thường gặp ✓');
      var Lb = 1.1 * st.D + 1.2 * st.d, top = G.R + Lb * G.s + 150;
      var bot = st.type === 'X' ? -top : -G.R * 2.1 - 100;
      var X = Math.max(G.Lc / 2 + 0.7 * st.D, 1.6 * st.D, Math.abs(G.list[G.list.length - 1].xc) + Lb * G.c + G.r);
      L4.view(ui, B, [-X - 50, top, X + 50, bot], 0.68, 460, draw);
    }
    redraw();
    el.__debug = function () { return { beta: cur.beta, gamma: cur.gam, tau: cur.tau, e: cur.e, fp: cur.G.fp, Lc: cur.G.Lc, f: cur.f, vp: cur.vp }; };
  });
})();
