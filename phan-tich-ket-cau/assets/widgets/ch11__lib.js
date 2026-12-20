/* ch11__lib.js — Tiện ích chung cho các widget chương 11 (phương pháp góc xoay – độ võng).
   Quy ước: mômen đầu thanh M_ij và góc xoay θ dương khi ngược chiều kim đồng hồ; ψ là góc xoay của dây cung thanh
   (dương ngược chiều kim đồng hồ). Ẩn số viết dưới dạng z = EI·θ và z = EI·Δ (EI là độ cứng chuẩn EI0),
   nên mọi hệ số phương trình là số thuần, giống cách giải tay. */
(function () {
  'use strict';
  var SD = GeoWidget.SD = {};
  /* Mômen ngàm (ngược chiều kim đồng hồ dương) của thanh nằm ngang chịu tải hướng xuống.
     loads: [{t:'w', w}] tải đều toàn nhịp; [{t:'P', P, a}] lực tập trung cách đầu i một đoạn a. */
  SD.fem = function (L, loads) {
    var Fi = 0, Fj = 0;
    (loads || []).forEach(function (q) {
      if (q.t === 'w') { Fi += q.w * L * L / 12; Fj -= q.w * L * L / 12; }
      else if (q.t === 'P') { var a = q.a, b = L - a; Fi += q.P * a * b * b / (L * L); Fj -= q.P * a * a * b / (L * L); }
    });
    return [Fi, Fj];
  };
  /* Mômen đầu thanh theo phương trình góc xoay – độ võng.
     m = { k: EIrel/L, ti, tj: chỉ số ẩn θ ở đầu i, j (−1 nếu θ = 0), psi: [hệ số của ψ theo các ẩn], psi0: phần ψ đã biết (×EI),
           pin: 0 | 1 (đầu i là khớp) | 2 (đầu j là khớp), fem: [Fi, Fj] } */
  SD.ends = function (m, z) {
    var ti = m.ti >= 0 ? z[m.ti] : 0, tj = m.tj >= 0 ? z[m.tj] : 0, psi = m.psi0 || 0;
    (m.psi || []).forEach(function (c, k) { if (c) psi += c * z[k]; });
    var F = m.fem || [0, 0], k = m.k;
    if (m.pin === 2) return [3 * k * (ti - psi) + (F[0] - F[1] / 2), 0];
    if (m.pin === 1) return [0, 3 * k * (tj - psi) + (F[1] - F[0] / 2)];
    return [2 * k * (2 * ti + tj - 3 * psi) + F[0], 2 * k * (2 * tj + ti - 3 * psi) + F[1]];
  };
  /* Giải hệ tuyến tính cho bởi hàm phần dư resid(z) (tuyến tính theo z) */
  SD.solve = function (n, resid) {
    var z0 = [], i, k;
    for (i = 0; i < n; i++) z0.push(0);
    var r0 = resid(z0), A = [];
    for (i = 0; i < n; i++) A.push([]);
    for (k = 0; k < n; k++) {
      var e = z0.slice(); e[k] = 1;
      var rk = resid(e);
      for (i = 0; i < n; i++) A[i][k] = rk[i] - r0[i];
    }
    var b = r0.map(function (v) { return -v; });
    var z = GeoWidget.Frame.solveLin(A, b);
    return { A: A, b: b, z: z };
  };
  function f3(x) { var a = Math.abs(x); return GeoWidget.fmt(x, a >= 100 ? 1 : a >= 10 ? 2 : 3); }
  SD.f3 = f3;
  /* Chuỗi phương trình: "1,417·EIθB + 0,25·EIθC = 13,5" */
  SD.eqText = function (A, b, names) {
    return A.map(function (row, i) {
      var s = '';
      row.forEach(function (c, k) {
        if (Math.abs(c) < 1e-9) return;
        var t = f3(Math.abs(c)) + '·' + names[k];
        s += s ? (c < 0 ? ' − ' : ' + ') + t : (c < 0 ? '−' : '') + t;
      });
      return (s || '0') + ' = ' + f3(b[i]);
    });
  };
  /* Khung HTML bên dưới widget (bảng phương trình, kết quả) */
  SD.panel = function (ui) {
    var d = document.createElement('div');
    d.className = 'sd-panel';
    d.style.cssText = 'padding:10px 16px 12px;border-top:1px solid var(--border);font-size:15px;line-height:1.55;overflow-x:auto';
    ui.el.appendChild(d);
    return d;
  };
  SD.esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  /* Bảng so sánh mômen đầu thanh: rows = [[tên, công thức, bộ giải]] */
  SD.compareTable = function (rows) {
    var h = '<table class="so-lieu" style="margin:.4em 0;font-size:14.5px"><tr><th>Mômen đầu thanh (kN·m)</th><th>Góc xoay – độ võng</th><th>Bộ giải độ cứng</th><th></th></tr>';
    rows.forEach(function (r) {
      var ok = Math.abs(r[1] - r[2]) < 0.02 + 0.002 * Math.abs(r[2]);
      h += '<tr><td>' + r[0] + '</td><td>' + f3(r[1]) + '</td><td>' + f3(r[2]) + '</td><td>' + (ok ? '<b class="ok" style="color:var(--ok)">✓</b>' : '<b style="color:var(--bad)">≠</b>') + '</td></tr>';
    });
    return h + '</table>';
  };
  /* Bảng vẽ khung với hộp nhìn tự tính */
  SD.box = function (nodes, padF) {
    var xs = nodes.map(function (p) { return p[0]; }), ys = nodes.map(function (p) { return p[1]; });
    var x1 = Math.min.apply(null, xs), x2 = Math.max.apply(null, xs), y1 = Math.min.apply(null, ys), y2 = Math.max.apply(null, ys);
    var w = Math.max(x2 - x1, (y2 - y1) * 0.8, 2), pad = (padF || 0.2) * w;
    return [x1 - pad, y2 + pad * 1.3, x2 + pad, y1 - pad * 1.3];
  };
  SD.diagSelect = function (ui, st, redraw, list) {
    var DL = { M: 'Mômen uốn M', def: 'Hình dạng biến dạng', V: 'Lực cắt V', none: 'Chỉ sơ đồ' };
    ui.select({ label: 'Hiển thị', value: st.diag, options: (list || ['M', 'def', 'none']).map(function (d) { return [d, DL[d]]; }), onChange: function (v) { st.diag = v; redraw(); } });
  };
  SD.EAbig = 1e10;
  /* Đặt khung nhìn chứa trọn hộp bb, nới theo tỉ lệ thật của bảng vẽ (tránh bị cắt mép khi giữ tỉ lệ trục) */
  SD.fit = function (B, bb) {
    if (!B || !B.board) return;
    var r = B.board.canvasWidth || 600, s = B.board.canvasHeight || 400, l = bb[2] - bb[0], h = bb[1] - bb[3], b = bb.slice();
    if (h / l < s / r) { var nh = l * s / r, e = (nh - h) / 2; b[1] += e; b[3] -= e; }
    else { var nl = h * r / s, g = (nl - l) / 2; b[0] -= g; b[2] += g; }
    B.board.setBoundingBox(b, true);
  };
})();

