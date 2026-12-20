(function () {
  'use strict';
  /* Bài 11.1 — Một thanh AB: cho góc xoay hai đầu, độ lún đầu B và tải trên nhịp, tính mômen đầu thanh
     bằng phương trình góc xoay – độ võng và đối chiếu với bộ giải độ cứng (gối ngàm có góc xoay cho trước). */
  GeoWidget.register('ch11_phuong_trinh', function (ui, el) {
    var SD = GeoWidget.SD, f = GeoWidget.fmt;
    var D = { L: 6, EI: 20000, w: 12, P: 0, tA: 0, tB: 2, d: 0, endB: 'fixed', diag: 'M' };
    var st = Object.assign({}, D), S = {};
    S.L = ui.slider({ label: 'Nhịp L', min: 3, max: 10, step: 0.5, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    S.EI = ui.slider({ label: 'Độ cứng EI', min: 5000, max: 60000, step: 1000, value: st.EI, decimals: 0, unit: 'kN·m²', onInput: function (v) { st.EI = v; redraw(); } });
    S.w = ui.slider({ label: 'Tải đều w', min: 0, max: 30, step: 1, value: st.w, decimals: 0, unit: 'kN/m', onInput: function (v) { st.w = v; redraw(); } });
    S.P = ui.slider({ label: 'Lực P giữa nhịp', min: 0, max: 80, step: 2, value: st.P, decimals: 0, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    S.tA = ui.slider({ label: 'Góc xoay θA', min: -5, max: 5, step: 0.1, value: st.tA, decimals: 1, unit: '‰ rad', onInput: function (v) { st.tA = v; redraw(); } });
    S.tB = ui.slider({ label: 'Góc xoay θB', min: -5, max: 5, step: 0.1, value: st.tB, decimals: 1, unit: '‰ rad', onInput: function (v) { st.tB = v; redraw(); } });
    S.d = ui.slider({ label: 'Lún gối B (xuống)', min: -20, max: 20, step: 1, value: st.d, decimals: 0, unit: 'mm', onInput: function (v) { st.d = v; redraw(); } });
    var selB = ui.select({ label: 'Đầu B', value: st.endB, options: [['fixed', 'Ngàm (θB cho trước)'], ['pin', 'Khớp (M_BA = 0, θB tự do)']], onChange: function (v) { st.endB = v; redraw(); } });
    SD.diagSelect(ui, st, redraw);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); selB.value = st.endB; redraw(); }, 'btn secondary');
    var out = ui.readout([['fem', 'M^F_AB ; M^F_BA'], ['psi', 'ψ = −Δ/L'], ['tb', 'θB dùng trong công thức'], ['m', 'M_AB ; M_BA (công thức)'], ['r', 'M_AB ; M_BA (bộ giải)']]);
    var B = null, mod = null, res = null, sz = 0.2;
    function model() {
      var L = st.L, loads = [];
      if (st.w) loads.push({ t: 'wg', m: 0, w: st.w, label: 'w' });
      if (st.P) loads.push({ t: 'Pm', m: 0, a: L / 2, P: -st.P, label: 'P' });
      var sB = st.endB === 'fixed' ? { n: 1, type: 'fixed', dir: [1, 0], dr: st.tB / 1000, dy: -st.d / 1000 } : { n: 1, type: 'pin', dy: -st.d / 1000 };
      return { nodes: [[0, 0], [L, 0]], members: [{ i: 0, j: 1 }], supports: [{ n: 0, type: 'fixed', dir: [-1, 0], dr: st.tA / 1000 }, sB], loads: loads, EI: st.EI, EA: SD.EAbig };
    }
    function draw(board, C) {
      GeoWidget.drawFrame(board, C, mod, res, { size: sz, diagram: st.diag, scale: 1.4, defScale: 0.9, showReactions: false, labels: ['A', 'B'], labelOff: [[-2.4, 1.6], [2.4, 1.6]] });
    }
    function redraw() {
      mod = model(); res = GeoWidget.Frame.solve(mod);
      var L = st.L, k = st.EI / L, fem = SD.fem(L, [{ t: 'w', w: st.w }, { t: 'P', P: st.P, a: L / 2 }]);
      var psi = -st.d / 1000 / L, tA = st.tA / 1000, tB = st.tB / 1000, MAB, MBA;
      if (st.endB === 'fixed') {
        MAB = 2 * k * (2 * tA + tB - 3 * psi) + fem[0]; MBA = 2 * k * (2 * tB + tA - 3 * psi) + fem[1];
      } else {
        tB = (-fem[1] / (2 * k) - tA + 3 * psi) / 2;      // từ M_BA = 0
        MAB = 3 * k * (tA - psi) + (fem[0] - fem[1] / 2); MBA = 0;
      }
      out('fem', f(fem[0], 2) + ' ; ' + f(fem[1], 2) + ' kN·m');
      out('psi', f(psi * 1000, 3) + ' ‰ rad');
      out('tb', f(tB * 1000, 3) + ' ‰ rad' + (st.endB === 'pin' ? ' (tính ra)' : ''));
      out('m', f(MAB, 2) + ' ; ' + f(MBA, 2) + ' kN·m');
      if (res.ok) {
        var r = res.mem[0].f;
        out('r', f(r[2], 2) + ' ; ' + f(r[5], 2) + ' kN·m' + (Math.abs(r[2] - MAB) + Math.abs(r[5] - MBA) < 0.02 ? ' ✓' : ''));
      } else out('r', '—');
      sz = Math.max(0.16, L / 30);
      var bb = [-0.18 * L, 0.55 * L, 1.18 * L, -0.4 * L];
      if (!B) B = GeoWidget.board2d(ui, { bbox: bb, axis: false, grid: false, ratio: 0.5, maxH: 360, hint: 'M vẽ về phía thớ căng · đầu thanh xoay theo θ cho trước (‰ rad = 10⁻³ rad)', aria: 'Thanh AB với góc xoay đầu thanh, biểu đồ mômen' });
      if (B) { B.build(draw); SD.fit(B, bb); }
      el.__st = { MAB: MAB, MBA: MBA, res: res };
    }
    redraw();
    el.__debug = function () { return el.__st; };
  });
})();
