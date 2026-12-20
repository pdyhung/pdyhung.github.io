(function () {
  'use strict';
  /* Nguyên lý cộng tác dụng: dầm có đầu thừa ABC chịu (1) tải đều w trên AB, (2) lực P ở đầu thừa C, (3) ngẫu lực M₀ giữa nhịp AB.
     Vẽ biểu đồ M của từng trường hợp và biểu đồ tổng, cùng tỷ lệ, về phía thớ căng (dương phía dưới). */
  GeoWidget.register('ch04_cong_tac_dung', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var L = cfg.L || 6, c = cfg.c || 2;
    var D = { w: cfg.w != null ? cfg.w : 10, P: cfg.P != null ? cfg.P : 20, M0: cfg.M0 != null ? cfg.M0 : 0, on: [true, true, true] };
    var st = JSON.parse(JSON.stringify(D));
    var sw = ui.slider({ label: 'Trường hợp 1: tải đều w trên AB', min: 0, max: 30, step: 1, value: st.w, unit: 'kN/m', onInput: function (v) { st.w = v; redraw(); } });
    var sP = ui.slider({ label: 'Trường hợp 2: lực P tại C (xuống)', min: 0, max: 60, step: 1, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var sM = ui.slider({ label: 'Trường hợp 3: ngẫu lực M₀ giữa nhịp (thuận chiều kim đồng hồ)', min: -60, max: 60, step: 2, value: st.M0, unit: 'kN·m', onInput: function (v) { st.M0 = v; redraw(); } });
    var cbs = ['Tính trường hợp 1', 'Tính trường hợp 2', 'Tính trường hợp 3'].map(function (t, k) { return ui.checkbox(t, st.on[k], function (v) { st.on[k] = v; redraw(); }); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sw.set(st.w); sP.set(st.P); sM.set(st.M0); cbs.forEach(function (cb, k) { cb.checked = st.on[k]; }); redraw(); }, 'btn secondary');
    var out = ui.readout([['b', 'M tại gối B: M₁ + M₂ + M₃ = M'], ['m', 'M dương lớn nhất (tổng)'], ['r', 'Phản lực R<sub>A</sub> ; R<sub>B</sub> (tổng)']]);
    var nodes = [[0, 0], [L / 2, 0], [L, 0], [L + c, 0]], mem = [{ i: 0, j: 1 }, { i: 1, j: 2 }, { i: 2, j: 3 }], sup = [{ n: 0, type: 'pin' }, { n: 2, type: 'roller' }];
    function loads(k) {
      if (k === 0) return st.w ? [{ t: 'wg', m: 0, w: st.w }, { t: 'wg', m: 1, w: st.w }] : [];
      if (k === 1) return st.P ? [{ t: 'P', n: 3, Fy: -st.P }] : [];
      return st.M0 ? [{ t: 'P', n: 1, Mz: -st.M0 }] : [];
    }
    var res = [], tot;
    function solve() {
      res = [0, 1, 2].map(function (k) { return GeoWidget.Frame.solve({ nodes: nodes, members: mem, supports: sup, loads: loads(k), EI: 1e5 }); });
      var all = []; [0, 1, 2].forEach(function (k) { if (st.on[k]) all = all.concat(loads(k)); });
      tot = GeoWidget.Frame.solve({ nodes: nodes, members: mem, supports: sup, loads: all, EI: 1e5 });
    }
    function samples(r) {   // [x, M] dọc dầm, có điểm hai bên ngẫu lực
      var pts = [];
      r.mem.forEach(function (o, mi) {
        var x0 = nodes[o.i][0];
        for (var k = 0; k <= 30; k++) { var x = o.L * k / 30; pts.push([x0 + x, o.M(Math.min(o.L, Math.max(0, x)))]); }
      });
      return pts;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-2.2, 2.4, 9.4, -12.2], axis: false, grid: false, ratio: 1.0, maxH: 600,
      hint: 'Ba biểu đồ trên cùng tỷ lệ; biểu đồ dưới cùng là tổng của các trường hợp được chọn · M vẽ về phía thớ căng', aria: 'Cộng tác dụng biểu đồ mômen' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), s = 0.22, rows = [-2.4, -5.2, -8.0, -11.0];
      GeoWidget.drawFrame(board, C, { nodes: nodes, members: mem, supports: sup, loads: [] }, null, { size: s, diagram: 'none', dots: false, labels: ['A', '', 'B', 'C'], labelOff: [[-1.6, 1.4], [0, 0], [0, 1.6], [1.4, 1.4]] });
      // tải trên sơ đồ
      if (st.w) { for (var i = 0; i <= 12; i++) { var xi = L * i / 12; board.create('arrow', [[xi, 0.75], [xi, 0.08]], { fixed: true, highlight: false, strokeColor: st.on[0] ? C.red : C.muted, strokeWidth: 1.2, lastArrow: { type: 2, size: 3 } }); } Mh.line([0, 0.75], [L, 0.75], { color: st.on[0] ? C.red : C.muted, width: 1.2 }); Mh.text([L / 4, 1.05], '(1) w', { color: st.on[0] ? C.red : C.muted, size: 12 }); }
      if (st.P) { Mh.force([L + c, 1.5], [L + c, 0.1], '(2) P', { color: st.on[1] ? C.red : C.muted, labelAt: [L + c + 0.15, 1.85], fontSize: 12 }); }
      if (st.M0) Mh.text([L / 2, 0.55 + (st.w ? 0.9 : 0)], '(3) ' + (st.M0 > 0 ? '↻' : '↺') + ' ' + Math.abs(st.M0), { color: st.on[2] ? C.red : C.muted, size: 13 });
      var all = [samples(res[0]), samples(res[1]), samples(res[2]), samples(tot)], big = 0;
      all.forEach(function (p, k) { if (k < 3 && !st.on[k]) return; p.forEach(function (q) { big = Math.max(big, Math.abs(q[1])); }); });
      var sc = 1.15 / (big || 1), names = ['M₁ (tải w)', 'M₂ (lực P)', 'M₃ (ngẫu lực)', 'M = tổng'];
      all.forEach(function (p, k) {
        var y0 = rows[k], on = k === 3 || st.on[k], col = k === 3 ? C.blue : on ? C.purple : C.muted, fill = k === 3 ? C.fillBlue : C.fillPurple;
        Mh.line([0, y0], [L + c, y0], { color: C.muted, width: 1.2 });
        Mh.text([-0.25, y0 + 0.5], names[k], { color: col, size: 12, ax: 'right' });
        if (!on) { Mh.text([(L + c) / 2, y0 - 0.4], '(không tính)', { color: C.muted, size: 12 }); return; }
        var poly = [[0, y0]].concat(p.map(function (q) { return [q[0], y0 - q[1] * sc]; })).concat([[L + c, y0]]);
        board.create('polygon', poly, { fixed: true, highlight: false, fillColor: fill, fillOpacity: 1, withLines: false, vertices: { visible: false } });
        board.create('curve', [p.map(function (q) { return q[0]; }), p.map(function (q) { return y0 - q[1] * sc; })], { strokeColor: col, strokeWidth: 2, fixed: true, highlight: false });
        // ghi số: tại B, cực đại dương, hai bên ngẫu lực
        var mx = p[0]; p.forEach(function (q) { if (q[1] > mx[1]) mx = q; });
        var mB = p.filter(function (q) { return Math.abs(q[0] - L) < 1e-9; })[0];
        [[mx[0], mx[1]], [L, mB[1]]].forEach(function (q) {
          if (Math.abs(q[1]) < big * 0.04) return;
          Mh.text([q[0], y0 - q[1] * sc + (q[1] >= 0 ? -0.35 : 0.35)], GeoWidget.fmt(q[1], 1), { color: col, size: 12 });
        });
        if (k === 2 && st.M0) { var mm = p.filter(function (q) { return Math.abs(q[0] - L / 2) < 1e-9; }); mm.forEach(function (q, j) { if (Math.abs(q[1]) > big * 0.04) Mh.text([q[0] + (j ? 0.45 : -0.45), y0 - q[1] * sc + (q[1] >= 0 ? -0.3 : 0.3)], GeoWidget.fmt(q[1], 1), { color: col, size: 12 }); }); }
      });
      Mh.line([L, 0], [L, rows[3] - 1], { color: C.border, width: 1, dash: 1 });
    }
    function redraw() {
      solve();
      var mb = [0, 1, 2].map(function (k) { return st.on[k] ? res[k].mem[2].M(0) : 0; });
      out('b', mb.map(function (v) { return GeoWidget.fmt(v, 1); }).join(' + ') + ' = ' + GeoWidget.fmt(tot.mem[2].M(0), 1) + ' kN·m');
      out('m', GeoWidget.fmt(Math.max(0, GeoWidget.Frame.extremes(tot, 'M').max), 2) + ' kN·m');
      out('r', GeoWidget.fmt(tot.R[0][1], 2) + ' ; ' + GeoWidget.fmt(tot.R[2][1], 2) + ' kN');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, MB: tot.mem[2].M(0) }; };
  });
})();
