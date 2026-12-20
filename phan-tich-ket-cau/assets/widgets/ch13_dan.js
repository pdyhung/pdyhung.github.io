(function () {
  'use strict';
  /* Bài 13.2 — Dàn ba thanh quy tụ tại nút 1 (tự do); nút 2, 3, 4 là gối cố định trên mặt đất.
     Hiện ma trận độ cứng tổng thể của từng phần tử (4×4, mã số), ma trận K_ff ghép (2×2), chuyển vị và lực thanh.
     Đối chiếu với bộ giải độ cứng. */
  GeoWidget.register('ch13_dan', function (ui, el) {
    var X = GeoWidget.MX, f = GeoWidget.fmt;
    var D = { x: 3, y: 4, EA: 100000, Fx: 30, Fy: -60, bar3: false, show: '0' };
    var st = Object.assign({}, D), S = {};
    S.x = ui.slider({ label: 'Toạ độ x của nút 1', min: 0.5, max: 5.5, step: 0.5, value: st.x, decimals: 1, unit: 'm', onInput: function (v) { st.x = v; redraw(); } });
    S.y = ui.slider({ label: 'Toạ độ y của nút 1', min: 2, max: 6, step: 0.5, value: st.y, decimals: 1, unit: 'm', onInput: function (v) { st.y = v; redraw(); } });
    S.EA = ui.slider({ label: 'Độ cứng dọc trục EA', min: 20000, max: 300000, step: 10000, value: st.EA, decimals: 0, unit: 'kN', onInput: function (v) { st.EA = v; redraw(); } });
    S.Fx = ui.slider({ label: 'Lực Fx tại nút 1', min: -60, max: 60, step: 5, value: st.Fx, decimals: 0, unit: 'kN', onInput: function (v) { st.Fx = v; redraw(); } });
    S.Fy = ui.slider({ label: 'Lực Fy tại nút 1', min: -100, max: 100, step: 5, value: st.Fy, decimals: 0, unit: 'kN', onInput: function (v) { st.Fy = v; redraw(); } });
    var cb = ui.checkbox('Thêm thanh 3 (nút 4 → nút 1): dàn siêu tĩnh', st.bar3, function (v) { st.bar3 = v; if (!v && st.show === '2') { st.show = '0'; sel.value = '0'; } redraw(); });
    var sel = ui.select({ label: 'Ma trận phần tử hiển thị', value: st.show, options: [['0', 'Thanh 1 (nút 2 → 1)'], ['1', 'Thanh 2 (nút 3 → 1)'], ['2', 'Thanh 3 (nút 4 → 1)']], onChange: function (v) { st.show = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); cb.checked = st.bar3; sel.value = st.show; redraw(); }, 'btn secondary');
    var out = ui.readout([['d', 'Chuyển vị nút 1 (Dx ; Dy)'], ['q', 'Lực thanh q (kéo +)'], ['st', 'Đối chiếu bộ giải']]);
    var panel = X.panel(ui), B = null, mod = null, res = null;
    function redraw() {
      var P1 = [st.x, st.y], sup = [[0, 0], [3, 0], [6, 0]], nb = st.bar3 ? 3 : 2;
      var els = [];
      for (var e = 0; e < nb; e++) {
        var a = sup[e], dx = P1[0] - a[0], dy = P1[1] - a[1], L = Math.hypot(dx, dy), c = dx / L, s = dy / L;
        els.push({ near: e + 2, L: L, c: c, s: s, k: X.truss(st.EA, L, c, s), codes: [2 * e + 3, 2 * e + 4, 1, 2] });
      }
      var n = 2 + 2 * nb, K = X.zeros(n, n);
      els.forEach(function (o) { X.assemble(K, o.k, o.codes); });
      var Kff = [[K[0][0], K[0][1]], [K[1][0], K[1][1]]], Dv = X.solve(Kff, [st.Fx, st.Fy]) || [NaN, NaN];
      els.forEach(function (o) { o.q = st.EA / o.L * (o.c * Dv[0] + o.s * Dv[1]); });   // đầu gần cố định
      /* bộ giải */
      mod = { nodes: [P1, sup[0], sup[1], sup[2]], members: els.map(function (o, i) { return { i: i + 1, j: 0, type: 'truss', EA: st.EA }; }),
        supports: [{ n: 1, type: 'pin' }, { n: 2, type: 'pin' }, { n: 3, type: 'pin' }], loads: [{ t: 'P', n: 0, Fx: st.Fx, Fy: st.Fy }], EA: st.EA };
      res = GeoWidget.Frame.solve(mod);
      var ok = res.ok && Math.abs(res.d[0][0] - Dv[0]) < 1e-7 && Math.abs(res.d[0][1] - Dv[1]) < 1e-7 && els.every(function (o, i) { return Math.abs(res.mem[i].N(o.L / 2) - o.q) < 0.01; });
      out('d', f(Dv[0] * 1000, 3) + ' ; ' + f(Dv[1] * 1000, 3) + ' mm');
      out('q', els.map(function (o, i) { return 'q' + (i + 1) + ' = ' + f(o.q, 2); }).join(' ; ') + ' kN');
      out('st', ok ? 'Khớp ✓' : 'Chưa khớp');
      var sh = Math.min(+st.show, nb - 1), o = els[sh], cl = o.codes.map(String);
      var hl = function (i, j) { return o.codes[i] <= 2 && o.codes[j] <= 2 ? X.HL[0] : ''; };
      panel.innerHTML = '<b>Thanh ' + (sh + 1) + '</b>: L = ' + f(o.L, 3) + ' m, c = cos θx = ' + f(o.c, 3) + ', s = sin θx = ' + f(o.s, 3) + ', EA/L = ' + f(st.EA / o.L, 1) + ' kN/m. Mã số: [' + o.codes.join(', ') + '] (đầu gần là gối, đầu xa là nút 1).<br>' +
        X.table(o.k, { title: 'Ma trận độ cứng tổng thể k' + (sh + 1), rows: cl, cols: cl, scale: 1000, unit: 'kN/m', hl: hl }) +
        X.table(Kff, { title: 'K_ff ghép (bậc 1, 2)', rows: ['1', '2'], cols: ['1', '2'], scale: 1000, unit: 'kN/m' }) +
        X.vec([st.Fx, st.Fy], { title: 'P (kN)', rows: ['1', '2'], dec: 1 }) +
        X.vec(Dv.map(function (v) { return v * 1000; }), { title: 'D = K_ff⁻¹P (mm)', rows: ['1', '2'], dec: 3 }) +
        '<br><span style="color:var(--muted);font-size:14px">Ô tô xanh trong k' + (sh + 1) + ' là khối ứng với bậc tự do 1, 2 của nút 1; đó là phần thanh này góp vào K_ff. Lực thanh: q = (EA/L)[−c −s c s]·[D_gần; D_xa].</span>';
      var bb = [-1.4, 7.2, 7.4, -1.4];
      if (!B) B = GeoWidget.board2d(ui, { bbox: bb, axis: false, grid: false, ratio: 0.8, maxH: 420, hint: 'Màu cam: thanh kéo · xanh: thanh nén (lực từ bộ giải độ cứng)', aria: 'Dàn ba thanh và lực dọc' });
      if (B) {
        B.build(function (board, C) {
          if (!res.ok) return;
          GeoWidget.drawFrame(board, C, mod, res, { size: 0.24, diagram: 'N', showReactions: false, labels: ['1', '2', '3', '4'], labelOff: [[-1.3, 1.3], [-1.6, -0.6], [-1.4, -0.6], [1.6, -0.6]] });
          var M = GeoWidget.mech(board, C);
          els.forEach(function (q, i) { var a = sup[i], mx = (a[0] + P1[0]) / 2, my = (a[1] + P1[1]) / 2; M.text([mx + q.s * 0.45, my - q.c * 0.45], '(' + (i + 1) + ')', { color: C.purple, size: 13 }); });
        });
        X.fit(B, bb);
      }
      el.__st = { D: Dv, q: els.map(function (o) { return o.q; }), ok: ok };
    }
    redraw();
    el.__debug = function () { return el.__st; };
  });
})();
