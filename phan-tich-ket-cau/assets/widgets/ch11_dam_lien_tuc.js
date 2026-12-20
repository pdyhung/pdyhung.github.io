(function () {
  'use strict';
  /* Bài 11.2 — Dầm liên tục hai nhịp ABC giải bằng phương trình góc xoay – độ võng (dạng đầy đủ).
     Ẩn: EIθ ở các nút không phải ngàm. Đối chiếu mômen đầu thanh với bộ giải độ cứng. */
  GeoWidget.register('ch11_dam_lien_tuc', function (ui, el) {
    var SD = GeoWidget.SD, f = GeoWidget.fmt;
    var D = { L1: 6, L2: 4, w1: 12, w2: 0, P2: 30, I2: 1, dB: 0, eA: 'fixed', eC: 'pin', EI: 20000, diag: 'M' };
    var st = Object.assign({}, D), S = {};
    S.L1 = ui.slider({ label: 'Nhịp AB', min: 2, max: 10, step: 0.5, value: st.L1, decimals: 1, unit: 'm', onInput: function (v) { st.L1 = v; redraw(); } });
    S.L2 = ui.slider({ label: 'Nhịp BC', min: 2, max: 10, step: 0.5, value: st.L2, decimals: 1, unit: 'm', onInput: function (v) { st.L2 = v; redraw(); } });
    S.w1 = ui.slider({ label: 'Tải đều trên AB', min: 0, max: 30, step: 1, value: st.w1, decimals: 0, unit: 'kN/m', onInput: function (v) { st.w1 = v; redraw(); } });
    S.w2 = ui.slider({ label: 'Tải đều trên BC', min: 0, max: 30, step: 1, value: st.w2, decimals: 0, unit: 'kN/m', onInput: function (v) { st.w2 = v; redraw(); } });
    S.P2 = ui.slider({ label: 'Lực giữa nhịp BC', min: 0, max: 80, step: 2, value: st.P2, decimals: 0, unit: 'kN', onInput: function (v) { st.P2 = v; redraw(); } });
    S.I2 = ui.slider({ label: 'Tỉ số I_BC / I_AB', min: 0.5, max: 3, step: 0.25, value: st.I2, decimals: 2, unit: '', onInput: function (v) { st.I2 = v; redraw(); } });
    S.dB = ui.slider({ label: 'Lún gối B', min: 0, max: 20, step: 1, value: st.dB, decimals: 0, unit: 'mm', onInput: function (v) { st.dB = v; redraw(); } });
    var sA = ui.select({ label: 'Gối A', value: st.eA, options: [['fixed', 'Ngàm'], ['pin', 'Khớp']], onChange: function (v) { st.eA = v; redraw(); } });
    var sC = ui.select({ label: 'Gối C', value: st.eC, options: [['pin', 'Khớp (di động)'], ['fixed', 'Ngàm']], onChange: function (v) { st.eC = v; redraw(); } });
    SD.diagSelect(ui, st, redraw);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); sA.value = st.eA; sC.value = st.eC; redraw(); }, 'btn secondary');
    var out = ui.readout([['th', 'Góc xoay (‰ rad)'], ['mb', 'Mômen tại gối B'], ['st', 'Đối chiếu bộ giải']]);
    var panel = SD.panel(ui);
    var B = null, mod = null, res = null;
    function redraw() {
      var L1 = st.L1, L2 = st.L2, EI = st.EI, dB = st.dB / 1000;
      /* ẩn số */
      var names = [], idx = { A: -1, B: -1, C: -1 };
      if (st.eA === 'pin') { idx.A = names.length; names.push('EIθA'); }
      idx.B = names.length; names.push('EIθB');
      if (st.eC === 'pin') { idx.C = names.length; names.push('EIθC'); }
      var m1 = { k: 1 / L1, ti: idx.A, tj: idx.B, psi0: EI * (-dB / L1), fem: SD.fem(L1, [{ t: 'w', w: st.w1 }]) };
      var m2 = { k: st.I2 / L2, ti: idx.B, tj: idx.C, psi0: EI * (dB / L2), fem: SD.fem(L2, [{ t: 'w', w: st.w2 }, { t: 'P', P: st.P2, a: L2 / 2 }]) };
      function resid(z) {
        var e1 = SD.ends(m1, z), e2 = SD.ends(m2, z), r = [];
        if (idx.A >= 0) r.push(e1[0]);
        r.push(e1[1] + e2[0]);
        if (idx.C >= 0) r.push(e2[1]);
        return r;
      }
      var sol = SD.solve(names.length, resid), z = sol.z || names.map(function () { return 0; });
      var e1 = SD.ends(m1, z), e2 = SD.ends(m2, z);
      out('th', names.map(function (n, i) { return n.slice(3) + ' = ' + f(z[i] / EI * 1000, 3); }).join(' ; '));
      out('mb', f(e2[0], 2) + ' kN·m (' + (e2[0] >= 0 ? 'căng thớ trên' : 'căng thớ dưới') + ')');
      /* bộ giải độ cứng */
      var loads = [];
      if (st.w1) loads.push({ t: 'wg', m: 0, w: st.w1 });
      if (st.w2) loads.push({ t: 'wg', m: 1, w: st.w2 });
      if (st.P2) loads.push({ t: 'Pm', m: 1, a: L2 / 2, P: -st.P2 });
      mod = { nodes: [[0, 0], [L1, 0], [L1 + L2, 0]], members: [{ i: 0, j: 1 }, { i: 1, j: 2, EI: st.I2 * EI }],
        supports: [st.eA === 'fixed' ? { n: 0, type: 'fixed', dir: [-1, 0] } : { n: 0, type: 'pin' }, { n: 1, type: 'roller', dy: -dB }, st.eC === 'fixed' ? { n: 2, type: 'fixed', dir: [1, 0] } : { n: 2, type: 'roller' }],
        loads: loads, EI: EI, EA: SD.EAbig };
      res = GeoWidget.Frame.solve(mod);
      var rows = [['M_AB', e1[0], res.mem[0].f[2]], ['M_BA', e1[1], res.mem[0].f[5]], ['M_BC', e2[0], res.mem[1].f[2]], ['M_CB', e2[1], res.mem[1].f[5]]];
      var okAll = rows.every(function (r) { return Math.abs(r[1] - r[2]) < 0.02 + 0.002 * Math.abs(r[2]); });
      out('st', okAll ? 'Khớp ✓' : 'Chưa khớp');
      var eqLab = []; if (idx.A >= 0) eqLab.push('Nút A: M_AB = 0'); eqLab.push('Nút B: M_BA + M_BC = 0'); if (idx.C >= 0) eqLab.push('Nút C: M_CB = 0');
      var eqs = SD.eqText(sol.A, sol.b, names);
      panel.innerHTML = '<b>Mômen ngàm</b> (kN·m): M^F_AB = ' + f(m1.fem[0], 2) + ', M^F_BA = ' + f(m1.fem[1], 2) + ', M^F_BC = ' + f(m2.fem[0], 2) + ', M^F_CB = ' + f(m2.fem[1], 2) +
        (dB ? ' · Lún B: ψ_AB = ' + f(-dB / L1 * 1000, 2) + '‰, ψ_BC = +' + f(dB / L2 * 1000, 2) + '‰' : '') +
        '<br><b>Phương trình cân bằng nút</b> (ẩn EIθ, EI = ' + f(EI, 0) + ' kN·m²):<br>' +
        eqs.map(function (s, i) { return '&nbsp;&nbsp;' + eqLab[i] + ' → ' + s; }).join('<br>') +
        SD.compareTable(rows);
      var L = L1 + L2, bb = [-0.1 * L, 0.34 * L, 1.1 * L, -0.24 * L];
      if (!B) B = GeoWidget.board2d(ui, { bbox: bb, axis: false, grid: false, ratio: 0.45, maxH: 340, hint: 'Biểu đồ M vẽ về phía thớ căng (từ bộ giải độ cứng)', aria: 'Dầm liên tục hai nhịp và biểu đồ mômen' });
      if (B) {
        B.build(function (board, C) {
          GeoWidget.drawFrame(board, C, mod, res, { size: L / 38, diagram: st.diag, scale: L * 0.1, defScale: L * 0.05, showReactions: false, labels: ['A', 'B', 'C'], labelOff: [[-2.2, -2.2], [-1.8, -2.6], [2.2, -2.2]] });
        });
        SD.fit(B, bb);
      }
      el.__st = { z: z, rows: rows, ok: okAll };
    }
    redraw();
    el.__debug = function () { return el.__st; };
  });
})();
