/* ch03 bài 2: bản sàn thép chịu uốn có kể lực kéo (làm việc như dải bản hai đầu bị giữ, uốn trụ).
   E1 = E/(1−ν²); Δ0 = 5 q_c l⁴/(384 E1 I); α(1+α)² = 3(Δ0/t)²; Δ = Δ0/(1+α); H = (π²/4)(Δ/l)² E1 t;
   kiểm tra bền: σ = γH/t + γ M0/((1+α) W). Tỉ số l/t theo độ võng: l/t = (4n0/15)(1 + 72 E1/(n0⁴ p_c)). */
(function () {
  'use strict';
  GeoWidget.register('ch03_ban_san', function (ui, el) {
    var S = GeoWidget.Steel, L3 = GeoWidget.ch03, fmt = GeoWidget.fmt;
    var E1 = S.E / 0.91, f = 230, gam = 1.2, bfw = 126;
    var D = { p: 15, t: 8, l: 1000, n0: 150 };
    var st = Object.assign({}, D), ctl = {}, r = null;
    ctl.p = ui.slider({ label: 'Tải tiêu chuẩn p_c', min: 5, max: 30, step: 1, value: st.p, unit: 'kN/m²', onInput: function (v) { st.p = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày sàn t', min: 6, max: 14, step: 1, value: st.t, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    ctl.l = ui.slider({ label: 'Nhịp sàn l (khoảng cách dầm)', min: 500, max: 1600, step: 10, value: st.l, unit: 'mm', onInput: function (v) { st.l = v; redraw(); } });
    var sN = ui.select({ label: 'Độ võng cho phép [Δ/l]', value: String(st.n0), options: [['120', '1/120'], ['150', '1/150'], ['200', '1/200']], onChange: function (v) { st.n0 = +v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sN.value = String(st.n0); redraw(); }, 'btn secondary');
    var out = ui.readout([['lt', 'l/t cho phép → l_max'], ['a', 'α = H/N_E'], ['d', 'Độ võng Δ (Δ₀ khi bỏ qua kéo)'], ['H', 'Lực kéo H tiêu chuẩn ; tính toán'], ['s', 'σ = γH/t + M/W'], ['hf', 'h_f đường hàn sàn (que N42)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.4, 2.2, 1.4, -1.6], axis: false, grid: false, ratio: 0.6, maxH: 400,
      hint: 'Dải sàn rộng 1 m giữa hai dầm · nét đứt: võng khi chỉ chịu uốn · nét liền: võng khi có lực kéo H (phóng đại cùng tỉ lệ)', aria: 'Dải bản sàn thép võng giữa hai dầm' });
    function calc() {
      var l = st.l, t = st.t, qc = st.p * 1e-3, I = t * t * t / 12, W = t * t / 6;
      var lt = 4 * st.n0 / 15 * (1 + 72 * (E1 / 10) / (Math.pow(st.n0, 4) * st.p * 1e-4));
      var D0 = 5 * qc * Math.pow(l, 4) / (384 * E1 * I), rhs = 3 * Math.pow(D0 / t, 2), lo = 0, hi = 1e6, k;
      for (k = 0; k < 200; k++) { var m = (lo + hi) / 2; if (m * (1 + m) * (1 + m) < rhs) lo = m; else hi = m; }
      var a = lo, Dd = D0 / (1 + a), H = Math.PI * Math.PI / 4 * Math.pow(Dd / l, 2) * E1 * t;
      var M = gam * qc * l * l / 8 / (1 + a), sH = gam * H / t, sM = M / W;
      return { lt: lt, D0: D0, a: a, D: Dd, H: H, Ht: gam * H, sH: sH, sM: sM, s: sH + sM, hf: gam * H / bfw };
    }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), sc = r.D0 > 0 ? 1.0 / r.D0 : 0, n = 60, i, p0 = [], p1 = [];
      [-1, 1].forEach(function (x) { L3.drawI(Mh, C, x, -0.35, 1, { h: 0.6, bf: 0.5, tw: 0.06, tf: 0.07 }, { color: C.orange, fill: C.fillOrange }); });
      for (i = 0; i <= n; i++) { var x = -1 + 2 * i / n, u = (x + 1) / 2; p0.push([x, -sc * r.D0 * Math.sin(Math.PI * u)]); p1.push([x, -sc * r.D * Math.sin(Math.PI * u)]); }
      board.create('curve', [p0.map(function (p) { return p[0]; }), p0.map(function (p) { return p[1]; })], { strokeColor: C.muted, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      board.create('curve', [p1.map(function (p) { return p[0]; }), p1.map(function (p) { return p[1]; })], { strokeColor: C.blue, strokeWidth: 4, fixed: true, highlight: false });
      for (i = 0; i <= 10; i++) { var xx = -1 + 0.2 * i; Mh.force([xx, 0.75], [xx, 0.12], null, { color: C.red, width: 2 }); }
      Mh.text([0, 0.95], 'p_c = ' + st.p + ' kN/m²', { color: C.red, size: 14 });
      var hl = Math.min(0.45, 0.12 + r.Ht / 1200);
      Mh.force([-1, 0.02], [-1 - hl, 0.02], 'H', { color: C.green, labelAt: [-1 - hl / 2, 0.22] });
      Mh.force([1, 0.02], [1 + hl, 0.02], 'H', { color: C.green, labelAt: [1 + hl / 2, 0.22] });
      Mh.text([0, -1.62], 'Δ₀ = ' + fmt(r.D0, 1) + ' mm  →  Δ = ' + fmt(r.D, 2) + ' mm  (giảm ' + fmt(1 + r.a, 2) + ' lần)', { color: C.blue, size: 14 });
      Mh.dim([-1, -0.65], [1, -0.65], 'l = ' + st.l + ' mm', [0, -0.55], { ty: -0.14 });
    }
    function redraw() {
      r = calc();
      var lmax = r.lt * st.t, okD = st.l / r.D >= st.n0;
      out('lt', fmt(r.lt, 1) + ' → ' + fmt(lmax, 0) + ' mm ' + (st.l <= lmax + 0.5 ? '✓' : '✗ nhịp quá lớn'));
      out('a', fmt(r.a, 3));
      out('d', fmt(r.D, 2) + ' mm = l/' + fmt(st.l / r.D, 0) + (okD ? ' ✓' : ' ✗') + ' (Δ₀ = ' + fmt(r.D0, 1) + ' mm)');
      out('H', fmt(r.H, 1) + ' ; ' + fmt(r.Ht, 1) + ' kN/m');
      out('s', fmt(r.sH, 1) + ' + ' + fmt(r.sM, 1) + ' = ' + fmt(r.s, 1) + ' MPa → ' + L3.cell(r.s / f));
      out('hf', '≥ ' + fmt(r.hf, 2) + ' mm (rồi lấy theo cấu tạo)');
      L3.view(ui, B, [-1.6, 1.15, 1.6, -1.8], 0.6, 400, draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