/* Khung cổng ABCD (chân A, D; đỉnh B, C) giải bằng góc xoay – độ võng.
   opts.sway = true: có ẩn Δ (chuyển vị ngang của xà) và phương trình lực cắt tầng; false: có giằng ngang tại C. */
(function () {
  'use strict';
  var SD = GeoWidget.SD;
  SD.portal = function (ui, el, opts) {
    var f = GeoWidget.fmt, sway = !!opts.sway;
    var D = Object.assign({ h: 4, L: 6, n: 1, H: 0, w: 0, P: 40, a: 2, base: 'fixed', EI: 20000, diag: 'M' }, opts.def || {});
    var st = Object.assign({}, D), S = {};
    S.h = ui.slider({ label: 'Chiều cao cột h', min: 2, max: 8, step: 0.5, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    S.L = ui.slider({ label: 'Nhịp xà L', min: 3, max: 12, step: 0.5, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    S.n = ui.slider({ label: 'Tỉ số I_xà / I_cột', min: 0.5, max: 4, step: 0.25, value: st.n, decimals: 2, unit: '', onInput: function (v) { st.n = v; redraw(); } });
    if (sway) S.H = ui.slider({ label: 'Lực ngang H tại B', min: 0, max: 60, step: 1, value: st.H, decimals: 0, unit: 'kN', onInput: function (v) { st.H = v; redraw(); } });
    S.w = ui.slider({ label: 'Tải đều trên xà w', min: 0, max: 30, step: 1, value: st.w, decimals: 0, unit: 'kN/m', onInput: function (v) { st.w = v; redraw(); } });
    S.P = ui.slider({ label: 'Lực P trên xà', min: 0, max: 80, step: 2, value: st.P, decimals: 0, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    S.a = ui.slider({ label: 'Vị trí P cách B', min: 0.5, max: 11.5, step: 0.5, value: st.a, decimals: 1, unit: 'm', onInput: function (v) { st.a = v; redraw(); } });
    var sb = ui.select({ label: 'Chân cột', value: st.base, options: [['fixed', 'Ngàm'], ['pin', 'Khớp']], onChange: function (v) { st.base = v; redraw(); } });
    SD.diagSelect(ui, st, redraw);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); sb.value = st.base; redraw(); }, 'btn secondary');
    var out = ui.readout(sway ? [['th', 'θB ; θC (‰ rad)'], ['dx', 'Chuyển vị ngang Δ'], ['st', 'Đối chiếu bộ giải']] : [['th', 'θB ; θC (‰ rad)'], ['rb', 'Lực trong giằng tại C'], ['st', 'Đối chiếu bộ giải']]);
    var panel = SD.panel(ui), B = null, mod = null, res = null;
    function redraw() {
      var h = st.h, L = st.L, EI = st.EI, a = Math.min(st.a, L - 0.25), pin = st.base === 'pin';
      var names = ['EIθB', 'EIθC']; if (sway) names.push('EIΔ');
      var cpsi = sway ? [0, 0, -1 / h] : [];
      var mAB = { k: 1 / h, ti: -1, tj: 0, psi: cpsi, pin: pin ? 1 : 0 };
      var mBC = { k: st.n / L, ti: 0, tj: 1, fem: SD.fem(L, [{ t: 'w', w: st.w }, { t: 'P', P: st.P, a: a }]) };
      var mDC = { k: 1 / h, ti: -1, tj: 1, psi: cpsi, pin: pin ? 1 : 0 };
      function resid(z) {
        var e1 = SD.ends(mAB, z), e2 = SD.ends(mBC, z), e3 = SD.ends(mDC, z);
        var r = [e1[1] + e2[0], e2[1] + e3[1]];
        if (sway) r.push((e1[0] + e1[1]) / h + (e3[0] + e3[1]) / h - st.H);
        return r;
      }
      var sol = SD.solve(names.length, resid), z = sol.z || names.map(function () { return 0; });
      var e1 = SD.ends(mAB, z), e2 = SD.ends(mBC, z), e3 = SD.ends(mDC, z);
      out('th', f(z[0] / EI * 1000, 3) + ' ; ' + f(z[1] / EI * 1000, 3));
      var loads = [];
      if (sway && st.H) loads.push({ t: 'P', n: 1, Fx: st.H, label: 'H' });
      if (st.w) loads.push({ t: 'wg', m: 1, w: st.w });
      if (st.P) loads.push({ t: 'Pm', m: 1, a: a, P: -st.P, label: 'P' });
      var sup = [{ n: 0, type: pin ? 'pin' : 'fixed', dir: [0, -1] }, { n: 3, type: pin ? 'pin' : 'fixed', dir: [0, -1] }];
      if (!sway) sup.push({ n: 2, type: 'rollerX', side: 1 });
      mod = { nodes: [[0, 0], [0, h], [L, h], [L, 0]], members: [{ i: 0, j: 1 }, { i: 1, j: 2, EI: st.n * EI }, { i: 3, j: 2 }], supports: sup, loads: loads, EI: EI, EA: SD.EAbig };
      res = GeoWidget.Frame.solve(mod);
      var R = res.mem.map(function (o) { return o.f; });
      var rows = [['M_AB', e1[0], R[0][2]], ['M_BA', e1[1], R[0][5]], ['M_BC', e2[0], R[1][2]], ['M_CB', e2[1], R[1][5]], ['M_CD', e3[1], R[2][5]], ['M_DC', e3[0], R[2][2]]];
      var ok = rows.every(function (r) { return Math.abs(r[1] - r[2]) < 0.02 + 0.002 * Math.abs(r[2]); });
      out('st', ok ? 'Khớp ✓' : 'Chưa khớp');
      if (sway) out('dx', f(z[2] / EI * 1000, 3) + ' mm (EI = ' + f(EI, 0) + ' kN·m²)');
      else { var rb = res.R[2] ? res.R[2][0] : 0; out('rb', f(Math.abs(rb), 2) + ' kN ' + (Math.abs(rb) < 0.005 ? '(không cần giằng)' : rb < 0 ? '(giằng kéo xà sang trái)' : '(giằng đẩy xà sang phải)')); }
      var lab = ['Nút B: M_BA + M_BC = 0', 'Nút C: M_CB + M_CD = 0', 'Lực cắt tầng: (M_AB + M_BA)/h + (M_DC + M_CD)/h = H'];
      var fem = mBC.fem;
      panel.innerHTML = '<b>Mômen ngàm của xà</b>: M^F_BC = ' + f(fem[0], 2) + ' kN·m, M^F_CB = ' + f(fem[1], 2) + ' kN·m' +
        (sway ? ' · Cột: ψ = −Δ/h' : '') + (pin ? ' · Chân khớp: dùng dạng đầu khớp M = 3EK(θ − ψ)' : '') +
        '<br><b>Hệ phương trình</b> (ẩn ' + names.join(', ') + '):<br>' +
        SD.eqText(sol.A, sol.b, names).map(function (s, i) { return '&nbsp;&nbsp;' + lab[i] + ' → ' + s; }).join('<br>') + SD.compareTable(rows);
      var bb = SD.box(mod.nodes, 0.24);
      if (!B) B = GeoWidget.board2d(ui, { bbox: bb, axis: false, grid: false, ratio: 0.72, maxH: 440, hint: 'Biểu đồ M vẽ về phía thớ căng (bộ giải độ cứng) · Cuộn để phóng to', aria: 'Khung cổng và biểu đồ mômen' });
      if (B) {
        var W = bb[2] - bb[0];
        B.build(function (board, C) {
          GeoWidget.drawFrame(board, C, mod, res, { size: W / 36, diagram: st.diag, scale: W * 0.085, defScale: W * 0.06, showReactions: false, labels: ['A', 'B', 'C', 'D'], labelOff: [[-1.8, 0.4], [-1.6, 1.4], [0.9, 2.3], [1.8, 0.4]] });
        });
        SD.fit(B, bb);
      }
      el.__st = { z: z, rows: rows, ok: ok };
    }
    redraw();
    el.__debug = function () { return el.__st; };
  };
})();
