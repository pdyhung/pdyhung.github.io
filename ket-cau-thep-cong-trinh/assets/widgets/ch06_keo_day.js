(function () {
  'use strict';
  /* Kéo căng và neo dây; lực lên bộ chuyển hướng của dây gãy khúc.
     Chế độ "neo": dây thẳng dài L, kéo kích tới σ_k = k·f_u, tụt neo a → mất mát Δσ = E·a/L, độ dãn khi kéo ΔL = σ_k·L/E.
     Chế độ "huong": dầm 12 m, dây neo ở trục dầm hai đầu, chuyển hướng tại x = a và x = L − a, sâu d dưới trục;
       lực đứng lên bộ chuyển hướng V = X sinα, lực nén dầm H = X cosα, mômen đoạn giữa M = −H·d; ma sát tại bộ chuyển hướng X' = X·e^(−μα).
     Số liệu vật liệu là giá trị minh họa. */
  var TYPES = {
    c127: { name: 'Cáp 7 sợi Ø12,7 mm', A: 98.7, fu: 1860, E: 1.95e5, fd: 1100, a: 6 },
    c152: { name: 'Cáp 7 sợi Ø15,2 mm', A: 140, fu: 1860, E: 1.95e5, fd: 1100, a: 6 },
    s5: { name: 'Sợi thép Ø5 mm', A: 19.6, fu: 1670, E: 2.0e5, fd: 1000, a: 5 },
    t32: { name: 'Thanh ren cường độ cao Ø32 mm', A: 804, fu: 1030, E: 2.05e5, fd: 600, a: 1 },
    cx: { name: 'Cáp xoắn nhiều lớp Ø32 mm', A: 600, fu: 1570, E: 1.6e5, fd: 900, a: 3 }
  };
  GeoWidget.register('ch06_keo_day', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { mode: cfg.mode || 'neo', ty: cfg.ty || 'c152', n: cfg.n || 4, L: cfg.L || 18, k: cfg.k || 55, a: cfg.a != null ? cfg.a : 6,
      X: cfg.X || 600, ax: cfg.ax || 3, d: cfg.d || 0.6, mu: cfg.mu != null ? cfg.mu : 0.15 };
    var st = Object.assign({}, D0), ctl = {};
    function S(k, label, min, max, step, unit, dec) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    ctl.mode = ui.select({ label: 'Nội dung', value: st.mode, options: [['neo', 'Kéo căng và neo dây thẳng'], ['huong', 'Dây gãy khúc qua bộ chuyển hướng']], onChange: function (v) { st.mode = v; redraw(); } });
    ctl.ty = ui.select({ label: 'Loại dây', value: st.ty, options: Object.keys(TYPES).map(function (k) { return [k, TYPES[k].name]; }), onChange: function (v) { st.ty = v; st.a = TYPES[v].a; ctl.a.set(st.a); redraw(); } });
    S('n', 'Số dây (số cáp, sợi hoặc thanh)', 1, 12, 1, '');
    S('L', 'Chiều dài dây L', 2, 40, 1, 'm');
    S('k', 'Ứng suất khi kéo kích σ_k (% f_u)', 40, 80, 1, '%');
    S('a', 'Độ tụt neo a', 0, 10, 0.5, 'mm', 1);
    S('X', 'Lực căng tại đầu kích X', 0, 1200, 10, 'kN');
    S('ax', 'Vị trí bộ chuyển hướng a', 1, 5, 0.25, 'm', 2);
    S('d', 'Độ sâu dây tại bộ chuyển hướng d', 0.1, 1.0, 0.05, 'm', 2);
    S('mu', 'Hệ số ma sát tại bộ chuyển hướng μ (minh họa)', 0, 0.3, 0.01, '', 2);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D0); ['n', 'L', 'k', 'a', 'X', 'ax', 'd', 'mu'].forEach(function (k) { ctl[k].set(st[k]); }); ctl.mode.value = st.mode; ctl.ty.value = st.ty; redraw(); }, 'btn secondary');
    var out = ui.readout([['r1', '—'], ['r2', '—'], ['r3', '—'], ['r4', '—'], ['r5', '—']]);
    var dts = el.querySelectorAll('.readout dt');
    var B = GeoWidget.board2d(ui, { bbox: [-1.2, 3.4, 13.4, -3.4], axis: false, grid: false, keepAspect: false, ratio: 0.5, maxH: 380,
      hint: 'Số liệu vật liệu là giá trị minh họa; khi thiết kế phải lấy theo nhà sản xuất và tiêu chuẩn hiện hành.', aria: 'Sơ đồ kéo căng, neo dây và dây gãy khúc qua bộ chuyển hướng' });
    var R = {};
    function label(i, t) { if (dts[i]) dts[i].textContent = t; }
    function calc() {
      var T = TYPES[st.ty];
      if (st.mode === 'neo') {
        var A = T.A * st.n, sk = st.k / 100 * T.fu, ds = T.E * st.a / (st.L * 1000), sa = Math.max(sk - ds, 0);
        R = { A: A, sk: sk, ds: ds, sa: sa, X: sk * A / 1000, Xa: sa * A / 1000, dL: sk * st.L * 1000 / T.E, fd: T.fd };
      } else {
        var al = Math.atan(st.d / st.ax), X1 = st.X * Math.exp(-st.mu * al), X2 = X1 * Math.exp(-st.mu * al);
        R = { al: al, V1: st.X * Math.sin(al), V2: X2 * Math.sin(al), H: st.X * Math.cos(al), X1: X1, X2: X2, M: -X1 * st.d };
      }
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), f = KCT6.f;
      if (st.mode === 'neo') {
        var x1 = 0.6, x2 = 10.4, y = 1.4;
        M.poly([[x1, y - 0.45], [x2, y - 0.45], [x2, y + 0.45], [x1, y + 0.45]], { fill: C.bg, color: C.muted, width: 1.2 });
        M.text([(x1 + x2) / 2, y + 0.75], 'cấu kiện thép (tì kích và neo)', { color: C.muted, size: 12 });
        M.line([x1 - 0.5, y], [x2 + 1.5, y], { color: C.orange, width: 3 });
        M.poly([[x1 - 0.5, y - 0.3], [x1, y - 0.3], [x1, y + 0.3], [x1 - 0.5, y + 0.3]], { fill: C.fillOrange, color: C.orange });
        M.text([x1 - 0.25, y - 0.65], 'neo', { color: C.orange, size: 12 });
        M.poly([[x2, y - 0.38], [x2 + 1.3, y - 0.38], [x2 + 1.3, y + 0.38], [x2, y + 0.38]], { fill: C.fillBlue, color: C.blue });
        M.text([x2 + 0.65, y + 0.7], 'kích', { color: C.blue, size: 12 });
        var ex = Math.min(1.4, 0.35 + R.dL / 120);
        M.force([x2 + 1.3, y], [x2 + 1.3 + ex, y], '', { color: C.blue, width: 2.5 });
        M.text([x2 + 1.1, y - 0.75], 'ΔL = ' + f(R.dL, 1) + ' mm', { color: C.blue, size: 12 });
        // biểu đồ ứng suất dọc dây
        var yb = -3.1, sc = 2.3 / TYPES[st.ty].fu;
        M.line([x1, yb], [x2, yb], { color: C.muted, width: 1 });
        M.line([x1, yb], [x1, yb + 2.55], { color: C.muted, width: 1 });
        M.text([x1 - 0.15, yb + 2.75], 'σ dọc dây (MPa)', { color: C.muted, size: 12, ax: 'left' });
        M.line([x1, yb + R.sk * sc], [x2, yb + R.sk * sc], { color: C.blue, width: 2, dash: 2 });
        M.text([x2 + 0.15, yb + R.sk * sc + 0.2], 'khi kéo: ' + f(R.sk, 0), { color: C.blue, size: 12, ax: 'left' });
        M.poly([[x1, yb], [x2, yb], [x2, yb + R.sa * sc], [x1, yb + R.sa * sc]], { fill: C.fillOrange, color: C.orange, width: 2 });
        M.text([x2 + 0.15, yb + R.sa * sc - 0.25], 'sau neo: ' + f(R.sa, 0), { color: C.orange, size: 12, ax: 'left' });
        var yd = yb + TYPES[st.ty].fd * sc;
        M.line([x1, yd], [x2, yd], { color: C.red, width: 1.2, dash: 3 });
        M.text([x1 + 0.15, yd + 0.2], 'f_d = ' + TYPES[st.ty].fd, { color: C.red, size: 11, ax: 'left' });
        M.dim([x1, y - 0.45], [x2, y - 0.45], 'L = ' + f(st.L, 0) + ' m', [0, -0.45], { size: 12 });
      } else {
        var Lb = 12, a = st.ax, d = st.d, yy = 1.2, s = 1.6;   // phóng đại theo phương đứng
        M.line([0, yy], [Lb, yy], { color: C.text, width: 6 });
        M.pin([0, yy - 0.25], 0.3); M.roller([Lb, yy - 0.25], 0.3);
        var P = [[0, yy], [a, yy - d * s], [Lb - a, yy - d * s], [Lb, yy]];
        for (var i = 0; i < 3; i++) M.line(P[i], P[i + 1], { color: C.orange, width: 3 });
        [P[1], P[2]].forEach(function (p) { M.line([p[0], yy - 0.1], [p[0], p[1]], { color: C.muted, width: 2 }); M.poly([[p[0] - 0.18, p[1] - 0.12], [p[0] + 0.18, p[1] - 0.12], [p[0] + 0.18, p[1] + 0.06], [p[0] - 0.18, p[1] + 0.06]], { fill: C.bg, color: C.text, width: 1.2 }); });
        M.force([a, yy - d * s - 1.5], [a, yy - d * s - 0.2], 'V = ' + f(R.V2, 1), { color: C.green, width: 2.5, lx: -0.9, ly: 0.2, fontSize: 12 });
        M.force([Lb - a, yy - d * s - 1.5], [Lb - a, yy - d * s - 0.2], 'V = ' + f(R.V1, 1), { color: C.green, width: 2.5, lx: 0.9, ly: 0.2, fontSize: 12 });
        M.force([Lb + 1.3, yy], [Lb + 0.1, yy], '', { color: C.blue, width: 2.5 });
        M.text([Lb + 0.7, yy + 0.4], 'X', { color: C.blue, size: 13 });
        M.text([Lb / 2, yy - d * s - 0.45], 'X\' = ' + f(R.X1, 1) + ' kN', { color: C.orange, size: 12 });
        M.dim([Lb - a, yy], [Lb - a, yy - d * s], 'd', [0.45, 0], { size: 12, tx: 0.25, ty: 0 });
        M.dim([0, yy], [a, yy], 'a', [0, 0.55], { size: 12 });
        M.text([Lb / 2, yy + 0.55], 'dầm 12 m (phóng đại phương đứng)', { color: C.muted, size: 12 });
        M.text([Lb / 2, -2.9], 'Mômen do dây ở đoạn giữa: M = −X\'·d = ' + f(R.M, 1) + ' kN·m', { color: C.blue, size: 13 });
      }
    }
    function redraw() {
      calc();
      var neo = st.mode === 'neo', f = KCT6.f;
      ['ty', 'n', 'L', 'k', 'a'].forEach(function (k) { KCT6.show(ctl[k], neo); });
      ['X', 'ax', 'd', 'mu'].forEach(function (k) { KCT6.show(ctl[k], !neo); });
      if (neo) {
        label(0, 'Diện tích dây A_d'); out('r1', f(R.A, 1) + ' mm² = ' + f(R.A / 100, 3) + ' cm²');
        label(1, 'Lực kéo kích X_k = σ_k·A_d'); out('r2', f(R.X, 1) + ' kN (σ_k = ' + f(R.sk, 0) + ' MPa)');
        label(2, 'Độ dãn khi kéo ΔL = σ_k·L/E'); out('r3', f(R.dL, 1) + ' mm');
        label(3, 'Mất mát do tụt neo Δσ = E·a/L'); out('r4', f(R.ds, 1) + ' MPa (' + f(R.ds / R.sk * 100, 1) + '%)');
        label(4, 'Lực còn lại sau khi neo'); out('r5', f(R.Xa, 1) + ' kN (σ = ' + f(R.sa, 0) + ' MPa; f_d = ' + R.fd + ' MPa)');
      } else {
        label(0, 'Góc gãy của dây α'); out('r1', f(R.al * 180 / Math.PI, 2) + '° = ' + f(R.al, 4) + ' rad');
        label(1, 'Lực đứng lên bộ chuyển hướng V = X sinα'); out('r2', f(R.V1, 1) + ' kN (bên kích) · ' + f(R.V2, 1) + ' kN (bên kia)');
        label(2, 'Lực nén dầm tại đầu kích H = X cosα'); out('r3', f(R.H, 1) + ' kN');
        label(3, 'Lực dây sau bộ chuyển hướng X\' = X·e^(−μα)'); out('r4', f(R.X1, 1) + ' kN, rồi ' + f(R.X2, 1) + ' kN (mất ' + f((1 - R.X2 / (st.X || 1)) * 100, 1) + '%)');
        label(4, 'Mômen trong dầm ở đoạn giữa'); out('r5', f(R.M, 1) + ' kN·m (căng thớ trên)');
      }
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, R: R }; };
  });
})();
