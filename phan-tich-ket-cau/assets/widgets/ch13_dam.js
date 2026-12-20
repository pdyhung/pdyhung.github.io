(function () {
  'use strict';
  /* Bài 13.3 — Dầm hai nhịp bằng phương pháp ma trận độ cứng (bỏ qua biến dạng dọc trục).
     Bậc tự do mỗi nút: v (độ võng, lên +), θ (ngược chiều kim đồng hồ +). Bậc tự do tự do đánh số trước. */
  GeoWidget.register('ch13_dam', function (ui, el) {
    var X = GeoWidget.MX, f = GeoWidget.fmt, EI = 20000;
    var D = { L1: 6, L2: 4, w1: 12, P2: 30, dB: 0, eA: 'fixed', eC: 'pin', show: '0' };
    var st = Object.assign({}, D), S = {};
    S.L1 = ui.slider({ label: 'Nhịp phần tử 1 (AB)', min: 2, max: 10, step: 0.5, value: st.L1, decimals: 1, unit: 'm', onInput: function (v) { st.L1 = v; redraw(); } });
    S.L2 = ui.slider({ label: 'Nhịp phần tử 2 (BC)', min: 2, max: 10, step: 0.5, value: st.L2, decimals: 1, unit: 'm', onInput: function (v) { st.L2 = v; redraw(); } });
    S.w1 = ui.slider({ label: 'Tải đều trên AB', min: 0, max: 30, step: 1, value: st.w1, decimals: 0, unit: 'kN/m', onInput: function (v) { st.w1 = v; redraw(); } });
    S.P2 = ui.slider({ label: 'Lực giữa nhịp BC', min: 0, max: 80, step: 2, value: st.P2, decimals: 0, unit: 'kN', onInput: function (v) { st.P2 = v; redraw(); } });
    S.dB = ui.slider({ label: 'Lún gối B', min: 0, max: 20, step: 1, value: st.dB, decimals: 0, unit: 'mm', onInput: function (v) { st.dB = v; redraw(); } });
    var sA = ui.select({ label: 'Gối A', value: st.eA, options: [['fixed', 'Ngàm'], ['pin', 'Khớp']], onChange: function (v) { st.eA = v; redraw(); } });
    var sC = ui.select({ label: 'Gối C', value: st.eC, options: [['pin', 'Khớp'], ['fixed', 'Ngàm']], onChange: function (v) { st.eC = v; redraw(); } });
    var sel = ui.select({ label: 'Ma trận phần tử hiển thị', value: st.show, options: [['0', 'Phần tử 1 (A → B)'], ['1', 'Phần tử 2 (B → C)']], onChange: function (v) { st.show = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); sA.value = st.eA; sC.value = st.eC; sel.value = st.show; redraw(); }, 'btn secondary');
    var out = ui.readout([['d', 'Chuyển vị tự do'], ['m', 'M_BA ; M_BC'], ['st', 'Đối chiếu bộ giải']]);
    var panel = X.panel(ui), B = null, mod = null, res = null;
    function redraw() {
      var L1 = st.L1, L2 = st.L2, dB = st.dB / 1000;
      /* bậc tự do theo nút: [vA, θA, vB, θB, vC, θC] */
      var names = ['v_A', 'θ_A', 'v_B', 'θ_B', 'v_C', 'θ_C'], free = [false, st.eA === 'pin', false, true, false, st.eC === 'pin'];
      var code = [], nf = 0, k;
      for (k = 0; k < 6; k++) if (free[k]) code[k] = ++nf;
      for (k = 0; k < 6; k++) if (!free[k]) code[k] = ++nf - 0;
      var nfree = free.filter(Boolean).length, Dr = names.map(function (_, i) { return i === 2 ? -dB : 0; });
      var els = [
        { L: L1, k: X.beam(EI, L1), dofs: [0, 1, 2, 3], qF: [st.w1 * L1 / 2, st.w1 * L1 * L1 / 12, st.w1 * L1 / 2, -st.w1 * L1 * L1 / 12] },
        { L: L2, k: X.beam(EI, L2), dofs: [2, 3, 4, 5], qF: [st.P2 / 2, st.P2 * L2 / 8, st.P2 / 2, -st.P2 * L2 / 8] }
      ];
      var K = X.zeros(6, 6), QF = [0, 0, 0, 0, 0, 0];
      els.forEach(function (o) { o.codes = o.dofs.map(function (d) { return code[d]; }); X.assemble(K, o.k, o.codes); o.codes.forEach(function (c, a) { QF[c - 1] += o.qF[a]; }); });
      /* chuyển vị cho trước theo mã số */
      var Dc = [0, 0, 0, 0, 0, 0]; names.forEach(function (_, i) { Dc[code[i] - 1] = Dr[i]; });
      var Kff = [], rhs = [];
      for (var i = 0; i < nfree; i++) {
        Kff.push(K[i].slice(0, nfree));
        var r = -QF[i]; for (var j = nfree; j < 6; j++) r -= K[i][j] * Dc[j];
        rhs.push(r);
      }
      var Df = X.solve(Kff, rhs) || rhs.map(function () { return NaN; });
      Df.forEach(function (v, i) { Dc[i] = v; });
      els.forEach(function (o) { var d = o.codes.map(function (c) { return Dc[c - 1]; }); o.q = X.mv(o.k, d).map(function (v, a) { return v + o.qF[a]; }); });
      /* bộ giải */
      var loads = [];
      if (st.w1) loads.push({ t: 'wg', m: 0, w: st.w1 });
      if (st.P2) loads.push({ t: 'Pm', m: 1, a: L2 / 2, P: -st.P2 });
      mod = { nodes: [[0, 0], [L1, 0], [L1 + L2, 0]], members: [{ i: 0, j: 1 }, { i: 1, j: 2 }],
        supports: [st.eA === 'fixed' ? { n: 0, type: 'fixed', dir: [-1, 0] } : { n: 0, type: 'pin' }, { n: 1, type: 'roller', dy: -dB }, st.eC === 'fixed' ? { n: 2, type: 'fixed', dir: [1, 0] } : { n: 2, type: 'roller' }],
        loads: loads, EI: EI, EA: 1e10 };
      res = GeoWidget.Frame.solve(mod);
      var ok = res.ok && els.every(function (o, m) { return Math.abs(res.mem[m].f[2] - o.q[1]) < 0.01 && Math.abs(res.mem[m].f[5] - o.q[3]) < 0.01; });
      var fr = []; for (k = 0; k < 6; k++) if (free[k]) fr.push(names[k]);
      out('d', fr.map(function (n, i) { return n + ' = ' + f(Df[i] * 1000, 3) + '‰'; }).join(' ; ') + ' rad');
      out('m', f(els[0].q[3], 2) + ' ; ' + f(els[1].q[1], 2) + ' kN·m');
      out('st', ok ? 'Khớp ✓' : 'Chưa khớp');
      var o = els[+st.show], cl = o.codes.map(function (c, a) { return c + ' (' + names[o.dofs[a]] + ')'; });
      var fc = []; for (k = 0; k < nfree; k++) fc.push(String(k + 1));
      panel.innerHTML = '<b>Mã số bậc tự do</b>: ' + names.map(function (n, i) { return n + ' → ' + code[i]; }).join(', ') + ' (tự do: 1…' + nfree + ').<br>' +
        X.table(o.k, { title: 'k phần tử ' + (+st.show + 1) + ' (EI = 20 000 kN·m²)', rows: cl, cols: o.codes.map(String), unit: 'kN, m', dec: 0, hl: function (i, j) { return o.codes[i] <= nfree && o.codes[j] <= nfree ? X.HL[0] : ''; } }) +
        X.vec(o.qF, { title: 'q_F phần tử ' + (+st.show + 1), rows: o.codes.map(String), unit: 'kN, kN·m', dec: 2 }) +
        X.table(Kff, { title: 'K_ff', rows: fc, cols: fc, dec: 0 }) +
        X.vec(rhs, { title: 'P − P_F − K_fr·D_r', rows: fc, dec: 2 }) +
        X.vec(Df.map(function (v) { return v * 1000; }), { title: 'D_f (‰ rad)', rows: fc, dec: 4 }) +
        '<br><span style="color:var(--muted);font-size:14px">Lực đầu phần tử q = k·d + q_F (kN, kN·m). Phần tử 1: [' + els[0].q.map(function (v) { return f(v, 2); }).join('; ') + '], phần tử 2: [' + els[1].q.map(function (v) { return f(v, 2); }).join('; ') + ']. Thành phần thứ 2 và 4 là M_ij, M_ji.</span>';
      var L = L1 + L2, bb = [-0.1 * L, 0.34 * L, 1.1 * L, -0.24 * L];
      if (!B) B = GeoWidget.board2d(ui, { bbox: bb, axis: false, grid: false, ratio: 0.45, maxH: 320, hint: 'Biểu đồ M từ bộ giải độ cứng · số trong vòng là mã số bậc tự do tự do', aria: 'Dầm hai phần tử và biểu đồ mômen' });
      if (B) {
        B.build(function (board, C) {
          var M = GeoWidget.mech(board, C);
          GeoWidget.drawFrame(board, C, mod, res, { size: L / 38, diagram: 'M', scale: L * 0.09, showReactions: false, labels: ['A', 'B', 'C'], labelOff: [[-2.2, -2.2], [-1.8, -2.6], [2.2, -2.2]] });
          [0, 1, 2].forEach(function (n) {
            var p = mod.nodes[n];
            [0, 1].forEach(function (t) { var d = 2 * n + t; M.text([p[0] + (t ? 0.06 : -0.06) * L, p[1] - 0.17 * L], (t ? 'θ' : 'v') + code[d], { color: free[d] ? C.blue : C.muted, size: 13 }); });
          });
          M.text([L1 / 2, -0.13 * L], '①', { color: C.purple, size: 16 }); M.text([L1 + L2 / 2, -0.13 * L], '②', { color: C.purple, size: 16 });
        });
        X.fit(B, bb);
      }
      el.__st = { Df: Df, q: els.map(function (o) { return o.q; }), ok: ok };
    }
    redraw();
    el.__debug = function () { return el.__st; };
  });
})();
