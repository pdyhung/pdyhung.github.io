(function () {
  'use strict';
  /* Đoàn tải trọng di động trên dầm đơn giản: Z = Σ P_i y(x_i). Đồ thị Z theo vị trí xe giúp tìm vị trí bất lợi nhất. */
  GeoWidget.register('ch06_doan_xe', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D = { L: cfg.L || 20, a: cfg.a != null ? cfg.a : 8, q: cfg.q || 'M', tr: cfg.tr || 't3', rev: !!cfg.rev, s: cfg.s != null ? cfg.s : 12 };
    var st = JSON.parse(JSON.stringify(D));
    var sQ = ui.select({ label: 'Đại lượng', value: st.q, options: [['R', 'Phản lực gối A'], ['V', 'Lực cắt tại C'], ['M', 'Mômen tại C']], onChange: function (v) { st.q = v; redraw(); } });
    var sTr = ui.select({ label: 'Đoàn tải', value: st.tr, options: Object.keys(GeoWidget.TRUCKS).map(function (k) { return [k, GeoWidget.TRUCKS[k].name]; }), onChange: function (v) { st.tr = v; redraw(); } });
    var cR = ui.checkbox('Đảo thứ tự trục (trục nặng đi trước)', st.rev, function (v) { st.rev = v; redraw(); });
    var sL = ui.slider({ label: 'Nhịp L', min: 8, max: 40, step: 1, value: st.L, decimals: 0, unit: 'm', onInput: function (v) { st.L = v; st.a = Math.min(st.a, v - 0.5); sA.set(st.a); redraw(); } });
    var sA = ui.slider({ label: 'Mặt cắt C cách A: a', min: 0.5, max: 39.5, step: 0.5, value: st.a, decimals: 1, unit: 'm', onInput: function (v) { st.a = Math.min(v, st.L - 0.5); redraw(); } });
    var sS = ui.slider({ label: 'Vị trí trục đầu s', min: 0, max: 60, step: 0.1, value: st.s, decimals: 1, unit: 'm', onInput: function (v) { st.s = Math.min(v, smax()); light(); } });
    var row = ui.row();
    ui.button(row, '★ Vị trí bất lợi nhất', function () { st.s = best.s; sS.set(st.s); light(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sQ.value = st.q; sTr.value = st.tr; cR.checked = st.rev; sL.set(st.L); sA.set(st.a); sS.set(st.s); redraw(); }, 'btn secondary');
    var out = ui.readout([['z', 'Giá trị hiện tại Z = Σ P·y'], ['mx', 'Lớn nhất (vị trí s)'], ['mn', 'Nhỏ nhất (vị trí s)']]);
    var tr, pts, curve, best, worst, y0, y2, sc, sc2, Lt;
    function smax() { return st.L + GeoWidget.truckLen(GeoWidget.TRUCKS[st.tr]); }
    function y(x) { return x < 0 || x > st.L ? 0 : GeoWidget.IL.interp(pts, x); }
    function Z(s) { return GeoWidget.axles(tr, s, st.rev).reduce(function (t, a) { return t + a.P * y(a.x); }, 0); }
    function solve() {
      tr = GeoWidget.TRUCKS[st.tr]; Lt = GeoWidget.truckLen(tr);
      var bm = GeoWidget.IL.beam({ xs: [0, st.L], sup: [[0, 'pin'], [1, 'roller']] });
      pts = bm.line(st.q === 'R' ? { k: 'R', n: 0 } : { k: st.q, x: st.a }, 2);
      curve = []; best = { z: -Infinity }; worst = { z: Infinity };
      var n = Math.round(smax() / 0.05), cand = [], i;
      for (i = 0; i <= n; i++) cand.push(smax() * i / n);
      // thêm các vị trí một trục đứng sát hai bên điểm gãy của ĐAH (để bắt đúng giá trị tại bước nhảy)
      var off = GeoWidget.axles(tr, 0, st.rev).map(function (a) { return -a.x; });
      pts.forEach(function (p) { off.forEach(function (o) { [-2e-6, 2e-6].forEach(function (e) { var s = p[0] + o + e; if (s >= 0 && s <= smax()) cand.push(s); }); }); });
      cand.sort(function (a, b) { return a - b; });
      cand.forEach(function (s) {
        var z = Z(s);
        curve.push([s, z]);
        if (z > best.z + 1e-9) best = { z: z, s: s };
        if (z < worst.z - 1e-9) worst = { z: z, s: s };
      });
      var b1 = 0; pts.forEach(function (p) { b1 = Math.max(b1, Math.abs(p[1])); });
      var b2 = Math.max(Math.abs(best.z), Math.abs(worst.z)) || 1;
      y0 = -0.3 * st.L; sc = 0.12 * st.L / (b1 || 1); y2 = -0.72 * st.L; sc2 = 0.16 * st.L / b2;
      sS.input.max = smax();
    }
    var B = GeoWidget.board2d(ui, { bbox: [-3, 6, 30, -20], axis: false, grid: false, ratio: 0.78, maxH: 560,
      hint: 'Trên: dầm và đoàn tải (trục xám là trục đã ra khỏi dầm) · Giữa: ĐAH · Dưới: Z theo vị trí trục đầu s', aria: 'Đoàn tải di động, ĐAH và đồ thị giá trị theo vị trí xe' });
    function light() {
      out('z', GeoWidget.fmt(Z(st.s), 1) + (st.q === 'M' ? ' kN·m' : ' kN'));
      if (B) B.build(draw);
    }
    function draw(board, C) {
      var L = st.L, Mh = GeoWidget.mech(board, C), sz = L / 40;
      GeoWidget.drawFrame(board, C, { nodes: [[0, 0], [L, 0]], members: [{ i: 0, j: 1 }], supports: [{ n: 0, type: 'pin' }, { n: 1, type: 'roller' }], loads: [] }, null,
        { size: sz, diagram: 'none', labels: ['A', 'B'], labelOff: [[-1.3, 1.2], [1.3, 1.2]] });
      if (st.q !== 'R') { Mh.line([st.a, 0.04 * L], [st.a, y0 - 0.06 * L], { color: C.purple, width: 1.3, dash: 2 }); Mh.text([st.a + 0.025 * L, -0.045 * L], 'C', { color: C.purple, size: 13 }); }
      var ax = GeoWidget.axles(tr, st.s, st.rev);
      GeoWidget.drawAxles(board, C, ax, 0.2 * L, 0.02 * L, L, sz * 2);
      GeoWidget.IL.draw(board, C, pts, { y0: y0, sc: sc, x0: 0, x1: L, off: 0.03 * L, dx: L / 10, label: 'ĐAH ' + (st.q === 'R' ? 'R<sub>A</sub>' : st.q + '<sub>C</sub>'), labelAt: [-0.1 * L, y0 - 0.045 * L] });
      ax.forEach(function (a) {
        if (a.x < 0 || a.x > L) return;
        var yy = y(a.x);
        Mh.line([a.x, 0], [a.x, y0 + yy * sc], { color: C.red, width: 1, dash: 2 });
        Mh.dot([a.x, y0 + yy * sc], { size: 3, color: C.red, fill: C.red });
      });
      // đồ thị Z(s)
      var S1 = smax();
      Mh.line([0, y2], [S1, y2], { color: C.muted, width: 1.2 });
      board.create('curve', [curve.map(function (p) { return p[0]; }), curve.map(function (p) { return y2 + p[1] * sc2; })], { strokeColor: C.green, strokeWidth: 2.5, fixed: true, highlight: false });
      Mh.text([-0.09 * L, y2 + 0.02 * L], 'Z(s)', { color: C.green, size: 13, ax: 'left' });
      Mh.text([S1, y2 - 0.035 * L], 's', { color: C.muted, size: 13 });
      Mh.dot([best.s, y2 + best.z * sc2], { size: 3, color: C.green, fill: C.bg });
      Mh.text([best.s, y2 + best.z * sc2 + 0.035 * L], GeoWidget.fmt(best.z, 1), { color: C.green, size: 12 });
      if (worst.z < -1e-6) { Mh.dot([worst.s, y2 + worst.z * sc2], { size: 3, color: C.orange, fill: C.bg }); Mh.text([worst.s, y2 + worst.z * sc2 - 0.035 * L], GeoWidget.fmt(worst.z, 1), { color: C.orange, size: 12 }); }
      var zs = Z(st.s);
      Mh.line([st.s, y2], [st.s, y2 + zs * sc2], { color: C.red, width: 1.2, dash: 2 });
      Mh.dot([st.s, y2 + zs * sc2], { size: 4, color: C.red, fill: C.red });
    }
    var lastBB = '';
    function redraw() {
      solve();
      st.s = Math.min(st.s, smax()); sS.set(st.s);
      var u = st.q === 'M' ? ' kN·m' : ' kN';
      out('mx', GeoWidget.fmt(best.z, 1) + u + ' (s = ' + GeoWidget.fmt(best.s, 2) + ' m)');
      out('mn', GeoWidget.fmt(worst.z, 1) + u + ' (s = ' + GeoWidget.fmt(worst.s, 2) + ' m)');
      if (B) {
        var L = st.L, bb = [-0.12 * L, 0.3 * L, smax() + 0.04 * L, y2 - 0.2 * L], s = JSON.stringify(bb);
        if (s !== lastBB) { lastBB = s; if (B.board) B.board.setBoundingBox(bb, true); else B.bbox = bb; }
      }
      light();
    }
    redraw();
    el.__debug = function () { return { st: st, best: best, worst: worst, z: Z(st.s) }; };
  });
})();
